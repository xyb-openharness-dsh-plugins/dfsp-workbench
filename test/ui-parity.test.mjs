import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FILES, expected, assertHtmlIntegrity, assertCodeIntegrity, SRC, OUT } from '../scripts/migrate-public.mjs';
import { version, displayVersion, build } from '../lib/version.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = dirname(__dirname);

test('ui-parity: public/ 文件与 prototypes/v0.2 定点移植完全一致', () => {
  for (const f of FILES) {
    const current = readFileSync(join(OUT, f), 'utf8');
    const want = expected(f);
    assert.equal(current, want, `public/${f} 与 expected(${f}) 不一致`);
  }
});

test('ui-parity: index.html 包含 noindex 且完整闭合（无断裂标签或属性）', () => {
  const html = readFileSync(join(OUT, 'index.html'), 'utf8');
  assert.ok(html.includes('<meta name="robots" content="noindex,nofollow">'), '缺少 noindex 声明');
  assert.ok(html.includes('__VERSION_DISPLAY__'), '缺少 __VERSION_DISPLAY__ 占位符');
  assert.ok(html.includes('__BUILD_DATE__'), '缺少 __BUILD_DATE__ 占位符');
  assert.doesNotThrow(() => assertHtmlIntegrity(html, 'public/index.html'));
});

test('ui-parity: app.js 保持 $$( 完整性且无注入破坏', () => {
  const appJs = readFileSync(join(OUT, 'app.js'), 'utf8');
  assert.ok(appJs.includes('__API_BASE__'), '缺少 __API_BASE__ 占位符');
  assert.ok(appJs.includes('__VERSION_DISPLAY__'), '缺少 __VERSION_DISPLAY__ 占位符');
  assert.ok(appJs.includes('/* ── 开发版数据源（scripts/migrate-public.mjs 注入点；原型无此块）──'), '缺少 bootstrap 注入块');
  assert.doesNotThrow(() => assertCodeIntegrity(appJs, [appJs], 'public/app.js'));
});

test('ui-parity: 全部 8 个叶子路由存在于 public/app.js 与 prototypes/v0.1/app.js', () => {
  const appJs = readFileSync(join(OUT, 'app.js'), 'utf8');
  const protoAppJs = readFileSync(join(SRC, 'app.js'), 'utf8');
  const requiredRoutes = ['dash', 'chart', 'margin', 'target', 'trials', 'feelings', 'export', 'settings'];
  for (const r of requiredRoutes) {
    assert.ok(appJs.includes(`'${r}'`) || appJs.includes(`"${r}"`), `public/app.js 缺少路由 ${r}`);
    assert.ok(protoAppJs.includes(`'${r}'`) || protoAppJs.includes(`"${r}"`), `prototypes app.js 缺少路由 ${r}`);
  }
});

test('ui-parity: 版本信息在 package.json, lib/version.js 和替换模板中保持一致', () => {
  const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.version, version, 'package.json version 与 lib/version.js 不一致');
  assert.equal(`v${pkg.version}`, displayVersion, 'displayVersion 与 package.json 不一致');
  assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(build), 'build 日期格式不符 YYYY-MM-DD');
});

test('ui-parity: Onechart 核心配置包含三次样条和离散自评点标记', () => {
  const appJs = readFileSync(join(OUT, 'app.js'), 'utf8');
  // 必须有 smoothPath 三次样条函数/算法
  assert.ok(appJs.includes('smoothPath'), '缺少 smoothPath 三次样条曲线函数');
  // 必须支持 EDEMA_GRADE / LOCAL_DISTRESS 等离散 series (不连线仅画离散标记)
  assert.ok(appJs.includes('isDiscrete') || appJs.includes('EDEMA_GRADE'), '缺少离散节点配置支持');
  // 顶部必须有时序事件或治疗泳道
  assert.ok(appJs.includes('lane') || appJs.includes('treatment'), '缺少时序治疗泳道逻辑');
});
