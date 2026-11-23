# 变更记录

只增不删；每条写清"改了什么 + 为什么 + 用户可见结果"。版本号与 VERSION、package.json 三处必须一致。

## 0.1.2 — 2026-11-23

- fix(client): 修复 `host?.desktopWorkbenches` 直接挂载服务方法导致的「AI 对话」按钮永久禁用与右侧空白面板常驻问题；
- fix(parity): 使用 `dsh/readmodels.js` 重新生成同源 `demo-data.js` 并修复 CSS 类名与 390px 窄屏溢出，彻底消除 `/api/bootstrap` `undefined`/`TypeError`；
- feat(ui,dsh): 扩展 `addRecord` 全类型 SQLite 落库，升级 `.subnav`、32 号三层整页视图 `createPageView`（13/13）、194px 3D `.flip-card` 背面走势、一图秀 `.rail` 4 项上限回弹、44 条临床快照检索、MinerU 六部件与 AI 复诊草稿桥 `dfsp:agent-draft`。

## 0.1.1 — 2026-11-23

- fix(dsh): 补齐 webServer.register UI 前缀路由 (`/dfsp`) 与 uiReady 导出，修复 DSH Desktop 业务区白屏/空页面问题；
- fix(api): 增强 /api/dfsp/root 及健康检查路由容错。

## 0.1.0 — 2026-11-23

- 由社区脚手架 dsh-wb-cli@1.10.0-rc.64 (8ba3063+dirty) 初始化，仅有注册骨架与健康接口，无业务功能。
