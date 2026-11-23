/* 隆突性皮肤纤维肉瘤（小隆宝 FibroPal）合成演示档案数据 · 与 dsh/readmodels.js 100% 同源 */
window.DEMO_DATA = {
  "TODAY": "2026-11-23",
  "metricDefs": [
    {
      "key": "TUMOR_MAX_DIAMETER_CM",
      "title": "肿瘤最大基底直径",
      "category": "primary_lesion",
      "unit": "cm",
      "dec": 1,
      "cat_type": "lab_abs",
      "band_low": null,
      "band_high": 5,
      "color": "#b95023",
      "sort_order": 1
    },
    {
      "key": "LATERAL_MARGIN_MM",
      "title": "外侧组织学切缘距离",
      "category": "primary_lesion",
      "unit": "mm",
      "dec": 0,
      "cat_type": "lab_abs",
      "band_low": 20,
      "band_high": null,
      "color": "#387c6d",
      "sort_order": 2
    },
    {
      "key": "FASCIA_MARGIN_MM",
      "title": "深面筋膜切缘距离",
      "category": "fascia_local",
      "unit": "mm",
      "dec": 1,
      "cat_type": "lab_abs",
      "band_low": 5,
      "band_high": null,
      "color": "#2a6f97",
      "sort_order": 3
    },
    {
      "key": "LOCAL_DISTRESS",
      "title": "术区硬结/触痛自评",
      "category": "fascia_local",
      "unit": "分",
      "dec": 0,
      "cat_type": "self_node",
      "band_low": 0,
      "band_high": 3,
      "color": "#a05c32",
      "sort_order": 4
    },
    {
      "key": "WBC_COUNT",
      "title": "白细胞计数",
      "category": "bone_marrow",
      "unit": "10^9/L",
      "dec": 1,
      "cat_type": "lab_abs",
      "band_low": 3.5,
      "band_high": 9.5,
      "color": "#52796f",
      "sort_order": 5
    },
    {
      "key": "ANC_COUNT",
      "title": "中性粒细胞绝对值",
      "category": "bone_marrow",
      "unit": "10^9/L",
      "dec": 1,
      "cat_type": "lab_abs",
      "band_low": 1.8,
      "band_high": 6.3,
      "color": "#40916c",
      "sort_order": 6
    },
    {
      "key": "ALT_U_L",
      "title": "丙氨酸氨基转移酶 (ALT)",
      "category": "liver_edema",
      "unit": "U/L",
      "dec": 0,
      "cat_type": "lab_abs",
      "band_low": 0,
      "band_high": 50,
      "color": "#d97706",
      "sort_order": 7
    },
    {
      "key": "EDEMA_GRADE",
      "title": "周围水肿分级",
      "category": "liver_edema",
      "unit": "级",
      "dec": 0,
      "cat_type": "self_node",
      "band_low": 0,
      "band_high": 1,
      "color": "#6d597a",
      "sort_order": 8
    }
  ],
  "profiles": [
    {
      "id": "demo_a_lu",
      "profileKey": "demo_a_lu",
      "name": "陆宏伟",
      "age": 42,
      "meta": "42 岁 · 躯干背部 · 扩大切除术后随访中",
      "tag": "42 岁 · 躯干背部 · 扩大切除术后随访中",
      "headline": "背部结节 2.5cm 扩大切除术 + 深筋膜切除术后早期恢复期，COL1A1-PDGFB 融合阳性，外侧切缘 22mm，深筋膜切缘 8mm",
      "actionPlan": "3–6 个月常规复查术区高频超声与胸部平扫；若出现局部硬结及时就医",
      "dashKeys": [
        "TUMOR_MAX_DIAMETER_CM",
        "LATERAL_MARGIN_MM",
        "FASCIA_MARGIN_MM",
        "LOCAL_DISTRESS"
      ],
      "createdOn": "2026-11-23",
      "isDemo": true,
      "facts": {},
      "metricDefs": [
        {
          "key": "TUMOR_MAX_DIAMETER_CM",
          "title": "肿瘤最大基底直径",
          "category": "primary_lesion",
          "unit": "cm",
          "dec": 1,
          "cat_type": "lab_abs",
          "band_low": null,
          "band_high": 5,
          "color": "#b95023",
          "sort_order": 1
        },
        {
          "key": "LATERAL_MARGIN_MM",
          "title": "外侧组织学切缘距离",
          "category": "primary_lesion",
          "unit": "mm",
          "dec": 0,
          "cat_type": "lab_abs",
          "band_low": 20,
          "band_high": null,
          "color": "#387c6d",
          "sort_order": 2
        },
        {
          "key": "FASCIA_MARGIN_MM",
          "title": "深面筋膜切缘距离",
          "category": "fascia_local",
          "unit": "mm",
          "dec": 1,
          "cat_type": "lab_abs",
          "band_low": 5,
          "band_high": null,
          "color": "#2a6f97",
          "sort_order": 3
        },
        {
          "key": "LOCAL_DISTRESS",
          "title": "术区硬结/触痛自评",
          "category": "fascia_local",
          "unit": "分",
          "dec": 0,
          "cat_type": "self_node",
          "band_low": 0,
          "band_high": 3,
          "color": "#a05c32",
          "sort_order": 4
        },
        {
          "key": "WBC_COUNT",
          "title": "白细胞计数",
          "category": "bone_marrow",
          "unit": "10^9/L",
          "dec": 1,
          "cat_type": "lab_abs",
          "band_low": 3.5,
          "band_high": 9.5,
          "color": "#52796f",
          "sort_order": 5
        },
        {
          "key": "ANC_COUNT",
          "title": "中性粒细胞绝对值",
          "category": "bone_marrow",
          "unit": "10^9/L",
          "dec": 1,
          "cat_type": "lab_abs",
          "band_low": 1.8,
          "band_high": 6.3,
          "color": "#40916c",
          "sort_order": 6
        },
        {
          "key": "ALT_U_L",
          "title": "丙氨酸氨基转移酶 (ALT)",
          "category": "liver_edema",
          "unit": "U/L",
          "dec": 0,
          "cat_type": "lab_abs",
          "band_low": 0,
          "band_high": 50,
          "color": "#d97706",
          "sort_order": 7
        },
        {
          "key": "EDEMA_GRADE",
          "title": "周围水肿分级",
          "category": "liver_edema",
          "unit": "级",
          "dec": 0,
          "cat_type": "self_node",
          "band_low": 0,
          "band_high": 1,
          "color": "#6d597a",
          "sort_order": 8
        }
      ],
      "metricGroups": [
        {
          "category": "primary_lesion",
          "title": "病灶与外侧切缘",
          "sort_order": 1
        },
        {
          "category": "fascia_local",
          "title": "深面筋膜与局部术区",
          "sort_order": 2
        },
        {
          "category": "bone_marrow",
          "title": "靶向骨髓毒性",
          "sort_order": 3
        },
        {
          "category": "liver_edema",
          "title": "靶向肝毒性与水肿",
          "sort_order": 4
        }
      ],
      "pathology": [
        {
          "id": "path-a-1",
          "biopsyDate": "2026-09-15",
          "specimenSite": "背部皮下肿物扩大切除标本",
          "histologicalPattern": "梭形细胞呈特征性席纹状/车辐状排列，浸润真皮及皮下脂肪呈蜂窝状指状延伸",
          "fsComponentPresent": false,
          "col1a1PdgfbFusionStatus": "阳性（FISH 证实 t(17;22)(q22;q13.1) 易位 / PDGFB 重排）",
          "cd34Expression": "弥漫强阳性 (+++)",
          "sourceFacility": "复旦大学附属肿瘤医院病理科",
          "reportDocId": "doc-a-path-01"
        }
      ],
      "wideExcisions": [
        {
          "id": "surg-a-1",
          "surgeryDate": "2026-09-15",
          "surgicalApproach": "背部肿瘤扩大切除术 + 深筋膜切除 + 局部旋转皮瓣成形术",
          "lateralMarginMm": 22,
          "deepFasciaMarginMm": 8,
          "fasciaLayerResected": true,
          "marginClearStatus": "切缘阴性（R0 根治，外侧切缘 ≥20mm，深筋膜完整切除）",
          "surgeonName": "严主任",
          "hospitalName": "复旦大学附属肿瘤医院骨与软组织科",
          "notes": "原发结节约 2.5cm，沿边界外 3cm 设计切缘，深部切除深筋膜整层，术中冷冻切片阴性"
        }
      ],
      "defectRepairs": [
        {
          "id": "repair-a-1",
          "surgeryDate": "2026-09-15",
          "repairType": "皮瓣移植",
          "graftOrFlapType": "局部真皮旋转推进皮瓣",
          "healingAssessment": "术后皮瓣血运良好，边缘愈合无坏死，未见感染",
          "hospitalName": "复旦大学附属肿瘤医院"
        }
      ],
      "imatinibTherapies": [],
      "localImagingLogs": [
        {
          "id": "img-a-1",
          "imagingDate": "2026-11-18",
          "modalityType": "浅表高频超声",
          "examinationSite": "背部手术术区",
          "recurrenceSuspected": false,
          "reportText": "背部皮下软组织层次清晰，术床见术后纤维瘢痕改变，未见明确异常低回声实性结节，未见异常血流信号。",
          "hospitalName": "复旦大学附属肿瘤医院"
        }
      ],
      "chestCtScreenings": [
        {
          "id": "chest-a-1",
          "scanDate": "2026-11-18",
          "noduleCountDetected": 0,
          "largestNoduleMm": null,
          "metastasisSuspected": false,
          "reportText": "双肺实质清晰，未见实质性活动性病灶，无胸水，纵隔淋巴结无肿大。",
          "hospitalName": "复旦大学附属肿瘤医院"
        }
      ],
      "edemaLogs": [
        {
          "id": "edema-a-1",
          "recordedOn": "2026-11-18",
          "recordedLevel": 0,
          "affectedRegion": "背部术区",
          "private": false,
          "is_private": 0
        }
      ],
      "localDistressLogs": [
        {
          "id": "distress-a-1",
          "recordedOn": "2026-11-18",
          "recordedScore": 2,
          "indurationNoted": true,
          "painLevelNrs": 2,
          "private": false,
          "is_private": 0
        }
      ],
      "labs": [
        {
          "id": "lab-a-1",
          "metricKey": "TUMOR_MAX_DIAMETER_CM",
          "metric": "肿瘤最大基底直径",
          "date": "2026-09-15",
          "value": 2.5,
          "unit": "cm",
          "refLow": null,
          "refHigh": 5,
          "recordedMethod": "大体标本测量",
          "testingFacility": "复旦肿瘤病理科",
          "reportCode": "PATH-A01",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-a-2",
          "metricKey": "LATERAL_MARGIN_MM",
          "metric": "外侧组织学切缘距离",
          "date": "2026-09-15",
          "value": 22,
          "unit": "mm",
          "refLow": 20,
          "refHigh": null,
          "recordedMethod": "显微测量",
          "testingFacility": "复旦肿瘤病理科",
          "reportCode": "PATH-A01",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-a-3",
          "metricKey": "FASCIA_MARGIN_MM",
          "metric": "深面筋膜切缘距离",
          "date": "2026-09-15",
          "value": 8,
          "unit": "mm",
          "refLow": 5,
          "refHigh": null,
          "recordedMethod": "深筋膜镜检测量",
          "testingFacility": "复旦肿瘤病理科",
          "reportCode": "PATH-A01",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-a-4",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2026-11-18",
          "value": 6.1,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "血液自动分析仪",
          "testingFacility": "复旦肿瘤检验科",
          "reportCode": "LAB-A02",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-a-5",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2026-11-18",
          "value": 3.8,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "血液自动分析仪",
          "testingFacility": "复旦肿瘤检验科",
          "reportCode": "LAB-A02",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-a-6",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-11-18",
          "value": 24,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "复旦肿瘤检验科",
          "reportCode": "LAB-A02",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-a-7",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2026-11-18",
          "value": 0,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "患者自填",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-a-8",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2026-11-18",
          "value": 2,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "患者自填",
          "reportCode": null,
          "private": false,
          "is_private": 0
        }
      ],
      "feelings": [
        {
          "id": "feel-a-2",
          "topic": "刀口发硬疑虑",
          "date": "2026-11-10",
          "body": "最近天气转凉，背部刀口处有一点发硬发紧，不知道是不是正常瘢痕增生，准备下次复诊问问主治医生。",
          "author": "本人",
          "private": true,
          "is_private": 1
        },
        {
          "id": "feel-a-1",
          "topic": "术后换药感受",
          "date": "2026-09-22",
          "body": "切口缝了很长一条，翻身牵扯有点痛，背部麻麻的，换药时看到皮瓣活得挺好，心里踏实了一点。",
          "author": "本人",
          "private": true,
          "is_private": 1
        }
      ],
      "visitPrepItems": [
        {
          "id": "prep-a-1",
          "category": "复诊提问",
          "questionText": "背部手术刀口切缘目前摸着局部发韧发紧，是否属于正常瘢痕纤维化过程？",
          "sourceRef": "NCCN 软组织肉瘤随访规范",
          "isSelected": true,
          "isAnswered": false,
          "private": false,
          "is_private": 0
        },
        {
          "id": "prep-a-2",
          "category": "携带资料",
          "questionText": "带齐 2026-09 复旦肿瘤病理完整报告单原件及 11-18 术区超声胶片",
          "sourceRef": "病历夹",
          "isSelected": true,
          "isAnswered": true,
          "private": false,
          "is_private": 0
        }
      ],
      "reports": [
        {
          "id": "rep-a-1",
          "date": "2026-09-15",
          "reportKind": "术后病理报告",
          "title": "背部隆突性皮肤纤维肉瘤扩大切除病理",
          "keyFindings": "切缘阴性 (R0)，外侧 22mm，深筋膜 8mm，CD34(+++)，COL1A1-PDGFB 融合阳性",
          "hospital": "复旦大学附属肿瘤医院",
          "docId": "doc-a-1",
          "private": false,
          "is_private": 0,
          "fullText": "【复旦大学附属肿瘤医院 · 术后病理报告】\n日期：2026-09-15\n患者：陆宏伟\n标题：背部隆突性皮肤纤维肉瘤扩大切除病理\n\n客观摘录所见：\n切缘阴性 (R0)，外侧 22mm，深筋膜 8mm，CD34(+++)，COL1A1-PDGFB 融合阳性\n\n注：来自工作台结构化归档原文，临床判读与后续决策请以主诊医生意见为准。"
        }
      ],
      "documents": [
        {
          "id": "doc-a-1",
          "name": "20260915_复旦肿瘤_背部DFSP病理报告.pdf",
          "docKind": "病理报告",
          "date": "2026-09-15",
          "fileSizeBytes": 382100,
          "mimeType": "application/pdf",
          "storagePath": "records/doc-a-1.pdf",
          "isVerified": true,
          "private": false,
          "is_private": 0
        }
      ],
      "meds": [],
      "savedTrials": [],
      "careTeams": [
        {
          "id": "team-a-1",
          "specialistRole": "主治外科医师",
          "doctorName": "严主任",
          "hospital": "复旦大学附属肿瘤医院骨与软组织外科",
          "contactInfo": "门诊周二上午"
        }
      ],
      "is_demo": 1
    },
    {
      "id": "demo_b_xu",
      "profileKey": "demo_b_xu",
      "name": "许雅婷",
      "age": 36,
      "meta": "36 岁 · 右大腿 FS-DFSP · 伊马替尼靶向治疗中",
      "tag": "36 岁 · 右大腿 FS-DFSP · 伊马替尼靶向治疗中",
      "headline": "右大腿 FS-DFSP（肉瘤样成分 25%）肺转移高危，口服伊马替尼靶向治疗 14 个月随访期，连续胸部 HRCT 阴性",
      "actionPlan": "维持甲磺酸伊马替尼 400mg/d 口服；每 3 个月复查胸部 HRCT 与局部超声/MRI，监测血常规与肝功能",
      "dashKeys": [
        "WBC_COUNT",
        "ANC_COUNT",
        "ALT_U_L",
        "EDEMA_GRADE"
      ],
      "createdOn": "2026-11-23",
      "isDemo": true,
      "facts": {},
      "metricDefs": [
        {
          "key": "TUMOR_MAX_DIAMETER_CM",
          "title": "肿瘤最大基底直径",
          "category": "primary_lesion",
          "unit": "cm",
          "dec": 1,
          "cat_type": "lab_abs",
          "band_low": null,
          "band_high": 5,
          "color": "#b95023",
          "sort_order": 1
        },
        {
          "key": "LATERAL_MARGIN_MM",
          "title": "外侧组织学切缘距离",
          "category": "primary_lesion",
          "unit": "mm",
          "dec": 0,
          "cat_type": "lab_abs",
          "band_low": 20,
          "band_high": null,
          "color": "#387c6d",
          "sort_order": 2
        },
        {
          "key": "FASCIA_MARGIN_MM",
          "title": "深面筋膜切缘距离",
          "category": "fascia_local",
          "unit": "mm",
          "dec": 1,
          "cat_type": "lab_abs",
          "band_low": 5,
          "band_high": null,
          "color": "#2a6f97",
          "sort_order": 3
        },
        {
          "key": "LOCAL_DISTRESS",
          "title": "术区硬结/触痛自评",
          "category": "fascia_local",
          "unit": "分",
          "dec": 0,
          "cat_type": "self_node",
          "band_low": 0,
          "band_high": 3,
          "color": "#a05c32",
          "sort_order": 4
        },
        {
          "key": "WBC_COUNT",
          "title": "白细胞计数",
          "category": "bone_marrow",
          "unit": "10^9/L",
          "dec": 1,
          "cat_type": "lab_abs",
          "band_low": 3.5,
          "band_high": 9.5,
          "color": "#52796f",
          "sort_order": 5
        },
        {
          "key": "ANC_COUNT",
          "title": "中性粒细胞绝对值",
          "category": "bone_marrow",
          "unit": "10^9/L",
          "dec": 1,
          "cat_type": "lab_abs",
          "band_low": 1.8,
          "band_high": 6.3,
          "color": "#40916c",
          "sort_order": 6
        },
        {
          "key": "ALT_U_L",
          "title": "丙氨酸氨基转移酶 (ALT)",
          "category": "liver_edema",
          "unit": "U/L",
          "dec": 0,
          "cat_type": "lab_abs",
          "band_low": 0,
          "band_high": 50,
          "color": "#d97706",
          "sort_order": 7
        },
        {
          "key": "EDEMA_GRADE",
          "title": "周围水肿分级",
          "category": "liver_edema",
          "unit": "级",
          "dec": 0,
          "cat_type": "self_node",
          "band_low": 0,
          "band_high": 1,
          "color": "#6d597a",
          "sort_order": 8
        }
      ],
      "metricGroups": [
        {
          "category": "primary_lesion",
          "title": "病灶与外侧切缘",
          "sort_order": 1
        },
        {
          "category": "fascia_local",
          "title": "深面筋膜与局部术区",
          "sort_order": 2
        },
        {
          "category": "bone_marrow",
          "title": "靶向骨髓毒性",
          "sort_order": 3
        },
        {
          "category": "liver_edema",
          "title": "靶向肝毒性与水肿",
          "sort_order": 4
        }
      ],
      "pathology": [
        {
          "id": "path-b-1",
          "biopsyDate": "2025-08-10",
          "specimenSite": "右大腿近端肿物切除标本",
          "histologicalPattern": "隆突性皮肤纤维肉瘤伴纤维肉瘤样变（FS-DFSP），见密集束状/人字形肉瘤区",
          "fsComponentPresent": true,
          "col1a1PdgfbFusionStatus": "阳性（RT-PCR 检出 COL1A1-PDGFB 融合转录本）",
          "cd34Expression": "普通区 CD34 (+++)，FS-DFSP 高级别肉瘤变性区脱失",
          "sourceFacility": "北京大学肿瘤医院病理科",
          "reportDocId": "doc-b-path-01"
        }
      ],
      "wideExcisions": [
        {
          "id": "surg-b-1",
          "surgeryDate": "2025-08-10",
          "surgicalApproach": "右大腿近端外侧肿瘤广泛扩大切除术",
          "lateralMarginMm": 12,
          "deepFasciaMarginMm": 1.5,
          "fasciaLayerResected": true,
          "marginClearStatus": "切缘阴性（微观近切缘，深筋膜切缘距股四头肌肌膜 1.5mm）",
          "surgeonName": "张教授",
          "hospitalName": "北京大学肿瘤医院骨与软组织肿瘤科",
          "notes": "原发肿块基底直径 6.5cm，因紧邻肌束受限，深面切除阔筋膜整层，切缘病理提示近切缘（1.5mm）"
        }
      ],
      "defectRepairs": [],
      "imatinibTherapies": [
        {
          "id": "imatinib-b-1",
          "dailyDoseMg": 400,
          "startedOn": "2025-09-15",
          "endedOn": null,
          "interruptionReason": null,
          "adherenceStatus": "规律服药，未发生漏服",
          "prescriber": "李主任医师",
          "notes": "针对切缘较近及 FS-DFSP 恶性成分，术后口服甲磺酸伊马替尼 400mg/d 辅助/靶向维持，定期监测血常规与 ALT"
        }
      ],
      "localImagingLogs": [
        {
          "id": "img-b-1",
          "imagingDate": "2026-11-18",
          "modalityType": "增强 MRI",
          "examinationSite": "右大腿近端软组织",
          "recurrenceSuspected": false,
          "reportText": "右大腿阔筋膜区术后改变，局部信号均匀，增强后未见异常结节状异常强化灶，周围肌群无浸润。",
          "hospitalName": "北京大学肿瘤医院"
        }
      ],
      "chestCtScreenings": [
        {
          "id": "chest-b-1",
          "scanDate": "2026-11-18",
          "noduleCountDetected": 0,
          "largestNoduleMm": null,
          "metastasisSuspected": false,
          "reportText": "胸部 HRCT 平扫：两肺未见结节性高密度灶，无结节状转移灶，肺门纵隔未见肿大淋巴结（对比 2025-09、2026-05 均无变化）。",
          "hospitalName": "北京大学肿瘤医院"
        }
      ],
      "edemaLogs": [
        {
          "id": "edema-b-8",
          "recordedOn": "2026-11-18",
          "recordedLevel": 1,
          "affectedRegion": "眼睑及双下肢轻度",
          "private": false,
          "is_private": 0
        },
        {
          "id": "edema-b-7",
          "recordedOn": "2026-09-28",
          "recordedLevel": 1,
          "affectedRegion": "眼睑及双下肢轻度",
          "private": false,
          "is_private": 0
        },
        {
          "id": "edema-b-6",
          "recordedOn": "2026-07-20",
          "recordedLevel": 2,
          "affectedRegion": "眼睑及双下肢轻度",
          "private": false,
          "is_private": 0
        },
        {
          "id": "edema-b-5",
          "recordedOn": "2026-05-15",
          "recordedLevel": 1,
          "affectedRegion": "眼睑及双下肢轻度",
          "private": false,
          "is_private": 0
        },
        {
          "id": "edema-b-4",
          "recordedOn": "2026-02-25",
          "recordedLevel": 1,
          "affectedRegion": "眼睑及双下肢轻度",
          "private": false,
          "is_private": 0
        },
        {
          "id": "edema-b-3",
          "recordedOn": "2025-12-18",
          "recordedLevel": 2,
          "affectedRegion": "眼睑及双下肢轻度",
          "private": false,
          "is_private": 0
        },
        {
          "id": "edema-b-2",
          "recordedOn": "2025-10-15",
          "recordedLevel": 1,
          "affectedRegion": "眼睑及双下肢轻度",
          "private": false,
          "is_private": 0
        },
        {
          "id": "edema-b-1",
          "recordedOn": "2025-09-10",
          "recordedLevel": 0,
          "affectedRegion": "眼睑及双下肢轻度",
          "private": false,
          "is_private": 0
        }
      ],
      "localDistressLogs": [
        {
          "id": "distress-b-8",
          "recordedOn": "2026-11-18",
          "recordedScore": 0,
          "indurationNoted": false,
          "painLevelNrs": 0,
          "private": false,
          "is_private": 0
        },
        {
          "id": "distress-b-7",
          "recordedOn": "2026-09-28",
          "recordedScore": 0,
          "indurationNoted": false,
          "painLevelNrs": 0,
          "private": false,
          "is_private": 0
        },
        {
          "id": "distress-b-6",
          "recordedOn": "2026-07-20",
          "recordedScore": 1,
          "indurationNoted": false,
          "painLevelNrs": 1,
          "private": false,
          "is_private": 0
        },
        {
          "id": "distress-b-5",
          "recordedOn": "2026-05-15",
          "recordedScore": 0,
          "indurationNoted": false,
          "painLevelNrs": 0,
          "private": false,
          "is_private": 0
        },
        {
          "id": "distress-b-4",
          "recordedOn": "2026-02-25",
          "recordedScore": 1,
          "indurationNoted": false,
          "painLevelNrs": 1,
          "private": false,
          "is_private": 0
        },
        {
          "id": "distress-b-3",
          "recordedOn": "2025-12-18",
          "recordedScore": 1,
          "indurationNoted": false,
          "painLevelNrs": 1,
          "private": false,
          "is_private": 0
        },
        {
          "id": "distress-b-2",
          "recordedOn": "2025-10-15",
          "recordedScore": 2,
          "indurationNoted": false,
          "painLevelNrs": 2,
          "private": false,
          "is_private": 0
        },
        {
          "id": "distress-b-1",
          "recordedOn": "2025-09-10",
          "recordedScore": 3,
          "indurationNoted": false,
          "painLevelNrs": 3,
          "private": false,
          "is_private": 0
        }
      ],
      "labs": [
        {
          "id": "lab-b-base-1",
          "metricKey": "TUMOR_MAX_DIAMETER_CM",
          "metric": "肿瘤最大基底直径",
          "date": "2025-08-10",
          "value": 6.5,
          "unit": "cm",
          "refLow": null,
          "refHigh": 5,
          "recordedMethod": "大体标本测量",
          "testingFacility": "北大肿瘤病理科",
          "reportCode": "PATH-B01",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-base-2",
          "metricKey": "LATERAL_MARGIN_MM",
          "metric": "外侧组织学切缘距离",
          "date": "2025-08-10",
          "value": 12,
          "unit": "mm",
          "refLow": 20,
          "refHigh": null,
          "recordedMethod": "显微测量",
          "testingFacility": "北大肿瘤病理科",
          "reportCode": "PATH-B01",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-base-3",
          "metricKey": "FASCIA_MARGIN_MM",
          "metric": "深面筋膜切缘距离",
          "date": "2025-08-10",
          "value": 1.5,
          "unit": "mm",
          "refLow": 5,
          "refHigh": null,
          "recordedMethod": "肌膜距离显微测量",
          "testingFacility": "北大肿瘤病理科",
          "reportCode": "PATH-B01",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-wbc-1",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2025-09-10",
          "value": 6.8,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-1",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-anc-1",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2025-09-10",
          "value": 4.2,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-1",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-alt-1",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2025-09-10",
          "value": 22,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-1",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-edema-1",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2025-09-10",
          "value": 0,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-pain-1",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2025-09-10",
          "value": 3,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-wbc-2",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2025-10-15",
          "value": 4.5,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-2",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-anc-2",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2025-10-15",
          "value": 2.6,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-2",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-alt-2",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2025-10-15",
          "value": 35,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-2",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-edema-2",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2025-10-15",
          "value": 1,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-pain-2",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2025-10-15",
          "value": 2,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-wbc-3",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2025-12-18",
          "value": 3.6,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-3",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-anc-3",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2025-12-18",
          "value": 1.8,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-3",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-alt-3",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2025-12-18",
          "value": 48,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-3",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-edema-3",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2025-12-18",
          "value": 2,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-pain-3",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2025-12-18",
          "value": 1,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-wbc-4",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2026-02-25",
          "value": 3.8,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-4",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-anc-4",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2026-02-25",
          "value": 1.9,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-4",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-alt-4",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-02-25",
          "value": 55,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-4",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-edema-4",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2026-02-25",
          "value": 1,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-pain-4",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2026-02-25",
          "value": 1,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-wbc-5",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2026-05-15",
          "value": 4.1,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-5",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-anc-5",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2026-05-15",
          "value": 2.2,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-5",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-alt-5",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-05-15",
          "value": 38,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-5",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-edema-5",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2026-05-15",
          "value": 1,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-pain-5",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2026-05-15",
          "value": 0,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-wbc-6",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2026-07-20",
          "value": 3.4,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-6",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-anc-6",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2026-07-20",
          "value": 1.6,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-6",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-alt-6",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-07-20",
          "value": 62,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-6",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-edema-6",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2026-07-20",
          "value": 2,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-pain-6",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2026-07-20",
          "value": 1,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-wbc-7",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2026-09-28",
          "value": 4.2,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-7",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-anc-7",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2026-09-28",
          "value": 2.3,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-7",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-alt-7",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-09-28",
          "value": 41,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-7",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-edema-7",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2026-09-28",
          "value": 1,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-pain-7",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2026-09-28",
          "value": 0,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-wbc-8",
          "metricKey": "WBC_COUNT",
          "metric": "白细胞计数",
          "date": "2026-11-18",
          "value": 4,
          "unit": "10^9/L",
          "refLow": 3.5,
          "refHigh": 9.5,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-8",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-anc-8",
          "metricKey": "ANC_COUNT",
          "metric": "中性粒细胞绝对值",
          "date": "2026-11-18",
          "value": 2.1,
          "unit": "10^9/L",
          "refLow": 1.8,
          "refHigh": 6.3,
          "recordedMethod": "全自动五分类血球仪",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-8",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-alt-8",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-11-18",
          "value": 36,
          "unit": "U/L",
          "refLow": 0,
          "refHigh": 50,
          "recordedMethod": "生化速率法",
          "testingFacility": "北大肿瘤检验科",
          "reportCode": "LAB-B-8",
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-edema-8",
          "metricKey": "EDEMA_GRADE",
          "metric": "周围水肿分级",
          "date": "2026-11-18",
          "value": 1,
          "unit": "级",
          "refLow": 0,
          "refHigh": 1,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        },
        {
          "id": "lab-b-pain-8",
          "metricKey": "LOCAL_DISTRESS",
          "metric": "术区硬结/触痛自评",
          "date": "2026-11-18",
          "value": 0,
          "unit": "分",
          "refLow": 0,
          "refHigh": 3,
          "recordedMethod": "患者客观自评",
          "testingFacility": "自测记录",
          "reportCode": null,
          "private": false,
          "is_private": 0
        }
      ],
      "feelings": [
        {
          "id": "feel-b-2",
          "topic": "转氨酶波动心理",
          "date": "2026-07-25",
          "body": "化验单谷丙转氨酶到了 62，医生说先注意清淡饮食不用停药，下次复查再看，悬着的心稍微放下来一点。",
          "author": "本人",
          "private": true,
          "is_private": 1
        },
        {
          "id": "feel-b-1",
          "topic": "服药初起反应",
          "date": "2025-10-20",
          "body": "开始吃伊马替尼一个月了，早晨起来眼睛有点泡，眼皮沉沉的，胃里偶尔有点恶心，但听说这是药起效的常见反应，坚持吃下去。",
          "author": "本人",
          "private": true,
          "is_private": 1
        }
      ],
      "visitPrepItems": [
        {
          "id": "prep-b-1",
          "category": "复诊提问",
          "questionText": "口服伊马替尼 14 个月，ALT 曾在 62 U/L 波动，现回落至 36 U/L，是否需要调整剂量或加护肝用药？",
          "sourceRef": "伊马替尼说明书毒性管理",
          "isSelected": true,
          "isAnswered": false,
          "private": false,
          "is_private": 0
        },
        {
          "id": "prep-b-2",
          "category": "复诊提问",
          "questionText": "胸部 HRCT 连续随访 14 个月阴性，后续复查周期是否可维持每 3–6 个月一次？",
          "sourceRef": "NCCN DFSP V1.2024",
          "isSelected": true,
          "isAnswered": false,
          "private": false,
          "is_private": 0
        }
      ],
      "reports": [
        {
          "id": "rep-b-1",
          "date": "2025-08-10",
          "reportKind": "术后病理报告",
          "title": "右大腿 FS-DFSP 切除标本病理",
          "keyFindings": "FS-DFSP 转化肉瘤成分约 25%，外侧切缘 12mm，深筋膜切缘 1.5mm",
          "hospital": "北京大学肿瘤医院",
          "docId": "doc-b-1",
          "private": false,
          "is_private": 0,
          "fullText": "【北京大学肿瘤医院 · 术后病理报告】\n日期：2025-08-10\n患者：许雅婷\n标题：右大腿 FS-DFSP 切除标本病理\n\n客观摘录所见：\nFS-DFSP 转化肉瘤成分约 25%，外侧切缘 12mm，深筋膜切缘 1.5mm\n\n注：来自工作台结构化归档原文，临床判读与后续决策请以主诊医生意见为准。"
        }
      ],
      "documents": [
        {
          "id": "doc-b-1",
          "name": "20250810_北大肿瘤_大腿FS-DFSP病理.pdf",
          "docKind": "病理报告",
          "date": "2025-08-10",
          "fileSizeBytes": 524000,
          "mimeType": "application/pdf",
          "storagePath": "records/doc-b-1.pdf",
          "isVerified": true,
          "private": false,
          "is_private": 0
        }
      ],
      "meds": [],
      "savedTrials": [],
      "careTeams": [
        {
          "id": "team-b-1",
          "specialistRole": "肿瘤内科主治",
          "doctorName": "李主任医师",
          "hospital": "北京大学肿瘤医院淋巴与软组织肉瘤科",
          "contactInfo": "门诊周三下午"
        }
      ],
      "is_demo": 1
    }
  ],
  "TRIAL_SNAPSHOT_META": {
    "disease": "隆突性皮肤纤维肉瘤 (Dermatofibrosarcoma Protuberans)",
    "snapshotDate": "2026-11-23",
    "source": "ClinicalTrials.gov API v2",
    "totalCount": 44,
    "recruitingCount": 10,
    "chinaSiteCount": 0
  },
  "TRIAL_SAMPLES": [
    {
      "nctId": "NCT04996004",
      "briefTitle": "A Study to Learn About the Study Medicine (Called Ontorpacept or TTI-621) Given Alone and in Combination With Doxorubicin in People With Leiomyosarcoma",
      "title": "A Study to Learn About the Study Medicine (Called Ontorpacept or TTI-621) Given Alone and in Combination With Doxorubicin in People With Leiomyosarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Pfizer",
      "overallStatus": "TERMINATED",
      "status": "TERMINATED",
      "phase": "PHASE2",
      "conditions": [
        "Leiomyosarcoma"
      ],
      "interventions": [
        "Ontorpacept (TTI-621)",
        "Doxorubicin"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT04996004"
    },
    {
      "nctId": "NCT04332874",
      "briefTitle": "A Study of Pembrolizumab Plus Local Chemotherapy Using Isolated Limb Infusion (ILI) for Patients With Sarcoma in the Arm or Leg",
      "title": "A Study of Pembrolizumab Plus Local Chemotherapy Using Isolated Limb Infusion (ILI) for Patients With Sarcoma in the Arm or Leg",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Memorial Sloan Kettering Cancer Center",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Sarcoma",
        "Myxofibrosarcoma",
        "Undifferentiated Pleomorphic Sarcoma",
        "Alveolar Soft Part Sarcoma"
      ],
      "interventions": [
        "Isolated Limb Infusion",
        "Pembrolizumab",
        "infusion of melphalan and dactinomycin"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT04332874"
    },
    {
      "nctId": "NCT04906876",
      "briefTitle": "A Phase 2 Study of 9-ING-41Combined With Chemotherapy in Adolescents and Adults With Advanced Sarcomas",
      "title": "A Phase 2 Study of 9-ING-41Combined With Chemotherapy in Adolescents and Adults With Advanced Sarcomas",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Brown University",
      "overallStatus": "WITHDRAWN",
      "status": "WITHDRAWN",
      "phase": "PHASE2",
      "conditions": [
        "Sarcoma",
        "Soft Tissue Sarcoma",
        "Metastatic Sarcoma",
        "Undifferentiated Pleomorphic Sarcoma",
        "Myxofibrosarcoma",
        "Leiomyosarcoma"
      ],
      "interventions": [
        "Gemcitabine",
        "Docetaxel",
        "9-ING-41"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT04906876"
    },
    {
      "nctId": "NCT00740597",
      "briefTitle": "Intensity-Modulated Radiation Therapy in Treating Patients Undergoing Surgery for Stage IB, Stage II, or Stage III Soft Tissue Sarcoma",
      "title": "Intensity-Modulated Radiation Therapy in Treating Patients Undergoing Surgery for Stage IB, Stage II, or Stage III Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "City of Hope Medical Center",
      "overallStatus": "TERMINATED",
      "status": "TERMINATED",
      "phase": "PHASE2",
      "conditions": [
        "Sarcoma"
      ],
      "interventions": [
        "gene expression analysis",
        "polymerase chain reaction",
        "western blotting",
        "neoadjuvant therapy",
        "therapeutic conventional surgery"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00740597"
    },
    {
      "nctId": "NCT07646080",
      "briefTitle": "Exploratory Study on Toripalimab and Anlotinib Combined With Standard Chemotherapy for Refractory Dermatofibrosarcoma Protuberans",
      "title": "Exploratory Study on Toripalimab and Anlotinib Combined With Standard Chemotherapy for Refractory Dermatofibrosarcoma Protuberans",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Yanjie Zhang, MD",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Dermatofibrosarcoma Protuberans (DFSP)"
      ],
      "interventions": [
        "Toripalimab",
        "Anlotinib",
        "Standard Chemotherapy"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT07646080"
    },
    {
      "nctId": "NCT06526897",
      "briefTitle": "Evaluation of Chest CT Versus Chest X-Ray for Lung Surveillance After Curative-Intent Resection of High-Risk Truncal-Extremity Soft Tissue Sarcoma",
      "title": "Evaluation of Chest CT Versus Chest X-Ray for Lung Surveillance After Curative-Intent Resection of High-Risk Truncal-Extremity Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "ECOG-ACRIN Cancer Research Group",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "NA",
      "conditions": [
        "Adult Pleomorphic Rhabdomyosarcoma",
        "AJCC Grade 2 Sarcoma",
        "AJCC Grade 3 Sarcoma",
        "Alveolar Soft Part Sarcoma",
        "Angiosarcoma",
        "Clear Cell Sarcoma of Soft Tissue"
      ],
      "interventions": [
        "Biopsy",
        "Chest Computed Tomography",
        "Chest Radiography",
        "Quality-of-Life Assessment",
        "Questionnaire Administration"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT06526897"
    },
    {
      "nctId": "NCT00173355",
      "briefTitle": "Clinical Outcome of Pediatric Dermatofibrosarcoma Protuberans",
      "title": "Clinical Outcome of Pediatric Dermatofibrosarcoma Protuberans",
      "studyType": "OBSERVATIONAL",
      "sponsor": "National Taiwan University Hospital",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "NA",
      "conditions": [
        "Soft Tissue Neoplasms"
      ],
      "interventions": [],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00173355"
    },
    {
      "nctId": "NCT00334854",
      "briefTitle": "Ifosfamide and Doxorubicin, Radiation Therapy, and/or Surgery in Treating Young Patients With Localized Soft Tissue Sarcoma",
      "title": "Ifosfamide and Doxorubicin, Radiation Therapy, and/or Surgery in Treating Young Patients With Localized Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "European Paediatric Soft Tissue Sarcoma Study Group",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "PHASE3",
      "conditions": [
        "Childhood Malignant Fibrous Histiocytoma of Bone",
        "Sarcoma"
      ],
      "interventions": [
        "doxorubicin hydrochloride",
        "ifosfamide",
        "adjuvant therapy",
        "conventional surgery",
        "neoadjuvant therapy"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00334854"
    },
    {
      "nctId": "NCT01653028",
      "briefTitle": "Alisertib in Treating Patients With Advanced or Metastatic Sarcoma",
      "title": "Alisertib in Treating Patients With Advanced or Metastatic Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Myxofibrosarcoma",
        "Recurrent Adult Soft Tissue Sarcoma",
        "Recurrent Leiomyosarcoma",
        "Recurrent Liposarcoma",
        "Recurrent Malignant Peripheral Nerve Sheath Tumor",
        "Recurrent Undifferentiated Pleomorphic Sarcoma"
      ],
      "interventions": [
        "Alisertib",
        "Laboratory Biomarker Analysis"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT01653028"
    },
    {
      "nctId": "NCT03009201",
      "briefTitle": "Ribociclib and Doxorubicin in Treating Patients With Metastatic or Advanced Soft Tissue Sarcomas That Cannot Be Removed by Surgery",
      "title": "Ribociclib and Doxorubicin in Treating Patients With Metastatic or Advanced Soft Tissue Sarcomas That Cannot Be Removed by Surgery",
      "studyType": "INTERVENTIONAL",
      "sponsor": "OHSU Knight Cancer Institute",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1",
      "conditions": [
        "Advanced Soft Tissue Sarcoma",
        "Locally Advanced Angiosarcoma",
        "Locally Advanced Leiomyosarcoma",
        "Locally Advanced Liposarcoma",
        "Locally Advanced Malignant Peripheral Nerve Sheath Tumor",
        "Locally Advanced Myxofibrosarcoma"
      ],
      "interventions": [
        "Doxorubicin Hydrochloride",
        "Laboratory Biomarker Analysis",
        "Pharmacological Study",
        "Ribociclib"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT03009201"
    },
    {
      "nctId": "NCT02180867",
      "briefTitle": "Radiation Therapy With or Without Combination Chemotherapy or Pazopanib Before Surgery in Treating Patients With Newly Diagnosed Non-rhabdomyosarcoma Soft Tissue Sarcomas That Can Be Removed by Surgery",
      "title": "Radiation Therapy With or Without Combination Chemotherapy or Pazopanib Before Surgery in Treating Patients With Newly Diagnosed Non-rhabdomyosarcoma Soft Tissue Sarcomas That Can Be Removed by Surgery",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2/PHASE3",
      "conditions": [
        "Alveolar Soft Part Sarcoma",
        "Angiomatoid Fibrous Histiocytoma",
        "Atypical Fibroxanthoma",
        "Clear Cell Sarcoma of Soft Tissue",
        "Epithelioid Malignant Peripheral Nerve Sheath Tumor",
        "Epithelioid Sarcoma"
      ],
      "interventions": [
        "Doxorubicin",
        "Doxorubicin Hydrochloride",
        "Ifosfamide",
        "Pazopanib",
        "Pazopanib Hydrochloride"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT02180867"
    },
    {
      "nctId": "NCT00243191",
      "briefTitle": "Neoadjuvant Imatinib in Dermatofibrosarcoma Protuberans",
      "title": "Neoadjuvant Imatinib in Dermatofibrosarcoma Protuberans",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Sarcoma Alliance for Research through Collaboration",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Dermatofibrosarcoma Protuberans"
      ],
      "interventions": [
        "imatinib mesylate"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00243191"
    },
    {
      "nctId": "NCT03425279",
      "briefTitle": "CAB-AXL-ADC Safety and Efficacy Study in Adult and Adolescent Patients With Sarcoma",
      "title": "CAB-AXL-ADC Safety and Efficacy Study in Adult and Adolescent Patients With Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "BioAtla, Inc.",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Undifferentiated Pleomorphic Sarcoma",
        "Myxofibrosarcoma"
      ],
      "interventions": [
        "CAB-AXL-ADC",
        "PD-1 inhibitor"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT03425279"
    },
    {
      "nctId": "NCT00154388",
      "briefTitle": "Phase II Study of Imatinib Mesylate in Patients With Life Threatening Malignant Rare Diseases",
      "title": "Phase II Study of Imatinib Mesylate in Patients With Life Threatening Malignant Rare Diseases",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Novartis Pharmaceuticals",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Life Threatening Diseases"
      ],
      "interventions": [
        "Imatinib mesylate"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00154388"
    },
    {
      "nctId": "NCT06239272",
      "briefTitle": "NRSTS2021, A Risk Adapted Study Evaluating Maintenance Pazopanib, Limited Margin, Dose-Escalated Radiation Therapy and Selinexor in Non-Rhabdomyosarcoma Soft Tissue Sarcoma (NRSTS)",
      "title": "NRSTS2021, A Risk Adapted Study Evaluating Maintenance Pazopanib, Limited Margin, Dose-Escalated Radiation Therapy and Selinexor in Non-Rhabdomyosarcoma Soft Tissue Sarcoma (NRSTS)",
      "studyType": "INTERVENTIONAL",
      "sponsor": "St. Jude Children's Research Hospital",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Adipocytic Neoplasm",
        "Liposarcoma",
        "Atypical Fibroxanthoma",
        "Angiomatoid Fibrous Histiocytoma",
        "Fibrosarcoma NOS",
        "Myxofibrosarcoma"
      ],
      "interventions": [
        "Surgical resection",
        "Proton beam radiation therapy",
        "Pazopanib",
        "Ifosfamide",
        "Doxorubicin"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT06239272"
    },
    {
      "nctId": "NCT07944105",
      "briefTitle": "SPARK UPS/MFS: Study Of BET Inhibition With ZEN003694 To Potentiate Anti-Tumor Responses With Radiotherapy To Kickstart Abscopal Effect In Metastatic Undifferentiated Pleomorphic Sarcoma (UPS) And Myxofibrosarcoma (MFS).",
      "title": "SPARK UPS/MFS: Study Of BET Inhibition With ZEN003694 To Potentiate Anti-Tumor Responses With Radiotherapy To Kickstart Abscopal Effect In Metastatic Undifferentiated Pleomorphic Sarcoma (UPS) And Myxofibrosarcoma (MFS).",
      "studyType": "INTERVENTIONAL",
      "sponsor": "M.D. Anderson Cancer Center",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Undifferentiated Pleomorphic Sarcoma",
        "Myxofibrosarcoma"
      ],
      "interventions": [
        "ZEN003694",
        "Radiation Therapy"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT07944105"
    },
    {
      "nctId": "NCT00474994",
      "briefTitle": "Sunitinib in Treating Patients With Metastatic, Locally Advanced, or Locally Recurrent Sarcomas",
      "title": "Sunitinib in Treating Patients With Metastatic, Locally Advanced, or Locally Recurrent Sarcomas",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Memorial Sloan Kettering Cancer Center",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Adult Malignant Fibrous Histiocytoma of Bone",
        "Desmoid Tumor",
        "Endometrial Cancer",
        "Ovarian Cancer",
        "Sarcoma",
        "Small Intestine Cancer"
      ],
      "interventions": [
        "sunitinib malate"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00474994"
    },
    {
      "nctId": "NCT06789172",
      "briefTitle": "A Phase 1, First-in-human Study of OKN4395 and Pembrolizumab in Patients With Solid Tumors",
      "title": "A Phase 1, First-in-human Study of OKN4395 and Pembrolizumab in Patients With Solid Tumors",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Epkin",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE1",
      "conditions": [
        "Solid Tumours",
        "Sarcoma",
        "HNSCC",
        "Non Small Cell Lung Cancer",
        "NSCLC",
        "Colorectal Cancer (CRC)"
      ],
      "interventions": [
        "OKN4395",
        "Pembrolizumab",
        "Fasting",
        "Fed",
        "H2 Receptor Antagonist"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT06789172"
    },
    {
      "nctId": "NCT00122473",
      "briefTitle": "Imatinib in Dermatofibrosarcoma Protuberans (DFSP)",
      "title": "Imatinib in Dermatofibrosarcoma Protuberans (DFSP)",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Dermatologic Cooperative Oncology Group",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Dermatofibrosarcoma"
      ],
      "interventions": [
        "Imatinib (Glivec)"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00122473"
    },
    {
      "nctId": "NCT06370871",
      "briefTitle": "Brightline-3: A Study to Find Out Whether Brigimadlin in Combination With Ezabenlimab Helps People With Advanced Soft Tissue Sarcoma",
      "title": "Brightline-3: A Study to Find Out Whether Brigimadlin in Combination With Ezabenlimab Helps People With Advanced Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Boehringer Ingelheim",
      "overallStatus": "WITHDRAWN",
      "status": "WITHDRAWN",
      "phase": "PHASE3",
      "conditions": [
        "Advanced Soft Tissue Sarcoma",
        "Undifferentiated Pleomorphic Sarcoma (UPS)",
        "Myxofibrosarcoma (MFS)"
      ],
      "interventions": [
        "Brigimadlin",
        "Ezabenlimab",
        "Gemcitabine",
        "Docetaxel"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT06370871"
    },
    {
      "nctId": "NCT04480502",
      "briefTitle": "ENVASARC: Envafolimab And Envafolimab With Ipilimumab In Patients With Undifferentiated Pleomorphic Sarcoma Or Myxofibrosarcoma",
      "title": "ENVASARC: Envafolimab And Envafolimab With Ipilimumab In Patients With Undifferentiated Pleomorphic Sarcoma Or Myxofibrosarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Tracon Pharmaceuticals Inc.",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "PHASE2",
      "conditions": [
        "Undifferentiated Pleomorphic Sarcoma",
        "Myxofibrosarcoma"
      ],
      "interventions": [
        "Envafolimab",
        "Ipilimumab"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT04480502"
    },
    {
      "nctId": "NCT05711615",
      "briefTitle": "Testing Low-Dose Common Chemotherapy (Liposomal Doxorubicin) in Combination With an Anti-Cancer Drug, Peposertib, in Advanced Sarcoma",
      "title": "Testing Low-Dose Common Chemotherapy (Liposomal Doxorubicin) in Combination With an Anti-Cancer Drug, Peposertib, in Advanced Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE1",
      "conditions": [
        "Metastatic Dedifferentiated Liposarcoma",
        "Metastatic Leiomyosarcoma",
        "Metastatic Myxofibrosarcoma",
        "Metastatic Sarcoma",
        "Metastatic Synovial Sarcoma",
        "Metastatic Undifferentiated Pleomorphic Sarcoma"
      ],
      "interventions": [
        "Biopsy Procedure",
        "Biospecimen Collection",
        "Computed Tomography",
        "Echocardiography Test",
        "Magnetic Resonance Imaging"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT05711615"
    },
    {
      "nctId": "NCT07169344",
      "briefTitle": "Hypofractionated, 3-week, Preoperative Proton or X-ray Radiotherapy for Patients With Localized Soft Tissue Sarcoma",
      "title": "Hypofractionated, 3-week, Preoperative Proton or X-ray Radiotherapy for Patients With Localized Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Oslo University Hospital",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Soft Tissue Sarcoma (Excluding GIST)",
        "Soft Tissue Sarcoma Adult",
        "Soft Tissue Sarcoma of the Trunk and Extremities",
        "Synovial Sarcomas",
        "Leiomyosarcoma",
        "Undifferentiated Pleomorphic Sarcoma (UPS)"
      ],
      "interventions": [
        "preoperative",
        "Quality of life",
        "Functional outcome"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT07169344"
    },
    {
      "nctId": "NCT00084630",
      "briefTitle": "Imatinib Mesylate in Treating Patients With Locally Recurrent or Metastatic Dermatofibrosarcoma Protuberans",
      "title": "Imatinib Mesylate in Treating Patients With Locally Recurrent or Metastatic Dermatofibrosarcoma Protuberans",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Adult Fibrosarcoma",
        "Dermatofibrosarcoma Protuberans",
        "Recurrent Adult Soft Tissue Sarcoma",
        "Stage IV Adult Soft Tissue Sarcoma"
      ],
      "interventions": [
        "imatinib mesylate",
        "laboratory biomarker analysis"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00084630"
    },
    {
      "nctId": "NCT00171912",
      "briefTitle": "Imatinib Mesylate in Patients With Various Types of Malignancies Involving Activated Tyrosine Kinase Enzymes",
      "title": "Imatinib Mesylate in Patients With Various Types of Malignancies Involving Activated Tyrosine Kinase Enzymes",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Novartis Pharmaceuticals",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Hypereosinophilic Syndrome",
        "Systemic Mastocytosis",
        "Chronic Myelomonocytic Leukemia",
        "Dermatofibrosarcoma"
      ],
      "interventions": [
        "imatinib mesylate"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00171912"
    },
    {
      "nctId": "NCT04242238",
      "briefTitle": "Study of DCC-3014 in Combination With Avelumab in Patients With Advanced or Metastatic Sarcomas",
      "title": "Study of DCC-3014 in Combination With Avelumab in Patients With Advanced or Metastatic Sarcomas",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Memorial Sloan Kettering Cancer Center",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1",
      "conditions": [
        "Sarcoma",
        "Advanced Sarcoma",
        "High Grade Sarcoma",
        "Leiomyosarcoma",
        "Undifferentiated Pleomorphic Sarcoma",
        "Myxofibrosarcoma"
      ],
      "interventions": [
        "DCC-3014",
        "Avelumab"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT04242238"
    },
    {
      "nctId": "NCT01046487",
      "briefTitle": "Imatinib Mesylate And Cyclophosphamide In Metronomic Administration: Dose Escalation Study Of Imatinib Mesylate",
      "title": "Imatinib Mesylate And Cyclophosphamide In Metronomic Administration: Dose Escalation Study Of Imatinib Mesylate",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Centre Oscar Lambret",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1",
      "conditions": [
        "Cancer"
      ],
      "interventions": [
        "Imatinib mesylate, Cyclophosphamide (Dosing level 1 )",
        "Imatinib mesylate, Cyclophosphamide (Dosing level 2)",
        "Imatinib mesylate, Cyclophosphamide (Dosing level 3)",
        "Blood sampling"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT01046487"
    },
    {
      "nctId": "NCT00085475",
      "briefTitle": "Imatinib Mesylate in Treating Patients With Locally Advanced or Metastatic Dermatofibrosarcoma Protuberans or Giant Cell Fibroblastoma",
      "title": "Imatinib Mesylate in Treating Patients With Locally Advanced or Metastatic Dermatofibrosarcoma Protuberans or Giant Cell Fibroblastoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "European Organisation for Research and Treatment of Cancer - EORTC",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Sarcoma"
      ],
      "interventions": [
        "imatinib mesylate",
        "conventional surgery"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00085475"
    },
    {
      "nctId": "NCT01962103",
      "briefTitle": "Study to Find a Safe Dose and Show Early Clinical Activity of Weekly Nab-paclitaxel in Pediatric Patients With Recurrent/ Refractory Solid Tumors",
      "title": "Study to Find a Safe Dose and Show Early Clinical Activity of Weekly Nab-paclitaxel in Pediatric Patients With Recurrent/ Refractory Solid Tumors",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Celgene",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Neuroblastoma",
        "Rhabdomyosarcoma",
        "Ewing's Sarcoma",
        "Ewing's Tumor",
        "Sarcoma, Ewing's",
        "Sarcomas, Epitheliod"
      ],
      "interventions": [
        "nab-paclitaxel",
        "nab-paclitaxel"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT01962103"
    },
    {
      "nctId": "NCT07173972",
      "briefTitle": "Dose-escalated, Hypofractionated, Definitive Proton Radiotherapy for Patients With Inoperable Soft Tissue Sarcoma.",
      "title": "Dose-escalated, Hypofractionated, Definitive Proton Radiotherapy for Patients With Inoperable Soft Tissue Sarcoma.",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Oslo University Hospital",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Soft Tissue Sarcoma (STS)",
        "Soft Tissue Sarcoma Adult",
        "Soft Tissue Sarcoma of the Trunk and Extremities",
        "Synovial Sarcomas",
        "Undifferentiated Pleomorphic Sarcoma (UPS)",
        "Myxofibrosarcoma"
      ],
      "interventions": [
        "Definitive radiotherapy"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT07173972"
    },
    {
      "nctId": "NCT00659360",
      "briefTitle": "AZD0530 in Treating Patients With Recurrent Locally Advanced or Metastatic Soft Tissue Sarcoma",
      "title": "AZD0530 in Treating Patients With Recurrent Locally Advanced or Metastatic Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Adult Fibrosarcoma",
        "Adult Leiomyosarcoma",
        "Adult Liposarcoma",
        "Adult Malignant Fibrous Histiocytoma",
        "Adult Rhabdomyosarcoma",
        "Dermatofibrosarcoma Protuberans"
      ],
      "interventions": [
        "saracatinib"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00659360"
    },
    {
      "nctId": "NCT03651375",
      "briefTitle": "Hypofractionated Radiotherapy With Sequential Chemotherapy in Marginally Resectable Soft Tissue Sarcomas of Extremities or Trunk Wall",
      "title": "Hypofractionated Radiotherapy With Sequential Chemotherapy in Marginally Resectable Soft Tissue Sarcomas of Extremities or Trunk Wall",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Maria Sklodowska-Curie National Research Institute of Oncology",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "PHASE2",
      "conditions": [
        "Sarcoma",
        "Fibrosarcoma",
        "Leiomyosarcoma",
        "Liposarcoma",
        "Myosarcoma",
        "Histiocytic Sarcoma"
      ],
      "interventions": [
        "Sequential chemotherapy - 3 courses of AI",
        "Hypofractionated radiotherapy"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT03651375"
    },
    {
      "nctId": "NCT00346164",
      "briefTitle": "Observation, Radiation Therapy, Combination Chemotherapy, and/or Surgery in Treating Young Patients With Soft Tissue Sarcoma",
      "title": "Observation, Radiation Therapy, Combination Chemotherapy, and/or Surgery in Treating Young Patients With Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Children's Oncology Group",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE3",
      "conditions": [
        "Adult Alveolar Soft-part Sarcoma",
        "Adult Angiosarcoma",
        "Adult Epithelioid Sarcoma",
        "Adult Extraskeletal Chondrosarcoma",
        "Adult Extraskeletal Osteosarcoma",
        "Adult Fibrosarcoma"
      ],
      "interventions": [
        "doxorubicin hydrochloride",
        "clinical observation",
        "therapeutic conventional surgery",
        "3-dimensional conformal radiation therapy",
        "ifosfamide"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00346164"
    },
    {
      "nctId": "NCT05116800",
      "briefTitle": "Phase 2 Study of 9-ING-41 With Chemotherapy in Sarcoma",
      "title": "Phase 2 Study of 9-ING-41 With Chemotherapy in Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Brown University",
      "overallStatus": "WITHDRAWN",
      "status": "WITHDRAWN",
      "phase": "PHASE2",
      "conditions": [
        "Soft Tissue Sarcoma",
        "Undifferentiated Pleomorphic Sarcoma",
        "Myxofibrosarcoma",
        "Leiomyosarcoma",
        "Liposarcoma",
        "Angiosarcoma"
      ],
      "interventions": [
        "Gemcitabine",
        "9-ING-41",
        "Docetaxel"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT05116800"
    },
    {
      "nctId": "NCT00334984",
      "briefTitle": "Glutamine in Preventing Oral Mucositis in Patients Receiving Chemotherapy for Sarcoma",
      "title": "Glutamine in Preventing Oral Mucositis in Patients Receiving Chemotherapy for Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Children's Oncology Group",
      "overallStatus": "WITHDRAWN",
      "status": "WITHDRAWN",
      "phase": "NA",
      "conditions": [
        "Childhood Malignant Fibrous Histiocytoma of Bone",
        "Sarcoma"
      ],
      "interventions": [
        "glutamine",
        "chemoprotection",
        "management of therapy complications",
        "therapeutic nutritional supplementation"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00334984"
    },
    {
      "nctId": "NCT03381846",
      "briefTitle": "Treatment of Dermatofibrosarcoma Protuberans in Patients 10 Years and Younger",
      "title": "Treatment of Dermatofibrosarcoma Protuberans in Patients 10 Years and Younger",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Mayo Clinic",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "NA",
      "conditions": [
        "Dermatofibrosarcoma Protuberans"
      ],
      "interventions": [
        "MOHS micrographic surgery",
        "Wide local excision"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT03381846"
    },
    {
      "nctId": "NCT02584309",
      "briefTitle": "Doxorubicin With Upfront Dexrazoxane for the Treatment of Advanced or Metastatic Soft Tissue Sarcoma",
      "title": "Doxorubicin With Upfront Dexrazoxane for the Treatment of Advanced or Metastatic Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Washington University School of Medicine",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Sarcoma, Soft Tissue",
        "Soft Tissue Sarcoma",
        "Undifferentiated Pleomorphic Sarcoma",
        "Leiomyosarcoma",
        "Liposarcoma",
        "Synovial Sarcoma"
      ],
      "interventions": [
        "Dexrazoxane",
        "Doxorubicin"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT02584309"
    },
    {
      "nctId": "NCT00720174",
      "briefTitle": "Cixutumumab and Doxorubicin Hydrochloride in Treating Patients With Unresectable, Locally Advanced, or Metastatic Soft Tissue Sarcoma",
      "title": "Cixutumumab and Doxorubicin Hydrochloride in Treating Patients With Unresectable, Locally Advanced, or Metastatic Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1",
      "conditions": [
        "Adult Angiosarcoma",
        "Adult Desmoplastic Small Round Cell Tumor",
        "Adult Epithelioid Sarcoma",
        "Adult Extraskeletal Myxoid Chondrosarcoma",
        "Adult Extraskeletal Osteosarcoma",
        "Adult Fibrosarcoma"
      ],
      "interventions": [
        "Cixutumumab",
        "Doxorubicin Hydrochloride",
        "Laboratory Biomarker Analysis"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT00720174"
    },
    {
      "nctId": "NCT01059656",
      "briefTitle": "Phase II Pazopanib Study in Advanced Dermatofibrosarcomas",
      "title": "Phase II Pazopanib Study in Advanced Dermatofibrosarcomas",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Assistance Publique - Hôpitaux de Paris",
      "overallStatus": "TERMINATED",
      "status": "TERMINATED",
      "phase": "PHASE2",
      "conditions": [
        "Dermatofibrosarcomas of DARIER FERRAND(DFSP)"
      ],
      "interventions": [
        "Pazopanib"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT01059656"
    },
    {
      "nctId": "NCT06610071",
      "briefTitle": "NIFR Image-guided Surgery for Malignant Soft Tissue Tumor With Low-dose SWIG Technique",
      "title": "NIFR Image-guided Surgery for Malignant Soft Tissue Tumor With Low-dose SWIG Technique",
      "studyType": "INTERVENTIONAL",
      "sponsor": "The Plastic Surgery Hospital, Chinese Academy of Medical Sciences and Peking Union Medical College",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "PHASE1",
      "conditions": [
        "Dermatofibrosarcoma Protuberans (DFSP)",
        "Skin Squamous Cell Carcinoma"
      ],
      "interventions": [
        "ICG administration",
        "ICG administration",
        "ICG administration",
        "ICG administration"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT06610071"
    },
    {
      "nctId": "NCT02310503",
      "briefTitle": "Spanish Registry of Mohs Surgery",
      "title": "Spanish Registry of Mohs Surgery",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Fundación Academia Española de Dermatología",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "NA",
      "conditions": [
        "Skin Neoplasms",
        "Carcinoma, Basal Cell",
        "Carcinoma, Squamous Cell",
        "Dermatofibrosarcoma",
        "Melanoma",
        "Histiocytoma, Malignant Fibrous"
      ],
      "interventions": [
        "Mohs surgery"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT02310503"
    },
    {
      "nctId": "NCT01154452",
      "briefTitle": "Vismodegib and Gamma-Secretase/Notch Signalling Pathway Inhibitor RO4929097 in Treating Patients With Advanced or Metastatic Sarcoma",
      "title": "Vismodegib and Gamma-Secretase/Notch Signalling Pathway Inhibitor RO4929097 in Treating Patients With Advanced or Metastatic Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Adult Alveolar Soft Part Sarcoma",
        "Adult Angiosarcoma",
        "Adult Desmoplastic Small Round Cell Tumor",
        "Adult Epithelioid Hemangioendothelioma",
        "Adult Epithelioid Sarcoma",
        "Adult Extraskeletal Myxoid Chondrosarcoma"
      ],
      "interventions": [
        "Gamma-Secretase Inhibitor RO4929097",
        "Laboratory Biomarker Analysis",
        "Pharmacological Study",
        "Vismodegib"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT01154452"
    },
    {
      "nctId": "NCT02601209",
      "briefTitle": "Sapanisertib or Pazopanib Hydrochloride in Treating Patients With Locally Advanced or Metastatic Sarcoma",
      "title": "Sapanisertib or Pazopanib Hydrochloride in Treating Patients With Locally Advanced or Metastatic Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "TERMINATED",
      "status": "TERMINATED",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "High Grade Sarcoma",
        "Metastatic Leiomyosarcoma",
        "Metastatic Malignant Peripheral Nerve Sheath Tumor",
        "Metastatic Synovial Sarcoma",
        "Metastatic Undifferentiated Pleomorphic Sarcoma",
        "Metastatic Unresectable Sarcoma"
      ],
      "interventions": [
        "Pazopanib",
        "Pazopanib Hydrochloride",
        "Sapanisertib"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT02601209"
    },
    {
      "nctId": "NCT04420975",
      "briefTitle": "Nivolumab and BO-112 Before Surgery for the Treatment of Resectable Soft Tissue Sarcoma",
      "title": "Nivolumab and BO-112 Before Surgery for the Treatment of Resectable Soft Tissue Sarcoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Jonsson Comprehensive Cancer Center",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1",
      "conditions": [
        "Leiomyosarcoma",
        "Malignant Peripheral Nerve Sheath Tumor",
        "Myxofibrosarcoma",
        "Pleomorphic Rhabdomyosarcoma",
        "Resectable Dedifferentiated Liposarcoma",
        "Resectable Soft Tissue Sarcoma"
      ],
      "interventions": [
        "Definitive Surgical Resection",
        "Nanoplexed Poly I:C BO-112",
        "Nivolumab",
        "Radiation Therapy"
      ],
      "hasChinaSite": false,
      "url": "https://clinicaltrials.gov/study/NCT04420975"
    }
  ]
};
