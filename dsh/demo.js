/**
 * 合成演示档案播种（小隆宝 FibroPal · 隆突性皮肤纤维肉瘤工作台）。
 *
 * 档案 A：陆宏伟（42岁，背部假包膜隆起结节，扩大切除侧切缘 22mm + 深层深筋膜完整切除 8mm，COL1A1-PDGFB 融合阳性，术后随访期，含私密感受）
 * 档案 B：许雅婷（36岁，伴纤维肉瘤样变 FS-DFSP 肺转移高危，口服伊马替尼靶向治疗 14 个月随访期，含 8 点血象/ALT/水肿/触痛流水及连续胸部 CT 随访）
 */

export const METRIC_GROUPS_SEED = [
  { category: 'primary_lesion', title: '病灶与外侧切缘', sort_order: 1 },
  { category: 'fascia_local', title: '深面筋膜与局部术区', sort_order: 2 },
  { category: 'bone_marrow', title: '靶向骨髓毒性', sort_order: 3 },
  { category: 'liver_edema', title: '靶向肝毒性与水肿', sort_order: 4 },
];

export const METRIC_DEFS_SEED = [
  {
    key: 'TUMOR_MAX_DIAMETER_CM',
    title: '肿瘤最大基底直径',
    category: 'primary_lesion',
    unit: 'cm',
    dec: 1,
    cat_type: 'lab_abs',
    band_low: null,
    band_high: 5.0,
    color: '#b95023',
    sort_order: 1,
  },
  {
    key: 'LATERAL_MARGIN_MM',
    title: '外侧组织学切缘距离',
    category: 'primary_lesion',
    unit: 'mm',
    dec: 0,
    cat_type: 'lab_abs',
    band_low: 20.0,
    band_high: null,
    color: '#387c6d',
    sort_order: 2,
  },
  {
    key: 'FASCIA_MARGIN_MM',
    title: '深面筋膜切缘距离',
    category: 'fascia_local',
    unit: 'mm',
    dec: 1,
    cat_type: 'lab_abs',
    band_low: 5.0,
    band_high: null,
    color: '#2a6f97',
    sort_order: 3,
  },
  {
    key: 'LOCAL_DISTRESS',
    title: '术区硬结/触痛自评',
    category: 'fascia_local',
    unit: '分',
    dec: 0,
    cat_type: 'self_node',
    band_low: 0,
    band_high: 3,
    color: '#a05c32',
    sort_order: 4,
  },
  {
    key: 'WBC_COUNT',
    title: '白细胞计数',
    category: 'bone_marrow',
    unit: '10^9/L',
    dec: 1,
    cat_type: 'lab_abs',
    band_low: 3.5,
    band_high: 9.5,
    color: '#52796f',
    sort_order: 5,
  },
  {
    key: 'ANC_COUNT',
    title: '中性粒细胞绝对值',
    category: 'bone_marrow',
    unit: '10^9/L',
    dec: 1,
    cat_type: 'lab_abs',
    band_low: 1.8,
    band_high: 6.3,
    color: '#40916c',
    sort_order: 6,
  },
  {
    key: 'ALT_U_L',
    title: '丙氨酸氨基转移酶 (ALT)',
    category: 'liver_edema',
    unit: 'U/L',
    dec: 0,
    cat_type: 'lab_abs',
    band_low: 0,
    band_high: 50,
    color: '#d97706',
    sort_order: 7,
  },
  {
    key: 'EDEMA_GRADE',
    title: '周围水肿分级',
    category: 'liver_edema',
    unit: '级',
    dec: 0,
    cat_type: 'self_node',
    band_low: 0,
    band_high: 1,
    color: '#6d597a',
    sort_order: 8,
  },
];

export const SECTION_TITLES_SEED = [
  { key: 'pathology', title: '亚型与病理', ord: 1 },
  { key: 'surgery', title: '扩大切除与切缘', ord: 2 },
  { key: 'reconstruction', title: '创面修复与愈合', ord: 3 },
  { key: 'targeted', title: '伊马替尼靶向记录', ord: 4 },
  { key: 'imaging', title: '局部超声与胸部CT', ord: 5 },
  { key: 'labs', title: '核心化验与监测', ord: 6 },
  { key: 'feelings', title: '心情与照护者记录', ord: 7 },
  { key: 'trials', title: '临床试验关注', ord: 8 },
  { key: 'prep', title: '下次门诊就医准备', ord: 9 },
];

export function hasDemoData(db) {
  const row = db.prepare('SELECT COUNT(*) AS c FROM subjects WHERE is_demo = 1').get();
  return Boolean(row && row.c > 0);
}

export function seedDemoData(db) {
  if (hasDemoData(db)) return { skipped: true, profiles: 2 };

  db.exec('BEGIN');
  try {
    // 1. 指标分类与定义
    const insGroup = db.prepare('INSERT OR REPLACE INTO metric_group_titles (category, title, sort_order) VALUES (?,?,?)');
    for (const g of METRIC_GROUPS_SEED) insGroup.run(g.category, g.title, g.sort_order);

    const insMetric = db.prepare(`INSERT OR REPLACE INTO metric_defs
      (key, title, category, unit, dec, cat_type, band_low, band_high, color, sort_order)
      VALUES (?,?,?,?,?,?,?,?,?,?)`);
    for (const m of METRIC_DEFS_SEED) {
      insMetric.run(m.key, m.title, m.category, m.unit, m.dec, m.cat_type, m.band_low, m.band_high, m.color, m.sort_order);
    }

    // 2. 档案 A：陆宏伟
    const insSubject = db.prepare(`INSERT INTO subjects
      (profile_key, name, age, meta, headline, action_plan, dash_keys, created_on, is_demo)
      VALUES (?,?,?,?,?,?,?,?,1)`);

    const dashKeysA = JSON.stringify(['TUMOR_MAX_DIAMETER_CM', 'LATERAL_MARGIN_MM', 'FASCIA_MARGIN_MM', 'LOCAL_DISTRESS']);
    insSubject.run(
      'demo_a_lu',
      '陆宏伟',
      42,
      '42 岁 · 躯干背部 · 扩大切除术后随访中',
      '背部结节 2.5cm 扩大切除术 + 深筋膜切除术后早期恢复期，COL1A1-PDGFB 融合阳性，外侧切缘 22mm，深筋膜切缘 8mm',
      '3–6 个月常规复查术区高频超声与胸部平扫；若出现局部硬结及时就医',
      dashKeysA,
      '2026-11-23'
    );

    // 档案 B：许雅婷
    const dashKeysB = JSON.stringify(['WBC_COUNT', 'ANC_COUNT', 'ALT_U_L', 'EDEMA_GRADE']);
    insSubject.run(
      'demo_b_xu',
      '许雅婷',
      36,
      '36 岁 · 右大腿 FS-DFSP · 伊马替尼靶向治疗中',
      '右大腿 FS-DFSP（肉瘤样成分 25%）肺转移高危，口服伊马替尼靶向治疗 14 个月随访期，连续胸部 HRCT 阴性',
      '维持甲磺酸伊马替尼 400mg/d 口服；每 3 个月复查胸部 HRCT 与局部超声/MRI，监测血常规与肝功能',
      dashKeysB,
      '2026-11-23'
    );

    // 3. 节标题
    const insSec = db.prepare('INSERT INTO section_titles (profile_key, key, title, ord) VALUES (?,?,?,?)');
    for (const p of ['demo_a_lu', 'demo_b_xu']) {
      for (const s of SECTION_TITLES_SEED) insSec.run(p, s.key, s.title, s.ord);
    }

    // 4. 病理表 dfsp_pathology
    const insPathology = db.prepare(`INSERT INTO dfsp_pathology
      (record_id, profile_key, biopsy_date, specimen_site, histological_pattern, fs_component_present, col1a1_pdgfb_fusion_status, cd34_expression, source_facility, report_doc_id)
      VALUES (?,?,?,?,?,?,?,?,?,?)`);

    insPathology.run(
      'path-a-1',
      'demo_a_lu',
      '2026-09-15',
      '背部皮下肿物扩大切除标本',
      '梭形细胞呈特征性席纹状/车辐状排列，浸润真皮及皮下脂肪呈蜂窝状指状延伸',
      0,
      '阳性（FISH 证实 t(17;22)(q22;q13.1) 易位 / PDGFB 重排）',
      '弥漫强阳性 (+++)',
      '复旦大学附属肿瘤医院病理科',
      'doc-a-path-01'
    );

    insPathology.run(
      'path-b-1',
      'demo_b_xu',
      '2025-08-10',
      '右大腿近端肿物切除标本',
      '隆突性皮肤纤维肉瘤伴纤维肉瘤样变（FS-DFSP），见密集束状/人字形肉瘤区',
      1,
      '阳性（RT-PCR 检出 COL1A1-PDGFB 融合转录本）',
      '普通区 CD34 (+++)，FS-DFSP 高级别肉瘤变性区脱失',
      '北京大学肿瘤医院病理科',
      'doc-b-path-01'
    );

    // 5. 手术记录 wide_excisions
    const insExcision = db.prepare(`INSERT INTO wide_excisions
      (surgery_id, profile_key, surgery_date, surgical_approach, lateral_margin_mm, deep_fascia_margin_mm, fascia_layer_resected, margin_clear_status, surgeon_name, hospital_name, notes)
      VALUES (?,?,?,?,?,?,?,?,?,?,?)`);

    insExcision.run(
      'surg-a-1',
      'demo_a_lu',
      '2026-09-15',
      '背部肿瘤扩大切除术 + 深筋膜切除 + 局部旋转皮瓣成形术',
      22.0,
      8.0,
      1,
      '切缘阴性（R0 根治，外侧切缘 ≥20mm，深筋膜完整切除）',
      '严主任',
      '复旦大学附属肿瘤医院骨与软组织科',
      '原发结节约 2.5cm，沿边界外 3cm 设计切缘，深部切除深筋膜整层，术中冷冻切片阴性'
    );

    insExcision.run(
      'surg-b-1',
      'demo_b_xu',
      '2025-08-10',
      '右大腿近端外侧肿瘤广泛扩大切除术',
      12.0,
      1.5,
      1,
      '切缘阴性（微观近切缘，深筋膜切缘距股四头肌肌膜 1.5mm）',
      '张教授',
      '北京大学肿瘤医院骨与软组织肿瘤科',
      '原发肿块基底直径 6.5cm，因紧邻肌束受限，深面切除阔筋膜整层，切缘病理提示近切缘（1.5mm）'
    );

    // 6. 修复 defect_repairs
    const insRepair = db.prepare(`INSERT INTO defect_repairs
      (repair_id, profile_key, surgery_date, repair_type, graft_or_flap_type, healing_assessment, hospital_name)
      VALUES (?,?,?,?,?,?,?)`);

    insRepair.run(
      'repair-a-1',
      'demo_a_lu',
      '2026-09-15',
      '皮瓣移植',
      '局部真皮旋转推进皮瓣',
      '术后皮瓣血运良好，边缘愈合无坏死，未见感染',
      '复旦大学附属肿瘤医院'
    );

    // 7. 靶向用药 imatinib_therapies
    const insTargeted = db.prepare(`INSERT INTO imatinib_therapies
      (therapy_id, profile_key, daily_dose_mg, started_on, ended_on, interruption_reason, adherence_status, prescriber, notes)
      VALUES (?,?,?,?,?,?,?,?,?)`);

    insTargeted.run(
      'imatinib-b-1',
      'demo_b_xu',
      400.0,
      '2025-09-15',
      null,
      null,
      '规律服药，未发生漏服',
      '李主任医师',
      '针对切缘较近及 FS-DFSP 恶性成分，术后口服甲磺酸伊马替尼 400mg/d 辅助/靶向维持，定期监测血常规与 ALT'
    );

    // 8. 影像记录 local_imaging_logs & chest_ct_screenings
    const insLocalImg = db.prepare(`INSERT INTO local_imaging_logs
      (imaging_id, profile_key, imaging_date, modality_type, examination_site, recurrence_suspected, report_text, hospital_name)
      VALUES (?,?,?,?,?,?,?,?)`);

    insLocalImg.run(
      'img-a-1',
      'demo_a_lu',
      '2026-11-18',
      '浅表高频超声',
      '背部手术术区',
      0,
      '背部皮下软组织层次清晰，术床见术后纤维瘢痕改变，未见明确异常低回声实性结节，未见异常血流信号。',
      '复旦大学附属肿瘤医院'
    );

    insLocalImg.run(
      'img-b-1',
      'demo_b_xu',
      '2026-11-18',
      '增强 MRI',
      '右大腿近端软组织',
      0,
      '右大腿阔筋膜区术后改变，局部信号均匀，增强后未见异常结节状异常强化灶，周围肌群无浸润。',
      '北京大学肿瘤医院'
    );

    const insChest = db.prepare(`INSERT INTO chest_ct_screenings
      (scan_id, profile_key, scan_date, nodule_count_detected, largest_nodule_mm, metastasis_suspected, report_text, hospital_name)
      VALUES (?,?,?,?,?,?,?,?)`);

    insChest.run(
      'chest-a-1',
      'demo_a_lu',
      '2026-11-18',
      0,
      null,
      0,
      '双肺实质清晰，未见实质性活动性病灶，无胸水，纵隔淋巴结无肿大。',
      '复旦大学附属肿瘤医院'
    );

    insChest.run(
      'chest-b-1',
      'demo_b_xu',
      '2026-11-18',
      0,
      null,
      0,
      '胸部 HRCT 平扫：两肺未见结节性高密度灶，无结节状转移灶，肺门纵隔未见肿大淋巴结（对比 2025-09、2026-05 均无变化）。',
      '北京大学肿瘤医院'
    );

    // 9. 自评打点 edema_logs & local_distress_logs
    const insEdema = db.prepare(`INSERT INTO edema_logs
      (log_id, profile_key, recorded_on, recorded_level, affected_region, is_private)
      VALUES (?,?,?,?,?,?)`);
    const insDistress = db.prepare(`INSERT INTO local_distress_logs
      (log_id, profile_key, recorded_on, recorded_score, induration_noted, pain_level_nrs, is_private)
      VALUES (?,?,?,?,?,?,?)`);

    insEdema.run('edema-a-1', 'demo_a_lu', '2026-11-18', 0, '背部术区', 0);
    insDistress.run('distress-a-1', 'demo_a_lu', '2026-11-18', 2, 1, 2, 0);

    // 10. 核心化验流水 lab_results
    const insLab = db.prepare(`INSERT INTO lab_results
      (result_id, profile_key, metric_key, measured_on, numeric_value, unit, ref_low, ref_high, recorded_method, testing_facility, report_code, is_private, created_on)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,datetime('now'))`);

    // 档案 A 化验
    insLab.run('lab-a-1', 'demo_a_lu', 'TUMOR_MAX_DIAMETER_CM', '2026-09-15', 2.5, 'cm', null, 5.0, '大体标本测量', '复旦肿瘤病理科', 'PATH-A01', 0);
    insLab.run('lab-a-2', 'demo_a_lu', 'LATERAL_MARGIN_MM', '2026-09-15', 22.0, 'mm', 20.0, null, '显微测量', '复旦肿瘤病理科', 'PATH-A01', 0);
    insLab.run('lab-a-3', 'demo_a_lu', 'FASCIA_MARGIN_MM', '2026-09-15', 8.0, 'mm', 5.0, null, '深筋膜镜检测量', '复旦肿瘤病理科', 'PATH-A01', 0);
    insLab.run('lab-a-4', 'demo_a_lu', 'WBC_COUNT', '2026-11-18', 6.1, '10^9/L', 3.5, 9.5, '血液自动分析仪', '复旦肿瘤检验科', 'LAB-A02', 0);
    insLab.run('lab-a-5', 'demo_a_lu', 'ANC_COUNT', '2026-11-18', 3.8, '10^9/L', 1.8, 6.3, '血液自动分析仪', '复旦肿瘤检验科', 'LAB-A02', 0);
    insLab.run('lab-a-6', 'demo_a_lu', 'ALT_U_L', '2026-11-18', 24.0, 'U/L', 0, 50, '生化速率法', '复旦肿瘤检验科', 'LAB-A02', 0);
    insLab.run('lab-a-7', 'demo_a_lu', 'EDEMA_GRADE', '2026-11-18', 0, '级', 0, 1, '患者客观自评', '患者自填', null, 0);
    insLab.run('lab-a-8', 'demo_a_lu', 'LOCAL_DISTRESS', '2026-11-18', 2, '分', 0, 3, '患者客观自评', '患者自填', null, 0);

    // 档案 B：基线切缘 + 8 个时间点化验流水
    insLab.run('lab-b-base-1', 'demo_b_xu', 'TUMOR_MAX_DIAMETER_CM', '2025-08-10', 6.5, 'cm', null, 5.0, '大体标本测量', '北大肿瘤病理科', 'PATH-B01', 0);
    insLab.run('lab-b-base-2', 'demo_b_xu', 'LATERAL_MARGIN_MM', '2025-08-10', 12.0, 'mm', 20.0, null, '显微测量', '北大肿瘤病理科', 'PATH-B01', 0);
    insLab.run('lab-b-base-3', 'demo_b_xu', 'FASCIA_MARGIN_MM', '2025-08-10', 1.5, 'mm', 5.0, null, '肌膜距离显微测量', '北大肿瘤病理科', 'PATH-B01', 0);

    const timelineB = [
      { d: '2025-09-10', wbc: 6.8, anc: 4.2, alt: 22, edema: 0, pain: 3 },
      { d: '2025-10-15', wbc: 4.5, anc: 2.6, alt: 35, edema: 1, pain: 2 },
      { d: '2025-12-18', wbc: 3.6, anc: 1.8, alt: 48, edema: 2, pain: 1 },
      { d: '2026-02-25', wbc: 3.8, anc: 1.9, alt: 55, edema: 1, pain: 1 },
      { d: '2026-05-15', wbc: 4.1, anc: 2.2, alt: 38, edema: 1, pain: 0 },
      { d: '2026-07-20', wbc: 3.4, anc: 1.6, alt: 62, edema: 2, pain: 1 },
      { d: '2026-09-28', wbc: 4.2, anc: 2.3, alt: 41, edema: 1, pain: 0 },
      { d: '2026-11-18', wbc: 4.0, anc: 2.1, alt: 36, edema: 1, pain: 0 },
    ];

    let bSeq = 1;
    for (const pt of timelineB) {
      insLab.run(`lab-b-wbc-${bSeq}`, 'demo_b_xu', 'WBC_COUNT', pt.d, pt.wbc, '10^9/L', 3.5, 9.5, '全自动五分类血球仪', '北大肿瘤检验科', `LAB-B-${bSeq}`, 0);
      insLab.run(`lab-b-anc-${bSeq}`, 'demo_b_xu', 'ANC_COUNT', pt.d, pt.anc, '10^9/L', 1.8, 6.3, '全自动五分类血球仪', '北大肿瘤检验科', `LAB-B-${bSeq}`, 0);
      insLab.run(`lab-b-alt-${bSeq}`, 'demo_b_xu', 'ALT_U_L', pt.d, pt.alt, 'U/L', 0, 50, '生化速率法', '北大肿瘤检验科', `LAB-B-${bSeq}`, 0);
      insLab.run(`lab-b-edema-${bSeq}`, 'demo_b_xu', 'EDEMA_GRADE', pt.d, pt.edema, '级', 0, 1, '患者客观自评', '自测记录', null, 0);
      insLab.run(`lab-b-pain-${bSeq}`, 'demo_b_xu', 'LOCAL_DISTRESS', pt.d, pt.pain, '分', 0, 3, '患者客观自评', '自测记录', null, 0);

      insEdema.run(`edema-b-${bSeq}`, 'demo_b_xu', pt.d, pt.edema, '眼睑及双下肢轻度', 0);
      insDistress.run(`distress-b-${bSeq}`, 'demo_b_xu', pt.d, pt.pain, 0, pt.pain, 0);
      bSeq++;
    }

    // 11. 私密感受 feelings_logs（缺省 is_private = 1）
    const insFeeling = db.prepare(`INSERT INTO feelings_logs
      (feeling_id, profile_key, recorded_on, topic, note_body, author, is_private)
      VALUES (?,?,?,?,?,?,1)`);

    insFeeling.run(
      'feel-a-1',
      'demo_a_lu',
      '2026-09-22',
      '术后换药感受',
      '切口缝了很长一条，翻身牵扯有点痛，背部麻麻的，换药时看到皮瓣活得挺好，心里踏实了一点。',
      '本人'
    );
    insFeeling.run(
      'feel-a-2',
      'demo_a_lu',
      '2026-11-10',
      '刀口发硬疑虑',
      '最近天气转凉，背部刀口处有一点发硬发紧，不知道是不是正常瘢痕增生，准备下次复诊问问主治医生。',
      '本人'
    );

    insFeeling.run(
      'feel-b-1',
      'demo_b_xu',
      '2025-10-20',
      '服药初起反应',
      '开始吃伊马替尼一个月了，早晨起来眼睛有点泡，眼皮沉沉的，胃里偶尔有点恶心，但听说这是药起效的常见反应，坚持吃下去。',
      '本人'
    );
    insFeeling.run(
      'feel-b-2',
      'demo_b_xu',
      '2026-07-25',
      '转氨酶波动心理',
      '化验单谷丙转氨酶到了 62，医生说先注意清淡饮食不用停药，下次复查再看，悬着的心稍微放下来一点。',
      '本人'
    );

    // 12. 门诊准备 visit_prep_items
    const insPrep = db.prepare(`INSERT INTO visit_prep_items
      (item_id, profile_key, category, question_text, source_ref, is_selected, is_answered, is_private)
      VALUES (?,?,?,?,?,?,?,?)`);

    insPrep.run('prep-a-1', 'demo_a_lu', '复诊提问', '背部手术刀口切缘目前摸着局部发韧发紧，是否属于正常瘢痕纤维化过程？', 'NCCN 软组织肉瘤随访规范', 1, 0, 0);
    insPrep.run('prep-a-2', 'demo_a_lu', '携带资料', '带齐 2026-09 复旦肿瘤病理完整报告单原件及 11-18 术区超声胶片', '病历夹', 1, 1, 0);

    insPrep.run('prep-b-1', 'demo_b_xu', '复诊提问', '口服伊马替尼 14 个月，ALT 曾在 62 U/L 波动，现回落至 36 U/L，是否需要调整剂量或加护肝用药？', '伊马替尼说明书毒性管理', 1, 0, 0);
    insPrep.run('prep-b-2', 'demo_b_xu', '复诊提问', '胸部 HRCT 连续随访 14 个月阴性，后续复查周期是否可维持每 3–6 个月一次？', 'NCCN DFSP V1.2024', 1, 0, 0);

    // 13. 报告 reports 与文档 documents
    const insReport = db.prepare(`INSERT INTO reports
      (report_id, profile_key, report_date, report_kind, title, key_findings, hospital, doc_id, is_private)
      VALUES (?,?,?,?,?,?,?,?,0)`);

    insReport.run('rep-a-1', 'demo_a_lu', '2026-09-15', '术后病理报告', '背部隆突性皮肤纤维肉瘤扩大切除病理', '切缘阴性 (R0)，外侧 22mm，深筋膜 8mm，CD34(+++)，COL1A1-PDGFB 融合阳性', '复旦大学附属肿瘤医院', 'doc-a-1');
    insReport.run('rep-b-1', 'demo_b_xu', '2025-08-10', '术后病理报告', '右大腿 FS-DFSP 切除标本病理', 'FS-DFSP 转化肉瘤成分约 25%，外侧切缘 12mm，深筋膜切缘 1.5mm', '北京大学肿瘤医院', 'doc-b-1');

    const insDoc = db.prepare(`INSERT INTO documents
      (doc_id, profile_key, doc_date, doc_kind, file_name, file_size_bytes, mime_type, storage_path, is_verified, is_private)
      VALUES (?,?,?,?,?,?,?,?,?,0)`);

    insDoc.run('doc-a-1', 'demo_a_lu', '2026-09-15', '病理报告', '20260915_复旦肿瘤_背部DFSP病理报告.pdf', 382100, 'application/pdf', 'records/doc-a-1.pdf', 1);
    insDoc.run('doc-b-1', 'demo_b_xu', '2025-08-10', '病理报告', '20250810_北大肿瘤_大腿FS-DFSP病理.pdf', 524000, 'application/pdf', 'records/doc-b-1.pdf', 1);

    // 14. 医疗照护团队 care_teams
    const insCare = db.prepare(`INSERT INTO care_teams
      (team_id, profile_key, specialist_role, doctor_name, hospital, contact_info)
      VALUES (?,?,?,?,?,?)`);

    insCare.run('team-a-1', 'demo_a_lu', '主治外科医师', '严主任', '复旦大学附属肿瘤医院骨与软组织外科', '门诊周二上午');
    insCare.run('team-b-1', 'demo_b_xu', '肿瘤内科主治', '李主任医师', '北京大学肿瘤医院淋巴与软组织肉瘤科', '门诊周三下午');

    db.exec('COMMIT');
    return { skipped: false, profiles: 2 };
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
