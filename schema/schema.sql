/* 小隆宝 FibroPal · 隆突性皮肤纤维肉瘤（DFSP · NCCN #48 / 罕见病 #22）数据模型（schema/0001_initial.sql，冻结）
 *
 * 核心设计：
 *   1. 零判读列：不设自动推断字段；指状浸润切缘、COL1A1-PDGFB 融合、FS-DFSP 转化原文照录；
 *   2. 显式 NULL ≠ 0：未测切缘、未录入血象一律 NULL；
 *   3. 更正只新增版本（ver/superseded_by），保留历史行；
 *   4. 事实四层不合并：文档 / 导入候选 / 客观记录 / 指标分表分开；
 *   5. 私密记录默认隔离：feelings_logs 缺省 is_private=1；三出口统一过滤。
 */

PRAGMA foreign_keys = ON;

/* ---------- 1. 档案与骨架（2） ---------- */
CREATE TABLE subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age           INTEGER,
  meta          TEXT,
  headline      TEXT,
  action_plan   TEXT,
  dash_keys     TEXT,
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE section_titles (
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  key           TEXT NOT NULL,
  title         TEXT NOT NULL,
  ord           INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

/* ---------- 2. 核心指标定义与化验（3） ---------- */
/* 4 组 8 项：tumor_margin / blood_anc / liver_safety / edema_distress */
CREATE TABLE metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,
  unit          TEXT,
  dec           INTEGER DEFAULT 0,
  cat_type      TEXT NOT NULL,
  band_low      REAL,
  band_high     REAL,
  color         TEXT NOT NULL,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE metric_group_titles (
  category      TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  sort_order    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE lab_results (
  result_id     TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT NOT NULL,
  numeric_value REAL NOT NULL,
  unit          TEXT NOT NULL,
  ref_low       REAL,
  ref_high      REAL,
  recorded_method TEXT,
  testing_facility TEXT,
  report_code   TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT NOT NULL
);

/* ---------- 3. 隆突性皮肤纤维肉瘤专护（8） ---------- */
CREATE TABLE dfsp_pathology (
  record_id     TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  biopsy_date   TEXT NOT NULL,
  specimen_site TEXT NOT NULL,
  histological_pattern TEXT NOT NULL,
  fs_component_present INTEGER,
  col1a1_pdgfb_fusion_status TEXT,
  cd34_expression TEXT,
  source_facility TEXT,
  report_doc_id TEXT
);

CREATE TABLE wide_excisions (
  surgery_id    TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  surgery_date  TEXT NOT NULL,
  surgical_approach TEXT NOT NULL,
  lateral_margin_mm REAL,
  deep_fascia_margin_mm REAL,
  fascia_layer_resected INTEGER,
  margin_clear_status TEXT NOT NULL,
  surgeon_name  TEXT,
  hospital_name TEXT,
  notes         TEXT
);

CREATE TABLE defect_repairs (
  repair_id     TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  surgery_date  TEXT NOT NULL,
  repair_type   TEXT NOT NULL,
  graft_or_flap_type TEXT,
  healing_assessment TEXT,
  hospital_name TEXT
);

CREATE TABLE imatinib_therapies (
  therapy_id    TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  daily_dose_mg REAL NOT NULL,
  started_on    TEXT NOT NULL,
  ended_on      TEXT,
  interruption_reason TEXT,
  adherence_status TEXT,
  prescriber    TEXT,
  notes         TEXT
);

CREATE TABLE local_imaging_logs (
  imaging_id    TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imaging_date  TEXT NOT NULL,
  modality_type TEXT NOT NULL,
  examination_site TEXT NOT NULL,
  recurrence_suspected INTEGER,
  report_text   TEXT,
  hospital_name TEXT
);

CREATE TABLE chest_ct_screenings (
  scan_id       TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scan_date     TEXT NOT NULL,
  nodule_count_detected INTEGER,
  largest_nodule_mm REAL,
  metastasis_suspected INTEGER,
  report_text   TEXT,
  hospital_name TEXT
);

CREATE TABLE edema_logs (
  log_id        TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  recorded_on   TEXT NOT NULL,
  recorded_level REAL NOT NULL,
  affected_region TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE local_distress_logs (
  log_id        TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  recorded_on   TEXT NOT NULL,
  recorded_score REAL NOT NULL,
  induration_noted INTEGER,
  pain_level_nrs REAL,
  is_private    INTEGER NOT NULL DEFAULT 0
);

/* ---------- 4. 私密感受、试验与就诊准备（3） ---------- */
CREATE TABLE feelings_logs (
  feeling_id    TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  recorded_on   TEXT NOT NULL,
  topic         TEXT,
  note_body     TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE trials_matches (
  match_id      TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  record_id     TEXT NOT NULL,
  rank_tier     TEXT NOT NULL,
  match_ratio_pct REAL,
  compared_count INTEGER NOT NULL,
  criteria_notes TEXT,
  saved_status  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE visit_prep_items (
  item_id       TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  category      TEXT NOT NULL,
  question_text TEXT NOT NULL,
  source_ref    TEXT,
  is_selected   INTEGER NOT NULL DEFAULT 1,
  is_answered   INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0
);

/* ---------- 5. 报告、文档与用药（3） ---------- */
CREATE TABLE reports (
  report_id     TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_date   TEXT NOT NULL,
  report_kind   TEXT NOT NULL,
  title         TEXT NOT NULL,
  key_findings  TEXT,
  hospital      TEXT,
  doc_id        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE documents (
  doc_id        TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  doc_date      TEXT NOT NULL,
  doc_kind      TEXT NOT NULL,
  file_name     TEXT NOT NULL,
  file_size_bytes INTEGER,
  mime_type     TEXT,
  storage_path  TEXT,
  is_verified   INTEGER NOT NULL DEFAULT 1,
  is_private    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE meds (
  med_id        TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  drug_name     TEXT NOT NULL,
  dosage        TEXT,
  frequency     TEXT,
  started_on    TEXT NOT NULL,
  ended_on      TEXT,
  reason_text   TEXT
);

/* ---------- 6. 档案事实与导入账本（5） ---------- */
CREATE TABLE profile_facts (
  fact_id       TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_val      TEXT NOT NULL,
  fact_source   TEXT,
  recorded_at   TEXT NOT NULL
);

CREATE TABLE import_batches (
  batch_id      TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  created_on    TEXT NOT NULL,
  source_file_name TEXT NOT NULL,
  file_size_bytes INTEGER,
  status_code   TEXT NOT NULL
);

CREATE TABLE import_candidates (
  candidate_id  TEXT PRIMARY KEY,
  batch_id      TEXT NOT NULL REFERENCES import_batches(batch_id),
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  extracted_date TEXT NOT NULL,
  extracted_val REAL NOT NULL,
  confidence_pct REAL,
  in_use        INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE import_conflicts (
  conflict_id   TEXT PRIMARY KEY,
  batch_id      TEXT NOT NULL REFERENCES import_batches(batch_id),
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL,
  candidate_date TEXT NOT NULL,
  candidate_val REAL NOT NULL,
  existing_val  REAL NOT NULL,
  conflict_reason TEXT NOT NULL
);

CREATE TABLE care_teams (
  team_id       TEXT PRIMARY KEY,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  specialist_role TEXT NOT NULL,
  doctor_name   TEXT NOT NULL,
  hospital      TEXT,
  contact_info  TEXT
);

/* 0002_app_setting.sql — 应用级键值设置（本机偏好、数据目录指针等；不存任何病情事实） */
CREATE TABLE app_setting (
  key           TEXT PRIMARY KEY,
  value         TEXT,
  updated_at    TEXT
);
