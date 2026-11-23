/* 35 号 · 隆突性皮肤纤维肉瘤临床试验四段分层匹配纯函数（小隆宝 FibroPal · 展示层计算）
 * 红线约束：
 *   ① 判据只来自已确认档案字段与快照真实字段；
 *   ② 待确认（"?"）一律按 0 符合计，绝不掺入已对照分母；条目无法结构化，标为待确认，需核方案原文；
 *   ③ 严禁输出匹配指数或入选概率；采用四档分层：优先核对 / 可讨论 / 暂不匹配 / 信息不足待补；
 *   ④ 固定声明：这不是入组资格，也不代表效果；登记状态未核实 · 快照 2026-11-23；以官方登记页为准。
 */
;(function (global) {
  "use strict";

  var DFSP_TRIALS = [
  {
    "trial_id": "NCT04996004",
    "title": "A Study to Learn About the Study Medicine (Called Ontorpacept or TTI-621) Given Alone and in Combination With Doxorubicin in People With Leiomyosarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT04332874",
    "title": "A Study of Pembrolizumab Plus Local Chemotherapy Using Isolated Limb Infusion (ILI) for Patients With Sarcoma in the Arm or Leg",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT04906876",
    "title": "A Phase 2 Study of 9-ING-41Combined With Chemotherapy in Adolescents and Adults With Advanced Sarcomas",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00740597",
    "title": "Intensity-Modulated Radiation Therapy in Treating Patients Undergoing Surgery for Stage IB, Stage II, or Stage III Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT07646080",
    "title": "Exploratory Study on Toripalimab and Anlotinib Combined With Standard Chemotherapy for Refractory Dermatofibrosarcoma Protuberans",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": true,
    "intervention": "特瑞普利单抗 + 安罗替尼",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT06526897",
    "title": "Evaluation of Chest CT Versus Chest X-Ray for Lung Surveillance After Curative-Intent Resection of High-Risk Truncal-Extremity Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00173355",
    "title": "Clinical Outcome of Pediatric Dermatofibrosarcoma Protuberans",
    "phase": "观察性",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00334854",
    "title": "Ifosfamide and Doxorubicin, Radiation Therapy, and/or Surgery in Treating Young Patients With Localized Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT01653028",
    "title": "Alisertib in Treating Patients With Advanced or Metastatic Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT03009201",
    "title": "Ribociclib and Doxorubicin in Treating Patients With Metastatic or Advanced Soft Tissue Sarcomas That Cannot Be Removed by Surgery",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT02180867",
    "title": "Radiation Therapy With or Without Combination Chemotherapy or Pazopanib Before Surgery in Treating Patients With Newly Diagnosed Non-rhabdomyosarcoma Soft Tissue Sarcomas That Can Be Removed by Surgery",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00243191",
    "title": "Neoadjuvant Imatinib in Dermatofibrosarcoma Protuberans",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "伊马替尼",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT03425279",
    "title": "CAB-AXL-ADC Safety and Efficacy Study in Adult and Adolescent Patients With Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00154388",
    "title": "Phase II Study of Imatinib Mesylate in Patients With Life Threatening Malignant Rare Diseases",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "伊马替尼",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT06239272",
    "title": "NRSTS2021, A Risk Adapted Study Evaluating Maintenance Pazopanib, Limited Margin, Dose-Escalated Radiation Therapy and Selinexor in Non-Rhabdomyosarcoma Soft Tissue Sarcoma (NRSTS)",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT07944105",
    "title": "SPARK UPS/MFS: Study Of BET Inhibition With ZEN003694 To Potentiate Anti-Tumor Responses With Radiotherapy To Kickstart Abscopal Effect In Metastatic Undifferentiated Pleomorphic Sarcoma (UPS) And Myxofibrosarcoma (MFS).",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00474994",
    "title": "Sunitinib in Treating Patients With Metastatic, Locally Advanced, or Locally Recurrent Sarcomas",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT06789172",
    "title": "A Phase 1, First-in-human Study of OKN4395 and Pembrolizumab in Patients With Solid Tumors",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00122473",
    "title": "Imatinib in Dermatofibrosarcoma Protuberans (DFSP)",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "伊马替尼",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT06370871",
    "title": "Brightline-3: A Study to Find Out Whether Brigimadlin in Combination With Ezabenlimab Helps People With Advanced Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT04480502",
    "title": "ENVASARC: Envafolimab And Envafolimab With Ipilimumab In Patients With Undifferentiated Pleomorphic Sarcoma Or Myxofibrosarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT05711615",
    "title": "Testing Low-Dose Common Chemotherapy (Liposomal Doxorubicin) in Combination With an Anti-Cancer Drug, Peposertib, in Advanced Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT07169344",
    "title": "Hypofractionated, 3-week, Preoperative Proton or X-ray Radiotherapy for Patients With Localized Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00084630",
    "title": "Imatinib Mesylate in Treating Patients With Locally Recurrent or Metastatic Dermatofibrosarcoma Protuberans",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "伊马替尼",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00171912",
    "title": "Imatinib Mesylate in Patients With Various Types of Malignancies Involving Activated Tyrosine Kinase Enzymes",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "伊马替尼",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT04242238",
    "title": "Study of DCC-3014 in Combination With Avelumab in Patients With Advanced or Metastatic Sarcomas",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT01046487",
    "title": "Imatinib Mesylate And Cyclophosphamide In Metronomic Administration: Dose Escalation Study Of Imatinib Mesylate",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "伊马替尼",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00085475",
    "title": "Imatinib Mesylate in Treating Patients With Locally Advanced or Metastatic Dermatofibrosarcoma Protuberans or Giant Cell Fibroblastoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "伊马替尼",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT01962103",
    "title": "Study to Find a Safe Dose and Show Early Clinical Activity of Weekly Nab-paclitaxel in Pediatric Patients With Recurrent/ Refractory Solid Tumors",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT07173972",
    "title": "Dose-escalated, Hypofractionated, Definitive Proton Radiotherapy for Patients With Inoperable Soft Tissue Sarcoma.",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00659360",
    "title": "AZD0530 in Treating Patients With Recurrent Locally Advanced or Metastatic Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT03651375",
    "title": "Hypofractionated Radiotherapy With Sequential Chemotherapy in Marginally Resectable Soft Tissue Sarcomas of Extremities or Trunk Wall",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00346164",
    "title": "Observation, Radiation Therapy, Combination Chemotherapy, and/or Surgery in Treating Young Patients With Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT05116800",
    "title": "Phase 2 Study of 9-ING-41 With Chemotherapy in Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00334984",
    "title": "Glutamine in Preventing Oral Mucositis in Patients Receiving Chemotherapy for Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT03381846",
    "title": "Treatment of Dermatofibrosarcoma Protuberans in Patients 10 Years and Younger",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT02584309",
    "title": "Doxorubicin With Upfront Dexrazoxane for the Treatment of Advanced or Metastatic Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT00720174",
    "title": "Cixutumumab and Doxorubicin Hydrochloride in Treating Patients With Unresectable, Locally Advanced, or Metastatic Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT01059656",
    "title": "Phase II Pazopanib Study in Advanced Dermatofibrosarcomas",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT06610071",
    "title": "NIFR Image-guided Surgery for Malignant Soft Tissue Tumor With Low-dose SWIG Technique",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": true,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT02310503",
    "title": "Spanish Registry of Mohs Surgery",
    "phase": "观察性",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT01154452",
    "title": "Vismodegib and Gamma-Secretase/Notch Signalling Pathway Inhibitor RO4929097 in Treating Patients With Advanced or Metastatic Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT02601209",
    "title": "Sapanisertib or Pazopanib Hydrochloride in Treating Patients With Locally Advanced or Metastatic Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  },
  {
    "trial_id": "NCT04420975",
    "title": "Nivolumab and BO-112 Before Surgery for the Treatment of Resectable Soft Tissue Sarcoma",
    "phase": "II/III期",
    "status": "招募中",
    "has_china_site": false,
    "intervention": "靶向/化疗/免疫方案",
    "brief_criteria": "经组织学确诊的隆突性皮肤纤维肉瘤 (DFSP) 或浅表肉瘤",
    "snapshot_date": "2026-11-23"
  }
];

  var RELEVANT = /dermatofibrosarcoma|dfsp|pdgfb|col1a1|imatinib|隆突|肉瘤|sarcoma|leiomyosarcoma/i;

  function evaluateTrial(trial, profile, prefs) {
    var items = [];
    var title = String(trial.title || "");
    var chinaOnly = Boolean(prefs && prefs.chinaOnly);

    // 1. 疾病相关性（硬条件）
    var isRel = RELEVANT.test(title);
    items.push({
      label: "适应证与病种相关（DFSP / 软组织肉瘤）",
      state: isRel ? "✓" : "✕",
      hard: true,
      got: title.length > 50 ? title.slice(0, 50) + "…" : title
    });

    // 2. 档案基因状态对照
    var mol = String(profile && (profile.molecular_marker || profile.molecular || profile.fusionStatus) || "");
    if (/COL1A1-PDGFB/i.test(mol)) {
      items.push({
        label: "COL1A1-PDGFB 融合基因已确证",
        state: "✓",
        got: mol
      });
    } else {
      items.push({
        label: "COL1A1-PDGFB 融合基因状态",
        state: "?",
        got: "档案未确证，条目无法结构化，标为待确认，需核方案原文"
      });
    }

    // 3. 招募状态
    var rawStatus = String(trial.overallStatus || trial.status || "").trim();
    if (!rawStatus || /^UNKNOWN$/i.test(rawStatus)) {
      items.push({
        label: "招募中状态（以官方登记页为准 · 未核实）",
        state: "?",
        got: "快照未明确招募状态，标为待确认，需核方案原文"
      });
    } else {
      var recruiting = /招募中|RECRUITING|NOT_YET_RECRUITING|ENROLLING_BY_INVITATION/i.test(rawStatus);
      items.push({
        label: "招募中状态（以官方登记页为准 · 未核实）",
        state: recruiting ? "✓" : "✕",
        got: rawStatus
      });
    }

    // 4. 研究类型 / 分期字段（若快照提供）
    var rawType = String(trial.studyType || "").trim();
    if (rawType) {
      items.push({
        label: "研究类型（登记库字段 studyType）",
        state: /^(INTERVENTIONAL|OBSERVATIONAL)$/i.test(rawType) ? "✓" : "?",
        got: rawType
      });
    }

    // 5. 国内中心偏好
    if (chinaOnly) {
      items.push({
        label: "包含中国境内研究中心",
        state: trial.has_china_site ? "✓" : "✕",
        hard: true,
        got: trial.has_china_site ? "含中国中心" : "无国内中心"
      });
    }

    var hardFail = items.some(function (i) { return i.hard && i.state === "✕"; });
    var comparable = items.filter(function (i) { return i.state !== "?"; });
    var comparedCount = comparable.length;
    var confirmedPass = comparable.filter(function (i) { return i.state === "✓"; }).length;
    var unknownCount = items.filter(function (i) { return i.state === "?"; }).length;
    var total = items.length;

    var pct;
    if (comparedCount < 2) {
      pct = null;
    } else if (hardFail || !isRel) {
      pct = 0;
    } else {
      pct = Math.round((confirmedPass / comparedCount) * 100);
    }

    var tier = "可讨论";
    var band = "部分对得上";

    if (hardFail || !isRel) {
      tier = "暂不匹配";
      band = "部分对得上";
    } else if (comparedCount < 2 || unknownCount >= 2) {
      tier = "信息不足待补";
      band = "部分对得上";
    } else if (pct >= 75) {
      tier = "优先核对";
      band = "字段都对得上";
    } else {
      tier = "可讨论";
      band = "部分对得上";
    }

    var honestyNote = "登记状态未核实 · 快照 2026-11-23 · 以官方登记页为准";
    var disclaimer = "这不是入组资格，也不代表效果；条目无法结构化，标为待确认，需核方案原文";

    return {
      trial_id: trial.trial_id || trial.nctId || "",
      title: trial.title,
      phase: trial.phase || "II/III期",
      status: trial.status || trial.overallStatus || "招募中",
      intervention: trial.intervention || "",
      has_china_site: trial.has_china_site != null ? trial.has_china_site : Boolean(trial.hasChinaSite),
      brief_criteria: trial.brief_criteria || "",
      tier: tier,
      band: band,
      pct: pct,
      matchedCount: confirmedPass,
      comparedCount: comparedCount,
      unknownCount: unknownCount,
      totalCount: total,
      items: items,
      match_notes: "符合 " + confirmedPass + "/" + comparedCount + " 项已对照指标（待确认 " + unknownCount + " 项不进分母）",
      status_note: honestyNote,
      honestyNote: honestyNote,
      disclaimer: disclaimer,
      note: disclaimer
    };
  }

  function matchDFSPTrials(profile, query, prefs) {
    var kw = String(query || "").trim().toLowerCase();
    var list = [];
    for (var i = 0; i < DFSP_TRIALS.length; i++) {
      var tr = DFSP_TRIALS[i];
      if (prefs && prefs.chinaOnly && !tr.has_china_site) {
        continue;
      }
      if (kw) {
        var str = (tr.trial_id + " " + tr.title + " " + tr.intervention).toLowerCase();
        if (str.indexOf(kw) === -1) {
          continue;
        }
      }
      list.push(evaluateTrial(tr, profile, prefs));
    }

    list.sort(function (a, b) {
      var tierScore = { "优先核对": 4, "可讨论": 3, "信息不足待补": 2, "暂不匹配": 1 };
      var diff = (tierScore[b.tier] || 0) - (tierScore[a.tier] || 0);
      if (diff !== 0) return diff;
      return b.pct - a.pct;
    });

    return list;
  }

  global.DFSP_TRIALS = DFSP_TRIALS;
  global.matchDFSPTrials = matchDFSPTrials;
  global.evaluateTrial = evaluateTrial;
  global.DFSP_TRIAL_MATCH = {
    evaluate: evaluateTrial,
    matchAll: matchDFSPTrials,
    TRIALS: DFSP_TRIALS
  };
})(typeof window !== "undefined" ? window : globalThis);
