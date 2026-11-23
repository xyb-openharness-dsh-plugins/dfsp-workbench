/**
 * 读模型（小隆宝 FibroPal · 隆突性皮肤纤维肉瘤工作台）：
 *   1. 将 SQLite 24 表还原成前端与 demo-data.js 同源结构；
 *   2. 严格实现三出口私密隔离合同 filterNonPrivate()：
 *      - 出口 1：看板摘要（buildDashboardSummary）
 *      - 出口 2：复诊/病历导出（buildExportBundle）
 *      - 出口 3：DSH 原生 AI 对话上下文（buildAgentContext）
 *      任何 is_private = 1 记录（特别是 feelings_logs 缺省 is_private=1），一律在三大出口中剥离。
 *   3. 所有裸 SELECT 均带 ORDER BY rowid。
 */

export const SNAPSHOT_TODAY = '2026-11-23';

export function filterNonPrivate(records) {
  if (!Array.isArray(records)) return [];
  return records.filter((item) => !(item && (item.is_private === 1 || item.isPrivate === true || item.private === true)));
}

export function readMetricDefs(db) {
  return db.prepare('SELECT * FROM metric_defs ORDER BY sort_order, rowid').all();
}

export function readMetricGroupTitles(db) {
  return db.prepare('SELECT * FROM metric_group_titles ORDER BY sort_order, rowid').all();
}

export function readSectionTitles(db, profileKey) {
  return db.prepare('SELECT * FROM section_titles WHERE profile_key = ? ORDER BY ord, rowid').all(profileKey);
}

export function readSubject(db, pr) {
  const key = pr.profile_key;
  const metricDefs = readMetricDefs(db);
  const metricMap = Object.fromEntries(metricDefs.map((m) => [m.key, m]));
  const metricGroups = readMetricGroupTitles(db);

  const pathology = db.prepare('SELECT * FROM dfsp_pathology WHERE profile_key = ? ORDER BY rowid').all(key).map((p) => ({
    id: p.record_id,
    biopsyDate: p.biopsy_date,
    specimenSite: p.specimen_site,
    histologicalPattern: p.histological_pattern,
    fsComponentPresent: p.fs_component_present === 1,
    col1a1PdgfbFusionStatus: p.col1a1_pdgfb_fusion_status,
    cd34Expression: p.cd34_expression,
    sourceFacility: p.source_facility,
    reportDocId: p.report_doc_id,
  }));

  const wideExcisions = db.prepare('SELECT * FROM wide_excisions WHERE profile_key = ? ORDER BY rowid').all(key).map((e) => ({
    id: e.surgery_id,
    surgeryDate: e.surgery_date,
    surgicalApproach: e.surgical_approach,
    lateralMarginMm: e.lateral_margin_mm,
    deepFasciaMarginMm: e.deep_fascia_margin_mm,
    fasciaLayerResected: e.fascia_layer_resected === 1,
    marginClearStatus: e.margin_clear_status,
    surgeonName: e.surgeon_name || '',
    hospitalName: e.hospital_name || '',
    notes: e.notes || '',
  }));

  const defectRepairs = db.prepare('SELECT * FROM defect_repairs WHERE profile_key = ? ORDER BY rowid').all(key).map((r) => ({
    id: r.repair_id,
    surgeryDate: r.surgery_date,
    repairType: r.repair_type,
    graftOrFlapType: r.graft_or_flap_type || '',
    healingAssessment: r.healing_assessment || '',
    hospitalName: r.hospital_name || '',
  }));

  const imatinibTherapies = db.prepare('SELECT * FROM imatinib_therapies WHERE profile_key = ? ORDER BY rowid').all(key).map((t) => ({
    id: t.therapy_id,
    dailyDoseMg: t.daily_dose_mg,
    startedOn: t.started_on,
    endedOn: t.ended_on ?? null,
    interruptionReason: t.interruption_reason ?? null,
    adherenceStatus: t.adherence_status || '',
    prescriber: t.prescriber || '',
    notes: t.notes || '',
  }));

  const localImagingLogs = db.prepare('SELECT * FROM local_imaging_logs WHERE profile_key = ? ORDER BY rowid').all(key).map((img) => ({
    id: img.imaging_id,
    imagingDate: img.imaging_date,
    modalityType: img.modality_type,
    examinationSite: img.examination_site,
    recurrenceSuspected: img.recurrence_suspected === 1,
    reportText: img.report_text || '',
    hospitalName: img.hospital_name || '',
  }));

  const chestCtScreenings = db.prepare('SELECT * FROM chest_ct_screenings WHERE profile_key = ? ORDER BY rowid').all(key).map((c) => ({
    id: c.scan_id,
    scanDate: c.scan_date,
    noduleCountDetected: c.nodule_count_detected,
    largestNoduleMm: c.largest_nodule_mm,
    metastasisSuspected: c.metastasis_suspected === 1,
    reportText: c.report_text || '',
    hospitalName: c.hospital_name || '',
  }));

  const edemaLogs = db.prepare('SELECT * FROM edema_logs WHERE profile_key = ? ORDER BY recorded_on DESC, rowid DESC').all(key).map((ed) => ({
    id: ed.log_id,
    recordedOn: ed.recorded_on,
    recordedLevel: ed.recorded_level,
    affectedRegion: ed.affected_region || '',
    private: !!ed.is_private,
    is_private: ed.is_private ? 1 : 0,
  }));

  const localDistressLogs = db.prepare('SELECT * FROM local_distress_logs WHERE profile_key = ? ORDER BY recorded_on DESC, rowid DESC').all(key).map((ld) => ({
    id: ld.log_id,
    recordedOn: ld.recorded_on,
    recordedScore: ld.recorded_score,
    indurationNoted: ld.induration_noted === 1,
    painLevelNrs: ld.pain_level_nrs,
    private: !!ld.is_private,
    is_private: ld.is_private ? 1 : 0,
  }));

  const labs = db.prepare('SELECT * FROM lab_results WHERE profile_key = ? ORDER BY measured_on, rowid').all(key).map((l) => ({
    id: l.result_id,
    metricKey: l.metric_key,
    metric: metricMap[l.metric_key]?.title || l.metric_key,
    date: l.measured_on ?? null,
    value: l.numeric_value,
    unit: l.unit || metricMap[l.metric_key]?.unit || '',
    refLow: l.ref_low,
    refHigh: l.ref_high,
    recordedMethod: l.recorded_method || '',
    testingFacility: l.testing_facility || '',
    reportCode: l.report_code ?? null,
    private: !!l.is_private,
    is_private: l.is_private ? 1 : 0,
  }));

  const feelRows = db.prepare('SELECT * FROM feelings_logs WHERE profile_key = ? ORDER BY recorded_on DESC, rowid DESC').all(key);
  const feelings = feelRows.map((f) => ({
    id: f.feeling_id,
    topic: f.topic || '',
    date: f.recorded_on,
    body: f.note_body,
    author: f.author || '',
    private: !!f.is_private,
    is_private: f.is_private ? 1 : 0,
  }));

  const visitPrepItems = db.prepare('SELECT * FROM visit_prep_items WHERE profile_key = ? ORDER BY rowid').all(key).map((q) => ({
    id: q.item_id,
    category: q.category,
    questionText: q.question_text,
    sourceRef: q.source_ref || '',
    isSelected: q.is_selected === 1,
    isAnswered: q.is_answered === 1,
    private: !!q.is_private,
    is_private: q.is_private ? 1 : 0,
  }));

  const reports = db.prepare('SELECT * FROM reports WHERE profile_key = ? ORDER BY report_date DESC, rowid DESC').all(key).map((r) => ({
    id: r.report_id,
    date: r.report_date,
    reportKind: r.report_kind,
    title: r.title,
    keyFindings: r.key_findings || '',
    hospital: r.hospital || '',
    docId: r.doc_id || '',
    private: !!r.is_private,
    is_private: r.is_private ? 1 : 0,
  }));

  const documents = db.prepare('SELECT * FROM documents WHERE profile_key = ? ORDER BY doc_date DESC, rowid DESC').all(key).map((d) => ({
    id: d.doc_id,
    name: d.file_name,
    docKind: d.doc_kind || '',
    date: d.doc_date ?? null,
    fileSizeBytes: d.file_size_bytes,
    mimeType: d.mime_type || '',
    storagePath: d.storage_path || '',
    isVerified: d.is_verified === 1,
    private: !!d.is_private,
    is_private: d.is_private ? 1 : 0,
  }));

  const meds = db.prepare('SELECT * FROM meds WHERE profile_key = ? ORDER BY rowid').all(key).map((m) => ({
    id: m.med_id,
    name: m.drug_name,
    dosage: m.dosage || '',
    frequency: m.frequency || '',
    startedOn: m.started_on,
    endedOn: m.ended_on ?? null,
    reasonText: m.reason_text || '',
  }));

  const facts = {};
  for (const f of db.prepare('SELECT * FROM profile_facts WHERE profile_key = ? ORDER BY rowid').all(key)) {
    facts[f.fact_key] = f.fact_val;
  }

  const savedTrials = db.prepare('SELECT * FROM trials_matches WHERE profile_key = ? ORDER BY rowid').all(key).map((t) => ({
    id: t.match_id,
    recordId: t.record_id,
    rankTier: t.rank_tier,
    matchRatioPct: t.match_ratio_pct,
    comparedCount: t.compared_count,
    criteriaNotes: t.criteria_notes || '',
    isSaved: t.saved_status === 1,
  }));

  const careTeams = db.prepare('SELECT * FROM care_teams WHERE profile_key = ? ORDER BY rowid').all(key).map((c) => ({
    id: c.team_id,
    specialistRole: c.specialist_role,
    doctorName: c.doctor_name,
    hospital: c.hospital || '',
    contactInfo: c.contact_info || '',
  }));

  let dashKeys = ['TUMOR_MAX_DIAMETER_CM', 'LATERAL_MARGIN_MM', 'FASCIA_MARGIN_MM', 'LOCAL_DISTRESS'];
  try {
    const parsed = JSON.parse(pr.dash_keys || '[]');
    if (Array.isArray(parsed) && parsed.length) dashKeys = parsed;
  } catch { /* fallback */ }

  return {
    id: key,
    profileKey: key,
    name: pr.name || '',
    age: pr.age ?? null,
    meta: pr.meta || '',
    tag: pr.meta || '',
    headline: pr.headline || '',
    actionPlan: pr.action_plan ?? null,
    dashKeys,
    createdOn: pr.created_on ?? null,
    isDemo: !!pr.is_demo,
    facts,
    metricDefs,
    metricGroups,
    pathology,
    wideExcisions,
    defectRepairs,
    imatinibTherapies,
    localImagingLogs,
    chestCtScreenings,
    edemaLogs,
    localDistressLogs,
    labs,
    feelings,
    visitPrepItems,
    reports,
    documents,
    meds,
    savedTrials,
    careTeams,
  };
}

export function readBootstrap(db) {
  const rows = db.prepare('SELECT * FROM subjects ORDER BY rowid').all();
  return {
    TODAY: SNAPSHOT_TODAY,
    metricDefs: readMetricDefs(db),
    profiles: rows.map((pr) => readSubject(db, pr)),
  };
}

/** 出口 1：看板摘要（严格剔除 is_private = 1 记录） */
export function buildDashboardSummary(profile) {
  const publicLabs = filterNonPrivate(profile.labs);
  const publicFeelings = filterNonPrivate(profile.feelings);
  const publicEdema = filterNonPrivate(profile.edemaLogs);
  const publicDistress = filterNonPrivate(profile.localDistressLogs);
  const publicPrep = filterNonPrivate(profile.visitPrepItems);
  const latestByKey = (k) => {
    const arr = publicLabs.filter((l) => l.metricKey === k);
    return arr.length ? arr[arr.length - 1] : null;
  };
  return {
    profileKey: profile.id,
    name: profile.name,
    meta: profile.meta,
    headline: profile.headline,
    actionPlan: profile.actionPlan,
    latestMetrics: Object.fromEntries((profile.dashKeys || []).map((k) => [k, latestByKey(k)])),
    publicFeelings,
    publicEdema,
    publicDistress,
    prepItems: publicPrep,
    isolatedPrivateCount:
      (profile.labs?.length || 0) - publicLabs.length +
      (profile.feelings?.length || 0) - publicFeelings.length +
      (profile.edemaLogs?.length || 0) - publicEdema.length +
      (profile.localDistressLogs?.length || 0) - publicDistress.length,
  };
}

/** 出口 2：复诊一页纸/病历导出包（默认剔除全部 is_private = 1 记录） */
export function buildExportBundle(profile) {
  return {
    exportedAt: SNAPSHOT_TODAY,
    privacyNotice: '已按隐私设置隔离私密记录（is_private=1 条目不进入导出）',
    profileKey: profile.id,
    name: profile.name,
    meta: profile.meta,
    headline: profile.headline,
    actionPlan: profile.actionPlan,
    facts: profile.facts,
    pathology: profile.pathology,
    wideExcisions: profile.wideExcisions,
    defectRepairs: profile.defectRepairs,
    imatinibTherapies: profile.imatinibTherapies,
    localImagingLogs: profile.localImagingLogs,
    chestCtScreenings: profile.chestCtScreenings,
    edemaLogs: filterNonPrivate(profile.edemaLogs),
    localDistressLogs: filterNonPrivate(profile.localDistressLogs),
    labs: filterNonPrivate(profile.labs),
    feelings: filterNonPrivate(profile.feelings),
    visitPrepItems: filterNonPrivate(profile.visitPrepItems),
    reports: filterNonPrivate(profile.reports),
    documents: filterNonPrivate(profile.documents),
    meds: profile.meds,
    careTeams: profile.careTeams,
  };
}

/** 出口 3：传给 DSH 原生右侧 AI 面板的病历上下文（强制运行 filterNonPrivate） */
export function buildAgentContext(profile) {
  const bundle = buildExportBundle(profile);
  return {
    workbench: '小隆宝 FibroPal · 隆突性皮肤纤维肉瘤工作台',
    boundary: '仅回顾，不解读；解读归医生；已隔离全部私密记录',
    subject: { name: bundle.name, meta: bundle.meta, headline: bundle.headline, actionPlan: bundle.actionPlan },
    pathology: bundle.pathology.map((p) => ({
      biopsyDate: p.biopsyDate,
      specimenSite: p.specimenSite,
      histologicalPattern: p.histologicalPattern,
      col1a1PdgfbFusionStatus: p.col1a1PdgfbFusionStatus,
      cd34Expression: p.cd34Expression,
    })),
    treatmentSummary: {
      wideExcisions: bundle.wideExcisions.map((e) => `${e.surgicalApproach} (外侧切缘 ${e.lateralMarginMm}mm, 深筋膜 ${e.deepFasciaMarginMm}mm, ${e.marginClearStatus})`),
      defectRepairs: bundle.defectRepairs.map((r) => `${r.repairType}: ${r.graftOrFlapType} (${r.healingAssessment})`),
      imatinib: bundle.imatinibTherapies.map((t) => `${t.dailyDoseMg}mg/d 自 ${t.startedOn} 起 (${t.adherenceStatus})`),
      imaging: bundle.localImagingLogs.map((img) => `${img.imagingDate} ${img.modalityType}: ${img.reportText}`),
      chestCt: bundle.chestCtScreenings.map((c) => `${c.scanDate} 胸部CT: ${c.reportText}`),
    },
    recentLabs: bundle.labs.slice(-10).map((l) => ({
      metricKey: l.metricKey, date: l.date, value: l.value, unit: l.unit, refHigh: l.refHigh,
    })),
    visitQuestions: bundle.visitPrepItems.filter((q) => q.isSelected).map((q) => q.questionText),
  };
}

/** 按出口返回 bootstrap（dashboard / export / ai 均过滤对应私密内容） */
export function bootstrapForExit(db, exit = 'full') {
  const full = readBootstrap(db);
  if (exit === 'export') {
    return { TODAY: full.TODAY, profiles: full.profiles.map((p) => buildExportBundle(p)) };
  }
  if (exit === 'ai') {
    return { TODAY: full.TODAY, profiles: full.profiles.map((p) => buildAgentContext(p)) };
  }
  if (exit === 'dashboard') {
    return { TODAY: full.TODAY, profiles: full.profiles.map((p) => buildDashboardSummary(p)) };
  }
  return full;
}

/** 计算客观派生状态（读时计算，不落库；不作诊断/复发结论） */
export function readDerivedStatus(db, profileKey) {
  const pr = db.prepare('SELECT * FROM subjects WHERE profile_key = ?').get(profileKey);
  if (!pr) return null;
  const sub = readSubject(db, pr);
  const publicLabs = filterNonPrivate(sub.labs);
  const latestOf = (k) => {
    const arr = publicLabs.filter((l) => l.metricKey === k);
    return arr.length ? arr[arr.length - 1] : null;
  };

  const wbc = latestOf('WBC_COUNT');
  const anc = latestOf('ANC_COUNT');
  const alt = latestOf('ALT_U_L');
  const tumor = latestOf('TUMOR_MAX_DIAMETER_CM');
  const lat = latestOf('LATERAL_MARGIN_MM');
  const fascia = latestOf('FASCIA_MARGIN_MM');
  const edema = latestOf('EDEMA_GRADE');
  const distress = latestOf('LOCAL_DISTRESS');

  return {
    latestWbc: wbc ? { value: wbc.value, unit: wbc.unit, date: wbc.date } : null,
    latestAnc: anc ? { value: anc.value, unit: anc.unit, date: anc.date } : null,
    latestAlt: alt ? { value: alt.value, unit: alt.unit, date: alt.date } : null,
    latestTumor: tumor ? { value: tumor.value, unit: tumor.unit, date: tumor.date } : null,
    latestLateral: lat ? { value: lat.value, unit: lat.unit, date: lat.date } : null,
    latestFascia: fascia ? { value: fascia.value, unit: fascia.unit, date: fascia.date } : null,
    latestEdema: edema ? { value: edema.value, unit: edema.unit, date: edema.date } : null,
    latestDistress: distress ? { value: distress.value, unit: distress.unit, date: distress.date } : null,
  };
}
