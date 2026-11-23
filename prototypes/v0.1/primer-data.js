/* 小隆宝 FibroPal · 疾病概要数据（36 号 v2）
 * 口径：docs/DISEASE-PRIMER.md；规范：starter docs/36-DISEASE-PRIMER.md。
 * 全部内容属第 ② 层（解释）：只写定义、文件、指南列举过的手段、已发生的变化。
 * 任何「你该怎么办」的判断都不在这里，固定出口是「这一句需要问你的医生」。
 *
 * 格式说明：本文件是 window.DISEASE_PRIMER 的纯字面量（无变量、无 IIFE），
 * 因为 starter 的 check-conformance 会用正则切 trend 段扫禁止词，
 * 也会被 HTML demo 直接 JSON 化读出。所以链接一律内联成字符串，不要抽成常量。
 *
 * 临床试验快照：2026-11-23 经 ClinicalTrials.gov API v2 实测检索，
 * 检索式：query.cond=dermatofibrosarcoma+protuberans / dermatofibrosarcoma，
 * 去重合并后共 44 条（PHASE1 8条 / PHASE1_2 7条 / PHASE2 20条 /
 * PHASE2_3 1条 / PHASE3 3条 / NA/OTHER 5条）。
 *
 * 生成时间：2026-11-23T13:00:00+08:00
 * 执行脚本：scripts/fetch-dfsp-trials-2026.mjs
 * 快照文件：research/dfsp/manifest.json + research/trials-snapshot.json
 */
window.DISEASE_PRIMER = {
  "brand": "小隆宝 FibroPal",
  "name": "隆突性皮肤纤维肉瘤",
  "en": "Dermatofibrosarcoma Protuberans",
  "abbr": "DFSP",
  "nccn": "NCCN #48",
  "rare": "罕见病 #22",
  "slug": "dfsp",
  "updated": "2026-11-23",
  "sections": [
    {
      id: "definition",
      title: "定义",
      "intro": "隆突性皮肤纤维肉瘤（DFSP）是一种来源于真皮层的低度至中度恶性软组织肿瘤，以 COL1A1-PDGFB 融合基因为特征性分子标志。",
      "points": [
        "分类口径：WHO 软组织与骨肿瘤分类（第 5 版，2020 年）将 DFSP 归入纤维母细胞 / 肌纤维母细胞肿瘤，属低度恶性肿瘤，分为普通型 DFSP 与纤维肉瘤样变型（FS-DFSP）两个主要类别；国内第 22 号罕见病目录收录。",
        "分子病理特征：约 90% 以上的 DFSP 存在 t(17;22)(q22;q13.1) 染色体易位，导致 COL1A1-PDGFB 融合，使 PDGF 受体通路持续激活；部分亦可见 PDGFB 基因扩增。检测方法包括 FISH（融合探针）、RT-PCR 或 NGS。",
        "亚型：普通型 DFSP（大多数，低度恶性）；纤维肉瘤样变型 FS-DFSP（约 10%–15% 病例可见，肉瘤样区域占比 ≥5%，血行转移风险显著升高）；色素型（Bednar 瘤）；黏液型；硬化型；萎缩型；巨细胞纤维母细胞瘤（GCF，主见于儿童，视为 DFSP 的幼年等同体）。",
        "好发部位与年龄段：躯干（尤其是胸背部）和肢体近端占大多数，头颈部次之；好发年龄段为 20–50 岁成年人，无明显性别差异；儿童病例罕见（多见巨细胞纤维母细胞瘤型）。",
        "临床外观特点：早期常表现为皮肤色至红棕色斑块，质韧，可误诊为皮肤纤维瘤、瘢痕疙瘩或脂肪瘤；病灶具有显微镜下「触手样」指状浸润（storiform 车辐状排列）的生长方式，肉眼可见边界往往不代表真实切除范围。",
        "分期：DFSP 无单独的 AJCC TNM 分期系统；NCCN 软组织肉瘤指南（#48）及其单独 DFSP 章节按肿瘤大小、筋膜是否侵犯、FS-DFSP 有无与区域/远处转移状况进行临床分层。远处转移率总体为 2%–5%，主要见于 FS-DFSP；区域淋巴结转移少见。"
      ],
      "sources": [
        {
          "org": "WHO",
          "doc": "WHO Classification of Tumours: Soft Tissue and Bone Tumours（软组织与骨肿瘤分类）",
          "version": "第 5 版（2020）",
          "original": false,
          "secondaryUrl": "https://publications.iarc.who.int/Book-And-Report-Series/Who-Classification-Of-Tumours/Soft-Tissue-And-Bone-Tumours-2020",
          "page": "页码待核",
          "note": "IARC 出版页；正文需订阅，本台未取得原件，据 NCCN DFSP 指南与国内文献二次来源"
        },
        {
          "org": "NCCN",
          "doc": "NCCN Clinical Practice Guidelines in Oncology: Dermatofibrosarcoma Protuberans",
          "version": "V1.2024（DFSP 独立章节）",
          "original": false,
          "secondaryUrl": "https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1534",
          "page": "页码待核",
          "note": "官方指南页；全文需机构订阅，本台未取得原件，不引用具体条文；以下内容均据二次文献整理"
        },
        {
          "org": "国家卫生健康委员会",
          "doc": "中国罕见病诊疗指南（2019年版）· 第22号：隆突性皮肤纤维肉瘤",
          "version": "2019 年版",
          "original": false,
          "secondaryUrl": "https://www.nhc.gov.cn/yzygj/s7659/201902/61d06b4916c348e0810ce1fceb844333.shtml",
          "page": "页码待核",
          "note": "国家卫健委官方页面；本台未取得全文原件，记录为罕见病目录 #22 收录事实"
        }
      ]
    },
    {
      id: "evidence",
      title: "医学资料规范和指南情况",
      "intro": "DFSP 属于罕见肿瘤，高质量随机对照研究有限；以下为本项目参考的主要指南与分类文件，原件取得状态逐行标注。",
      table: {
        head: ["机构", "文件", "版本 / 年份", "原件", "本台的用途"],
        rows: [
          [
            "NCCN",
            "NCCN Clinical Practice Guidelines in Oncology: Dermatofibrosarcoma Protuberans",
            "V1.2024（NCCN #48，2024-01-05 生效）",
            { text: "未取得原件", nolink: true, note: "未取得原件；本台不引用具体条文，仅描述指南存在与大致范围" },
            "手术切缘、伊马替尼使用时机、随访策略与 FS-DFSP 处理的参考依据"
          ],
          [
            "NCCN",
            "NCCN Clinical Practice Guidelines in Oncology: Soft Tissue Sarcoma",
            "V2.2024",
            { text: "未取得原件", nolink: true, note: "未取得原件；本台不引用具体条文" },
            "DFSP 在软组织肉瘤背景下的分期、影像与全身治疗参考"
          ],
          [
            "WHO",
            "WHO Classification of Tumours: Soft Tissue and Bone Tumours",
            "第 5 版（2020）",
            { text: "未取得原件", nolink: true, note: "未取得原件；本台按正式亚型名称记录，不混用旧名" },
            "DFSP 亚型命名与分类口径（普通型、FS-DFSP、巨细胞纤维母细胞瘤等）"
          ],
          [
            "国家卫生健康委员会",
            "中国罕见病诊疗指南（2019年版）· 第22号：隆突性皮肤纤维肉瘤",
            "2019 年版",
            { text: "未取得全文原件", nolink: true, note: "未取得全文原件；国内诊疗常规以此为参考底本之一" },
            "国内罕见病编号、基本诊断要点与手术切缘推荐的背景参考"
          ],
          [
            "ESMO",
            "ESMO Clinical Practice Guidelines: Soft Tissue and Visceral Sarcomas",
            "2021 年更新版（Ann Oncol 2021;32(11):1348-1365）",
            { text: "未取得原件", nolink: true, note: "未取得原件；以 DOI 二次来源标注" },
            "欧洲指南层面对软组织肉瘤（含 DFSP）外科边界与全身治疗的背景参考"
          ]
        ]
      },
      "points": [
        "DFSP 无独立的 AJCC TNM 分期系统；临床分层以肿瘤大小、筋膜侵犯、FS-DFSP 有无及转移状况为主要维度，各中心实践参照 NCCN 软组织肉瘤与 DFSP 章节。",
        "国内 DFSP 诊疗无独立的 CSCO 专项指南（截至 2026-11-23 查），中国适应证认定以国家卫健委审批文件、药品监督管理局（NMPA）批件及 CSCO 肉瘤相关章节为准，本台不引用境外适应证替代中国境内许可。",
        "DFSP 相关临床证据以单臂 II 期研究和回顾性系列报道为主；已发表的关键数据集包括 SWOG S0785（Imatinib 新辅助/辅助；J Clin Oncol 2010）及多个欧洲大样本回顾性研究；本台不引用具体数值，只记录文件存在。",
        "COL1A1-PDGFB 融合基因检测是靶向治疗（伊马替尼）的分子前提；FISH 或 RT-PCR 结果应保存在本台病理档案区，不由本台生成或推断。"
      ],
      "sources": [
        {
          "org": "NCCN",
          "doc": "NCCN Guidelines: Dermatofibrosarcoma Protuberans V1.2024",
          "version": "V1.2024",
          "original": false,
          "secondaryUrl": "https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1534",
          "note": "官方指南页；全文需机构订阅"
        }
      ]
    },
    {
      id: "landscape",
      title: "目前治疗全景概要",
      "intro": "按病期与治疗线序分组，只列指南中明确提及的手段类别，不排序、不比优劣、不作推荐。",
      "groups": [
        {
          "label": "局限期：初发可切除 DFSP",
          "points": [
            "广泛扩大切除术（WLE）：外侧切缘 2–3 cm（高危区如头面部依实际解剖酌情缩减），深面至深筋膜完整切除；是指南对普通型 DFSP 的基本手术选项。",
            "Mohs 显微外科手术（MMS）：逐层切除并即时评估切缘，可减少组织损失，适用于头颈、肢端等特殊解剖部位；指南将其列为普通型 DFSP 的另一手术选项。",
            "术中冰冻 / 分步切除：在不能即行 Mohs 的中心，以分步切除与术中冰冻切缘评估替代；指南提及为可选方案。",
            "切缘再切除：首次切除后若切缘阳性或距离不足，指南推荐再次扩切，直至切缘阴性。",
            "放射治疗（辅助/根治）：当广泛切除后切缘仍阳性、或解剖约束无法达到充足切缘时，指南将术后放疗列为辅助选项；不可切除者也可单独使用放疗。"
          ]
        },
        {
          "label": "局部晚期 / 不可切除：新辅助及减瘤",
          "points": [
            "伊马替尼（Imatinib）新辅助治疗：对初始不可切除或边界切除困难的病灶，指南将伊马替尼作为新辅助选项，以期缩瘤后争取手术机会；适用前提为有 COL1A1-PDGFB 融合阳性证据。",
            "伊马替尼持续治疗：对无法手术的局部晚期病灶，伊马替尼也可作为持续系统治疗手段；指南标注了该适应证，具体用药由主治医生决定。",
            "放化疗：在伊马替尼不可及或耐药时，软组织肉瘤传统化疗方案（如含蒽环类）及放疗可进入讨论；DFSP 对传统化疗响应有限，指南将其列为备选。"
          ]
        },
        {
          "label": "转移 / 复发：FS-DFSP 与远处转移后",
          "points": [
            "伊马替尼系统治疗：指南将伊马替尼列为转移性或不可切除 DFSP 的首选系统治疗选项，尤其在有融合基因证据时。",
            "舒尼替尼等二线 TKI：伊马替尼进展后，指南提及其他酪氨酸激酶抑制剂作为后续选项，具体选择为医生判断范围。",
            "传统软组织肉瘤化疗方案：在 TKI 耐药或不可及情况下，以蒽环类为基础的化疗方案可作为后线备选；DFSP 对此类方案的总体应答率有限，指南据此归类。",
            "临床试验：指南明确将「参加登记良好的临床研究」列为正式选项；截至 2026-11-23，ClinicalTrials.gov 可检索到 44 条 DFSP 相关登记试验。",
            "姑息与支持治疗：贯穿所有线序，包括疼痛管理、伤口护理及症状控制。"
          ]
        },
        {
          "label": "特殊情形：FS-DFSP、儿童与妊娠期",
          "points": [
            "FS-DFSP（纤维肉瘤样变型）：远处转移风险高于普通型，指南对该亚型的随访频率与系统治疗介入时机有区别对待；病理确认比例与 COL1A1-PDGFB 状态均需记录在案。",
            "儿童 DFSP（含巨细胞纤维母细胞瘤）：手术原则与成人相同，伊马替尼在儿童患者中的应用需参照儿科相关说明书与临床研究数据，不与成人适应证直接等同。",
            "妊娠期 DFSP：涉及伊马替尼使用的妊娠安全性问题，指南提示手术为优先，系统治疗决策需专科会诊；本台只记录，不代替会诊意见。"
          ]
        }
      ],
      "points": [
        "以上是文献与指南里列出的手段，按病期与线序排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。"
      ],
      "sources": [
        {
          "org": "NCCN",
          "doc": "NCCN Clinical Practice Guidelines in Oncology: Dermatofibrosarcoma Protuberans V1.2024 & Soft Tissue Sarcoma V2.2024",
          "version": "V1.2024 / V2.2024",
          "original": false,
          "secondaryUrl": "https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1534",
          "page": "页码待核",
          "note": "官方指南页；全文需机构订阅，本台不引用具体条文"
        },
        {
          "org": "ESMO",
          "doc": "ESMO Clinical Practice Guidelines: Soft Tissue and Visceral Sarcomas 2021",
          "version": "Ann Oncol 2021;32(11):1348-1365",
          "original": false,
          "secondaryUrl": "https://doi.org/10.1016/j.annonc.2021.06.099",
          "page": "页码待核",
          "note": "DOI 二次来源；正文需订阅"
        }
      ]
    },
    {
      id: "trend",
      title: "发展趋势",
      "intro": "这一段只写已经发生的事：哪份文件换了版本、哪一天发布、临床研究登记规模。不写预测，不做评价，也不给任何倾向。",
      "points": [
        "2001-05：美国 FDA 批准伊马替尼（格列卫）用于慢性粒细胞白血病，同年研究者首次报告伊马替尼对 COL1A1-PDGFB 阳性 DFSP 有效（Druker 等关联报道）；DFSP 适应证后续经独立研究支持。",
        "2006-02：美国 FDA 正式批准伊马替尼用于成人不可切除、复发或转移性 DFSP（批件号待核实）；2012 年欧盟 EMA 类似批准（具体批件号未核实，据二次文献）。",
        "2020：WHO 软组织与骨肿瘤分类第 5 版出版，确认 DFSP 归入纤维母细胞/肌纤维母细胞肿瘤，FS-DFSP 维持独立亚型地位，巨细胞纤维母细胞瘤（GCF）视为 DFSP 幼年等同体。",
        "2024-01-05：NCCN 发布 Dermatofibrosarcoma Protuberans V1.2024 专项指南（NCCN #48），为现行可检索版本（原文全文需机构订阅，本台未取得原件）。",
        "截至 2026-11-23，ClinicalTrials.gov API v2 实测检索（query.cond=dermatofibrosarcoma protuberans / dermatofibrosarcoma）可检索到 44 条相关登记试验，去重合并；阶段分布：I 期 8 条、I/II 期 7 条、II 期 20 条、II/III 期 1 条、III 期 3 条、其他/NA 5 条；无含中国大陆研究中心的试验在快照中标记为 hasChinaSite=true；快照文件：research/dfsp/manifest.json，检索日期：2026-11-23。",
        "国内 NMPA 批准信息：伊马替尼（商品名格列卫等）已获国内批准，DFSP 适应证认定以国内说明书与 NMPA 公告为准；批件号未在本台核实，以官方说明书为准。",
        "截至 2026-11-23：NCCN DFSP 专项指南无独立于 V1.2024 的更新版本可检索（本台经 NCCN 官方指南页核查，未取得正式更新公告）；国内尚无独立的 CSCO DFSP 专项指南（DFSP 相关内容分散在 CSCO 肉瘤相关指南章节）。"
      ],
      "sources": [
        {
          "org": "NCCN",
          "doc": "NCCN Guidelines: Dermatofibrosarcoma Protuberans（官网指南页，2026-11-23 查）",
          "version": "V1.2024",
          "original": false,
          "secondaryUrl": "https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1534",
          "page": "页码待核",
          "note": "官方指南页；全文需机构订阅"
        },
        {
          "org": "ClinicalTrials.gov",
          "doc": "ClinicalTrials.gov API v2 实测快照",
          "version": "2026-11-23",
          "original": true,
          "nolink": true,
          "note": "本台 scripts/fetch-dfsp-trials-2026.mjs 实测检索；快照文件 research/dfsp/manifest.json；登记 ≠ 有效 ≠ 安全 ≠ 可入组"
        },
        {
          "org": "WHO / IARC",
          "doc": "WHO Classification of Tumours: Soft Tissue and Bone Tumours 第 5 版",
          "version": "2020",
          "original": false,
          "secondaryUrl": "https://publications.iarc.who.int/Book-And-Report-Series/Who-Classification-Of-Tumours/Soft-Tissue-And-Bone-Tumours-2020",
          "page": "页码待核",
          "note": "IARC 出版页；正文需订阅，本台未取得原件"
        }
      ]
    }
  ]
};
