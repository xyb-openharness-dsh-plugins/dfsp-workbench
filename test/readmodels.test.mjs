import test from 'node:test';
import assert from 'node:assert/strict';
import { openStore, closeStore } from '../dsh/store.js';
import { seedDemoData } from '../dsh/demo.js';
import {
  readBootstrap, readSubject, readDerivedStatus, bootstrapForExit,
  filterNonPrivate, buildDashboardSummary, buildExportBundle, buildAgentContext,
} from '../dsh/readmodels.js';

test('readmodels: 播种 2 套隆突性皮肤纤维肉瘤演示档案（陆宏伟 / 许雅婷）与 8 项核心指标', () => {
  const db = openStore(':memory:');
  try {
    seedDemoData(db);
    const boot = readBootstrap(db);
    assert.equal(boot.profiles.length, 2);
    assert.equal(boot.profiles[0].name, '陆宏伟');
    assert.equal(boot.profiles[1].name, '许雅婷');

    const mdefs = boot.profiles[0].metricDefs;
    assert.equal(mdefs.length, 8);
    const keys = mdefs.map((m) => m.key);
    assert.ok(keys.includes('TUMOR_MAX_DIAMETER_CM'));
    assert.ok(keys.includes('LATERAL_MARGIN_MM'));
    assert.ok(keys.includes('FASCIA_MARGIN_MM'));
    assert.ok(keys.includes('WBC_COUNT'));
    assert.ok(keys.includes('ANC_COUNT'));
    assert.ok(keys.includes('ALT_U_L'));
    assert.ok(keys.includes('EDEMA_GRADE'));
    assert.ok(keys.includes('LOCAL_DISTRESS'));
  } finally {
    closeStore(db);
  }
});

test('readmodels: 档案 A 含单点化验及 2 条私密感受', () => {
  const db = openStore(':memory:');
  try {
    seedDemoData(db);
    const boot = readBootstrap(db);
    const pA = boot.profiles[0];
    assert.equal(pA.labs.length, 8);
    assert.equal(pA.feelings.length, 2);
    assert.ok(pA.feelings.every((f) => f.isPrivate === true || f.is_private === 1));
    assert.equal(pA.wideExcisions.length, 1);
    assert.equal(pA.wideExcisions[0].lateralMarginMm, 22);
    assert.equal(pA.wideExcisions[0].deepFasciaMarginMm, 8);
  } finally {
    closeStore(db);
  }
});

test('readmodels: 档案 B 含 8 点监测流水及 14 个月伊马替尼治疗', () => {
  const db = openStore(':memory:');
  try {
    seedDemoData(db);
    const boot = readBootstrap(db);
    const pB = boot.profiles[1];
    assert.ok(pB.labs.length >= 8);
    assert.equal(pB.imatinibTherapies.length, 1);
    assert.equal(pB.imatinibTherapies[0].dailyDoseMg, 400);
    assert.equal(pB.wideExcisions[0].lateralMarginMm, 12);
    assert.equal(pB.wideExcisions[0].deepFasciaMarginMm, 1.5);
  } finally {
    closeStore(db);
  }
});

test('readmodels: 出口 1（看板摘要）严格隔离私密感受记录', () => {
  const db = openStore(':memory:');
  try {
    seedDemoData(db);
    const boot = readBootstrap(db);
    const summaryA = buildDashboardSummary(boot.profiles[0]);
    const summaryB = buildDashboardSummary(boot.profiles[1]);
    const str = JSON.stringify({ summaryA, summaryB });
    assert.equal(str.includes('切口缝了很长一条'), false);
    assert.equal(str.includes('刀口处有一点发硬发紧'), false);
    assert.equal(str.includes('不想让家里人担心'), false);
  } finally {
    closeStore(db);
  }
});

test('readmodels: 出口 2（复诊导出）严格剥离全部 is_private=1 记录', () => {
  const db = openStore(':memory:');
  try {
    seedDemoData(db);
    const boot = readBootstrap(db);
    const bundleA = buildExportBundle(boot.profiles[0]);
    const bundleB = buildExportBundle(boot.profiles[1]);
    const str = JSON.stringify({ bundleA, bundleB });
    assert.equal(str.includes('切口缝了很长一条'), false);
    assert.equal(str.includes('刀口处有一点发硬发紧'), false);
    assert.equal(str.includes('不想让家里人担心'), false);
  } finally {
    closeStore(db);
  }
});

test('readmodels: 出口 3（AI 上下文）强制过滤私密记录', () => {
  const db = openStore(':memory:');
  try {
    seedDemoData(db);
    const boot = readBootstrap(db);
    const ctxA = buildAgentContext(boot.profiles[0]);
    const ctxB = buildAgentContext(boot.profiles[1]);
    const str = JSON.stringify({ ctxA, ctxB });
    assert.equal(str.includes('切口缝了很长一条'), false);
    assert.equal(str.includes('刀口处有一点发硬发紧'), false);
    assert.equal(str.includes('不想让家里人担心'), false);
  } finally {
    closeStore(db);
  }
});

test('readmodels: filterNonPrivate 正确拦截 is_private=1 / private=true / isPrivate=true', () => {
  const samples = [
    { id: 1, text: '公开化验', is_private: 0 },
    { id: 2, text: '私密日记A', is_private: 1 },
    { id: 3, text: '私密日记B', isPrivate: true },
    { id: 4, text: '私密日记C', private: true },
    { id: 5, text: '公开记录', is_private: null },
  ];
  const filtered = filterNonPrivate(samples);
  assert.equal(filtered.length, 2);
  assert.equal(filtered[0].id, 1);
  assert.equal(filtered[1].id, 5);
});

test('readmodels: readDerivedStatus 准确计算最新指标与比值', () => {
  const db = openStore(':memory:');
  try {
    seedDemoData(db);
    const statusA = readDerivedStatus(db, 'demo_a_lu');
    assert.ok(statusA);
    assert.equal(statusA.latestWbc.value, 6.1);
    assert.equal(statusA.latestAnc.value, 3.8);
    assert.equal(statusA.latestAlt.value, 24);
    assert.equal(statusA.latestLateral.value, 22);
    assert.equal(statusA.latestFascia.value, 8);

    const statusB = readDerivedStatus(db, 'demo_b_xu');
    assert.ok(statusB);
    assert.equal(statusB.latestWbc.value, 4);
    assert.equal(statusB.latestAnc.value, 2.1);
    assert.equal(statusB.latestAlt.value, 36);
    assert.equal(statusB.latestLateral.value, 12);
    assert.equal(statusB.latestFascia.value, 1.5);
  } finally {
    closeStore(db);
  }
});
