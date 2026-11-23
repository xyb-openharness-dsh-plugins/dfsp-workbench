import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDatabase } from '../lib/db.mjs';

test('lib/db.mjs: createDatabase 内存建库、播种与业务表完整性', () => {
  const dbWrap = createDatabase({ file: ':memory:', seedDemo: true });
  try {
    assert.equal(dbWrap.tables().length, 25);
    assert.equal(dbWrap.seeded.skipped, false);
    assert.equal(dbWrap.seeded.profiles, 2);

    const subjects = dbWrap.listSubjects();
    assert.equal(subjects.length, 2);
    assert.equal(subjects[0].name, '陆宏伟');
    assert.equal(subjects[1].name, '许雅婷');

    const sA = dbWrap.getSubject('demo_a_lu');
    assert.ok(sA);
    assert.equal(sA.name, '陆宏伟');
    assert.equal(sA.labs.length, 8);
    assert.equal(sA.feelings.length, 2);

    const sB = dbWrap.getSubject('demo_b_xu');
    assert.ok(sB);
    assert.equal(sB.name, '许雅婷');
    assert.ok(sB.labs.length >= 8);
  } finally {
    dbWrap.close();
  }
});

test('lib/db.mjs: 真实 SQLite 文件持久化跨重开不丢数据', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dfsp-db-test-'));
  const file = join(dir, 'test.sqlite');
  try {
    const db1 = createDatabase({ file, seedDemo: true });
    const key = db1.createSubject({ name: '持久化测试患者', age: 48, meta: '术后随访' });
    assert.ok(key);
    db1.close();

    const db2 = createDatabase({ file, seedDemo: false });
    const subs = db2.listSubjects();
    assert.equal(subs.length, 3);
    const created = subs.find((s) => s.profile_key === key);
    assert.ok(created);
    assert.equal(created.name, '持久化测试患者');
    db2.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('lib/db.mjs: bootstrap 导出与 AI 出口均剥离私密记录', () => {
  const dbWrap = createDatabase({ file: ':memory:', seedDemo: true });
  try {
    const needle = '切口缝了很长一条';
    const full = dbWrap.bootstrap('full');
    assert.ok(JSON.stringify(full).includes(needle), 'full bootstrap 应当包含私密日记以供随访页渲染');

    const dash = dbWrap.bootstrap('dashboard');
    assert.equal(JSON.stringify(dash).includes(needle), false, 'dashboard 必须隔离私密日记');

    const exp = dbWrap.bootstrap('export');
    assert.equal(JSON.stringify(exp).includes(needle), false, 'export 必须剥离私密日记');

    const ai = dbWrap.bootstrap('ai');
    assert.equal(JSON.stringify(ai).includes(needle), false, 'ai 上下文必须过滤私密日记');
  } finally {
    dbWrap.close();
  }
});

test('lib/db.mjs: 空档案名抛出校验异常', () => {
  const dbWrap = createDatabase({ file: ':memory:', seedDemo: false });
  try {
    assert.throws(() => dbWrap.createSubject({ name: '' }), /不能为空/);
    assert.throws(() => dbWrap.createSubject({ name: '   ' }), /不能为空/);
  } finally {
    dbWrap.close();
  }
});
