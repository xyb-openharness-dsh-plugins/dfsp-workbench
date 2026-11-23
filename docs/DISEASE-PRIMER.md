# 疾病概要 · 隆突性皮肤纤维肉瘤（Dermatofibrosarcoma Protuberans · DFSP）

> 本项目实例文件，由 `xyb-workbench-starter` 的 `templates/DISEASE-PRIMER.md` 复制并实例化。
> 规范：`docs/36-DISEASE-PRIMER.md`。四段结构齐备，不删段落，禁止主观判断与预测。

- 项目 / 品牌：小隆宝 FibroPal
- 病种：隆突性皮肤纤维肉瘤（Dermatofibrosarcoma Protuberans · DFSP）
- 分类地位：NCCN 软组织肉瘤独立指南 #48 / 国家卫健委罕见病目录 #22
- 最后更新：2026-11-23
- 数据文件：`prototypes/v0.1/primer-data.js`（`window.DISEASE_PRIMER`），同步镜像于 `public/primer-data.js`
- README 对应段：`## 疾病概要`

---

## 1 定义（`definition`）

隆突性皮肤纤维肉瘤（Dermatofibrosarcoma Protuberans，简称 DFSP）是一种起源于真皮层的低度至中度恶性浅表软组织肉瘤。在病理学组织学上表现为密集梭形细胞呈特征性车辐状（storiform）排列，微观下具有向周围皮下脂肪、筋膜甚至骨膜呈「触手样」或「指状」浸润生长的生物学行为。

分类口径以世界卫生组织（WHO）《软组织与骨肿瘤分类》（第 5 版，2020 年）为准，将其归入成纤维性 / 肌成纤维性肿瘤（低度恶性）。常见亚型包括经典普通型 DFSP（占大多数）、伴纤维肉瘤样变型（Fibrosarcomatous DFSP，FS-DFSP，占 10%–15%，核分裂象增多且血行转移风险增加）、色素型（Bednar 瘤）、黏液型、萎缩型、硬化型及巨细胞纤维母细胞瘤（GCF，主要见于婴幼儿与儿童，属幼年等同体）。

约 90% 以上病例存在特征性的染色体易位 t(17;22)(q22;q13.1) 或超数环状染色体，导致血小板衍生生长因子 B 链基因（*PDGFB*）与胶原 1A1 基因（*COL1A1*）融合形成 *COL1A1-PDGFB* 融合基因，持续自分泌激活 PDGF 受体-β（PDGFRB）信号通路。

好发部位多见于躯干（胸背部、腹壁占近半数）与四肢近端，头颈部占 10%–15%；多见于 20–50 岁中青年，男女发病比例接近。初起多为无痛性、缓慢生长的皮肤坚韧结节或红棕色斑块，极易被误诊为普通皮肤纤维瘤、瘢痕疙瘩、表皮样囊肿或血管瘤。

**来源**：WHO · WHO Classification of Tumours: Soft Tissue and Bone Tumours · 第 5 版（2020 年）· 未取得原件，据 NCCN DFSP V1.2024 与二次文献 · 页码待核；国家卫生健康委员会 · 中国罕见病诊疗指南（2019年版）· 未取得全文原件。

---

## 2 医学资料规范和指南情况（`evidence`）

| 机构 | 文件 | 版本 / 年份 | 原件 | 本台的用途 |
|---|---|---|---|---|
| NCCN | NCCN Clinical Practice Guidelines in Oncology: Dermatofibrosarcoma Protuberans (NCCN #48) | V1.2024（2024-01-05） | 未取得（官方指南页索引） | 手术切缘标准（广泛切除 2–3cm / Mohs）、伊马替尼新辅助/晚期使用、随访排期 |
| NCCN | NCCN Clinical Practice Guidelines in Oncology: Soft Tissue Sarcoma | V2.2024 | 未取得 | 软组织肉瘤全局分层、FS-DFSP 系统化疗考量、远处转移监测规范 |
| WHO | WHO Classification of Tumours: Soft Tissue and Bone Tumours | 第 5 版（2020） | 未取得（IARC 订阅源） | 肿瘤组织学分型命名（普通型、FS-DFSP、Bednar 瘤、GCF）、病理诊断口径 |
| 国家卫健委 | 第一批罕见病目录释义与诊疗指南（第 22 号：隆突性皮肤纤维肉瘤） | 2019 年版 | 未取得全文原件 | 中国罕见病编号归属、国内诊断流程与基本外科原则参考 |
| ESMO | ESMO Clinical Practice Guidelines: Soft Tissue and Visceral Sarcomas | 2021 年版（Ann Oncol） | 未取得（DOI 索引） | 欧洲肉瘤多学科团队（MDT）外科切缘与 TKI 适应证比对参考 |

- 本病种属于软组织肉瘤罕见分型，国内外均以单臂临床试验、大样本回顾性肉瘤协作组数据及专家共识为主要证据级，缺乏大规模双盲随机对照（RCT）试验。
- 未取得原件的文件，本台仅罗列文件存在事实与诊疗脉络，绝对不直接背书具体剂量或推断预后。
- DFSP 缺乏独立的 UICC/AJCC TNM 分期系统，临床均采用大小（<5cm vs ≥5cm）、筋膜浸润与组织学亚型（普通型 vs FS-DFSP）以及转移状态进行危险度分层。

**来源**：见上表逐行。

---

## 3 目前治疗全景概要（`landscape`）

按**病期 / 线序**分组，每组只列「指南列举过的手段类别」，不排序、不比优劣：

### 3.1 局限期 / 初发可切除病灶
- **广泛扩大切除术（Wide Local Excision, WLE）**：距肉眼可见边缘 2–3 cm 外侧组织学阴性切缘，深面必须包含深筋膜（Fascia）完整切除；解剖受限部位（如面部、颈部）在多学科评估后酌情缩小或辅以术中快速病理。
- **Mohs 显微描记手术（MMS）/ 慢 Mohs（Slow Mohs）**：通过 100% 外周与深部切缘的显微镜连续冰冻或石蜡切片，最大限度保留正常组织结构，指南明确推荐用于面颈部、肢端功能重要区。
- **再次广泛切除术（Re-excision）**：对于外院非计划性浅表切除（“剥除术”）导致切缘阳性（R1/R2）或切缘距离不足的病例，指南常规建议行再次扩大切除至达到阴性切缘。
- **辅助放射治疗（Adjuvant RT）**：当多次扩切后切缘仍为镜下阳性（R1）且无法进一步扩切、或重要器官功能受限时，指南列出术后辅助外照射放疗作为局部控制辅助手段。

### 3.2 局部晚期 / 初始不可切除或累及重要器官
- **靶向药物新辅助治疗（Neoadjuvant Imatinib）**：口服酪氨酸激酶抑制剂伊马替尼（Imatinib，400–800 mg/d），适用于 *COL1A1-PDGFB* 融合阳性、初始难以达到安全切缘或直接扩切将造成毁损性残疾的局晚期患者；指南列为缩瘤后争取根治性手术机会的手段。
- **根治性 / 姑息性放射治疗**：对手术与靶向均不耐受或无法耐受大面积缺损修复的局部广泛浸润患者，作为局部症状控制手段。

### 3.3 转移性 / 进展期 / 伴纤维肉瘤样变（FS-DFSP）
- **伊马替尼一线系统治疗（Systemic Imatinib）**：用于不可切除、复发或远处转移（最常见为肺血行转移）的患者；需先行 FISH 或 NGS 明确 *PDGFB* 易位/融合状态。
- **二线及后线多靶点 TKI 药物**：对于伊马替尼耐药或进展病例，文献与指南提及舒尼替尼（Sunitinib）、索拉非尼（Sorafenib）或帕唑帕尼（Pazopanib）等作为后续探索选项。
- **传统细胞毒化疗**：DFSP 总体对常规化疗不敏感；但在高侵袭性 FS-DFSP 发生广泛远处转移且 TKI 失效后，软组织肉瘤化疗方案（如蒽环类多柔比星、异环磷酰胺等）可作为二/三线考量。
- **转移灶局部处理**：对于孤立性肺转移灶，经 MDT 评估后可行胸外科局部切除或立体定向放疗（SBRT）。
- **临床试验（Clinical Trials）**：各版本指南均强调将符合条件的晚期或耐药患者推荐进入伦理批准的临床研究；截至 2026-11-23，国际登记试验有 44 项。

**这一段末尾必须有固定出口（原话照抄，不要改写）：**

> 以上是文献与指南里列出的手段，按病期与线序排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。

**来源**：NCCN · Dermatofibrosarcoma Protuberans · V1.2024 · 页码待核；ESMO · Soft Tissue Sarcomas · 2021 · 页码待核。

---

## 4 发展趋势（`trend`）

只写**已发生的事实**，每条都带日期或版本号，不含任何疗效断言、预测或未获批推断：

1. **2001-05**：美国 FDA 首次批准酪氨酸激酶抑制剂伊马替尼（Imatinib，格列卫）上市用于 CML；同年科学界首次发现其针对 DFSP 特征性 *COL1A1-PDGFB* 融合通路有抑制活性，开创该罕见肉瘤分子靶向时代。
2. **2006-02**：美国 FDA 正式批准伊马替尼用于不能切除、复发和/或转移的成年隆突性皮肤纤维肉瘤患者（批件号待核实）；欧洲药品管理局（EMA）随后批准同类适应证。
3. **2020**：WHO 发布《软组织与骨肿瘤分类》第 5 版，正式重申 DFSP 作为纤维母细胞/肌纤维母细胞肿瘤亚群的组织学界定，强化 FS-DFSP 比例界定（≥5%）与 *COL1A1-PDGFB* 分子诊断在鉴别诊断中的标准地位。
4. **2024-01-05**：NCCN 正式生效《Dermatofibrosarcoma Protuberans》V1.2024 独立专项临床指南（NCCN #48），确立外侧 2–3 cm 切缘与深面深筋膜完整切除的基准原则，并规范 MMS 与伊马替尼应用分流。
5. **2026-11-23**：经实测调用 ClinicalTrials.gov API v2 检索（检索式 `query.cond=dermatofibrosarcoma protuberans / dermatofibrosarcoma`），全球登记在册的 DFSP 相关临床试验共有 44 项（去重后）。阶段分布为：I 期 8 项、I/II 期 7 项、II 期 20 项、II/III 期 1 项、III 期 3 项、其他/NA 5 项。快照归档于 `research/dfsp/manifest.json` 与 `research/trials-snapshot.json`。
6. **国内监管审批事实**：国家药品监督管理局（NMPA）已批准甲磺酸伊马替尼片在国内上市；DFSP 适应证以国内说明书及 NMPA 官方公告为准（批件号未在本台核实，记录为事实状态）。
7. **指南更新动态**：截至 2026-11-23，NCCN 官方指南目录中 DFSP 专项指南仍保持 V1.2024 为现行版本；国内尚无独立成册的 CSCO DFSP 专属指南，诊疗规范遵循国家卫健委《罕见病诊疗指南》（2019版）及 CSCO 肉瘤诊疗指南对应章节。

**来源**：NCCN Guidelines Dermatofibrosarcoma Protuberans V1.2024；ClinicalTrials.gov API v2 实测快照（2026-11-23，`research/dfsp/manifest.json`）；WHO Soft Tissue and Bone Tumours（第 5 版，2020）；国家卫健委罕见病诊疗指南（2019）。

---

## 5 落地清单

- [x] `prototypes/v0.1/primer-data.js`（四段纯字面量数据结构，含固定出口原话与 44 项试验快照）
- [x] `public/primer-data.js`（与原型同步）
- [ ] `prototypes/v0.1/primer.css`（由 builder 引入并微调样式）
- [ ] `prototypes/v0.1/primer.js`（由 builder 挂载抽屉弹层）
- [ ] `index.html` 顶栏接入「?」帮助浮层
- [ ] `docs/DISEASE-PRIMER.md`（本文档）

---

## 6 验收（P1–P8）

| 编号 | 判据 | 状态 |
|---|---|---|
| P1 | 顶栏有可点「?」，aria-label 说明四段 | 待 builder 挂载 |
| P2 | 整页面板，四段齐全且顺序为 定义 → 指南 → 治疗全景 → 趋势 | 已由 primer-data.js 锁定 |
| P3 | 面板宽高 ≥ 视口 90% | 待 builder 样式验收 |
| P4 | 打开压一条 history，`history.back()` 收起 | 待 builder 交互验收 |
| P5 | 「返回」「关闭」两个独立入口 | 待 builder 交互验收 |
| P6 | 关闭后焦点回触发按钮、滚动位置不变 | 待 builder 交互验收 |
| P7 | Esc 只退一层 | 待 builder 键盘支持 |
| P8 | 四段齐全、每段有来源、趋势段无禁止词、末尾包含固定出口原话 | 已由本文档与 primer-data.js 严格对齐 |

---

## 7 本项目教训

1. **切缘的特殊立体性**：普通实体瘤多关注周边外侧切缘，而 DFSP 具有强烈的向下穿透皮下脂肪向肌筋膜浸润的倾向。切缘必须严格分为「外侧切缘（Lateral Margin）」与「深面深筋膜切缘（Fascia Margin）」，深筋膜未切除是早期局部复发的最主要高危因素。
2. **FS-DFSP 的分型陷阱**：纤维肉瘤样变型（FS-DFSP）转移率飙升至 10%–20%，极易血行转移至肺部，与经典普通型（转移率 <2%）在监测模式（单纯局部超声 vs 必须规律胸部 HRCT）上有本质差异，绝不可混为一谈。
3. **固定出口不可随意润色**：全景段末尾的出口句「以上是文献与指南里列出的手段，按病期与线序排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。」为门禁断言严格扫描点，不得增删任何标点或换词。
