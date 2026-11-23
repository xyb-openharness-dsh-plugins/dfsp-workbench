import test from 'node:test';
import assert from 'node:assert/strict';
import { Workbench } from '../dsh/workbench.js';
import '../prototypes/v0.1/trial-match.js';

test('trial-line: 后端接入真实 44 条快照并支持关键词检索', () => {
  const wb = new Workbench({ root: '/tmp/test-dfsp-trials', seedDemo: false });
  const all = wb.trialMatch();
  assert.equal(all.totalInSnapshot, 44);
  assert.equal(all.records.length, 44);

  const matched = wb.trialMatch('imatinib');
  assert.ok(matched.matchedCount > 0);
  assert.ok(matched.matchedCount <= 44);
  for (const r of matched.records) {
    assert.ok(
      r.title.toLowerCase().includes('imatinib') ||
      r.nctId.toLowerCase().includes('imatinib') ||
      JSON.stringify(r).toLowerCase().includes('imatinib')
    );
  }
});

test('trial-line: 招募中状态筛选准确', () => {
  const wb = new Workbench({ root: '/tmp/test-dfsp-trials', seedDemo: false });
  const rec = wb.trialMatch('', { status: 'recruiting' });
  assert.ok(rec.matchedCount >= 5);
  for (const r of rec.records) {
    assert.match(r.overallStatus, /^(RECRUITING|NOT_YET_RECRUITING|ENROLLING_BY_INVITATION)$/i);
  }
});

test('trial-line: 所有匹配记录不输出百分比且标注登记未核实', () => {
  const wb = new Workbench({ root: '/tmp/test-dfsp-trials', seedDemo: false });
  const res = wb.trialMatch();
  assert.ok(res.records.length > 0);
  for (const r of res.records) {
    assert.ok(!r.matchTier.includes('%'), '不得出现百分比');
    assert.ok(['优先核对', '可讨论', '暂不匹配', '信息不足待补'].includes(r.matchTier));
    assert.ok(r.statusNote.includes('登记状态未核实'));
  }
});

test('trial-line: 前端 trial-match.js 待确认项按 0 计且缺档案字段返回信息不足待补', () => {
  const evaluator = globalThis.DFSP_TRIAL_MATCH;
  assert.ok(evaluator && typeof evaluator.evaluate === 'function');

  const mockTrial = {
    nctId: 'NCT01234567',
    title: 'Imatinib in Dermatofibrosarcoma Protuberans',
    overallStatus: 'RECRUITING',
    studyType: 'INTERVENTIONAL',
    hasChinaSite: true,
  };

  // 1. 已确证融合基因
  const resConfirmed = evaluator.evaluate(mockTrial, { fusionStatus: 'COL1A1-PDGFB 融合阳性' });
  assert.equal(resConfirmed.tier, '优先核对');
  assert.equal(resConfirmed.band, '字段都对得上');
  assert.equal(typeof resConfirmed.pct, 'number');
  assert.equal(resConfirmed.pct, 100);
  assert.equal(resConfirmed.comparedCount >= 2, true);
  assert.ok(resConfirmed.honestyNote.includes('登记状态未核实'));

  // 2. 档案缺失融合基因
  const resMissing = evaluator.evaluate(mockTrial, {});
  assert.ok(resMissing.items.some((i) => i.state === '?'));
  assert.ok(resMissing.note.includes('这不是入组资格'));

  // 3. 可对照项 < 2 不给百分数
  const resTooFew = evaluator.evaluate({ title: 'DFSP Study' }, {});
  assert.equal(resTooFew.pct, null);
});
