import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, existsSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  resolveMineruToken, saveMineruToken, maskToken, importFiles,
} from '../dsh/mineru.js';
import { extractObservationCandidates } from '../dsh/extract.js';
import { Workbench } from '../dsh/workbench.js';

test('mineru: resolveMineruToken 文件优先于环境变量', () => {
  const fakeFile = (p) => (p.includes('mineru-token') ? 'file-token-123456789' : null);
  const fakeEnv = { MINERU_TOKEN: 'env-token-abcdefghij' };

  const res1 = resolveMineruToken({ readFileFn: fakeFile, env: fakeEnv });
  assert.equal(res1.source, 'file');
  assert.equal(res1.token, 'file-token-123456789');
  assert.equal(res1.masked, 'fil****6789');

  const res2 = resolveMineruToken({ readFileFn: () => null, env: fakeEnv });
  assert.equal(res2.source, 'env');
  assert.equal(res2.token, 'env-token-abcdefghij');

  const res3 = resolveMineruToken({ readFileFn: () => null, env: { MINERU_TOKEN: '' } });
  assert.equal(res3, null);
});

test('mineru: saveMineruToken 落盘 0600 密钥文件并拒绝空串', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-mineru-test-'));
  const tokenFile = join(dir, '.secrets', 'mineru-token');
  try {
    const empty1 = saveMineruToken('', { tokenFile });
    assert.equal(empty1.saved, false);
    assert.equal(empty1.reason, 'empty-token');

    const empty2 = saveMineruToken('   ', { tokenFile });
    assert.equal(empty2.saved, false);
    assert.equal(empty2.reason, 'empty-token');

    const saved = saveMineruToken('valid-token-xyz-12345', { tokenFile });
    assert.equal(saved.saved, true);
    assert.equal(saved.masked, 'val****2345');
    assert.ok(existsSync(tokenFile));
    assert.equal(readFileSync(tokenFile, 'utf8'), 'valid-token-xyz-12345');

    const mode = statSync(tokenFile).mode & 0o777;
    assert.equal(mode, 0o600, '密钥文件必须为 0600 权限');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('mineru: 导入格式过滤与大小限制', () => {
  const res = importFiles([
    { name: 'report.pdf', size: 1024 * 1024 },
    { name: 'notes.txt', size: 2048 },
    { name: 'image.png', size: 5000 },
    { name: 'huge.pdf', size: 60 * 1024 * 1024 },
    { name: 'malware.exe', size: 1024 },
  ]);
  assert.equal(res.accepted.length, 3);
  assert.equal(res.rejected.length, 2);
  const exeRej = res.rejected.find((r) => r.name === 'malware.exe');
  assert.ok(exeRej);
  assert.equal(exeRej.reason, 'unsupported-type');
  const hugeRej = res.rejected.find((r) => r.name === 'huge.pdf');
  assert.ok(hugeRej);
  assert.equal(hugeRej.reason, 'too-large');
});

test('mineru: extractObservationCandidates 精准抽取 DFSP 指标并排除无关项', () => {
  const sample = `
病理检查报告单
送检日期：2026-11-18
【标本名称】背部广泛扩大切除标本
【病理描述】低度恶性梭形细胞肿瘤，真皮深层浸润。
肿瘤最大径：3.2 cm
外侧切缘：22 mm
深筋膜切缘：8.0 mm
【化验结果】
白细胞计数：6.1 10^9/L
中性粒细胞绝对值：3.8 10^9/L
谷丙转氨酶：24 U/L
无关干扰项：血压 120/80 mmHg，心率 72 次/分。
  `;
  const candidates = extractObservationCandidates(sample);
  assert.ok(candidates.length >= 6);
  const codes = candidates.map((c) => c.payload.metricCode);
  assert.ok(codes.includes('TUMOR_MAX_DIAMETER_CM'));
  assert.ok(codes.includes('LATERAL_MARGIN_MM'));
  assert.ok(codes.includes('FASCIA_MARGIN_MM'));
  assert.ok(codes.includes('WBC_COUNT'));
  assert.ok(codes.includes('ANC_COUNT'));
  assert.ok(codes.includes('ALT_U_L'));
  assert.ok(!codes.includes('HEART_RATE'));
});

test('mineru: Workbench 端到端导入与候选存储', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-wb-mineru-'));
  const wb = new Workbench({ root: dir, seedDemo: true });
  try {
    wb.open();
    const imp = wb.mineruImport({
      profileKey: 'demo_a_lu',
      files: [{ name: 'test_report.txt', size: 500 }],
    });
    assert.equal(imp.accepted.length, 1);
    const bId = imp.batchId;

    const sampleText = `
送检日期：2026-11-18
白细胞计数：6.5 10^9/L
中性粒细胞绝对值：4.1 10^9/L
谷丙转氨酶：28 U/L
    `;
    const ext = wb.mineruExtractLocal({
      batchId: bId,
      profileKey: 'demo_a_lu',
      text: sampleText,
      name: 'test_report.txt',
    });
    assert.ok(ext.candidatesCount >= 3);

    const candidates = wb.db.prepare('SELECT * FROM import_candidates WHERE batch_id = ? ORDER BY rowid').all(bId);
    assert.ok(candidates.length >= 3);
    assert.equal(candidates[0].in_use, 0, '入库候选初始 in_use 必须为 0（未核对）');

    // 核对候选
    const vRes = wb.mineruVerify({ candidateId: candidates[0].candidate_id, inUse: 1 });
    assert.equal(vRes.ok, true);

    const afterRow = wb.db.prepare('SELECT in_use FROM import_candidates WHERE candidate_id = ?').get(candidates[0].candidate_id);
    assert.equal(afterRow.in_use, 1);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
