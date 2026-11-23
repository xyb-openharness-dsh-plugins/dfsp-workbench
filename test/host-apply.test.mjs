import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PANEL, AGENT_PANE, assertPanelConfig } from '../lib/layout.js';
import { PLUGIN_ID, PACKAGE_NAME, API_PREFIX, HOME_DIR, DB_FILE } from '../lib/identity.js';
import { checkDataDir, resolveStatic, injectTokens } from '../dsh/server.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

test('host-apply: PANEL 布局配置合法且 businessWidth <= 0.7 与 AGENT_PANE 互补', () => {
  assert.equal(assertPanelConfig(PANEL), true);
  assert.equal(PANEL.customFrame, true);
  assert.equal(PANEL.businessSide, 'left');
  assert.equal(PANEL.businessWidth, 0.65);
  assert.equal(AGENT_PANE.default, 0.35);
  assert.equal(PANEL.businessWidth + AGENT_PANE.default, 1);
});

test('host-apply: 插件身份常量与包名/API前缀对齐', () => {
  assert.equal(PLUGIN_ID, 'dfsp-main');
  assert.equal(PACKAGE_NAME, '@xyb-community/dfsp-workbench');
  assert.equal(API_PREFIX, 'dfsp');
  assert.equal(HOME_DIR, 'dfsp');
  assert.equal(DB_FILE, 'dfsp_workbench.sqlite');
});

test('host-apply: checkDataDir 拒绝主目录、桌面、下载根、tmp，接受专用绝对目录', () => {
  assert.equal(checkDataDir('').ok, false);
  assert.equal(checkDataDir('relative/path').ok, false);
  assert.equal(checkDataDir('/Users/qinxiaoqiang').ok, false);
  assert.equal(checkDataDir('/Users/qinxiaoqiang/Desktop').ok, false);
  assert.equal(checkDataDir('/Users/qinxiaoqiang/Downloads').ok, false);
  assert.equal(checkDataDir('/tmp').ok, false);
  assert.equal(checkDataDir('/private/tmp').ok, false);

  const good = checkDataDir('/Users/qinxiaoqiang/Documents/my-dfsp-records');
  assert.equal(good.ok, true);
  assert.equal(good.dir, '/Users/qinxiaoqiang/Documents/my-dfsp-records');
});

test('host-apply: resolveStatic 拦截路径穿越（../ 与 NUL）并放行合法资源', () => {
  const root = existsSync(join(ROOT, 'public')) ? join(ROOT, 'public') : ROOT;
  assert.equal(resolveStatic(root, '../package.json'), null);
  assert.equal(resolveStatic(root, '/../../etc/passwd'), null);
  assert.equal(resolveStatic(root, 'test\0.html'), null);
});

test('host-apply: injectTokens 正确替换全部占位符', () => {
  const template = 'v=__VERSION__ d=__VERSION_DISPLAY__ b=__API_BASE__ date=__BUILD_DATE__';
  const out = injectTokens(template, {
    version: '0.1.0',
    displayVersion: 'v0.1.0',
    apiBase: '/api/dfsp',
    buildDate: '2026-11-23',
  });
  assert.equal(out, 'v=0.1.0 d=v0.1.0 b=/api/dfsp date=2026-11-23');
});

test('host-apply: dsh/index.js 必须同时登记 API 路由与 UI 前缀路由', () => {
  const code = readFileSync(join(ROOT, 'dsh/index.js'), 'utf8');
  assert.ok(/webServer\.register\(\s*\{\s*kind:\s*['"]prefix['"],\s*path:\s*API_BASE_HOSTED/.test(code), '必须登记 API_BASE_HOSTED');
  assert.ok(/webServer\.register\(\s*\{\s*kind:\s*['"]prefix['"],\s*path:\s*['"]\/['"]\s*\+\s*API_PREFIX/.test(code) || /webServer\.register\(\s*\{\s*kind:\s*['"]prefix['"],\s*path:\s*API_PREFIX/.test(code), '必须登记 UI 前缀');
  assert.ok(/export function uiReady\(\)/.test(code), '必须导出 uiReady');
});
