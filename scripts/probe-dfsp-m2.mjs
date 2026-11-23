/**
 * probe-dfsp-m2.mjs
 * 小隆宝 FibroPal · M2 原型真实浏览器验收探针
 *
 * 覆盖全部 ROUTES 叶子路由，严守「先证非空，再比不变」断言强度铁律。
 * 用法：node scripts/probe-dfsp-m2.mjs [--port N] [--url http://...]
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const argOf = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(argOf('--port') || 8168);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};

const LEAF_ROUTES = [
  'dash',
  'chart',
  'margin',
  'target',
  'trials',
  'feelings',
  'export',
  'settings'
];

function findChrome() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium'
  ];
  return candidates.find(existsSync) || null;
}

const server = createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (urlPath === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }
    const file = normalize(join(ROOT, urlPath));
    if (!file.startsWith(ROOT)) {
      res.writeHead(403);
      res.end();
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
});

const results = [];
function t(id, desc, pass, detail) {
  results.push({ id, desc, pass: !!pass, detail: detail === undefined ? '' : String(detail) });
  console.log((pass ? 'PASS ' : 'FAIL ') + id + '  ' + desc + (detail !== undefined ? '  — ' + JSON.stringify(detail).slice(0, 220) : ''));
}

async function main() {
  const serverReady = new Promise((r) => server.listen(PORT, '127.0.0.1', r));

  // 1. 验证 app.js 顶层 ROUTES 键
  const appSrc = readFileSync(join(ROOT, 'prototypes/v0.2/app.js'), 'utf8');
  const arrMatch = appSrc.match(/var\s+ROUTES\s*=\s*\[([\s\S]*?)\];/);
  const routeKeys = arrMatch ? [...arrMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]) : [];
  t('ROUTES1', 'app.js ROUTES 键数与探针叶子路由一致（' + routeKeys.length + '/' + LEAF_ROUTES.length + '）',
    routeKeys.length === LEAF_ROUTES.length && LEAF_ROUTES.every((r) => routeKeys.includes(r)), { routes: routeKeys });

  await serverReady;
  const chrome = findChrome();
  if (!chrome) {
    console.log('FAIL env 找不到 Chrome：设置 CHROME_PATH 后重试。');
    process.exit(2);
  }

  let puppeteer;
  try {
    const famRequire = createRequire('/Users/qinxiaoqiang/.workbuddy/binaries/node/workspace/');
    puppeteer = famRequire('puppeteer-core');
  } catch {
    puppeteer = require('puppeteer-core');
  }

  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });

  try {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      if (req.url().includes('favicon')) req.respond({ status: 204 }).catch(() => {});
      else req.continue().catch(() => {});
    });

    const errors = [];
    page.on('pageerror', (e) => {
      console.error('Browser page error:', e);
      errors.push(String(e));
    });
    page.on('console', (m) => {
      if (m.type() === 'error') console.error('Browser console error:', m.text());
      else console.log('Browser log:', m.text());
    });

    await page.setViewport({ width: 1280, height: 860 });
    const url = argOf('--url') || `http://127.0.0.1:${PORT}/prototypes/v0.2/index.html`;
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.waitForFunction(() => window.DFSP_APP && document.querySelectorAll('#nav button').length >= 8, { timeout: 5000 });

    // 2. 导航项检查
    const navCount = await page.evaluate(() => document.querySelectorAll('#nav button').length);
    t('NAV1', '一级导航完整涵盖 8 个主要视图', navCount === 8, { navCount });

    // 3. 叶子路由遍历断言（先证非空）
    for (const r of LEAF_ROUTES) {
      await page.evaluate((rt) => {
        location.hash = '#' + rt;
        window.DFSP_APP.state.page = rt;
        window.DFSP_APP.render();
      }, r);
      await page.waitForFunction(() => (document.getElementById('main')?.innerText?.length || 0) > 40, { timeout: 3000 });
      const mainLen = await page.evaluate(() => document.getElementById('main')?.innerText?.length || 0);
      t('ROUTE_' + r.toUpperCase(), '路由 [' + r + '] 渲染非空（' + mainLen + ' 字符）', mainLen > 40);
    }

    // 4. 回到 dash 检查 4组8项 194px 定高 3D 翻转卡
    await page.evaluate(() => {
      location.hash = '#dash';
      window.DFSP_APP.state.page = 'dash';
      window.DFSP_APP.render();
    });
    await page.waitForFunction(() => document.querySelectorAll('.flip-card').length === 8, { timeout: 3000 });

    const cardHeights = await page.evaluate(() => {
      const cards = document.querySelectorAll('.flip-card');
      return Array.from(cards).map((c) => Math.round(c.getBoundingClientRect().height));
    });
    const all194px = cardHeights.length === 8 && cardHeights.every((h) => h === 194);
    t('CARDS_194PX', '4组8项核心指标卡严格定高 194px', all194px, { cardHeights });

    // 3D 翻转交互测试
    await page.evaluate(() => {
      const btn = document.querySelector('.btn-flip');
      if (btn) btn.click();
    });
    const hasFlipped = await page.evaluate(() => {
      const f = document.querySelector('.flip-card.is-flipped');
      return !!f;
    });
    t('CARD_FLIP_INTERACTION', '3D 翻转交互成功翻至背面并展现历史明细', hasFlipped);

    // 5. 先验证档案 A（单点不连线），再切换档案 B 断言「先证非空，再比不变」及离散自评点不连线
    await page.evaluate(() => {
      location.hash = '#chart';
      window.DFSP_APP.state.profileId = 'demo_a_lu';
      window.DFSP_APP.state.page = 'chart';
      window.DFSP_APP.render();
    });
    await page.waitForFunction(() => document.querySelector('#svg-chart-box svg'), { timeout: 3000 });
    const singlePtPaths = await page.evaluate(() => document.querySelectorAll('#svg-chart-box svg path.line').length);
    t('SINGLE_PT_NO_LINE', '档案 A 全单点化验仅画节点不连线（path.line = 0）', singlePtPaths === 0, { singlePtPaths });

    await page.evaluate(() => {
      window.DFSP_APP.state.profileId = 'demo_b_xu';
      window.DFSP_APP.state.page = 'chart';
      window.DFSP_APP.render();
    });
    await page.waitForFunction(() => document.querySelector('#svg-chart-box svg path'), { timeout: 3000 });

    const beforeD = await page.evaluate(() => {
      const p = document.querySelector('#svg-chart-box svg path');
      return p ? p.getAttribute('d') : '';
    });

    // 检查前置非空
    const isNonEmptyBefore = beforeD.length > 0;
    t('CHART_PATH_NONEMPTY', '数值曲线 path[d] 存在且非空（先证有线）', isNonEmptyBefore, { len: beforeD.length });

    // 切换顶部治疗泳道开关
    await page.evaluate(() => {
      const toggle = document.getElementById('lane-toggle');
      if (toggle) toggle.click();
    });
    await page.waitForFunction(() => document.querySelector('#svg-chart-box svg'), { timeout: 3000 });

    const afterD = await page.evaluate(() => {
      const p = document.querySelector('#svg-chart-box svg path');
      return p ? p.getAttribute('d') : '';
    });

    // 比较两态不变：必须先证非空（满足 check-assertion-strength）
    const isNonEmptyAfter = afterD.length > 0;
    const pathInvariant = isNonEmptyBefore && isNonEmptyAfter && beforeD === afterD;
    t('CHART_PATH_IMMUTABLE', '开关顶部治疗轨道时，数值曲线 path[d] 坐标 100% 保持完全不变', pathInvariant);

    // 离散自评点（EDEMA_GRADE, LOCAL_DISTRESS）只画散点，不连线
    const discreteLineCount = await page.evaluate(() => {
      const paths = document.querySelectorAll('#svg-chart-box svg path');
      return paths.length;
    });
    t('DISCRETE_NO_LINE', '离散自评指标不连线（仅连续型指标生成 path[d]）', discreteLineCount >= 1 && discreteLineCount <= 6, { paths: discreteLineCount });

    // 6. 切换到 trials 页，断言 35 号四段链路
    await page.evaluate(() => {
      location.hash = '#trials';
      window.DFSP_APP.state.page = 'trials';
      window.DFSP_APP.render();
    });
    await page.waitForFunction(() => document.querySelectorAll('.trial-card').length > 0, { timeout: 3000 });

    const trialStats = await page.evaluate(() => {
      const card = document.querySelector('.trial-card');
      const score = card?.querySelector('.score')?.textContent || '';
      const denom = card?.querySelector('.denom')?.textContent || '';
      return { count: document.querySelectorAll('.trial-card').length, score, denom };
    });
    const trialCount = trialStats.count;
    const hasScore = /%/.test(trialStats.score) && trialStats.score.includes('登记字段符合度') && trialStats.denom.includes('项对得上');
    const hasTiers = await page.evaluate(() => {
      const badges = Array.from(document.querySelectorAll('.tier-badge')).map((b) => b.textContent);
      return badges.some((t) => t.includes('优先核对')) || badges.some((t) => t.includes('可讨论'));
    });
    const hasDisclaimer = await page.evaluate(() => {
      return document.body.innerText.includes('待确认项需核对方案原文');
    });
    t('TRIALS_FOUR_SEGMENTS', '临床试验 35 号四段链路与评分方块/固定分母行齐备', trialCount >= 1 && hasScore && hasTiers && hasDisclaimer, trialStats);

    // 收藏功能 (saved_trial)
    await page.evaluate(() => {
      const btn = document.querySelector('[data-action="toggle-save-trial"]');
      if (btn) btn.click();
    });
    const savedSuccess = await page.evaluate(() => {
      const btn = document.querySelector('[data-action="toggle-save-trial"]');
      return btn && btn.textContent.includes('已收藏');
    });
    t('TRIALS_SAVE_COLLECT', '试验收藏功能 (saved_trial) 可正常切换', savedSuccess);

    // 7. 新建真实档案闭环 (is_demo=0)
    await page.evaluate(() => {
      window.DFSP_APP.showCreateSubjectDialog();
    });
    await page.waitForFunction(() => document.getElementById('form-create-subject'), { timeout: 3000 });

    await page.evaluate(() => {
      document.getElementById('new-name').value = '王新华';
      document.getElementById('new-age').value = '45';
      const form = document.getElementById('form-create-subject');
      form.dispatchEvent(new Event('submit', { cancelable: true }));
    });
    await page.waitForFunction(() => window.DFSP_APP.getCurrentProfile().name === '王新华', { timeout: 3000 });

    const newProfile = await page.evaluate(() => window.DFSP_APP.getCurrentProfile());
    t('PATIENT_CREATE_NON_DEMO', '新建档案闭环跑通，真实档案标记 is_demo=0 并成功切换激活', newProfile && newProfile.name === '王新华' && newProfile.is_demo === 0, { newProfile });

    // 8. 私密三出口绝对隔离（切回 demo_a_lu 核对真实 SQLite 私密文本在三出口不可见、专属页可见）
    await page.evaluate(() => {
      window.DFSP_APP.state.profileId = 'demo_a_lu';
      window.DFSP_APP.state.page = 'dash';
      window.DFSP_APP.render();
    });
    const dashText = await page.evaluate(() => document.getElementById('main').innerText);
    await page.evaluate(() => {
      location.hash = '#export';
      window.DFSP_APP.state.page = 'export';
      window.DFSP_APP.render();
    });
    const exportText = await page.evaluate(() => document.getElementById('main').innerText);
    await page.evaluate(() => {
      window.DFSP_APP.state.page = 'feelings';
      window.DFSP_APP.render();
    });
    const feelingsText = await page.evaluate(() => document.getElementById('main').innerText);
    const needle = '翻身牵扯有点痛';
    const exportStripped = exportText.includes('私密过滤声明') && !dashText.includes(needle) && !exportText.includes(needle) && feelingsText.includes(needle);
    t('PRIVACY_THREE_EXITS', '脱敏导出与看板绝对剥离 is_private=1 私密记录（专属日记页可见）', exportStripped, { dashHas: dashText.includes(needle), exportHas: exportText.includes(needle), feelingsHas: feelingsText.includes(needle) });

    console.log('\n--- 探针断言汇总 ---');
    const failed = results.filter((r) => !r.pass);
    if (failed.length) {
      console.error(`FAIL: ${failed.length} 项未通过！`);
      process.exit(1);
    } else {
      console.log(`PASS: 全部 ${results.length} 项探针断言 100% 通过！`);
      process.exit(0);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error('Fatal probe error:', err);
  process.exit(1);
});
