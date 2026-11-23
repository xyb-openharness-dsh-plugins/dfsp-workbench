#!/usr/bin/env node
/**
 * 截图墙生成器（小隆宝 FibroPal · 隆突性皮肤纤维肉瘤工作台 · docs/shots/v0.1/*.png）。
 * 启动本地临时静态服务，使用 headless Chrome 捕获 8 张 1280×860 @2x 高清真机渲染截图。
 */
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'docs', 'shots', 'v0.1');
const PORT = 0;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
};

function serve() {
  return new Promise((res) => {
    const server = createServer(async (req, rsp) => {
      const p = decodeURIComponent((req.url || '/').split('?')[0]);
      if (p === '/favicon.ico') { rsp.writeHead(204).end(); return; }
      const file = join(ROOT, normalize(p).replace(/^([/\\])+/, ''));
      if (!file.startsWith(ROOT)) { rsp.writeHead(403).end(); return; }
      try {
        const body = await readFile(file);
        rsp.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' }).end(body);
      } catch { rsp.writeHead(404).end('not found'); }
    });
    server.listen(PORT, '127.0.0.1', () => res(server));
  });
}

function findChrome() {
  return [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ].filter(Boolean).find((p) => existsSync(p)) || null;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const chrome = findChrome();
  if (!chrome) { console.error('找不到 Chrome'); process.exit(2); }
  let puppeteer;
  try {
    puppeteer = createRequire('/Users/qinxiaoqiang/.workbuddy/binaries/node/workspace/')('puppeteer-core');
  } catch {
    puppeteer = createRequire(import.meta.url)('puppeteer-core');
  }

  await mkdir(OUT_DIR, { recursive: true });
  const server = await serve();
  const actualPort = server.address().port;
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 860, deviceScaleFactor: 2 });
    await page.goto(`http://127.0.0.1:${actualPort}/prototypes/v0.2/index.html`, { waitUntil: 'networkidle0' });
    await wait(350);

    const shot = async (name) => {
      const target = join(OUT_DIR, name);
      await page.screenshot({ path: target, fullPage: false });
      console.log('✓ 截图已保存：docs/shots/v0.1/' + name);
    };

    /* 1. 档案 A 看板（陆宏伟） */
    await page.evaluate(() => {
      const app = window.DFSP_APP;
      if (app) {
        app.state.profileId = 'p-1';
        app.state.page = 'dash';
        app.state.flipped = {};
        app.render();
      }
    });
    await wait(250);
    await shot('01-dashboard-A.png');

    /* 2. 4 组 8 项 194px 定高 3D 翻转指标卡 */
    await page.evaluate(() => {
      const app = window.DFSP_APP;
      if (app) {
        app.state.profileId = 'p-1';
        app.state.page = 'dash';
        app.state.flipped['LATERAL_MARGIN_MM'] = true;
        app.state.flipped['LOCAL_DISTRESS'] = true;
        app.render();
      }
    });
    await wait(550);
    await shot('02-labs-cards-A.png');

    /* 3. 档案 B 14 个月长周期病情一图秀（许雅婷） */
    await page.evaluate(() => {
      const app = window.DFSP_APP;
      if (app) {
        app.state.profileId = 'p-2';
        app.state.page = 'chart';
        app.state.showTreatmentLane = true;
        app.render();
      }
    });
    await wait(650);
    await shot('03-onechart-B.png');

    /* 4. 手术与深筋膜切缘留痕记录 */
    await page.evaluate(() => {
      const app = window.DFSP_APP;
      if (app) {
        app.state.profileId = 'p-1';
        app.state.page = 'margin';
        app.render();
      }
    });
    await wait(250);
    await shot('04-treatment-surgery-A.png');

    /* 5. 伊马替尼靶向治疗与毒性监测 */
    await page.evaluate(() => {
      const app = window.DFSP_APP;
      if (app) {
        app.state.profileId = 'p-2';
        app.state.page = 'target';
        app.render();
      }
    });
    await wait(250);
    await shot('05-treatment-targeted-B.png');

    /* 6. 临床试验四段检索与匹配（44 条快照） */
    await page.evaluate(() => {
      const app = window.DFSP_APP;
      if (app) {
        app.state.profileId = 'p-2';
        app.state.page = 'trials';
        app.render();
      }
    });
    await wait(250);
    await shot('06-clinical-trials.png');

    /* 7. 复诊一页纸脱敏导出 */
    await page.evaluate(() => {
      const app = window.DFSP_APP;
      if (app) {
        app.state.profileId = 'p-1';
        app.state.page = 'export';
        app.render();
      }
    });
    await wait(250);
    await shot('07-visits-export-A.png');

    /* 8. 疾病概要（顶栏 ? 入口） */
    await page.evaluate(() => {
      const btn = document.querySelector('[data-action="primer"]') || document.querySelector('[data-action="open-primer"]') || [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === '?');
      if (btn) btn.click();
    });
    await wait(450);
    await shot('08-disease-primer.png');

    console.log('\n✓ 8 张高清截图已生成并落盘至 docs/shots/v0.1/');
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => { console.error('Capture shots fatal:', err); process.exit(1); });
