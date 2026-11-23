# Schema 冻结合同（小隆宝 FibroPal · 隆突性皮肤纤维肉瘤工作台）

- 冻结版本：`v0.1.0`
- 初始迁移：`schema/0001_initial.sql`（24 张业务表）；`schema/0002_app_setting.sql`（app_setting 1 张设置表）；`schema/schema.sql` = 0001 + 0002 同源合并。
- 0001 SHA-256：`5e39c3651ab02bf953a347bb459749e62b40cdcea72e156b58081f3c3cd772a8`
- 业务表数量：24 张（零判读列，已过 `scripts/check-schema-words.mjs`），另有 app_setting 1 张应用设置表。

## 业务表清单
subjects, section_titles, metric_defs, metric_group_titles, lab_results, dfsp_pathology, wide_excisions, defect_repairs, imatinib_therapies, local_imaging_logs, chest_ct_screenings, edema_logs, local_distress_logs, feelings_logs, trials_matches, visit_prep_items, reports, documents, meds, profile_facts, import_batches, import_candidates, import_conflicts, care_teams

## 迁移只增不改约束
1. `0001_initial.sql` 冻结后不得直接修改；演进一律新增 `0003_*.sql` 等编号文件。
2. 每次建库/升级写入 `schema_migrations(migration, sha256, applied_at)`（由运行时迁移器创建），保证幂等。
3. 所有裸 SELECT 带 `ORDER BY rowid`。
4. 私密表 `feelings_logs` 默认 `is_private = 1`；三出口统一经过过滤。
5. 零判读：指状浸润切缘、COL1A1-PDGFB 融合、FS-DFSP 转化记录原文照录。
6. 8 项指标 key 唯一顺序：TUMOR_MAX_DIAMETER_CM, LATERAL_MARGIN_MM, FASCIA_MARGIN_MM, WBC_COUNT, ANC_COUNT, ALT_U_L, EDEMA_GRADE, LOCAL_DISTRESS。
