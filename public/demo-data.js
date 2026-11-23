/**
 * demo-data.js
 * 小隆宝 FibroPal · 演示患者病程与指标全量数据集
 */
window.DEMO_DATA = {
  TODAY: '2026-02-20',
  profiles: [
    {
      id: 'p-1',
      profile_key: 'p-1',
      name: '陆宏伟',
      age: 42,
      sex: '男',
      is_demo: 1,
      pathology_type: 'DFSP 经典型',
      molecular_marker: 'COL1A1-PDGFB 融合阳性',
      tumor_location: '背部躯干中央',
      surgery_status: '广泛扩大切除术后（切缘阴性）',
      target_therapy: '甲磺酸伊马替尼 400mg/日（术后辅助）',
      records_count: 28,
      last_update: '2026-02-18',
      treatments: [
        { id: 't-1', type: 'surgery', name: '背部病灶广泛扩大切除术', date: '2025-10-20', note: '肉眼切缘 2.5cm，深达肌膜' },
        { id: 't-2', type: 'medication', name: '甲磺酸伊马替尼胶囊 400mg qd', startDate: '2025-11-01', endDate: '2026-02-20', note: '靶向辅助治疗' }
      ],
      metrics: {
        TUMOR_MAX_DIAMETER_CM: [
          { date: '2025-08-10', value: 4.8, note: '初诊超声测量' },
          { date: '2025-09-15', value: 5.2, note: '术前 MRI 评估' },
          { date: '2025-10-20', value: 0.0, note: '根治性切除后' }
        ],
        LATERAL_MARGIN_MM: [
          { date: '2025-10-20', value: 22.0, note: '病理大体水平切缘最窄处 22mm' }
        ],
        FASCIA_MARGIN_MM: [
          { date: '2025-10-20', value: 6.0, note: '病理基底深层深筋膜切缘 6mm' }
        ],
        WBC_COUNT: [
          { date: '2025-11-01', value: 6.8, note: '服药前基线' },
          { date: '2025-12-01', value: 5.4, note: '服药1个月' },
          { date: '2026-01-10', value: 4.2, note: '服药2个月' },
          { date: '2026-02-15', value: 4.6, note: '复查' }
        ],
        ANC_COUNT: [
          { date: '2025-11-01', value: 4.1, note: '服药前基线' },
          { date: '2025-12-01', value: 3.2, note: '服药1个月' },
          { date: '2026-01-10', value: 2.1, note: '中性粒绝对值下移' },
          { date: '2026-02-15', value: 2.5, note: '恢复稳定' }
        ],
        ALT_U_L: [
          { date: '2025-11-01', value: 28.0, note: '基线正常' },
          { date: '2025-12-01', value: 46.0, note: '轻度升温' },
          { date: '2026-01-10', value: 58.0, note: '复查 ALT 58' },
          { date: '2026-02-15', value: 38.0, note: '回落至 38' }
        ],
        EDEMA_GRADE: [
          { date: '2025-11-01', value: 0, note: '无水肿' },
          { date: '2025-12-01', value: 1, note: '晨起眼睑轻度水肿' },
          { date: '2026-01-10', value: 2, note: '双下肢轻度凹陷性水肿' },
          { date: '2026-02-15', value: 1, note: '控制为晨起轻微水肿' }
        ],
        LOCAL_DISTRESS: [
          { date: '2025-10-25', value: 3, note: '术后创面紧绷' },
          { date: '2025-11-15', value: 2, note: '创面愈合良好' },
          { date: '2025-12-20', value: 1, note: '偶有刺痒' },
          { date: '2026-02-15', value: 0, note: '无不适感' }
        ]
      },
      feelings: [
        { id: 'f-1', date: '2025-10-22', content: '术后第2天，背部切口缝合较紧，拉扯感明显，睡眠浅，担心翻身拉裂创口。', is_private: 1 },
        { id: 'f-2', date: '2025-11-05', content: '开始服用伊马替尼第5天，上午稍有轻微恶心感，饭后随餐服用感觉好转。', is_private: 1 },
        { id: 'f-3', date: '2026-01-12', content: '晨起照镜子看到眼眶周围略微浮肿，按医嘱减少晚间饮水，注意监测体重。', is_private: 1 }
      ]
    },
    {
      id: 'p-2',
      profile_key: 'p-2',
      name: '许雅婷',
      age: 36,
      sex: '女',
      is_demo: 1,
      pathology_type: 'DFSP 隆起结节型',
      molecular_marker: 'COL1A1-PDGFB 融合阳性',
      tumor_location: '左大腿前外侧',
      surgery_status: '拟行新辅助靶向后评估切除',
      target_therapy: '甲磺酸伊马替尼 400mg/日（新辅助靶向中）',
      records_count: 19,
      last_update: '2026-02-16',
      treatments: [
        { id: 't-3', type: 'medication', name: '甲磺酸伊马替尼胶囊 400mg qd', startDate: '2025-09-20', endDate: '2026-02-20', note: '新辅助靶向治疗（缩小瘤体便于保功能手术）' }
      ],
      metrics: {
        TUMOR_MAX_DIAMETER_CM: [
          { date: '2025-09-01', value: 6.5, note: '基线肿瘤最长径 6.5cm' },
          { date: '2025-11-10', value: 5.1, note: '服药2个月评估缩至 5.1cm' },
          { date: '2026-01-15', value: 3.8, note: '服药4个月评估进一步降至 3.8cm' }
        ],
        LATERAL_MARGIN_MM: [],
        FASCIA_MARGIN_MM: [],
        WBC_COUNT: [
          { date: '2025-09-15', value: 7.2, note: '靶向前基线' },
          { date: '2025-11-12', value: 4.8, note: '2月复查' },
          { date: '2026-01-18', value: 4.1, note: '4月复查' }
        ],
        ANC_COUNT: [
          { date: '2025-09-15', value: 4.5, note: '基线' },
          { date: '2025-11-12', value: 2.6, note: '2月' },
          { date: '2026-01-18', value: 2.0, note: '4月' }
        ],
        ALT_U_L: [
          { date: '2025-09-15', value: 22.0, note: '基线' },
          { date: '2025-11-12', value: 34.0, note: '2月' },
          { date: '2026-01-18', value: 42.0, note: '4月' }
        ],
        EDEMA_GRADE: [
          { date: '2025-09-15', value: 0, note: '基线' },
          { date: '2025-11-12', value: 1, note: '轻度眼周浮肿' },
          { date: '2026-01-18', value: 1, note: '晨起微肿' }
        ],
        LOCAL_DISTRESS: [
          { date: '2025-09-01', value: 4, note: '皮损肿胀压痛' },
          { date: '2025-11-10', value: 2, note: '质地变软，压痛减轻' },
          { date: '2026-01-15', value: 1, note: '体积明显缩小' }
        ]
      },
      feelings: [
        { id: 'f-4', date: '2025-09-25', content: '得知属于罕见肉瘤时情绪波动很大，好在基因检测提示 PDGFB 融合阳性，医生建议先靶向缩小。', is_private: 1 },
        { id: 'f-5', date: '2025-12-02', content: '摸到大腿上的肿块确实软化缩减了一圈，走路受牵拉感减轻很多，信心大增。', is_private: 1 }
      ]
    }
  ]
};
