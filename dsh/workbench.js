/**
 * 领域服务（小隆宝 FibroPal · 隆突性皮肤纤维肉瘤工作台）：
 * 数据根管理 → SQLite 持久化开库/迁移 → 合成档案播种 → CRUD 写入 → 临床试验 44 条快照检索与三档匹配 → MinerU 六部件。
 */
import { join, dirname } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { openStore, closeStore, migrate } from './store.js';
import {
  resolveMineruToken, saveMineruToken, MINERU_TOKEN_URL, defaultTokenFile,
  importFiles, toCandidates, parseLocalText, extractWithMineru, describeMineruFailure,
} from './mineru.js';
import { extractObservationCandidates } from './extract.js';
import { seedDemoData, METRIC_GROUPS_SEED } from './demo.js';
import { readBootstrap, bootstrapForExit, readDerivedStatus } from './readmodels.js';
import { DB_FILE } from '../lib/identity.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const TRIALS_SNAPSHOT_PATH = join(HERE, '..', 'research', 'trials-snapshot.json');

let _cachedTrials = null;
function loadTrialsSnapshot() {
  if (_cachedTrials) return _cachedTrials;
  if (!existsSync(TRIALS_SNAPSHOT_PATH)) return { meta: { totalCount: 0 }, snapshotDate: '2026-11-23', studies: [] };
  try {
    _cachedTrials = JSON.parse(readFileSync(TRIALS_SNAPSHOT_PATH, 'utf8'));
    return _cachedTrials;
  } catch {
    return { meta: { totalCount: 0 }, snapshotDate: '2026-11-23', studies: [] };
  }
}

export class Workbench {
  constructor({ root, seedDemo = true, tokenFile = null } = {}) {
    if (typeof root !== 'string' || root.trim() === '') throw new Error('Workbench 需要 root（用户资料目录）');
    this.root = root;
    this.dbFile = join(root, DB_FILE);
    this.db = null;
    this.seedDemo = seedDemo;
    this.tokenFile = tokenFile;
  }

  open() {
    if (this.db) return this;
    this.db = openStore(this.dbFile);
    this.migrations = migrate(this.db);
    if (!this._rootApplied) {
      this._rootApplied = true;
      try {
        const row = this.db.prepare("SELECT value FROM app_setting WHERE key='data_root'").get();
        if (row?.value && row.value !== this.root && existsSync(row.value)) {
          closeStore(this.db);
          this.root = row.value;
          this.dbFile = join(this.root, DB_FILE);
          this.db = openStore(this.dbFile);
          this.migrations = migrate(this.db);
        }
      } catch { /* ignore */ }
    }
    this.seeded = this.seedDemo ? seedDemoData(this.db) : { skipped: true, profiles: 0 };
    return this;
  }

  close() {
    if (this.db) {
      closeStore(this.db);
      this.db = null;
    }
  }

  get dataRoot() { return this.root; }

  setDataRoot(nextRoot) {
    this.open();
    const dir = String(nextRoot || '').trim();
    if (!dir || dir === this.root) return this.root;
    const prevRoot = this.root;
    const prevFile = this.dbFile;
    closeStore(this.db);
    this.db = null;
    try {
      this.dbFile = join(dir, DB_FILE);
      this.db = openStore(this.dbFile);
      this.migrations = migrate(this.db);
      this.root = dir;
      this.db.prepare("INSERT INTO app_setting(key,value,updated_at) VALUES('data_root',?,datetime('now')) ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at").run(dir);
      this.seeded = this.seedDemo ? seedDemoData(this.db) : { skipped: true, profiles: 0 };
      return this.root;
    } catch (error) {
      this.root = prevRoot;
      this.dbFile = prevFile;
      try { this.db = openStore(this.dbFile); } catch { this.db = null; }
      throw error;
    }
  }

  bootstrap(exit = 'full') {
    this.open();
    return exit === 'full' ? readBootstrap(this.db) : bootstrapForExit(this.db, exit);
  }

  derivedStatus(profileKey) {
    this.open();
    return readDerivedStatus(this.db, profileKey);
  }

  listSubjects() {
    this.open();
    return this.db.prepare('SELECT profile_key, name, age, meta, is_demo, created_on FROM subjects ORDER BY rowid DESC').all()
      .map((r) => ({ profileKey: r.profile_key, name: r.name, age: r.age, meta: r.meta, isDemo: !!r.is_demo, createdOn: r.created_on }));
  }

  createSubject({ name, age = null, meta = '', headline = '' } = {}) {
    this.open();
    const clean = String(name || '').trim();
    if (!clean) throw new Error('请填写档案名（可以是昵称）');
    if (clean.length > 40) throw new Error('档案名太长（≤40 字）');
    const key = 'local-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
    const today = new Date().toISOString().slice(0, 10);
    const dashKeys = JSON.stringify(['TUMOR_MAX_DIAMETER_CM', 'LATERAL_MARGIN_MM', 'FASCIA_MARGIN_MM', 'LOCAL_DISTRESS']);
    this.db.prepare('INSERT INTO subjects (profile_key, name, age, meta, headline, dash_keys, created_on, is_demo) VALUES (?,?,?,?,?,?,?,0)')
      .run(key, clean, age != null ? Number(age) : null, String(meta || '').trim() || '新建真实档案 · 待补病理与分期原文', String(headline || '').trim() || '新建档案，尚未录入治疗与化验记录', dashKeys, today);
    return { profileKey: key, name: clean, isDemo: false, records: this.listSubjects() };
  }

  deleteSubject(profileKey) {
    this.open();
    const key = String(profileKey || '').trim();
    const sub = this.db.prepare('SELECT is_demo FROM subjects WHERE profile_key = ?').get(key);
    if (!sub || sub.is_demo === 1) {
      return { deleted: null, reason: '不存在或演示档案不可删除', records: this.listSubjects() };
    }
    const tables = [
      'lab_results', 'dfsp_pathology', 'wide_excisions', 'defect_repairs', 'imatinib_therapies',
      'local_imaging_logs', 'chest_ct_screenings', 'edema_logs', 'local_distress_logs',
      'feelings_logs', 'trials_matches', 'visit_prep_items', 'reports', 'documents',
      'meds', 'profile_facts', 'import_batches', 'import_candidates', 'import_conflicts',
      'care_teams', 'section_titles',
    ];
    this.db.exec('BEGIN');
    try {
      for (const t of tables) {
        try { this.db.prepare(`DELETE FROM ${t} WHERE profile_key = ?`).run(key); } catch { /* ignore */ }
      }
      const info = this.db.prepare('DELETE FROM subjects WHERE profile_key = ? AND is_demo = 0').run(key);
      this.db.exec('COMMIT');
      const changed = Number(info?.changes ?? 0);
      return { deleted: changed > 0 ? key : null, records: this.listSubjects() };
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }

  addRecord({ kind, profileKey, payload = {}, private: isPrivate } = {}) {
    this.open();
    const cleanKey = String(profileKey || '').trim();
    if (!cleanKey) throw new Error('缺少 profileKey');
    const sub = this.db.prepare('SELECT profile_key FROM subjects WHERE profile_key = ?').get(cleanKey);
    if (!sub) throw new Error('档案不存在：' + cleanKey);
    const P = payload || {};
    const privDefault = kind === 'feel' ? (isPrivate === undefined ? 1 : (isPrivate ? 1 : 0)) : 0;
    const priv = isPrivate === undefined ? privDefault : (isPrivate ? 1 : 0);
    const today = new Date().toISOString().slice(0, 10);
    const uid = 'rec-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);

    if (kind === 'lab') {
      if (!P.date || P.value == null) throw new Error('化验日期与结果为必填项');
      const mdef = this.db.prepare('SELECT key, unit FROM metric_defs WHERE key = ? OR title = ?').get(String(P.metricKey || P.metric || ''), String(P.metric || P.metricKey || ''));
      if (!mdef) throw new Error('未知指标：' + (P.metricKey || P.metric));
      this.db.prepare(`INSERT INTO lab_results
        (result_id, profile_key, metric_key, measured_on, numeric_value, unit, ref_low, ref_high, recorded_method, testing_facility, report_code, is_private, created_on)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,datetime('now'))`)
        .run(uid, cleanKey, mdef.key, P.date, Number(P.value), P.unit || mdef.unit || '',
          P.refLow != null ? Number(P.refLow) : null, P.refHigh != null ? Number(P.refHigh) : null,
          P.method ?? '手工录入', P.facility ?? '本人自录', P.reportCode ?? null, priv);
    } else if (kind === 'pathology') {
      this.db.prepare(`INSERT INTO dfsp_pathology
        (record_id, profile_key, biopsy_date, specimen_site, histological_pattern, fs_component_present, col1a1_pdgfb_fusion_status, cd34_expression, source_facility, report_doc_id)
        VALUES (?,?,?,?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.biopsyDate || today, P.specimenSite || '术区', P.histologicalPattern || '梭形细胞肿瘤', P.fsComponentPresent ? 1 : 0, P.fusionStatus ?? '待查', P.cd34 ?? '未见报告', P.facility ?? '', P.docId ?? null);
    } else if (kind === 'excision') {
      this.db.prepare(`INSERT INTO wide_excisions
        (surgery_id, profile_key, surgery_date, surgical_approach, lateral_margin_mm, deep_fascia_margin_mm, fascia_layer_resected, margin_clear_status, surgeon_name, hospital_name, notes)
        VALUES (?,?,?,?,?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.surgeryDate || today, P.surgicalApproach || '扩大切除术', P.lateralMarginMm != null ? Number(P.lateralMarginMm) : null, P.deepFasciaMarginMm != null ? Number(P.deepFasciaMarginMm) : null, P.fasciaResected ? 1 : 0, P.marginStatus || '切缘阴性', P.surgeon ?? '', P.hospital ?? '', P.notes ?? '');
    } else if (kind === 'feel' || kind === 'feelings') {
      if (!P.body && !P.noteBody) throw new Error('记录内容为必填项');
      this.db.prepare(`INSERT INTO feelings_logs
        (feeling_id, profile_key, recorded_on, topic, note_body, author, is_private)
        VALUES (?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.date || P.recordedOn || today, P.topic || '日常感受', P.body || P.noteBody, P.author || '本人', priv);
    } else if (kind === 'edema') {
      this.db.prepare(`INSERT INTO edema_logs
        (log_id, profile_key, recorded_on, recorded_level, affected_region, is_private)
        VALUES (?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.date || P.recordedOn || today, Number(P.level ?? P.recordedLevel ?? 0), P.region || '术区周围', priv);
    } else if (kind === 'distress') {
      this.db.prepare(`INSERT INTO local_distress_logs
        (log_id, profile_key, recorded_on, recorded_score, induration_noted, pain_level_nrs, is_private)
        VALUES (?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.date || P.recordedOn || today, Number(P.score ?? P.recordedScore ?? 0), P.induration ? 1 : 0, Number(P.painNrs ?? 0), priv);
    } else if (kind === 'repair') {
      this.db.prepare(`INSERT INTO defect_repairs
        (repair_id, profile_key, surgery_date, repair_type, graft_or_flap_type, healing_assessment, hospital_name)
        VALUES (?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.surgeryDate || today, P.repairType || '局部皮瓣', P.graftOrFlapType ?? '', P.healingAssessment ?? '愈合中', P.hospitalName ?? '');
    } else if (kind === 'imatinib') {
      this.db.prepare(`INSERT INTO imatinib_therapies
        (therapy_id, profile_key, daily_dose_mg, started_on, ended_on, interruption_reason, adherence_status, prescriber, notes)
        VALUES (?,?,?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, Number(P.dailyDoseMg ?? 400), P.startedOn || today, P.endedOn ?? null, P.interruptionReason ?? null, P.adherenceStatus ?? '规律口服', P.prescriber ?? '', P.notes ?? '');
    } else if (kind === 'imaging') {
      this.db.prepare(`INSERT INTO local_imaging_logs
        (imaging_id, profile_key, imaging_date, modality_type, examination_site, recurrence_suspected, report_text, hospital_name)
        VALUES (?,?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.imagingDate || today, P.modalityType || '局部高频超声', P.examinationSite || '原切口周边', P.recurrenceSuspected ? 1 : 0, P.reportText ?? '', P.hospitalName ?? '');
    } else if (kind === 'chest_ct') {
      this.db.prepare(`INSERT INTO chest_ct_screenings
        (scan_id, profile_key, scan_date, nodule_count_detected, largest_nodule_mm, metastasis_suspected, report_text, hospital_name)
        VALUES (?,?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.scanDate || today, P.noduleCountDetected != null ? Number(P.noduleCountDetected) : 0, P.largestNoduleMm != null ? Number(P.largestNoduleMm) : null, P.metastasisSuspected ? 1 : 0, P.reportText ?? '', P.hospitalName ?? '');
    } else if (kind === 'q' || kind === 'visit_prep') {
      if (!P.questionText && !P.question) throw new Error('待问问题内容为必填项');
      this.db.prepare(`INSERT INTO visit_prep_items
        (item_id, profile_key, category, question_text, source_ref, is_selected, is_answered, is_private)
        VALUES (?,?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.category || '就诊沟通', P.questionText || P.question, P.sourceRef || '患者自备', 1, 0, priv);
    } else if (kind === 'report') {
      if (!P.title) throw new Error('报告标题为必填项');
      this.db.prepare(`INSERT INTO reports
        (report_id, profile_key, report_date, report_kind, title, key_findings, hospital, doc_id, is_private)
        VALUES (?,?,?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.date || P.reportDate || today, P.reportKind || '病理与影像报告', P.title, P.keyFindings ?? '', P.hospital ?? '', P.docId ?? null, priv);
    } else if (kind === 'meds') {
      if (!P.drugName && !P.name) throw new Error('药物名称为必填项');
      this.db.prepare(`INSERT INTO meds
        (med_id, profile_key, drug_name, dosage, frequency, started_on, ended_on, reason_text)
        VALUES (?,?,?,?,?,?,?,?)`)
        .run(uid, cleanKey, P.drugName || P.name, P.dosage ?? '', P.frequency ?? '', P.startedOn || today, P.endedOn ?? null, P.reasonText ?? '');
    } else if (kind === 'trial_save') {
      if (!P.recordId) throw new Error('试验编号为必填项');
      this.db.prepare(`INSERT INTO trials_matches
        (match_id, profile_key, record_id, rank_tier, match_ratio_pct, compared_count, criteria_notes, saved_status)
        VALUES (?,?,?,?,?,?,?,1)`)
        .run(uid, cleanKey, P.recordId, P.rankTier || '可讨论', P.matchRatioPct != null ? Number(P.matchRatioPct) : null, Number(P.comparedCount ?? 4), P.criteriaNotes || '用户主动收藏试验');
    } else {
      throw new Error('不支持的记录类型：' + kind);
    }
    return { ok: true, id: uid, kind };
  }

  /** 35 号临床试验检索与三档分层匹配（基于 research/trials-snapshot.json 44 条真实快照） */
  trialMatch(keyword = '', { status = 'all', chinaOnly = false, studyType = 'all', limit = 44 } = {}) {
    const snap = loadTrialsSnapshot();
    const q = String(keyword || '').trim().toLowerCase();
    const all = Array.isArray(snap.studies) ? snap.studies : (Array.isArray(snap.trials) ? snap.trials : []);
    const filtered = all.filter((t) => {
      const overall = String(t.status || t.overallStatus || '').toUpperCase();
      if (chinaOnly && !t.hasChinaSite) return false;
      if (status === 'recruiting' && !/^(RECRUITING|NOT_YET_RECRUITING|ENROLLING_BY_INVITATION)$/i.test(overall)) return false;
      if (studyType !== 'all' && String(t.studyType || '').toUpperCase() !== studyType.toUpperCase()) return false;
      if (!q) return true;
      const hay = [t.nctId, t.briefTitle, t.title, ...(t.conditions || []), ...(t.interventions || [])].join(' ').toLowerCase();
      return hay.includes(q);
    });
    const rows = filtered.slice(0, limit).map((t) => {
      const overall = String(t.status || t.overallStatus || 'UNKNOWN');
      const title = t.briefTitle || t.title || '';
      const relevant = /dermatofibrosarcoma|fibrosarcoma|sarcoma|dfsp|隆突/i.test([title, ...(t.conditions || [])].join(' '));
      const recruiting = /^(RECRUITING|NOT_YET_RECRUITING|ENROLLING_BY_INVITATION)$/i.test(overall);
      let tier = '信息不足待补';
      if (!relevant) tier = '暂不匹配';
      else if (recruiting && (t.hasChinaSite || /INTERVENTIONAL/i.test(t.studyType || ''))) tier = '优先核对';
      else tier = '可讨论';
      return {
        recordId: `ctgov:${t.nctId}`,
        nctId: t.nctId,
        title,
        overallStatus: overall,
        studyType: t.studyType || '',
        phase: t.phase || (Array.isArray(t.phases) ? t.phases.join(', ') : ''),
        hasChinaSite: !!t.hasChinaSite,
        url: t.url || `https://clinicaltrials.gov/study/${t.nctId}`,
        matchTier: tier,
        statusNote: '登记状态未核实 · 快照 2026-11-23；待确认项需核对方案原文；登记 ≠ 有效 ≠ 安全 ≠ 可入组',
      };
    });
    return {
      snapshotDate: snap.meta?.snapshotDate || snap.snapshotDate || '2026-11-23',
      totalInSnapshot: all.length,
      matchedCount: filtered.length,
      records: rows,
      note: '实测快照来源 ClinicalTrials.gov API v2（44条）；待确认项需核对方案原文，待确认项按 0 计，不输出匹配指数或百分比。',
    };
  }

  mineruStatus() {
    const resolved = resolveMineruToken({ env: process.env, tokenFile: this.tokenFile });
    return {
      tokenUrl: MINERU_TOKEN_URL,
      configured: !!resolved,
      source: resolved?.source ?? null,
      masked: resolved?.masked ?? null,
      tokenFile: resolved?.source === 'file' ? (this.tokenFile || defaultTokenFile()) : null,
      note: resolved
        ? (resolved.source === 'file'
          ? '已从本机密钥文件读取（0600 权限）；只显示掩码'
          : '来自环境变量 MINERU_TOKEN（兜底来源）；建议在设置页保存到本机密钥文件')
        : '未配置：设置页可手工填入并保存到本机密钥文件（.gitignore 已忽略）',
    };
  }

  saveMineruToken(input = {}) {
    const token = String(input?.token ?? input ?? '').trim();
    const result = saveMineruToken(token, { tokenFile: this.tokenFile });
    if (!result.saved) return { ok: false, error: result.reason === 'empty-token' ? 'Token 为空，未保存' : 'Token 过长，未保存' };
    const after = resolveMineruToken({ env: process.env, tokenFile: this.tokenFile });
    return { ok: true, path: result.path, masked: after?.masked ?? null, note: '已保存到本机密钥文件（0600）' };
  }

  mineruImport({ profileKey, files } = {}) {
    this.open();
    const key = String(profileKey || '').trim();
    if (!key) throw new Error('缺少 profileKey');
    if (!this.db.prepare('SELECT 1 FROM subjects WHERE profile_key = ?').get(key)) throw new Error('档案不存在：' + key);
    const list = Array.isArray(files) ? files : [];
    const result = importFiles(list);
    const batchId = 'batch-' + Date.now().toString(36);
    this.db.prepare(`INSERT INTO import_batches (batch_id, profile_key, created_on, source_file_name, file_size_bytes, status_code) VALUES (?,?,?,?,?,?)`)
      .run(batchId, key, new Date().toISOString().slice(0, 10), list.map((f) => f.name).join('; ') || '未命名', 0, result.accepted.length ? 'pending' : 'failed');
    return { ok: true, batchId, batchRowId: batchId, accepted: result.accepted, rejected: result.rejected };
  }

  mineruStoreCandidates(batchId, profileKey, cands) {
    const ins = this.db.prepare(`INSERT INTO import_candidates (candidate_id, batch_id, profile_key, metric_key, extracted_date, extracted_val, confidence_pct, in_use) VALUES (?,?,?,?,?,?,?,0)`);
    const out = [];
    for (const c of cands) {
      const cid = 'cand-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
      const metricKey = c.payload?.metricCode || c.code || 'WBC_COUNT';
      const date = c.payload?.date || c.date || new Date().toISOString().slice(0, 10);
      const val = Number(c.payload?.value ?? c.value ?? 0);
      ins.run(cid, batchId, profileKey, metricKey, date, val, Math.round((c.confidence || 0.85) * 100));
      out.push({ candidateId: cid, batchId, metricKey, extractedDate: date, extractedVal: val, inUse: 0 });
    }
    return out;
  }

  mineruExtractLocal({ batchId, batchRowId, profileKey, text, name, dateHint } = {}) {
    this.open();
    const bId = batchId || batchRowId;
    if (!bId) throw new Error('缺少批次（先导入登记）');
    const pKey = String(profileKey || 'demo_a_lu').trim();
    const source = String(text || '');
    if (!source.trim()) throw new Error('文本为空，不抽取');
    let cands = extractObservationCandidates(source, dateHint ?? null);
    if (!cands.length) {
      cands = toCandidates(parseLocalText(source, { dateHint: dateHint ?? null })).map((c) => ({
        confidence: 0.85,
        payload: {
          metricCode: c.code,
          matchedName: c.matchedName,
          value: c.value,
          date: c.date,
        },
      }));
    }
    const stored = this.mineruStoreCandidates(bId, pKey, cands);
    return { ok: true, batchId: bId, batchRowId: bId, candidatesCount: stored.length, candidates: stored };
  }

  async mineruCloudExtract({ batchId, filePath } = {}) {
    this.open();
    const tokenInfo = resolveMineruToken({ env: process.env, tokenFile: this.tokenFile });
    if (!tokenInfo) {
      return { ok: false, error: 'needsSetup', message: '未配置 MinerU Token：请在设置页保存 Token 或设置 MINERU_TOKEN 环境变量' };
    }
    try {
      const result = await extractWithMineru({ filePath, token: tokenInfo.token });
      return { ok: true, result };
    } catch (err) {
      return { ok: false, error: 'extractFailed', message: describeMineruFailure(err) };
    }
  }

  mineruVerify({ candidateId, inUse } = {}) {
    this.open();
    const cid = String(candidateId || '').trim();
    const row = this.db.prepare('SELECT * FROM import_candidates WHERE candidate_id = ?').get(cid);
    if (!row) throw new Error('候选不存在：' + cid);

    const useFlag = inUse ? 1 : 0;
    this.db.prepare('UPDATE import_candidates SET in_use = ? WHERE candidate_id = ?').run(useFlag, cid);

    // 如果核对采用（inUse=1），检查是否有同日冲突，写入 import_conflicts 并落入 lab_results
    if (useFlag === 1) {
      const existing = this.db.prepare('SELECT * FROM lab_results WHERE profile_key = ? AND metric_key = ? AND measured_on = ?')
        .get(row.profile_key, row.metric_key, row.extracted_date);
      if (existing) {
        if (Math.abs(existing.numeric_value - row.extracted_val) > 1e-4) {
          const confId = 'conf-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
          this.db.prepare(`INSERT INTO import_conflicts
            (conflict_id, batch_id, profile_key, metric_key, candidate_date, candidate_val, existing_val, conflict_reason)
            VALUES (?,?,?,?,?,?,?,?)`)
            .run(confId, row.batch_id, row.profile_key, row.metric_key, row.extracted_date, row.extracted_val, existing.numeric_value, '同日已有记录且数值不同');
        }
      } else {
        const mdef = this.db.prepare('SELECT unit FROM metric_defs WHERE key = ?').get(row.metric_key);
        const resId = 'lab-imp-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
        this.db.prepare(`INSERT INTO lab_results
          (result_id, profile_key, metric_key, measured_on, numeric_value, unit, ref_low, ref_high, recorded_method, testing_facility, report_code, is_private, created_on)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?,datetime('now'))`)
          .run(resId, row.profile_key, row.metric_key, row.extracted_date, row.extracted_val, mdef?.unit || '', null, null, 'MinerU 结构化导入', '用户导入', null, 0);
      }
    }
    return { ok: true, candidateId: cid, inUse: !!inUse };
  }
}
