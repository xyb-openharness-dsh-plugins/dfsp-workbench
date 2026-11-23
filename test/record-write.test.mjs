import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Workbench } from '../dsh/workbench.js';

test('record-write: createSubject 写入真实患者档案 is_demo=0 且与演示档案并存', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-write-test-'));
  const wb = new Workbench({ root: dir, seedDemo: true });
  try {
    wb.open();
    const created = wb.createSubject({ name: '王晓华', age: 39, meta: '广泛切除术后' });
    assert.ok(created.profileKey);

    const boot = wb.bootstrap();
    assert.equal(boot.profiles.length, 3);
    const custom = boot.profiles.find((p) => p.profileKey === created.profileKey);
    assert.ok(custom);
    assert.equal(custom.name, '王晓华');
    assert.equal(custom.isDemo, false);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('record-write: deleteSubject 保护演示档案不可删除、允许删除真实档案', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-write-test-'));
  const wb = new Workbench({ root: dir, seedDemo: true });
  try {
    wb.open();
    const resA = wb.deleteSubject('demo_a_lu');
    assert.equal(resA.deleted, null);
    const resB = wb.deleteSubject('demo_b_xu');
    assert.equal(resB.deleted, null);

    const created = wb.createSubject({ name: '临时测试档案' });
    const delRes = wb.deleteSubject(created.profileKey);
    assert.equal(delRes.deleted, created.profileKey);

    const afterBoot = wb.bootstrap();
    assert.equal(afterBoot.profiles.length, 2);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('record-write: addRecord 写入 lab 与自评打点（可指定 is_private）', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-write-test-'));
  const wb = new Workbench({ root: dir, seedDemo: true });
  try {
    wb.open();
    const rLab = wb.addRecord({
      kind: 'lab',
      profileKey: 'demo_a_lu',
      payload: { metricKey: 'WBC_COUNT', date: '2026-11-20', value: 5.8 },
    });
    assert.equal(rLab.ok, true);

    const rEdema = wb.addRecord({
      kind: 'edema',
      profileKey: 'demo_a_lu',
      payload: { date: '2026-11-20', level: 1, region: '肩胛术区' },
      private: true,
    });
    assert.equal(rEdema.ok, true);

    const rDistress = wb.addRecord({
      kind: 'distress',
      profileKey: 'demo_a_lu',
      payload: { date: '2026-11-20', score: 3, painNrs: 2 },
    });
    assert.equal(rDistress.ok, true);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('record-write: addRecord 支持 pathology 与 excision', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-write-test-'));
  const wb = new Workbench({ root: dir, seedDemo: true });
  try {
    wb.open();
    const rPath = wb.addRecord({
      kind: 'pathology',
      profileKey: 'demo_a_lu',
      payload: {
        biopsyDate: '2026-11-19',
        specimenSite: '背部切口旁',
        histologicalPattern: '梭形细胞车辐状',
        fsComponentPresent: false,
        fusionStatus: 'COL1A1-PDGFB 融合易位阳性',
        cd34: 'CD34 弥漫强阳性(+++)',
      },
    });
    assert.equal(rPath.ok, true);

    const rExc = wb.addRecord({
      kind: 'excision',
      profileKey: 'demo_a_lu',
      payload: {
        surgeryDate: '2026-11-19',
        surgicalApproach: '二次扩大切除术',
        lateralMarginMm: 25,
        deepFasciaMarginMm: 10,
        fasciaResected: true,
        marginStatus: '镜下切缘阴性',
      },
    });
    assert.equal(rExc.ok, true);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('record-write: addRecord 支持 feel 私密感受日志并缺省为私密', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-write-test-'));
  const wb = new Workbench({ root: dir, seedDemo: true });
  try {
    wb.open();
    const rFeel = wb.addRecord({
      kind: 'feel',
      profileKey: 'demo_a_lu',
      payload: { date: '2026-11-20', body: '今天术区没有发紧的感觉了' },
    });
    assert.equal(rFeel.ok, true);

    const row = wb.db.prepare('SELECT is_private FROM feelings_logs WHERE feeling_id = ?').get(rFeel.id);
    assert.equal(row.is_private, 1, 'feelings_logs 默认必须为私密 (is_private=1)');
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('record-write: 非法参数与不存在的档案必须抛错拒绝', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-write-test-'));
  const wb = new Workbench({ root: dir, seedDemo: false });
  try {
    wb.open();
    assert.throws(() => wb.addRecord({ kind: 'lab', profileKey: 'not_exist', payload: { date: '2026-11-20', value: 1 } }), /档案不存在/);
    assert.throws(() => wb.createSubject({ name: '' }), /请填写档案名/);
    const nonExist = wb.deleteSubject('not_exist');
    assert.equal(nonExist.deleted, null);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('record-write: addRecord 支持 repair / imatinib / imaging / chest_ct / q / report / meds / trial_save', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-write-test-'));
  const wb = new Workbench({ root: dir, seedDemo: true });
  try {
    wb.open();
    assert.equal(wb.addRecord({ kind: 'repair', profileKey: 'demo_a_lu', payload: { repairType: '旋转皮瓣' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'imatinib', profileKey: 'demo_b_xu', payload: { dailyDoseMg: 400 } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'imaging', profileKey: 'demo_a_lu', payload: { reportText: '超声无复发征象' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'chest_ct', profileKey: 'demo_a_lu', payload: { reportText: '两肺野清晰' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'q', profileKey: 'demo_a_lu', payload: { questionText: '何时拆线？' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'report', profileKey: 'demo_a_lu', payload: { title: '门诊复查超声报告' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'meds', profileKey: 'demo_a_lu', payload: { drugName: '多磺酸粘多糖乳膏' } }).ok, true);
    assert.equal(wb.addRecord({ kind: 'trial_save', profileKey: 'demo_a_lu', payload: { recordId: 'NCT04996004', rankTier: '可讨论' } }).ok, true);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
