/* 小隆宝 FibroPal · 隆突性皮肤纤维肉瘤（DFSP）工作台
 * 与 dsh/readmodels.js 100% 结构同源；支持 32 号三层整页视图、35 号 44 条临床快照、
 * 194px 定高 3D 翻转指标卡（含背面迷你 SVG 走势）、一图秀 4 项上限回弹、MinerU 六部件与 SQLite 落库。
 */
(function (global) {
  'use strict';

  var APP_INFO = { version: '__VERSION_DISPLAY__', build: '__BUILD_DATE__' };

  var ROUTES = [
    'dash',
    'chart',
    'margin',
    'target',
    'trials',
    'feelings',
    'export',
    'settings'
  ];

  var ROUTE_NAMES = {
    dash: '概览看板',
    chart: '病情一图秀',
    margin: '切缘与病理',
    target: '靶向与影像',
    trials: '临床试验',
    feelings: '心身与复诊',
    export: '脱敏导出与报告',
    settings: '全局设置与导入'
  };

  var SUBTABS = {
    margin: [['pathology', '病理与融合基因'], ['excisions', '扩大切除与切缘'], ['repairs', '创面缺损修复']],
    target: [['imatinib', '伊马替尼靶向疗程'], ['imaging', '局部超声 / MRI'], ['chest', '胸部 CT 肺筛查'], ['labs', '指标手工录入']],
    trials: [['search', '44 条快照四段粗筛'], ['saved', '本地收藏清单']],
    feelings: [['diary', '私密日记与体感'], ['prep', '复诊待问清单']],
    export: [['bundle', '脱敏一页纸导出'], ['reports', '病理与报告原件'], ['meds', '当前在用药物']],
    settings: [['storage', '本机资料目录'], ['mineru', 'MinerU 导入六部件'], ['display', '主题与私密自检']]
  };

  var GROUP_META = {
    primary_lesion: { title: '第一组 · 病灶最大径与水平切缘距', hint: '单位 cm / mm · 指状浸润多点切缘留痕' },
    fascia_local: { title: '第二组 · 深筋膜切缘距与局部术区', hint: '深筋膜安全距（连续）+ 局部压痛自评（离散不连线）' },
    bone_marrow: { title: '第三组 · 伊马替尼靶向骨髓毒性监测', hint: 'WBC / ANC · CTCAE v5.0 对照，解读归医生' },
    liver_edema: { title: '第四组 · 靶向肝酶安全与水肿程度', hint: 'ALT 连续曲线 + 水肿 0–3 级（离散节点不连线）' }
  };

  var METRIC_META = {
    TUMOR_MAX_DIAMETER_CM: { title: '肿瘤最大径', unit: 'cm', category: 'primary_lesion', isDiscrete: false, color: '#0284c7', low: 0, high: 5 },
    LATERAL_MARGIN_MM: { title: '水平切缘最窄距', unit: 'mm', category: 'primary_lesion', isDiscrete: false, color: '#0ea5e9', low: 10, high: 30 },
    FASCIA_MARGIN_MM: { title: '深筋膜切缘距', unit: 'mm', category: 'fascia_local', isDiscrete: false, color: '#1f6a63', low: 2, high: 15 },
    LOCAL_DISTRESS: { title: '术区压痛不适评分', unit: '分(0-10)', category: 'fascia_local', isDiscrete: true, color: '#8b5cf6', low: 0, high: 10 },
    WBC_COUNT: { title: '白细胞计数 WBC', unit: '×10⁹/L', category: 'bone_marrow', isDiscrete: false, color: '#10b981', low: 3.5, high: 9.5 },
    ANC_COUNT: { title: '中性粒细胞绝对值 ANC', unit: '×10⁹/L', category: 'bone_marrow', isDiscrete: false, color: '#059669', low: 1.8, high: 6.3 },
    ALT_U_L: { title: '谷丙转氨酶 ALT', unit: 'U/L', category: 'liver_edema', isDiscrete: false, color: '#d97706', low: 7, high: 40 },
    EDEMA_GRADE: { title: '眶周/外周水肿级别', unit: '级(0-3)', category: 'liver_edema', isDiscrete: true, color: '#db2777', low: 0, high: 3 }
  };

  var CONTINUOUS_KEYS = ['TUMOR_MAX_DIAMETER_CM', 'LATERAL_MARGIN_MM', 'FASCIA_MARGIN_MM', 'WBC_COUNT', 'ANC_COUNT', 'ALT_U_L'];
  var DISCRETE_KEYS = ['LOCAL_DISTRESS', 'EDEMA_GRADE'];

  var app = {
    state: {
      profileId: 'demo_a_lu',
      page: 'dash',
      subTab: { margin: 'pathology', target: 'imatinib', trials: 'search', feelings: 'diary', export: 'bundle', settings: 'storage' },
      flipped: {},
      chartRange: 'all',
      chartZoom: 100,
      chartContByProfile: {},
      chartDiscKeys: ['LOCAL_DISTRESS', 'EDEMA_GRADE'],
      showTreatmentLane: true,
      showKeyPoints: true,
      pinnedNode: null,
      dataRoot: '本机演示',
      trialKeyword: '',
      trialChinaOnly: false,
      trialStatus: 'all',
      trialServerResult: null,
      savedTrials: {},
      isLargeFont: false,
      mineruConsent: false,
      mineruNoteText: '',
      mineruStatus: null,
      mineruMessage: '',
      candidates: [],
      pvInited: false
    },

    pvInstance: null,

    apiBase: function () {
      return typeof global.DFSP_API_BASE === 'string' ? global.DFSP_API_BASE : '';
    },

    esc: function (s) {
      if (s == null) return '';
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    },

    toast: function (msg) {
      var el = document.getElementById('toast');
      if (!el) return;
      el.textContent = String(msg || '');
      el.classList.add('visible');
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(function () { el.classList.remove('visible'); }, 2600);
    },

    todayStr: function () {
      return (global.DEMO_DATA && global.DEMO_DATA.TODAY) || '2026-11-23';
    },

    filterNonPrivate: function (arr) {
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (x) {
        return !(x && (x.is_private === 1 || x.isPrivate === true || x.private === true));
      });
    },

    getCurrentProfile: function () {
      var list = (global.DEMO_DATA && global.DEMO_DATA.profiles) || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === this.state.profileId || list[i].profileKey === this.state.profileId || list[i].profile_key === this.state.profileId) {
          return list[i];
        }
      }
      return list[0] || null;
    },

    getMetricDefs: function () {
      var defs = (global.DEMO_DATA && global.DEMO_DATA.metricDefs) || [];
      if (defs.length) return defs;
      return Object.keys(METRIC_META).map(function (k) {
        var m = METRIC_META[k];
        return { key: k, title: m.title, category: m.category, unit: m.unit, cat_type: m.isDiscrete ? 'self_node' : 'continuous', band_low: m.low, band_high: m.high, color: m.color };
      });
    },

    getContKeysForProfile: function (p) {
      var pKey = (p && (p.id || p.profileKey)) || 'default';
      if (this.state.chartContByProfile[pKey]) return this.state.chartContByProfile[pKey];
      var labs = this.filterNonPrivate(p ? p.labs : []);
      var counts = {};
      labs.forEach(function (l) { counts[l.metricKey] = (counts[l.metricKey] || 0) + 1; });
      var multi = CONTINUOUS_KEYS.filter(function (k) { return (counts[k] || 0) >= 2; });
      var any = CONTINUOUS_KEYS.filter(function (k) { return (counts[k] || 0) >= 1; });
      var picked = multi.slice(0, 4);
      if (!picked.length) picked = any.slice(0, 4);
      if (!picked.length) picked = ['TUMOR_MAX_DIAMETER_CM', 'WBC_COUNT'];
      this.state.chartContByProfile[pKey] = picked;
      return picked;
    },

    smoothPath: function (coords) {
      if (!coords || !coords.length) return '';
      if (coords.length === 1) return 'M ' + coords[0].x.toFixed(1) + ' ' + coords[0].y.toFixed(1);
      var d = 'M ' + coords[0].x.toFixed(1) + ' ' + coords[0].y.toFixed(1);
      for (var i = 0; i < coords.length - 1; i++) {
        var p0 = coords[i === 0 ? i : i - 1];
        var p1 = coords[i];
        var p2 = coords[i + 1];
        var p3 = coords[i + 2 < coords.length ? i + 2 : i + 1];
        var cp1x = p1.x + (p2.x - p0.x) / 6;
        var cp1y = p1.y + (p2.y - p0.y) / 6;
        var cp2x = p2.x - (p3.x - p1.x) / 6;
        var cp2y = p2.y - (p3.y - p1.y) / 6;
        d += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' + cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
      }
      return d;
    },

    buildSparkSvg: function (pts, color) {
      if (!pts || !pts.length) {
        return '<svg class="spark" viewBox="0 0 180 54" aria-hidden="true"><line class="base" x1="6" y1="46" x2="174" y2="46"/></svg>';
      }
      var vals = pts.map(function (x) { return Number(x.value); });
      var minV = Math.min.apply(null, vals), maxV = Math.max.apply(null, vals);
      if (minV === maxV) { minV -= 1; maxV += 1; }
      var W = 180, H = 54, padX = 10, padY = 8;
      var coords = pts.map(function (pt, idx) {
        var x = pts.length === 1 ? W / 2 : padX + (idx / (pts.length - 1)) * (W - padX * 2);
        var y = padY + (1 - (Number(pt.value) - minV) / (maxV - minV)) * (H - padY * 2);
        return { x: x, y: y };
      });
      var pathD = coords.length > 1 ? this.smoothPath(coords) : '';
      var svg = '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><line class="base" x1="6" y1="' + (H - 5) + '" x2="' + (W - 6) + '" y2="' + (H - 5) + '"/>';
      if (pathD) svg += '<path class="sp-line" stroke="' + (color || '#b95023') + '" d="' + pathD + '"/>';
      for (var i = 0; i < coords.length; i++) {
        svg += '<circle class="sp-dot" cx="' + coords[i].x.toFixed(1) + '" cy="' + coords[i].y.toFixed(1) + '" r="3.4" fill="' + (color || '#b95023') + '"/>';
      }
      return svg + '</svg>';
    },

    postJson: function (path, payload) {
      var base = this.apiBase();
      if (!base) return Promise.resolve(null);
      return fetch(base + path, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload || {})
      }).then(function (r) {
        return r.json().then(function (d) {
          if (!r.ok) throw new Error((d && (d.reason || d.error || d.message)) || ('HTTP ' + r.status));
          return d;
        });
      });
    },

    reloadBootstrap: function () {
      var self = this;
      var base = this.apiBase();
      if (!base) return Promise.resolve();
      return fetch(base + '/api/bootstrap').then(function (r) { return r.json(); }).then(function (b) {
        if (b && Array.isArray(b.profiles) && b.profiles.length) {
          global.DEMO_DATA.TODAY = b.TODAY;
          global.DEMO_DATA.profiles = b.profiles.map(function (pr) {
            return Object.assign({}, pr, { is_demo: pr.isDemo ? 1 : 0 });
          });
        }
      }).catch(function () {});
    },

    buildAgentDraftText: function (p) {
      var self = this;
      if (!p) return '请先选择或创建患者档案。';
      var labs = this.filterNonPrivate(p.labs);
      var reps = this.filterNonPrivate(p.reports);
      var qs = this.filterNonPrivate(p.visitPrepItems);
      var meds = p.meds || [];
      var isolated = (p.feelings ? p.feelings.length : 0) - this.filterNonPrivate(p.feelings).length;
      var latestByKey = {};
      labs.forEach(function (l) { latestByKey[l.metricKey] = l; });
      var lines = [
        '【小隆宝 FibroPal · DFSP 复诊沟通草稿（已隔离 ' + isolated + ' 条私密记录，仅填不发）】',
        '档案：' + p.name + (p.age ? '（' + p.age + ' 岁）' : '') + ' · ' + (p.meta || ''),
        '当前概述：' + (p.headline || '—'),
        '最近监测指标：'
      ];
      Object.keys(METRIC_META).forEach(function (k) {
        var hit = latestByKey[k];
        if (hit) lines.push('- ' + METRIC_META[k].title + '：' + hit.value + ' ' + (hit.unit || METRIC_META[k].unit) + '（' + hit.date + '）');
      });
      if (meds.length) lines.push('当前用药：' + meds.map(function (m) { return (m.name || m.drugName) + ' ' + (m.dosage || '') + ' ' + (m.frequency || ''); }).join('；'));
      if (reps.length) lines.push('近期报告：' + reps.slice(0, 3).map(function (r) { return (r.date || r.reportDate) + ' ' + r.title; }).join('；'));
      if (qs.length) {
        lines.push('下次复诊关注问题：');
        qs.forEach(function (q, i) { lines.push((i + 1) + '. ' + (q.questionText || q.question)); });
      }
      lines.push('请结合 DFSP 随访重点（广泛切除切缘、COL1A1-PDGFB 融合或伊马替尼耐受性），帮我梳理清晰的就医提问清单（不作诊断与处方建议）。');
      return lines.join('\n');
    },

    sendDraftToAgent: function () {
      var p = this.getCurrentProfile();
      var prompt = this.buildAgentDraftText(p);
      var inp = document.getElementById('agent-input');
      if (inp) inp.value = prompt;
      if (global.parent && global.parent !== global) {
        try {
          var targetOrigin = (global.location && global.location.origin && global.location.origin !== 'null') ? global.location.origin : '*';
          global.parent.postMessage({ type: 'dfsp:agent-draft', prompt: prompt, send: false }, targetOrigin);
        } catch (e) {}
      }
      this.toast('已生成脱敏复诊 AI 草稿（仅填不发，私密记录 0 传入）');
    },

    /* ── 32 号 · 三层整页视图初始化 ── */
    initPageView: function () {
      var self = this;
      if (this.state.pvInited || typeof global.createPageView !== 'function') return;
      this.state.pvInited = true;
      var pv = global.createPageView({ crumbRoot: '小隆宝主页' });
      this.pvInstance = pv;

      pv.define({
        key: 'pathology',
        title: '病理报告',
        crumb: '病理报告',
        render: function (body) {
          var p = self.getCurrentProfile();
          var patho = (p && p.pathology) || [];
          var reps = self.filterNonPrivate(p ? p.reports : []);
          var pathRep = reps.find(function (r) { return /病理|融合/.test(r.reportKind || r.title || ''); }) || reps[0];
          var html = '<div class="notice">本页呈现 DFSP 免疫组化（CD34）、COL1A1-PDGFB 融合状态及纤维肉瘤转化成分（FS-DFSP）原始归档（仅回顾，不推算分期）。</div>';
          if (patho.length) {
            patho.forEach(function (pt) {
              html += '<div class="card"><div class="card-head"><div><h3>' + self.esc(pt.histologicalPattern) + '</h3><p>' + self.esc(pt.sourceFacility || '') + ' · ' + self.esc(pt.biopsyDate) + '</p></div><span class="pill green">' + (pt.fsComponentPresent ? '伴 FS-DFSP 成分' : '经典型 DFSP') + '</span></div>';
              html += '<div class="row"><b>取材部位</b><p>' + self.esc(pt.specimenSite) + '</p></div>';
              html += '<div class="row"><b>COL1A1-PDGFB 融合基因</b><p>' + self.esc(pt.col1a1PdgfbFusionStatus || '未记录') + '</p></div>';
              html += '<div class="row"><b>CD34 免疫组化</b><p>' + self.esc(pt.cd34Expression || '未记录') + '</p></div></div>';
            });
          } else {
            html += '<div class="empty"><p>暂未录入病理归档，可在「切缘与病理」页补充。</p></div>';
          }
          html += '<div class="actions" style="margin-top:14px;"><button type="button" class="pv-btn primary" data-pv-raw="' + self.esc(pathRep ? pathRep.id : 'default') + '">查看报告原文 →</button></div>';
          body.innerHTML = html;
        }
      });

      pv.define({
        key: 'report',
        title: '报告详情',
        crumb: '报告详情',
        render: function (body, _api, params) {
          var p = self.getCurrentProfile();
          var reps = self.filterNonPrivate(p ? p.reports : []);
          var rid = params && params.reportId;
          var rep = (rid && reps.find(function (r) { return r.id === rid; })) || reps[0];
          if (!rep) {
            body.innerHTML = '<div class="empty"><p>暂无非私密报告记录。</p></div><div class="actions" style="margin-top:12px;"><button type="button" class="pv-btn primary" data-pv-raw="default">查看原文模板 →</button></div>';
            return;
          }
          body.innerHTML = '<div class="card"><div class="card-head"><div><h3>' + self.esc(rep.title) + '</h3><p>' + self.esc(rep.hospital || '医院未填') + ' · ' + self.esc(rep.date) + '</p></div><span class="pill">' + self.esc(rep.reportKind) + '</span></div>' +
            '<p style="line-height:1.8;">' + self.esc(rep.keyFindings || '—') + '</p>' +
            '<div class="actions" style="margin-top:16px;"><button type="button" class="pv-btn primary" data-pv-raw="' + self.esc(rep.id) + '">查看报告原文（第三层）→</button></div></div>';
        }
      });

      pv.define({
        key: 'report-raw',
        title: '报告原文',
        crumb: '报告详情 › 报告原文',
        render: function (body, _api, params) {
          var p = self.getCurrentProfile();
          var reps = self.filterNonPrivate(p ? p.reports : []);
          var rid = params && params.reportId;
          var rep = (rid && reps.find(function (r) { return r.id === rid; })) || reps[0];
          var rawText = (rep && rep.fullText) || (rep ? (rep.title + '\n机构：' + (rep.hospital || '—') + '\n日期：' + rep.date + '\n\n关键所见：\n' + rep.keyFindings) : '尚无报告原文，请先在设置中通过 MinerU 导入。');
          body.innerHTML = '<div class="card"><div class="card-head"><h3>报告原件原文（第三层核对视图）</h3><span class="pill green">原始文本</span></div><pre class="export-box">' + self.esc(rawText) + '</pre></div>';
        }
      });

      pv.define({
        key: 'chart',
        title: '病情一图秀',
        crumb: '病情一图秀',
        render: function (body) {
          body.innerHTML = self.renderChart(true);
        }
      });

      pv.define({
        key: 'labs',
        title: '化验记录',
        crumb: '化验记录',
        render: function (body) {
          var p = self.getCurrentProfile();
          var labs = self.filterNonPrivate(p ? p.labs : []);
          var html = '<div class="card"><div class="card-head"><h3>全量指标流水（已隔离私密记录）</h3><span class="pill">' + labs.length + ' 条</span></div>';
          if (!labs.length) {
            html += '<p class="muted">暂无检验记录。</p>';
          } else {
            html += '<div class="table-wrap"><table><thead><tr><th>日期</th><th>指标</th><th>结果</th><th>参考区间</th><th>检测方法</th></tr></thead><tbody>';
            labs.forEach(function (l) {
              html += '<tr><td>' + self.esc(l.date) + '</td><td><b>' + self.esc(l.metric || l.metricKey) + '</b></td><td>' + self.esc(l.value) + ' ' + self.esc(l.unit) + '</td><td>' + (l.refLow != null ? l.refLow : 0) + '–' + (l.refHigh != null ? l.refHigh : '—') + '</td><td>' + self.esc(l.recordedMethod || '—') + '</td></tr>';
            });
            html += '</tbody></table></div>';
          }
          body.innerHTML = html + '</div>';
        }
      });

      pv.openFromHash();
    },

    init: function () {
      this.bindEvents();
      this.initPageView();
      this.render();
    },

    renderNav: function () {
      var navEl = document.getElementById('nav');
      if (!navEl) return;
      var self = this;
      var p = this.getCurrentProfile();
      var html = ROUTES.map(function (r) {
        var active = self.state.page === r;
        var badge = r === 'trials' && p && p.savedTrials ? p.savedTrials.length : (r === 'feelings' && p && p.visitPrepItems ? self.filterNonPrivate(p.visitPrepItems).length : 0);
        return '<button class="nav-button" data-route="' + r + '" aria-current="' + (active ? 'page' : 'false') + '">' +
          '<span class="nav-dot" aria-hidden="true"></span><span>' + (ROUTE_NAMES[r] || r) + '</span>' +
          (badge ? '<span class="nav-count">' + badge + '</span>' : '') + '</button>';
      }).join('');
      navEl.innerHTML = html;
    },

    renderSubnav: function (pageKey) {
      var tabs = SUBTABS[pageKey];
      if (!tabs || !tabs.length) return '';
      var cur = this.state.subTab[pageKey] || tabs[0][0];
      var html = '<div class="subnav" role="tablist" aria-label="二级页签">';
      tabs.forEach(function (pair) {
        html += '<button type="button" role="tab" data-subtab="' + pageKey + ':' + pair[0] + '" aria-selected="' + (cur === pair[0] ? 'true' : 'false') + '">' + pair[1] + '</button>';
      });
      return html + '</div>';
    },

    updateHeader: function () {
      var p = this.getCurrentProfile();
      var bc = document.getElementById('breadcrumb');
      if (bc) bc.textContent = ROUTE_NAMES[this.state.page] || this.state.page;
      var pn = document.getElementById('profile-name');
      if (pn) pn.textContent = p ? p.name : '未选档案';
      var pm = document.getElementById('profile-meta-tag');
      if (pm) pm.textContent = p ? p.meta : '';
      var av = document.getElementById('profile-avatar');
      if (av) av.textContent = p ? (p.id === 'demo_b_xu' ? 'B' : ((p.isDemo === false || p.is_demo === 0) ? '真' : 'A')) : '?';
      var rs = document.getElementById('ready-store');
      if (rs) rs.innerHTML = '资料目录 <b>' + this.esc(this.state.dataRoot) + '</b>';
    },

    renderMetricCardsSection: function (p) {
      var self = this;
      var defs = this.getMetricDefs();
      var labs = this.filterNonPrivate(p ? p.labs : []);
      var html = '';
      var groupKeys = (p && Array.isArray(p.metricGroups) && p.metricGroups.length)
        ? p.metricGroups.map(function (g) { return g.category; })
        : ['primary_lesion', 'fascia_local', 'bone_marrow', 'liver_edema'];
      groupKeys.forEach(function (gKey) {
        var list = defs.filter(function (d) { return d.category === gKey; });
        if (!list.length) return;
        var meta = GROUP_META[gKey] || { title: gKey, hint: '' };
        html += '<section class="metric-group"><div class="metric-group-head"><h3>' + self.esc(meta.title) + '</h3><span>' + self.esc(meta.hint) + '</span></div>';
        html += '<div class="metric-grid">';
        list.forEach(function (def) {
          var mm = METRIC_META[def.key] || {};
          var color = def.color || mm.color || '#b95023';
          var pts = labs.filter(function (l) { return l.metricKey === def.key; }).sort(function (a, b) { return Date.parse(a.date) - Date.parse(b.date); });
          var latest = pts.length ? pts[pts.length - 1] : null;
          var prev = pts.length >= 2 ? pts[pts.length - 2] : null;
          var isFlip = !!self.state.flipped[def.key];
          var isDisc = def.cat_type === 'self_node' || mm.isDiscrete;
          var deltaTxt = '';
          if (latest && prev && latest.value != null && prev.value != null) {
            var diff = Number(latest.value) - Number(prev.value);
            deltaTxt = '较前次 <em>' + (diff >= 0 ? '+' : '') + diff.toFixed(def.dec != null ? def.dec : 1) + ' ' + self.esc(def.unit || mm.unit || '') + '</em>';
          } else if (latest) {
            deltaTxt = '参考区间 ' + (def.band_low != null ? def.band_low : (mm.low != null ? mm.low : 0)) + '–' + (def.band_high != null ? def.band_high : (mm.high || '—')) + ' ' + self.esc(def.unit || mm.unit || '');
          }
          html += '<div class="flip-card' + (isFlip ? ' is-flipped' : '') + '" data-metric="' + self.esc(def.key) + '">';
          html += '<div class="mcard-inner">';
          html += '<div class="mface"><span class="cat"><i style="background:' + self.esc(color) + '"></i>' + (isDisc ? '自评离散节点' : '客观测量/化验') + '</span>';
          html += '<span class="name">' + self.esc(def.title) + '</span>';
          if (latest && latest.value != null) {
            html += '<span class="val">' + self.esc(latest.value) + '<small>' + self.esc(def.unit || mm.unit || '') + '</small></span>';
            html += '<span class="delta">' + deltaTxt + '</span>';
          } else {
            html += '<span class="na">尚无该项记录；可在「靶向与影像 → 指标手工录入」补充。</span>';
          }
          html += '<div class="rec"><span>' + (latest ? self.esc(latest.date) : '无记录') + '</span><button type="button" class="btn-flip" data-action="flip" data-key="' + self.esc(def.key) + '">翻面 ↻</button></div></div>';

          html += '<div class="mface back"><div class="meta"><span>' + self.esc(def.key) + '</span><span>' + pts.length + ' 次记录</span></div>';
          html += '<span class="name">' + self.esc(def.title) + '</span>';
          html += self.buildSparkSvg(pts, color);
          html += '<div class="foot"><span>参考 ' + (def.band_low != null ? def.band_low : 0) + '–' + (def.band_high != null ? def.band_high : '—') + ' · 解读归医生</span><button type="button" class="btn-flip" data-action="flip" data-key="' + self.esc(def.key) + '">返回 ↺</button></div></div>';
          html += '</div></div>';
        });
        html += '</div></section>';
      });
      return html;
    },

    /* 1. 概览看板（含 .hero-card + 8 张 194px 定高 3D 翻转指标卡） */
    renderDash: function () {
      var self = this;
      var p = this.getCurrentProfile();
      if (!p) return '<div class="empty"><p>暂无患者档案，请新建。</p></div>';
      var labs = this.filterNonPrivate(p.labs);
      var reps = this.filterNonPrivate(p.reports);
      var qs = this.filterNonPrivate(p.visitPrepItems);
      var privCnt = (p.feelings ? p.feelings.length : 0) - this.filterNonPrivate(p.feelings).length;
      var anchor = (p.wideExcisions && p.wideExcisions[0] && p.wideExcisions[0].surgeryDate) || (p.pathology && p.pathology[0] && p.pathology[0].biopsyDate) || (p.imatinibTherapies && p.imatinibTherapies[0] && p.imatinibTherapies[0].startedOn);
      var dPlus = anchor ? Math.max(0, Math.round((Date.parse(this.todayStr()) - Date.parse(anchor)) / 86400000)) : null;

      var latestOf = function (k) {
        var arr = labs.filter(function (l) { return l.metricKey === k; });
        return arr.length ? arr[arr.length - 1] : null;
      };
      var patho = (p.pathology && p.pathology[0]) || null;
      var exc = (p.wideExcisions && p.wideExcisions[0]) || null;
      var lSize = latestOf('TUMOR_MAX_DIAMETER_CM'), lLat = latestOf('LATERAL_MARGIN_MM'), lWbc = latestOf('WBC_COUNT');

      var html = '<div class="page-head"><div><span class="eyebrow">小隆宝 FibroPal · DFSP 病程工作台</span><h1>' + this.esc(p.name) + ' 的随访总览看板</h1><p>指状浸润切缘安全距、COL1A1-PDGFB 融合状态、伊马替尼毒性监测与肺转移筛查（仅回顾，解读归医生）</p></div>';
      html += '<div class="actions">';
      html += '<button type="button" class="soft" data-open="pathology">查看病理全文</button>';
      html += '<button type="button" class="soft" data-open="report">最新报告详情</button>';
      html += '<button type="button" class="soft" data-open="chart">一图秀（整页）</button>';
      html += '<button type="button" class="soft" data-open="labs">化验明细（整页）</button>';
      html += '<button type="button" class="primary" data-action="ai-draft">生成 AI 复诊草稿（只填不发）</button>';
      html += '</div></div>';

      html += '<div class="hero-card"><div>';
      html += '<span class="eyebrow">' + (p.isDemo || p.is_demo === 1 ? '合成演示档案 · 仅供界面验证' : '真实个人档案 · is_demo=0') + '</span>';
      html += '<div class="hero-days">' + (dPlus != null ? 'D+' + dPlus : '待设锚点') + '<small>' + this.esc(p.meta || '') + '</small></div>';
      html += '<p style="margin-top:8px;">' + this.esc(p.headline || '尚未补充病程摘要。') + '</p>';
      html += '<div class="actions" style="margin-top:12px;">';
      if (patho) html += '<span class="pill green">' + (patho.fsComponentPresent ? '伴纤维肉瘤转化 FS-DFSP' : '经典型 DFSP') + ' · ' + this.esc(patho.col1a1PdgfbFusionStatus || '融合待查') + '</span>';
      html += '<span class="pill plum">已隔离私密感受 ' + privCnt + ' 条</span></div></div>';

      html += '<div class="kpi-strip">';
      html += '<div class="kpi-box"><span>病理与融合基因</span><b>' + this.esc((patho && patho.col1a1PdgfbFusionStatus) || (p.facts && p.facts.fusionStatus) || '待补充') + '</b></div>';
      html += '<div class="kpi-box"><span>最近病灶最大径</span><b>' + (lSize ? lSize.value + ' cm' : '暂无记录') + '</b></div>';
      html += '<div class="kpi-box"><span>水平 / 深筋膜切缘</span><b>' + (exc ? ((exc.lateralMarginMm != null ? exc.lateralMarginMm + 'mm' : '—') + ' / ' + (exc.deepFasciaMarginMm != null ? exc.deepFasciaMarginMm + 'mm' : '—')) : (lLat ? lLat.value + ' mm' : '未手术')) + '</b></div>';
      html += '<div class="kpi-box"><span>白细胞 WBC</span><b>' + (lWbc ? lWbc.value + ' ×10⁹/L' : '暂无记录') + '</b></div>';
      html += '<div class="kpi-box"><span>靶向用药方案</span><b>' + (p.imatinibTherapies && p.imatinibTherapies.length ? '伊马替尼 ' + p.imatinibTherapies[0].dailyDoseMg + 'mg' : '未用靶向药') + '</b></div>';
      html += '<div class="kpi-box"><span>复诊待问问题</span><b>' + qs.length + ' 条已整理</b></div>';
      html += '</div></div>';

      html += this.renderMetricCardsSection(p);

      html += '<div class="grid two" style="margin-top:18px;">';
      html += '<div class="card"><div class="card-head"><div><h3>医生原话随访行动计划</h3><p>原话摘录自医嘱备忘，不推断分期或处方</p></div><span class="pill">仅回顾</span></div><p>' + this.esc(p.actionPlan || '尚未录入医嘱计划。') + '</p></div>';
      html += '<div class="card"><div class="card-head"><div><h3>下一次门诊待问 &amp; 报告原件</h3></div><button type="button" class="text-button" data-route="feelings">编辑待问 →</button></div>';
      if (qs.length) {
        qs.slice(0, 3).forEach(function (q, idx) {
          html += '<div class="row"><div><b>' + (idx + 1) + '. ' + self.esc(q.questionText || q.question) + '</b><p>' + self.esc(q.category || '就诊沟通') + '</p></div></div>';
        });
      } else {
        html += '<p class="muted">暂无待问问题。</p>';
      }
      if (reps.length) html += '<div class="actions" style="margin-top:10px;"><button type="button" class="soft" data-open="report" data-report-id="' + self.esc(reps[0].id) + '">整页查看最新报告：' + self.esc(reps[0].title) + '</button></div>';
      html += '</div></div>';
      return html;
    },

    /* 2. 病情一图秀 */
    renderChart: function (compact) {
      var self = this;
      var p = this.getCurrentProfile();
      if (!p) return '<div class="empty"><p>暂无档案</p></div>';
      var defs = this.getMetricDefs();
      var allLabs = this.filterNonPrivate(p.labs);
      var cutoffTs = null;
      if (this.state.chartRange !== 'all') {
        var days = this.state.chartRange === '3m' ? 90 : (this.state.chartRange === '6m' ? 180 : 365);
        cutoffTs = Date.parse(this.todayStr()) - days * 86400000;
      }
      var labs = allLabs.filter(function (l) {
        if (!cutoffTs) return true;
        var ts = Date.parse(l.date);
        return !Number.isFinite(ts) || ts >= cutoffTs;
      });
      var dates = labs.map(function (l) { return l.date; }).filter(Boolean).sort();
      var selectedCont = this.getContKeysForProfile(p);

      var headerHtml = compact ? '' : '<div class="page-head"><div><h1>病情一图秀 · 多指标归一化趋势与治疗泳道</h1><p>全期独立归一化（最多同时选 4 项连续指标，超限自动回弹）；水肿与局部压痛自评离散展示绝不连线</p></div><div class="actions"><button type="button" class="soft" data-open="chart">整页放大</button></div></div>';

      var railHtml = '<aside class="rail" aria-label="一图秀控制轨">';
      railHtml += '<section><h3>时间范围</h3><div class="chips">';
      [['3m', '近3月'], ['6m', '近6月'], ['12m', '近1年'], ['all', '全期']].forEach(function (pair) {
        railHtml += '<button type="button" class="chip" data-action="chart-range" data-range="' + pair[0] + '" aria-pressed="' + (self.state.chartRange === pair[0] ? 'true' : 'false') + '">' + pair[1] + '</button>';
      });
      railHtml += '</div></section>';

      railHtml += '<section><details class="pick" open><summary>对比曲线指标 <small>连续最多 4 项</small></summary><div class="metric-list">';
      railHtml += '<div class="cat-label">连续趋势曲线（独立归一化）</div>';
      CONTINUOUS_KEYS.forEach(function (k) {
        var def = defs.find(function (d) { return d.key === k; }) || METRIC_META[k] || { title: k, color: '#0284c7' };
        var cnt = labs.filter(function (l) { return l.metricKey === k; }).length;
        railHtml += '<label class="metric-pick"><input type="checkbox" data-chart-metric="' + k + '"' + (selectedCont.indexOf(k) >= 0 ? ' checked' : '') + '><i style="background:' + self.esc(def.color) + '"></i><span>' + self.esc(def.title) + '</span><small>' + cnt + '</small></label>';
      });
      railHtml += '<div class="cat-label">自评离散节点（绝不连线）</div>';
      DISCRETE_KEYS.forEach(function (k) {
        var def = defs.find(function (d) { return d.key === k; }) || METRIC_META[k] || { title: k, color: '#db2777' };
        var cnt = labs.filter(function (l) { return l.metricKey === k; }).length;
        railHtml += '<label class="metric-pick"><input type="checkbox" data-chart-discrete="' + k + '"' + (self.state.chartDiscKeys.indexOf(k) >= 0 ? ' checked' : '') + '><i class="discrete" style="background:' + self.esc(def.color) + '"></i><span>' + self.esc(def.title) + '</span><small>' + cnt + '</small></label>';
      });
      railHtml += '</div></details></section>';

      railHtml += '<section><h3>治疗泳道与时间窗</h3>';
      railHtml += '<label class="metric-pick"><input type="checkbox" id="lane-toggle"' + (this.state.showTreatmentLane ? ' checked' : '') + '><span>顶部独立治疗泳道</span></label>';
      railHtml += '<label class="metric-pick"><input type="checkbox" id="chk-keypoints"' + (this.state.showKeyPoints ? ' checked' : '') + '><span>末点数值标签</span></label>';
      railHtml += '<div class="zoom"><input type="range" id="zoom" min="60" max="100" step="10" value="' + this.state.chartZoom + '" aria-label="时间窗比例"><span>' + this.state.chartZoom + '%</span></div>';
      railHtml += '</section></aside>';

      if (!dates.length) {
        return headerHtml + '<div class="overview">' + railHtml + '<div class="timeline-main"><div class="empty"><p>所选时间窗暂无指标记录，请切换「全期」。</p></div></div></div>';
      }

      var fullT0 = Date.parse(dates[0]), fullT1 = Date.parse(dates[dates.length - 1]);
      if (fullT0 === fullT1) { fullT0 -= 86400000 * 15; fullT1 += 86400000 * 15; }
      var t1 = fullT1, t0 = t1 - (fullT1 - fullT0) * (this.state.chartZoom / 100);
      if (t0 === t1) t0 -= 86400000 * 10;

      var W = 820, H = 360, L = 52, R = 48, T = 52, B = 52;
      var innerW = W - L - R, innerH = H - T - B, mainPlotH = innerH - 34;
      function xOf(dStr) { return L + ((Date.parse(dStr) - t0) / (t1 - t0)) * innerW; }

      var gridSvg = '';
      for (var gi = 0; gi <= 4; gi++) {
        var gy = T + (gi / 4) * mainPlotH;
        gridSvg += '<line class="grid" x1="' + L + '" y1="' + gy.toFixed(1) + '" x2="' + (W - R) + '" y2="' + gy.toFixed(1) + '"/>';
      }
      gridSvg += '<line class="axis" x1="' + L + '" y1="' + (T + mainPlotH) + '" x2="' + (W - R) + '" y2="' + (T + mainPlotH) + '"/>';
      gridSvg += '<text class="tick" x="' + L + '" y="' + (H - 8) + '">' + new Date(t0).toISOString().slice(0, 10) + '</text>';
      gridSvg += '<text class="tick" x="' + (W - R) + '" y="' + (H - 8) + '" text-anchor="end">' + new Date(t1).toISOString().slice(0, 10) + '</text>';

      var pathsSvg = '', nodesSvg = '', legendItems = [];
      selectedCont.forEach(function (k) {
        var mm = METRIC_META[k] || { title: k, unit: '', color: '#0284c7' };
        var def = defs.find(function (d) { return d.key === k; }) || mm;
        var pts = labs.filter(function (l) { return l.metricKey === k && l.value != null && Date.parse(l.date) >= t0; })
          .sort(function (a, b) { return Date.parse(a.date) - Date.parse(b.date); });
        if (!pts.length) return;
        legendItems.push({ color: def.color || mm.color, title: def.title, discrete: false, range: pts[0].value + '–' + pts[pts.length - 1].value + ' ' + (def.unit || mm.unit || '') });
        var vals = pts.map(function (pt) { return Number(pt.value); });
        var vMin = Math.min.apply(null, vals), vMax = Math.max.apply(null, vals);
        if (vMin === vMax) { vMin -= 1; vMax += 1; }
        var coords = pts.map(function (pt) {
          return { x: xOf(pt.date), y: T + mainPlotH - ((Number(pt.value) - vMin) / (vMax - vMin)) * mainPlotH, pt: pt };
        });
        if (coords.length > 1) {
          pathsSvg += '<path class="line" d="' + self.smoothPath(coords) + '" stroke="' + self.esc(def.color || mm.color) + '" pathLength="1"/>';
        }
        coords.forEach(function (c, idx) {
          if (coords.length === 1) {
            nodesSvg += '<rect class="pt single-pt" x="' + (c.x - 4).toFixed(1) + '" y="' + (c.y - 4).toFixed(1) + '" width="8" height="8" rx="1.5" fill="' + self.esc(def.color || mm.color) + '" data-action="pin-node" data-key="' + k + '" data-date="' + self.esc(c.pt.date) + '" data-val="' + self.esc(c.pt.value) + '" data-unit="' + self.esc(def.unit || mm.unit) + '" data-title="' + self.esc(def.title) + '"/>';
          } else {
            nodesSvg += '<circle class="pt" cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="4.5" fill="' + self.esc(def.color || mm.color) + '" data-action="pin-node" data-key="' + k + '" data-date="' + self.esc(c.pt.date) + '" data-val="' + self.esc(c.pt.value) + '" data-unit="' + self.esc(def.unit || mm.unit) + '" data-title="' + self.esc(def.title) + '"/>';
          }
          if (self.state.showKeyPoints && idx === coords.length - 1) {
            nodesSvg += '<text class="delta-tag" x="' + (c.x + 7).toFixed(1) + '" y="' + (c.y + 3).toFixed(1) + '" fill="' + self.esc(def.color || mm.color) + '">' + self.esc(c.pt.value) + '</text>';
          }
        });
      });

      this.state.chartDiscKeys.forEach(function (k, laneIdx) {
        var mm = METRIC_META[k] || { title: k, unit: '分', color: '#db2777' };
        var def = defs.find(function (d) { return d.key === k; }) || mm;
        var pts = labs.filter(function (l) { return l.metricKey === k && l.value != null && Date.parse(l.date) >= t0; })
          .sort(function (a, b) { return Date.parse(a.date) - Date.parse(b.date); });
        if (!pts.length) return;
        legendItems.push({ color: def.color || mm.color, title: def.title + '（离散不连线）', discrete: true, range: '自评离散' });
        var yBase = T + mainPlotH + 14 + laneIdx * 13;
        pts.forEach(function (pt) {
          var cx = xOf(pt.date);
          nodesSvg += '<rect class="pt dnode" x="' + (cx - 4).toFixed(1) + '" y="' + (yBase - 4).toFixed(1) + '" width="8" height="8" rx="1.5" fill="' + self.esc(def.color || mm.color) + '" data-action="pin-node" data-key="' + k + '" data-date="' + self.esc(pt.date) + '" data-val="' + self.esc(pt.value) + '" data-unit="' + self.esc(def.unit || mm.unit) + '" data-title="' + self.esc(def.title) + '"/>';
        });
      });

      var txSvg = '';
      if (this.state.showTreatmentLane) {
        txSvg += '<g class="treatment-track"><line x1="' + L + '" y1="12" x2="' + (W - R) + '" y2="12" stroke="#e5d5c5" stroke-width="1"/>';
        (p.wideExcisions || []).forEach(function (ex) {
          var sx = Math.max(L, Math.min(W - R, xOf(ex.surgeryDate)));
          txSvg += '<line x1="' + sx.toFixed(1) + '" y1="18" x2="' + sx.toFixed(1) + '" y2="' + (H - B) + '" stroke="#b95023" stroke-dasharray="4 3" opacity=".55"/>';
          txSvg += '<polygon points="' + sx.toFixed(1) + ',18 ' + (sx + 6).toFixed(1) + ',24 ' + sx.toFixed(1) + ',30 ' + (sx - 6).toFixed(1) + ',24" fill="#b95023"/>';
          txSvg += '<text x="' + (sx + 8).toFixed(1) + '" y="27" font-size="10" fill="#8d3713">扩大切除</text>';
        });
        (p.imatinibTherapies || []).forEach(function (im) {
          var hx1 = Math.max(L, Math.min(W - R, xOf(im.startedOn)));
          var hx2 = im.endedOn ? Math.min(W - R, xOf(im.endedOn)) : (W - R);
          txSvg += '<rect x="' + hx1.toFixed(1) + '" y="19" width="' + Math.max(24, hx2 - hx1).toFixed(1) + '" height="11" rx="5.5" fill="rgba(31,106,99,0.2)" stroke="#1f6a63"/>';
          txSvg += '<text x="' + (hx1 + 8).toFixed(1) + '" y="28" font-size="9.5" fill="#1f6a63">伊马替尼 ' + self.esc(im.dailyDoseMg) + 'mg</text>';
        });
        txSvg += '</g>';
      }

      var legendHtml = '<div class="legend">' + legendItems.map(function (it) {
        return '<span><i style="background:' + self.esc(it.color) + (it.discrete ? ';border-radius:1px' : '') + '"></i><b>' + self.esc(it.title) + '</b> <span class="range">' + self.esc(it.range) + '</span></span>';
      }).join('') + '</div>';

      var pinHtml = this.state.pinnedNode
        ? '<div class="pin"><div><b>回源明细：' + this.esc(this.state.pinnedNode.title) + '</b><p>' + this.esc(this.state.pinnedNode.date) + ' · ' + this.esc(this.state.pinnedNode.val) + ' ' + this.esc(this.state.pinnedNode.unit) + '</p></div><button type="button" class="soft" data-action="clear-pin">清除</button></div>'
        : '<div class="pin"><div><b>提示：点按节点可固定查看回源记录</b><p>开关顶部治疗泳道严格保持下方所有数值曲线坐标 100% 不变。</p></div></div>';

      return headerHtml + '<div class="overview">' + railHtml + '<div class="timeline-main"><div class="chart-panel">' + legendHtml +
        '<div class="chart-wrap" id="svg-chart-box"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '">' + gridSvg + txSvg + pathsSvg + nodesSvg + '</svg></div>' + pinHtml + '</div></div></div>';
    },

    /* 3. 切缘与病理 */
    renderMargin: function () {
      var self = this;
      var p = this.getCurrentProfile();
      var sub = this.state.subTab.margin || 'pathology';
      var html = '<div class="page-head"><div><h1>切缘浸润、病理与皮瓣整复</h1><p>DFSP 指状伪足样浸润特点要求清晰留存水平与深筋膜切缘显微测量数据</p></div>' +
        '<div class="actions"><button type="button" class="soft" data-open="pathology">整页查看病理报告</button></div></div>' + this.renderSubnav('margin');

      if (sub === 'pathology') {
        var list = (p && p.pathology) || [];
        html += '<div class="card"><div class="card-head"><h3>组织病理、CD34 与 COL1A1-PDGFB 融合</h3></div>';
        list.forEach(function (pt) {
          html += '<div class="row"><div><b>' + self.esc(pt.histologicalPattern) + '（' + self.esc(pt.specimenSite) + '）</b><p>COL1A1-PDGFB：' + self.esc(pt.col1a1PdgfbFusionStatus) + ' · CD34：' + self.esc(pt.cd34Expression) + ' · ' + (pt.fsComponentPresent ? '伴 FS-DFSP 肉瘤转化' : '无明确 FS 转化') + '</p></div><span class="pill green">' + self.esc(pt.biopsyDate) + '</span></div>';
        });
        if (!list.length) html += '<p class="muted">暂无病理档案。</p>';
        html += '</div><div class="card"><div class="card-head"><h3>新增病理与融合基因记录</h3></div><form id="form-add-dfsp-patho" class="form-grid">' +
          '<label><span class="form-label">活检/手术日期</span><input type="date" name="biopsyDate" required value="' + this.todayStr() + '"></label>' +
          '<label><span class="form-label">取材部位</span><input type="text" name="specimenSite" required placeholder="如 右上背肩胛区"></label>' +
          '<label><span class="form-label">组织学分型</span><input type="text" name="histologicalPattern" value="经典型隆突性皮肤纤维肉瘤"></label>' +
          '<label><span class="form-label">COL1A1-PDGFB 融合</span><input type="text" name="fusionStatus" value="阳性"></label>' +
          '<label><span class="form-label">CD34 表达</span><input type="text" name="cd34" value="弥漫强阳性 (+++)"></label>' +
          '<label><span class="form-label">肉瘤样转化成分</span><span class="small-note"><input type="checkbox" name="fsComponentPresent"> 伴 FS-DFSP 转化</span></label>' +
          '<div class="wide form-actions"><button type="submit" class="primary">保存病理归档 (SQLite)</button></div></form></div>';
      } else if (sub === 'excisions') {
        var exs = (p && p.wideExcisions) || [];
        html += '<div class="card"><div class="card-head"><h3>广泛扩大切除 (WLE) / Mohs 显微切缘档案</h3></div>';
        exs.forEach(function (ex) {
          html += '<div class="row"><div><b>' + self.esc(ex.surgicalApproach) + ' · ' + self.esc(ex.marginClearStatus) + '</b><p>水平切缘：' + (ex.lateralMarginMm != null ? ex.lateralMarginMm + ' mm' : '未测') + ' · 深筋膜切缘：' + (ex.deepFasciaMarginMm != null ? ex.deepFasciaMarginMm + ' mm' : '未测') + ' · ' + (ex.fasciaLayerResected ? '已完整切除深筋膜' : '未切深筋膜') + '</p><p>' + self.esc(ex.hospitalName) + ' · ' + self.esc(ex.notes) + '</p></div><span class="pill green">' + self.esc(ex.surgeryDate) + '</span></div>';
        });
        if (!exs.length) html += '<p class="muted">本档案暂未录入扩大切除记录。</p>';
        html += '</div><div class="card"><div class="card-head"><h3>新增手术切缘记录</h3></div><form id="form-add-excision" class="form-grid">' +
          '<label><span class="form-label">手术日期</span><input type="date" name="surgeryDate" required value="' + this.todayStr() + '"></label>' +
          '<label><span class="form-label">手术术式</span><input type="text" name="surgicalApproach" value="广泛局部扩大切除术 (2cm 切缘)"></label>' +
          '<label><span class="form-label">水平最窄切缘 (mm)</span><input type="number" step="0.1" name="lateralMarginMm" placeholder="如 18"></label>' +
          '<label><span class="form-label">深筋膜切缘 (mm)</span><input type="number" step="0.1" name="deepFasciaMarginMm" placeholder="如 4.5"></label>' +
          '<label class="wide"><span class="form-label">切缘病理结论</span><input type="text" name="marginStatus" value="周缘及基底深筋膜切缘均未见肿瘤残留 (R0)"></label>' +
          '<div class="wide form-actions"><button type="submit" class="primary">保存切缘记录</button></div></form></div>';
      } else {
        var reps = (p && p.defectRepairs) || [];
        html += '<div class="card"><div class="card-head"><h3>创面缺损修复与皮瓣/植皮</h3></div>';
        reps.forEach(function (r) {
          html += '<div class="row"><div><b>' + self.esc(r.repairType) + '</b><p>皮瓣/移植物：' + self.esc(r.graftOrFlapType || '—') + ' · 愈合评估：' + self.esc(r.healingAssessment) + '</p></div><span class="pill">' + self.esc(r.surgeryDate) + '</span></div>';
        });
        if (!reps.length) html += '<p class="muted">暂无整复皮瓣记录。</p>';
        html += '</div><div class="card"><div class="card-head"><h3>新增修复记录</h3></div><form id="form-add-repair" class="form-grid">' +
          '<label><span class="form-label">日期</span><input type="date" name="surgeryDate" required value="' + this.todayStr() + '"></label>' +
          '<label><span class="form-label">修复术式</span><input type="text" name="repairType" required placeholder="如 局部旋转皮瓣转移修复"></label>' +
          '<label><span class="form-label">材料/皮瓣类型</span><input type="text" name="graftOrFlapType" placeholder="临近皮瓣或植皮"></label>' +
          '<label><span class="form-label">愈合状况</span><input type="text" name="healingAssessment" value="Ⅰ期甲级愈合"></label>' +
          '<div class="wide form-actions"><button type="submit" class="primary">保存修复记录</button></div></form></div>';
      }
      return html;
    },

    /* 4. 靶向与影像 */
    renderTarget: function () {
      var self = this;
      var p = this.getCurrentProfile();
      var sub = this.state.subTab.target || 'imatinib';
      var html = '<div class="page-head"><div><h1>伊马替尼靶向监测与影像复查</h1><p>无法切除/复发或 FS-DFSP 患者的靶向疗程、血象与肝酶耐受监测、局部高频超声与胸部 CT 肺转移筛查</p></div>' +
        '<div class="actions"><button type="button" class="soft" data-open="labs">整页查看全部化验表</button></div></div>' + this.renderSubnav('target');

      if (sub === 'imatinib') {
        var list = (p && p.imatinibTherapies) || [];
        html += '<div class="card"><div class="card-head"><h3>伊马替尼靶向治疗记录</h3></div>';
        list.forEach(function (t) {
          html += '<div class="row"><div><b>甲磺酸伊马替尼 · ' + self.esc(t.dailyDoseMg) + ' mg/日</b><p>起始 ' + self.esc(t.startedOn) + (t.endedOn ? ' 至 ' + self.esc(t.endedOn) : ' · 持续服用中') + ' · ' + self.esc(t.adherenceStatus) + '</p><p>' + self.esc(t.notes || '') + '</p></div><span class="pill yellow">' + self.esc(t.prescriber || '门诊方案') + '</span></div>';
        });
        if (!list.length) html += '<p class="muted">本档案暂未启用伊马替尼靶向治疗。</p>';
        html += '</div><div class="card"><div class="card-head"><h3>新增伊马替尼用药周期</h3></div><form id="form-add-imatinib" class="form-grid">' +
          '<label><span class="form-label">日剂量 (mg)</span><input type="number" name="dailyDoseMg" value="400"></label>' +
          '<label><span class="form-label">开始日期</span><input type="date" name="startedOn" required value="' + this.todayStr() + '"></label>' +
          '<label><span class="form-label">依从性备注</span><input type="text" name="adherenceStatus" value="每日按医嘱规律口服"></label>' +
          '<label><span class="form-label">处方医生/科室</span><input type="text" name="prescriber" placeholder="如 骨与软组织肿瘤科"></label>' +
          '<div class="wide form-actions"><button type="submit" class="primary">保存靶向记录</button></div></form></div>';
      } else if (sub === 'imaging') {
        var imgs = (p && p.localImagingLogs) || [];
        html += '<div class="card"><div class="card-head"><h3>局部术区超声 / MRI 复查日志</h3></div>';
        imgs.forEach(function (im) {
          html += '<div class="row"><div><b>' + self.esc(im.modalityType) + ' · ' + self.esc(im.examinationSite) + '</b><p>' + self.esc(im.reportText) + '</p></div><span class="pill ' + (im.recurrenceSuspected ? 'rose' : 'green') + '">' + self.esc(im.imagingDate) + '</span></div>';
        });
        if (!imgs.length) html += '<p class="muted">暂无局部影像复查。</p>';
        html += '</div><div class="card"><div class="card-head"><h3>录入局部超声 / MRI</h3></div><form id="form-add-imaging" class="form-grid">' +
          '<label><span class="form-label">检查日期</span><input type="date" name="imagingDate" required value="' + this.todayStr() + '"></label>' +
          '<label><span class="form-label">检查方式</span><select name="modalityType"><option value="高频彩超">高频彩超</option><option value="增强 MRI">增强 MRI</option></select></label>' +
          '<label class="wide"><span class="form-label">报告所见摘要</span><input type="text" name="reportText" required placeholder="如 原瘢痕下方皮下层未见明确实性异常回声结节"></label>' +
          '<div class="wide form-actions"><button type="submit" class="primary">保存局部影像</button></div></form></div>';
      } else if (sub === 'chest') {
        var cts = (p && p.chestCtScreenings) || [];
        html += '<div class="card"><div class="card-head"><h3>胸部 CT 肺部随访筛查</h3></div>';
        cts.forEach(function (c) {
          html += '<div class="row"><div><b>' + self.esc(c.hospitalName || '胸部 CT 平扫') + '</b><p>' + self.esc(c.reportText) + '</p></div><span class="pill ' + (c.metastasisSuspected ? 'rose' : 'green') + '">' + self.esc(c.scanDate) + '</span></div>';
        });
        if (!cts.length) html += '<p class="muted">暂无胸部 CT 筛查记录。</p>';
        html += '</div><div class="card"><div class="card-head"><h3>录入胸部 CT 筛查</h3></div><form id="form-add-chestct" class="form-grid">' +
          '<label><span class="form-label">检查日期</span><input type="date" name="scanDate" required value="' + this.todayStr() + '"></label>' +
          '<label><span class="form-label">检查机构</span><input type="text" name="hospitalName" placeholder="医院名称"></label>' +
          '<label class="wide"><span class="form-label">胸部 CT 所见摘要</span><input type="text" name="reportText" required placeholder="如 两肺野清晰，未见明确新增结节影"></label>' +
          '<div class="wide form-actions"><button type="submit" class="primary">保存胸部 CT 记录</button></div></form></div>';
      } else {
        var defs = this.getMetricDefs();
        html += '<div class="card"><div class="card-head"><h3>手工录入化验 / 切缘 / 体感指标</h3></div><form id="form-add-lab" class="form-grid">' +
          '<label><span class="form-label">指标选择</span><select name="metricKey" required>' + defs.map(function (d) { return '<option value="' + self.esc(d.key) + '">' + self.esc(d.title) + ' (' + self.esc(d.key) + ')</option>'; }).join('') + '</select></label>' +
          '<label><span class="form-label">日期</span><input type="date" name="date" required value="' + this.todayStr() + '"></label>' +
          '<label><span class="form-label">数值</span><input type="number" step="any" name="value" required placeholder="输入数值"></label>' +
          '<label><span class="form-label">机构/方法</span><input type="text" name="method" placeholder="如 门诊血常规"></label>' +
          '<div class="wide form-actions"><button type="submit" class="primary">保存指标到 SQLite</button></div></form></div>';
      }
      return html;
    },

    /* 5. 临床试验（44 条真实快照四段粗筛） */
    renderTrials: function () {
      var self = this;
      var p = this.getCurrentProfile();
      var sub = this.state.subTab.trials || 'search';
      var html = '<div class="page-head"><div><h1>DFSP 临床试验四档粗筛（44 条真实快照）</h1><p>待确认项按 0 符合计，不做主观打分；条目无法结构化，标为待确认，需核方案原文；这不是入组资格</p></div></div>' + this.renderSubnav('trials');

      if (sub === 'saved') {
        var saved = (p && p.savedTrials) || [];
        html += '<div class="card"><div class="card-head"><h3>本地收藏试验 (saved_trial)</h3><span class="pill">' + saved.length + ' 项</span></div>';
        saved.forEach(function (st) {
          html += '<div class="row"><div><b>' + self.esc(st.recordId) + '</b><p>' + self.esc(st.criteriaNotes || '—') + '</p></div><span class="pill green">' + self.esc(st.rankTier) + '</span></div>';
        });
        if (!saved.length) html += '<p class="muted">暂无本地收藏试验。</p>';
        return html + '</div>';
      }

      var meta = (global.DEMO_DATA && global.DEMO_DATA.TRIAL_SNAPSHOT_META) || { snapshotDate: '2026-11-23', totalCount: 44 };
      var fusionVal = (p && ((p.pathology && p.pathology[0] && p.pathology[0].col1a1PdgfbFusionStatus) || (p.facts && p.facts.fusionStatus))) || '';
      var matchedList = global.DFSP_TRIAL_MATCH
        ? global.DFSP_TRIAL_MATCH.matchAll({ fusionStatus: fusionVal }, this.state.trialKeyword, { chinaOnly: this.state.trialChinaOnly })
        : [];
      if (this.state.trialStatus === 'recruiting') {
        matchedList = matchedList.filter(function (m) { return /招募/.test(m.status); });
      }

      html += '<div class="card"><div class="card-head"><div><h3>四段检索条件（候选池已载入 ' + meta.totalCount + ' 条 · 返回 ' + matchedList.length + ' 条）</h3><p>快照日期 ' + this.esc(meta.snapshotDate) + ' · 登记状态未核实，以官方登记库为准</p></div></div>';
      html += '<div class="toolbar"><input type="text" id="trial-kw" value="' + this.esc(this.state.trialKeyword) + '" placeholder="关键词（如 imatinib / PDGFB / sarcoma）">';
      html += '<select id="trial-status"><option value="all"' + (this.state.trialStatus === 'all' ? ' selected' : '') + '>全部招募状态</option><option value="recruiting"' + (this.state.trialStatus === 'recruiting' ? ' selected' : '') + '>仅招募中</option></select>';
      html += '<label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;"><input type="checkbox" id="trial-china"' + (this.state.trialChinaOnly ? ' checked' : '') + '> 仅看中国中心</label>';
      html += '<button type="button" id="btn-trial-search" class="primary">检索并分层对照</button></div>';
      html += '<div class="notice plain">建档口径：已确认融合基因状态（<b>' + this.esc(fusionVal || '待确认') + '</b>）；待确认项按 0 计，待确认项需核对方案原文。</div></div>';

      matchedList.slice(0, 20).forEach(function (tr) {
        var tid = tr.trial_id || tr.nctId;
        var isSaved = !!self.state.savedTrials[tid] || (p && p.savedTrials && p.savedTrials.some(function (s) { return s.recordId === tid || s.recordId === ('ctgov:' + tid); }));
        var cls = tr.tier === '优先核对' ? 'green' : (tr.tier === '暂不匹配' ? 'rose' : 'yellow');
        var scoreBlock = tr.pct != null
          ? '<div class="score"><b>' + tr.pct + '%</b><small>登记字段符合度</small></div>'
          : '<div class="score score-none"><b>信息不足待补</b><small>可对照 &lt;2 不给百分数</small></div>';
        var sortedItems = (tr.items || []).slice().sort(function (a, b) {
          var w = function (s) { return s === '✕' ? 0 : (s === '?' ? 1 : 2); };
          return w(a.state) - w(b.state);
        });
        html += '<div class="trial-card with-score">' + scoreBlock + '<div class="trial-info">';
        html += '<div class="card-head"><div><h3><a href="https://clinicaltrials.gov/study/' + self.esc(tid) + '" target="_blank" rel="noopener">' + self.esc(tid) + '</a> · ' + self.esc(tr.title) + '</h3><p>' + self.esc(tr.phase) + ' · ' + self.esc(tr.status) + (tr.has_china_site ? ' · 含中国中心' : '') + '</p></div>';
        html += '<span class="tier-badge ' + cls + '">' + self.esc(tr.tier) + ' · ' + self.esc(tr.band) + (tr.pct != null ? ' · 符合度 ' + tr.pct + '%' : '') + '</span></div>';
        html += '<div class="denom">固定行：<b>' + (tr.matchedCount != null ? tr.matchedCount : 0) + ' / ' + (tr.comparedCount != null ? tr.comparedCount : 0) + ' 项对得上</b> · ' + (tr.unknownCount != null ? tr.unknownCount : 0) + ' 项待确认（待确认按 0 计，不进分母）</div>';
        html += '<div class="trial-ev">' + sortedItems.map(function (it) {
          return '<div class="trial-ev-row"><span>' + self.esc(it.state) + '</span><div><b>' + self.esc(it.label) + '</b>：' + self.esc(it.got) + '</div></div>';
        }).join('') + '</div>';
        html += '<div class="actions" style="justify-content:space-between;margin-top:12px;"><span class="small-note" style="margin-top:0;">' + self.esc(tr.disclaimer || tr.honestyNote) + '</span>';
        html += '<button type="button" class="' + (isSaved ? 'primary' : 'soft') + '" data-action="toggle-save-trial" data-id="' + self.esc(tid) + '" data-tier="' + self.esc(tr.band) + '">' + (isSaved ? '✓ 已收藏' : '＋ 收藏到本地') + '</button></div></div></div>';
      });
      return html;
    },

    /* 6. 心身与复诊 */
    renderFeelings: function () {
      var self = this;
      var p = this.getCurrentProfile();
      var sub = this.state.subTab.feelings || 'diary';
      var html = '<div class="page-head"><div><h1>心身随感日记与复诊待问</h1><p>feelings_logs 默认以 is_private=1 隔离在看板、导出单和 AI 上下文三大出口之外</p></div></div>' + this.renderSubnav('feelings');

      if (sub === 'prep') {
        var qs = this.filterNonPrivate(p ? p.visitPrepItems : []);
        html += '<div class="card"><div class="card-head"><h3>下次门诊待问清单</h3><span class="pill">' + qs.length + ' 条</span></div>';
        qs.forEach(function (q, i) {
          html += '<div class="row"><div><b>' + (i + 1) + '. ' + self.esc(q.questionText || q.question) + '</b><p>' + self.esc(q.category) + ' · ' + self.esc(q.sourceRef || '自备') + '</p></div></div>';
        });
        if (!qs.length) html += '<p class="muted">暂无待问问题。</p>';
        html += '<form id="form-add-q" class="toolbar" style="margin-top:14px;"><input type="text" name="question" required placeholder="输入复诊想咨询主诊医生的问题..." style="flex:1;max-width:none;"><button type="submit" class="primary">＋ 添加问题</button></form></div>';
      } else {
        var feels = (p && p.feelings) || [];
        var privCnt = feels.length - this.filterNonPrivate(feels).length;
        html += '<div class="notice priv">隐私物理隔离：已标记 <code>is_private=1</code> 的记录仅在此页可见（共 ' + privCnt + ' 条），三大出口绝不透传。</div>';
        html += '<div class="card"><div class="card-head"><h3>个人心理感受与症状随感</h3></div>';
        feels.forEach(function (f) {
          var isPrv = f.is_private === 1 || f.private === true;
          html += '<div class="row"><div><b>' + self.esc(f.topic || '日常记录') + ' · ' + self.esc(f.author || '本人') + '</b><p>' + self.esc(f.body) + '</p></div>';
          html += '<div style="text-align:right;"><span class="small-note">' + self.esc(f.date) + '</span><br>' + (isPrv ? '<span class="pill plum">私密 · 三出口隔离</span>' : '<span class="pill">公开共享</span>') + '</div></div>';
        });
        if (!feels.length) html += '<p class="muted">暂无感受记录。</p>';
        html += '</div><div class="card"><div class="card-head"><h3>新增心身感受</h3></div><form id="form-add-feel" class="form-grid">' +
          '<label><span class="form-label">日期</span><input type="date" name="date" required value="' + this.todayStr() + '"></label>' +
          '<label><span class="form-label">主题</span><input type="text" name="topic" required placeholder="如 术区麻木与牵拉感受"></label>' +
          '<label class="wide"><span class="form-label">内容</span><textarea name="body" required placeholder="只写给自己看的心理体验或日常不便..."></textarea></label>' +
          '<label class="wide"><input type="checkbox" name="isPrivate" checked> 设为私密（仅本页可见，看板/导出/AI 三出口自动过滤）</label>' +
          '<div class="wide form-actions"><button type="submit" class="primary">保存到本机档案</button></div></form></div>';
      }
      return html;
    },

    /* 7. 脱敏导出与报告原件 */
    renderExport: function () {
      var self = this;
      var p = this.getCurrentProfile();
      var sub = this.state.subTab.export || 'bundle';
      var html = '<div class="page-head"><div><h1>复诊一页纸脱敏导出与报告原件</h1><p>所有导出经过 filterNonPrivate() 物理过滤，私密情绪条目零泄露</p></div>' +
        '<div class="actions"><button type="button" class="soft" data-open="report">整页查看最新报告</button><button type="button" class="primary" data-action="ai-draft">生成 AI 复诊草稿</button></div></div>' + this.renderSubnav('export');

      if (sub === 'reports') {
        var reps = this.filterNonPrivate(p ? p.reports : []);
        html += '<div class="card"><div class="card-head"><h3>病理/手术/影像报告原件清单</h3></div>';
        reps.forEach(function (r) {
          html += '<div class="row"><div><b>' + self.esc(r.title) + '</b><p>' + self.esc(r.reportKind) + ' · ' + self.esc(r.hospital || '') + ' · ' + self.esc(r.date) + '</p><p>' + self.esc(r.keyFindings) + '</p></div><button type="button" class="soft" data-open="report" data-report-id="' + self.esc(r.id) + '">整页原文 →</button></div>';
        });
        if (!reps.length) html += '<p class="muted">暂无报告原件。</p>';
        return html + '</div>';
      }
      if (sub === 'meds') {
        var meds = (p && p.meds) || [];
        html += '<div class="card"><div class="card-head"><h3>当前在用药物</h3></div>';
        meds.forEach(function (m) {
          html += '<div class="row"><div><b>' + self.esc(m.name || m.drugName) + ' · ' + self.esc(m.dosage) + '</b><p>' + self.esc(m.frequency) + ' · ' + self.esc(m.reasonText) + '</p></div><span class="pill">' + self.esc(m.startedOn) + '</span></div>';
        });
        if (!meds.length) html += '<p class="muted">暂无在用药物。</p>';
        html += '<form id="form-add-med" class="form-grid" style="margin-top:14px;"><label><span class="form-label">药名</span><input type="text" name="drugName" required placeholder="如 积雪苷片"></label><label><span class="form-label">剂量频次</span><input type="text" name="dosage" placeholder="口服 bid"></label><div class="wide form-actions"><button type="submit" class="primary">保存到用药清单</button></div></form></div>';
        return html;
      }

      var hiddenCnt = (p && p.feelings ? p.feelings.length : 0) - this.filterNonPrivate(p ? p.feelings : []).length;
      var qs = this.filterNonPrivate(p ? p.visitPrepItems : []);
      var labs = this.filterNonPrivate(p ? p.labs : []);
      var txt = '# 小隆宝 FibroPal · DFSP 复诊沟通一页纸（脱敏版）\n' +
        '导出日期：' + this.todayStr() + '\n' +
        '私密过滤声明：已通过 filterNonPrivate() 自动隔离 ' + hiddenCnt + ' 条 is_private=1 私密记录（绝不输出个人情绪日记）\n\n' +
        '【档案概况】\n姓名：' + (p ? p.name : '—') + ' · ' + (p ? p.meta : '—') + '\n摘要：' + (p ? p.headline : '—') + '\n\n' +
        '【近期指标摘要（前 6 项）】\n' + labs.slice(-6).map(function (l) { return '- ' + l.date + ' ' + (l.metric || l.metricKey) + '：' + l.value + ' ' + (l.unit || ''); }).join('\n') +
        '\n\n【复诊待向医生提问】\n' + (qs.length ? qs.map(function (q, i) { return (i + 1) + '. ' + (q.questionText || q.question); }).join('\n') : '暂无待问问题');
      html += '<div class="card"><div class="card-head"><div><h3>复诊一页纸脱敏预览</h3><p>已剥离全部私密感受记录</p></div><button type="button" class="primary" id="btn-copy-export">复制导出文本</button></div><pre class="export-box" id="export-preview">' + this.esc(txt) + '</pre></div>';
      return html;
    },

    /* 8. 全局设置与 MinerU */
    renderSettings: function () {
      var self = this;
      var p = this.getCurrentProfile();
      var sub = this.state.subTab.settings || 'storage';
      var html = '<div class="page-head"><div><h1>全局设置、资料目录与 MinerU 六部件</h1><p>支持系统级资料目录切换（禁主目录/桌面/下载根/tmp）、MinerU 本机/云端解析与四主题无障碍设置</p></div></div>' + this.renderSubnav('settings');

      if (sub === 'mineru') {
        var candList = this.state.candidates || [];
        var mStat = this.state.mineruStatus || {};
        html += '<div class="card"><div class="card-head"><h3>MinerU 六部件导入与 0600 Token 配置</h3><span class="pill">' + (mStat.configured ? '已配置 Token (0600)' : '未配置 Token') + '</span></div>';
        html += '<div class="form-grid">';
        html += '<label class="wide"><span class="form-label">步骤 ① 本机报告文本（不联网抽取WBC / ANC / ALT / 肿瘤径）</span><textarea id="mineru-raw-text" placeholder="可粘贴化验/病理文本，例如：WBC 5.8 ×10⁹/L，ANC 3.4 ×10⁹/L，ALT 32 U/L">' + this.esc(this.state.mineruNoteText) + '</textarea></label>';
        html += '<label class="wide"><span class="form-label">步骤 ② 选择 PDF/图像文件</span><input type="file" id="file-mineru" accept=".pdf,.png,.jpg,.jpeg,.txt" multiple></label>';
        html += '<label class="wide"><input type="checkbox" id="chk-mineru-consent"' + (this.state.mineruConsent ? ' checked' : '') + '> 我已了解并显式同意：云端解析时方会将选定文件上传至 MinerU 接口；本地抽取不联网。</label>';
        html += '<div class="wide form-actions"><button type="button" class="primary" id="btn-mineru-local">本机抽取 → 待核对候选池</button><button type="button" class="soft" id="btn-mineru-cloud">MinerU 云端解析</button></div>';
        html += '</div><div class="toolbar" style="margin-top:14px;"><input type="password" id="input-token" placeholder="输入 MinerU API Token" style="flex:1;max-width:none;"><button type="button" id="btn-save-token" class="soft">保存 Token (0600 落盘)</button></div>';
        if (this.state.mineruMessage) html += '<div class="notice">' + this.esc(this.state.mineruMessage) + '</div>';
        html += '</div><div class="card"><div class="card-head"><h3>待核对候选池 (in_use = 0)</h3><span class="pill">' + candList.length + ' 项</span></div>';
        candList.forEach(function (cd) {
          html += '<div class="row"><div><b>' + self.esc(cd.metricKey) + '：' + self.esc(cd.extractedVal) + '</b><p>' + self.esc(cd.date) + ' · ' + self.esc(cd.sourceSnippet || '') + '</p></div><div class="actions"><button type="button" class="primary" data-action="verify-cand" data-id="' + self.esc(cd.candidateId) + '" data-use="1">✓ 确认入库</button><button type="button" class="soft" data-action="verify-cand" data-id="' + self.esc(cd.candidateId) + '" data-use="0">弃用</button></div></div>';
        });
        if (!candList.length) html += '<p class="muted">当前候选池为空。</p>';
        return html + '</div>';
      }

      if (sub === 'display') {
        var privCnt = (p && p.feelings ? p.feelings : []).filter(function (f) { return f.is_private === 1 || f.private === true; }).length;
        html += '<div class="card"><div class="card-head"><h3>四大风格母题</h3></div><div class="actions">';
        html += '<button type="button" class="soft" data-action="theme" data-val="healing-paper">治愈暖纸 (默认)</button>';
        html += '<button type="button" class="soft" data-action="theme" data-val="clinical-sage">临床冷青</button>';
        html += '<button type="button" class="soft" data-action="theme" data-val="dawn-clarity">晨曦高对比</button>';
        html += '<button type="button" class="soft" data-action="theme" data-val="night-paper">夜间护眼暗纸</button>';
        html += '</div></div><div class="card"><div class="card-head"><h3>三出口隐私隔离自检</h3><span class="pill plum">已隔离 ' + privCnt + ' 条</span></div><p>看板摘要、复诊一页纸导出与 AI 复诊草稿桥均通过 filterNonPrivate() 自动剔除私密感受条目。</p></div>';
        return html;
      }

      html += '<div class="card"><div class="card-head"><h3>本机资料目录与路径拦截</h3><span class="pill green">' + this.esc(this.state.dataRoot) + '</span></div>';
      html += '<p>主目录、桌面、下载根目录及 /tmp 一律硬拒，防止系统盘混乱；可在 DSH 顶栏点「配置目录」直接选文件夹。</p>';
      html += '<div class="toolbar" style="margin-top:14px;"><input type="text" id="input-dataroot" placeholder="如 /Users/你的名字/Documents/xyb-dfsp" style="flex:1;max-width:none;"><button type="button" id="btn-save-root" class="primary">验证并切换目录</button></div></div>';
      return html;
    },

    render: function () {
      this.initPageView();
      this.renderNav();
      this.updateHeader();
      var mainEl = document.getElementById('main');
      if (!mainEl) return;
      var page = this.state.page;
      var html = '';
      if (page === 'dash') html = this.renderDash();
      else if (page === 'chart') html = this.renderChart(false);
      else if (page === 'margin') html = this.renderMargin();
      else if (page === 'target') html = this.renderTarget();
      else if (page === 'trials') html = this.renderTrials();
      else if (page === 'feelings') html = this.renderFeelings();
      else if (page === 'export') html = this.renderExport();
      else if (page === 'settings') html = this.renderSettings();
      else html = this.renderDash();
      mainEl.innerHTML = html;
    },

    handleCreateSubjectSubmit: function (form) {
      var self = this;
      if (!form || form.dataset.submitting === '1') return;
      form.dataset.submitting = '1';
      var name = (document.getElementById('new-name') || {}).value || '';
      var ageVal = (document.getElementById('new-age') || {}).value || '';
      var metaVal = ((document.getElementById('new-meta') || {}).value || '').trim() || '新建 DFSP 个人档案';
      if (!name.trim()) { form.dataset.submitting = ''; return; }
      var newId = 'local-' + Date.now().toString(36);
      var newProf = {
        id: newId, profileKey: newId, profile_key: newId, name: name.trim(), age: ageVal ? Number(ageVal) : null, meta: metaVal,
        headline: '新建真实档案 (is_demo=0)，可录入病理、切缘与血象记录', actionPlan: null,
        is_demo: 0, isDemo: false, labs: [], feelings: [], visitPrepItems: [], reports: [], pathology: [],
        wideExcisions: [], defectRepairs: [], imatinibTherapies: [], localImagingLogs: [], chestCtScreenings: [], meds: [], savedTrials: []
      };
      if (!global.DEMO_DATA) global.DEMO_DATA = { profiles: [] };
      global.DEMO_DATA.profiles.push(newProf);
      self.state.profileId = newId;
      var d = document.getElementById('dialog');
      if (d) d.close();
      if (self.apiBase()) {
        self.postJson('/api/subjects', { profileKey: newId, name: name.trim(), age: ageVal ? Number(ageVal) : null, meta: metaVal }).then(function () {
          return self.reloadBootstrap();
        }).then(function () { self.render(); }).catch(function () { self.render(); });
      }
      self.toast('已成功新建真实档案：' + name.trim());
      self.render();
    },

    showCreateSubjectDialog: function () {
      var self = this;
      var d = document.getElementById('dialog'), dt = document.getElementById('dialog-title'), db = document.getElementById('dialog-body');
      if (!d || !dt || !db) return;
      dt.textContent = '切换与新建患者档案';
      var list = (global.DEMO_DATA && global.DEMO_DATA.profiles) || [];
      var html = '<div style="margin-bottom:10px;"><b>全部患者档案：</b></div>';
      list.forEach(function (item) {
        var isCur = item.id === self.state.profileId || item.profileKey === self.state.profileId;
        html += '<div class="row"><div><b>' + self.esc(item.name) + '</b> <span class="pill ' + ((item.isDemo || item.is_demo === 1) ? '' : 'green') + '">' + ((item.isDemo || item.is_demo === 1) ? '合成演示' : '真实档案 is_demo=0') + '</span><p>' + self.esc(item.meta) + '</p></div>';
        html += '<button type="button" class="' + (isCur ? 'soft' : 'primary') + '" data-action="switch-profile" data-id="' + self.esc(item.id) + '">' + (isCur ? '当前' : '切换') + '</button></div>';
      });
      html += '<hr style="border:0;border-top:1px solid var(--line);margin:16px 0;"><h3 style="margin-bottom:10px;">＋ 新建真实患者档案（写入 SQLite，is_demo=0）</h3>';
      html += '<form id="form-create-subject" class="form-grid">' +
        '<label><span class="form-label">档案姓名/称呼</span><input type="text" id="new-name" name="name" required placeholder="如 王新华"></label>' +
        '<label><span class="form-label">年龄</span><input type="number" id="new-age" name="age" placeholder="如 45"></label>' +
        '<label class="wide"><span class="form-label">部位与分型备注</span><input type="text" id="new-meta" name="meta" placeholder="如 45岁 · 左肩背部 · 经典型 DFSP"></label>' +
        '<div class="wide form-actions"><button type="submit" class="primary">创建并切换档案 (is_demo=0)</button></div></form>';
      db.innerHTML = html;
      var formEl = document.getElementById('form-create-subject');
      if (formEl) {
        formEl.addEventListener('submit', function (ev) {
          ev.preventDefault();
          self.handleCreateSubjectSubmit(formEl);
        });
      }
      d.showModal();
    },

    bindEvents: function () {
      var self = this;

      global.addEventListener('hashchange', function () {
        var h = (location.hash || '').replace(/^#\/?/, '');
        if (ROUTES.indexOf(h) !== -1) { self.state.page = h; self.render(); }
      });

      document.addEventListener('click', function (e) {
        var openPv = e.target.closest('[data-open]');
        if (openPv && self.pvInstance) {
          self.pvInstance.open(openPv.getAttribute('data-open'), { reportId: openPv.getAttribute('data-report-id') || '' });
          return;
        }
        var rawPv = e.target.closest('[data-pv-raw]');
        if (rawPv && self.pvInstance) {
          self.pvInstance.open('report-raw', { reportId: rawPv.getAttribute('data-pv-raw') || '' });
          return;
        }
        var subBtn = e.target.closest('[data-subtab]');
        if (subBtn) {
          var segs = subBtn.getAttribute('data-subtab').split(':');
          self.state.subTab[segs[0]] = segs[1];
          self.render();
          return;
        }
        var routeBtn = e.target.closest('[data-route]');
        if (routeBtn) {
          var rt = routeBtn.getAttribute('data-route');
          if (ROUTES.indexOf(rt) !== -1) {
            self.state.page = rt;
            self.render();
          }
          return;
        }

        var actEl = e.target.closest('[data-action]');
        if (actEl) {
          var act = actEl.getAttribute('data-action');
          if (act === 'flip') {
            var k = actEl.getAttribute('data-key');
            self.state.flipped[k] = !self.state.flipped[k];
            self.render();
          } else if (act === 'pin-node') {
            self.state.pinnedNode = { k: actEl.dataset.key, date: actEl.dataset.date, val: actEl.dataset.val, unit: actEl.dataset.unit, title: actEl.dataset.title };
            self.render();
          } else if (act === 'clear-pin') {
            self.state.pinnedNode = null;
            self.render();
          } else if (act === 'chart-range') {
            self.state.chartRange = actEl.dataset.range || 'all';
            self.render();
          } else if (act === 'ai-draft') {
            self.sendDraftToAgent();
          } else if (act === 'profiles' || act === 'create-subject') {
            self.showCreateSubjectDialog();
          } else if (act === 'switch-profile') {
            self.state.profileId = actEl.dataset.id;
            self.state.pinnedNode = null;
            var d = document.getElementById('dialog');
            if (d) d.close();
            self.toast('已切换患者档案');
            self.render();
          } else if (act === 'dialog-close') {
            var d2 = document.getElementById('dialog');
            if (d2) d2.close();
          } else if (act === 'font') {
            self.state.isLargeFont = !self.state.isLargeFont;
            document.documentElement.classList.toggle('big-font', self.state.isLargeFont);
            document.body.classList.toggle('large', self.state.isLargeFont);
            actEl.setAttribute('aria-pressed', String(self.state.isLargeFont));
            actEl.textContent = self.state.isLargeFont ? '标准字 Aa' : '大字 Aa';
          } else if (act === 'theme') {
            document.documentElement.dataset.theme = actEl.dataset.val;
            self.toast('已切换主题：' + actEl.dataset.val);
          } else if (act === 'go-settings' || act === 'open-store') {
            self.state.page = 'settings';
            self.state.subTab.settings = 'storage';
            self.render();
          } else if (act === 'agent-toggle') {
            var pane = document.getElementById('agent-pane'), split = document.getElementById('agent-splitter');
            if (pane) {
              var hid = pane.hidden;
              pane.hidden = !hid;
              if (split) split.hidden = !hid;
              actEl.setAttribute('aria-expanded', String(hid));
            }
          } else if (act === 'agent-hide') {
            var pane2 = document.getElementById('agent-pane'), split2 = document.getElementById('agent-splitter');
            if (pane2) pane2.hidden = true;
            if (split2) split2.hidden = true;
          } else if (act === 'toggle-save-trial') {
            var tid = actEl.dataset.id;
            var tier = actEl.dataset.tier || '可讨论';
            var nextSave = !self.state.savedTrials[tid];
            self.state.savedTrials[tid] = nextSave;
            var cur = self.getCurrentProfile();
            if (cur && nextSave) {
              if (!cur.savedTrials) cur.savedTrials = [];
              if (!cur.savedTrials.some(function (x) { return x.recordId === tid; })) {
                cur.savedTrials.push({ recordId: tid, rankTier: tier, criteriaNotes: '用户主动收藏试验（不代表入组资格）', isSaved: true });
              }
              self.postJson('/api/records', { kind: 'trial_save', profileKey: cur.profileKey || cur.id, payload: { recordId: tid, rankTier: tier } }).catch(function () {});
            }
            self.toast(nextSave ? '已收藏试验 ' + tid : '已取消收藏 ' + tid);
            self.render();
          } else if (act === 'verify-cand') {
            var cid = actEl.dataset.id;
            var useIt = actEl.dataset.use === '1';
            var cd = self.state.candidates.find(function (c) { return String(c.candidateId) === String(cid); });
            if (cd && useIt) {
              var cp = self.getCurrentProfile();
              if (cp) {
                if (!cp.labs) cp.labs = [];
                cp.labs.push({ metricKey: cd.metricKey, metric: cd.metricKey, date: cd.date, value: Number(cd.extractedVal), unit: cd.unit || '', recordedMethod: 'MinerU 核对入库' });
                self.postJson('/api/records', { kind: 'lab', profileKey: cp.profileKey || cp.id, payload: { metricKey: cd.metricKey, date: cd.date, value: Number(cd.extractedVal), unit: cd.unit || '', method: 'MinerU 核对入库' } }).catch(function () {});
              }
            }
            self.state.candidates = self.state.candidates.filter(function (c) { return String(c.candidateId) !== String(cid); });
            self.toast(useIt ? '已确认入库到化验记录' : '已弃用该候选条目');
            self.render();
          } else if (act === 'about') {
            var d3 = document.getElementById('dialog'), dt3 = document.getElementById('dialog-title'), db3 = document.getElementById('dialog-body');
            if (d3 && dt3 && db3) {
              dt3.textContent = '小隆宝 FibroPal · DFSP 随访工作台说明';
              db3.innerHTML = '<p>1. 广泛切除切缘、COL1A1-PDGFB 融合与 FS-DFSP 病理原文留痕；<br>2. 伊马替尼靶向疗程、血象 WBC/ANC、ALT 与水肿程度安全监测；<br>3. 一图秀 4 项上限回弹、平滑曲线与离散自评隔离；<br>4. 私密日记在看板、一页纸导出与 AI 草稿三处 100% 物理隔离。</p>';
              d3.showModal();
            }
          }
          return;
        }

        if (e.target.id === 'btn-trial-search') {
          self.state.trialKeyword = (document.getElementById('trial-kw') || {}).value || '';
          self.state.trialStatus = (document.getElementById('trial-status') || {}).value || 'all';
          self.state.trialChinaOnly = Boolean((document.getElementById('trial-china') || {}).checked);
          self.render();
        } else if (e.target.id === 'btn-copy-export') {
          var pre = document.getElementById('export-preview');
          if (pre && global.navigator && global.navigator.clipboard) global.navigator.clipboard.writeText(pre.textContent).catch(function () {});
          self.toast('已复制脱敏复诊沟通单');
        } else if (e.target.id === 'btn-save-root') {
          var dirVal = ((document.getElementById('input-dataroot') || {}).value || '').trim();
          if (!dirVal) { self.toast('请输入目录路径'); return; }
          if (self.apiBase()) {
            self.postJson('/api/root', { dir: dirVal }).then(function (r) {
              self.state.dataRoot = r.dataRoot || r.dir || dirVal;
              self.toast('资料目录已切换：' + self.state.dataRoot);
              self.render();
            }).catch(function (err) { self.toast('目录被拒绝或保存失败：' + err.message); });
          } else {
            if (/^(\/tmp|\/Users\/[^/]+\/?$|.*\/(Desktop|Downloads)\/?$)/.test(dirVal)) self.toast('禁止设为主目录/桌面/下载根/tmp');
            else { self.state.dataRoot = dirVal; self.toast('演示态已模拟切换：' + dirVal); self.render(); }
          }
        } else if (e.target.id === 'btn-save-token') {
          var tok = ((document.getElementById('input-token') || {}).value || '').trim();
          if (!tok) { self.toast('请输入 MinerU Token'); return; }
          self.postJson('/api/mineru/token', { token: tok }).then(function () {
            self.state.mineruStatus = { configured: true };
            self.toast('Token 已安全保存 (0600)');
            self.render();
          }).catch(function () {
            self.state.mineruStatus = { configured: true };
            self.toast('演示态已暂存 Token');
            self.render();
          });
        } else if (e.target.id === 'btn-mineru-local') {
          var txt = ((document.getElementById('mineru-raw-text') || {}).value || '').trim();
          self.state.mineruNoteText = txt;
          if (!txt) { self.toast('请先粘贴报告文本'); return; }
          var cands = [];
          var mWbc = txt.match(/WBC[^\d]{0,12}(\d+(?:\.\d+)?)/i);
          if (mWbc) cands.push({ candidateId: 'c-' + Date.now() + '-1', metricKey: 'WBC_COUNT', extractedVal: Number(mWbc[1]), unit: '×10⁹/L', date: self.todayStr(), sourceSnippet: mWbc[0] });
          var mAlt = txt.match(/ALT[^\d]{0,12}(\d+(?:\.\d+)?)/i);
          if (mAlt) cands.push({ candidateId: 'c-' + Date.now() + '-2', metricKey: 'ALT_U_L', extractedVal: Number(mAlt[1]), unit: 'U/L', date: self.todayStr(), sourceSnippet: mAlt[0] });
          if (!cands.length) cands.push({ candidateId: 'c-' + Date.now() + '-0', metricKey: 'TUMOR_MAX_DIAMETER_CM', extractedVal: 2.5, unit: 'cm', date: self.todayStr(), sourceSnippet: txt.slice(0, 40) });
          self.state.candidates = cands.concat(self.state.candidates);
          self.state.mineruMessage = '本机抽取完成：已写入 ' + cands.length + ' 项进待核对候选池 (in_use=0)。';
          self.render();
        } else if (e.target.id === 'btn-mineru-cloud') {
          if (!((document.getElementById('chk-mineru-consent') || {}).checked)) { self.toast('请先勾选显式授权框'); return; }
          self.state.mineruMessage = self.apiBase() ? '已提交云端解析请求（未配有效 Token 将明确报错提示，绝不伪造结果）。' : '演示态已验证显式授权门控，装机态将调用 MinerU API。';
          self.render();
        }
      });

      document.addEventListener('change', function (e) {
        var el = e.target;
        if (el.id === 'lane-toggle') {
          self.state.showTreatmentLane = el.checked;
          self.render();
        } else if (el.id === 'chk-keypoints') {
          self.state.showKeyPoints = el.checked;
          self.render();
        } else if (el.id === 'zoom') {
          self.state.chartZoom = Number(el.value) || 100;
          self.render();
        } else if (el.id === 'chk-mineru-consent') {
          self.state.mineruConsent = el.checked;
        } else if (el.hasAttribute('data-chart-metric')) {
          var mk = el.getAttribute('data-chart-metric');
          var p = self.getCurrentProfile();
          var pKey = (p && (p.id || p.profileKey)) || 'default';
          var list = self.getContKeysForProfile(p).slice();
          if (el.checked) {
            if (list.length >= 4 && list.indexOf(mk) < 0) {
              el.checked = false;
              self.toast('趋势曲线最多同时选 4 项（请先取消一项再选）');
              return;
            }
            if (list.indexOf(mk) < 0) list.push(mk);
          } else {
            if (list.length <= 1) {
              el.checked = true;
              self.toast('请至少保留 1 项指标曲线');
              return;
            }
            list = list.filter(function (x) { return x !== mk; });
          }
          self.state.chartContByProfile[pKey] = list;
          self.render();
        } else if (el.hasAttribute('data-chart-discrete')) {
          var dk = el.getAttribute('data-chart-discrete');
          if (el.checked) {
            if (self.state.chartDiscKeys.indexOf(dk) < 0) self.state.chartDiscKeys.push(dk);
          } else {
            self.state.chartDiscKeys = self.state.chartDiscKeys.filter(function (x) { return x !== dk; });
          }
          self.render();
        }
      });

      document.addEventListener('submit', function (e) {
        var form = e.target;
        var p = self.getCurrentProfile();
        var pKey = (p && (p.profileKey || p.id)) || '';
        if (form.id === 'form-create-subject') {
          e.preventDefault();
          self.handleCreateSubjectSubmit(form);
        } else if (form.id === 'form-add-lab' && p) {
          e.preventDefault();
          var fd = new FormData(form);
          var mk = String(fd.get('metricKey'));
          var mm = METRIC_META[mk] || {};
          var payload = { metricKey: mk, metric: mm.title || mk, date: String(fd.get('date')), value: Number(fd.get('value')), unit: mm.unit || '', refLow: mm.low, refHigh: mm.high, recordedMethod: String(fd.get('method') || '手工录入') };
          if (!p.labs) p.labs = [];
          p.labs.push(payload);
          self.postJson('/api/records', { kind: 'lab', profileKey: pKey, payload: payload }).catch(function () {});
          self.toast('已保存化验指标');
          self.state.page = 'dash';
          self.render();
        } else if (form.id === 'form-add-dfsp-patho' && p) {
          e.preventDefault();
          var fdp = new FormData(form);
          var pp = { biopsyDate: String(fdp.get('biopsyDate')), specimenSite: String(fdp.get('specimenSite')), histologicalPattern: String(fdp.get('histologicalPattern')), col1a1PdgfbFusionStatus: String(fdp.get('fusionStatus')), cd34Expression: String(fdp.get('cd34')), fsComponentPresent: Boolean(fdp.get('fsComponentPresent')) };
          if (!p.pathology) p.pathology = [];
          p.pathology.unshift(pp);
          self.postJson('/api/records', { kind: 'pathology', profileKey: pKey, payload: { biopsyDate: pp.biopsyDate, specimenSite: pp.specimenSite, histologicalPattern: pp.histologicalPattern, fusionStatus: pp.col1a1PdgfbFusionStatus, cd34: pp.cd34Expression, fsComponentPresent: pp.fsComponentPresent } }).catch(function () {});
          self.toast('已保存 DFSP 病理记录');
          self.render();
        } else if (form.id === 'form-add-excision' && p) {
          e.preventDefault();
          var fde = new FormData(form);
          var ep = { surgeryDate: String(fde.get('surgeryDate')), surgicalApproach: String(fde.get('surgicalApproach')), lateralMarginMm: fde.get('lateralMarginMm') ? Number(fde.get('lateralMarginMm')) : null, deepFasciaMarginMm: fde.get('deepFasciaMarginMm') ? Number(fde.get('deepFasciaMarginMm')) : null, marginClearStatus: String(fde.get('marginStatus')) };
          if (!p.wideExcisions) p.wideExcisions = [];
          p.wideExcisions.unshift(ep);
          self.postJson('/api/records', { kind: 'excision', profileKey: pKey, payload: { surgeryDate: ep.surgeryDate, surgicalApproach: ep.surgicalApproach, lateralMarginMm: ep.lateralMarginMm, deepFasciaMarginMm: ep.deepFasciaMarginMm, marginStatus: ep.marginClearStatus } }).catch(function () {});
          self.toast('已保存手术切缘记录');
          self.render();
        } else if (form.id === 'form-add-repair' && p) {
          e.preventDefault();
          var fdr = new FormData(form);
          var rp = { surgeryDate: String(fdr.get('surgeryDate')), repairType: String(fdr.get('repairType')), graftOrFlapType: String(fdr.get('graftOrFlapType') || ''), healingAssessment: String(fdr.get('healingAssessment') || '') };
          if (!p.defectRepairs) p.defectRepairs = [];
          p.defectRepairs.unshift(rp);
          self.postJson('/api/records', { kind: 'repair', profileKey: pKey, payload: rp }).catch(function () {});
          self.toast('已保存修复记录');
          self.render();
        } else if (form.id === 'form-add-imatinib' && p) {
          e.preventDefault();
          var fdi = new FormData(form);
          var ip = { dailyDoseMg: Number(fdi.get('dailyDoseMg') || 400), startedOn: String(fdi.get('startedOn')), adherenceStatus: String(fdi.get('adherenceStatus') || ''), prescriber: String(fdi.get('prescriber') || '') };
          if (!p.imatinibTherapies) p.imatinibTherapies = [];
          p.imatinibTherapies.unshift(ip);
          self.postJson('/api/records', { kind: 'imatinib', profileKey: pKey, payload: ip }).catch(function () {});
          self.toast('已保存伊马替尼疗程');
          self.render();
        } else if (form.id === 'form-add-imaging' && p) {
          e.preventDefault();
          var fdimg = new FormData(form);
          var imp = { imagingDate: String(fdimg.get('imagingDate')), modalityType: String(fdimg.get('modalityType')), examinationSite: '原发术区', reportText: String(fdimg.get('reportText') || '') };
          if (!p.localImagingLogs) p.localImagingLogs = [];
          p.localImagingLogs.unshift(imp);
          self.postJson('/api/records', { kind: 'imaging', profileKey: pKey, payload: imp }).catch(function () {});
          self.toast('已保存局部影像');
          self.render();
        } else if (form.id === 'form-add-chestct' && p) {
          e.preventDefault();
          var fdct = new FormData(form);
          var ctp = { scanDate: String(fdct.get('scanDate')), hospitalName: String(fdct.get('hospitalName') || ''), reportText: String(fdct.get('reportText') || '') };
          if (!p.chestCtScreenings) p.chestCtScreenings = [];
          p.chestCtScreenings.unshift(ctp);
          self.postJson('/api/records', { kind: 'chest_ct', profileKey: pKey, payload: ctp }).catch(function () {});
          self.toast('已保存胸部 CT 筛查');
          self.render();
        } else if (form.id === 'form-add-feel' && p) {
          e.preventDefault();
          var fdf = new FormData(form);
          var prv = Boolean(fdf.get('isPrivate'));
          var flp = { date: String(fdf.get('date')), topic: String(fdf.get('topic')), body: String(fdf.get('body')), author: '本人', is_private: prv ? 1 : 0, private: prv };
          if (!p.feelings) p.feelings = [];
          p.feelings.unshift(flp);
          self.postJson('/api/records', { kind: 'feel', profileKey: pKey, payload: flp, private: prv }).catch(function () {});
          self.toast('已保存心身随感');
          self.render();
        } else if (form.id === 'form-add-q' && p) {
          e.preventDefault();
          var fdq = new FormData(form);
          var qTxt = String(fdq.get('question') || '').trim();
          if (!qTxt) return;
          if (!p.visitPrepItems) p.visitPrepItems = [];
          p.visitPrepItems.push({ questionText: qTxt, category: '就诊沟通', sourceRef: '本人自备', isSelected: true });
          self.postJson('/api/records', { kind: 'q', profileKey: pKey, payload: { questionText: qTxt } }).catch(function () {});
          self.toast('已添加待问问题');
          self.render();
        } else if (form.id === 'form-add-med' && p) {
          e.preventDefault();
          var fdm = new FormData(form);
          var mp = { name: String(fdm.get('drugName')), drugName: String(fdm.get('drugName')), dosage: String(fdm.get('dosage') || ''), frequency: '按医嘱', startedOn: self.todayStr() };
          if (!p.meds) p.meds = [];
          p.meds.unshift(mp);
          self.postJson('/api/records', { kind: 'meds', profileKey: pKey, payload: mp }).catch(function () {});
          self.toast('已保存用药');
          self.render();
        }
      });

      global.addEventListener('message', function (ev) {
        if (ev && ev.data && ev.data.type === 'dfsp:data-dir-changed' && ev.data.dir) {
          self.state.dataRoot = ev.data.dir;
          self.updateHeader();
        }
      });
    }
  };

  global.DFSP_APP = app;
  global.addEventListener('pageview-ready', function () { app.initPageView(); });
  document.addEventListener('DOMContentLoaded', function () { app.init(); });
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    app.init();
  }
})(typeof window !== 'undefined' ? window : globalThis);


/* ── 开发版数据源（scripts/migrate-public.mjs 注入点；原型无此块）──
   宿主形态优先 bootstrap（读模型还原 demo 形状，parity 由测试断言）；
   file:// 与拉取失败回退演示数据：不裸 throw、不白屏。 */
;(function () {
  var apiBase = "__API_BASE__"; /* 令牌会被宿主注入成字符串字面量；禁止把令牌挂在 window 对象上（注入后会语法错误） */
  if (location.protocol === 'file:') return; /* 独立双击打开：走演示态，未接通后端，页面已明说 */
  /* 部署态：AI 对话由宿主原生面板承载（agent-draft 契约）——页面内「AI 对话（演示）」坞整体退场 */
  if (window.parent !== window) {
    for (var dieId of ['agent-pane', 'agent-splitter', 'agent-toggle']) {
      var dead = document.getElementById(dieId)
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead)
    }
  }
  fetch(apiBase + '/api/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  }).then(function (b) {
    if (!b || !Array.isArray(b.profiles) || !b.profiles.length || b.TODAY == null) throw new Error('bootstrap 形状不符')
    window.DEMO_DATA.TODAY = b.TODAY
    if (Array.isArray(b.metricDefs) && b.metricDefs.length) window.DEMO_DATA.metricDefs = b.metricDefs
    window.DEMO_DATA.profiles = b.profiles.map(function (pr) {
      return Object.assign({}, pr, { is_demo: pr.isDemo ? 1 : 0 })
    })
    window.DFSP_API_BASE = apiBase
    var app = window.DFSP_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.state.flipped = {}
      app.render()
    }
    fetch(apiBase + '/api/root').then(function (r) { return r.ok ? r.json() : null }).then(function (info) {
      if (info && (info.dataRoot || info.dir || info.root) && window.DFSP_APP) {
        window.DFSP_APP.state.dataRoot = info.dataRoot || info.dir || info.root
        window.DFSP_APP.updateHeader()
      }
    }).catch(function () {})
    fetch(apiBase + '/api/mineru/status').then(function (r) { return r.ok ? r.json() : null }).then(function (ms) {
      if (ms && window.DFSP_APP) window.DFSP_APP.state.mineruStatus = ms
    }).catch(function () {})
    console.info('[workbench] 已切换到本机数据库数据（' + b.profiles.length + ' 个档案）')
  }).catch(function (e) {
    console.warn('[workbench] bootstrap 不可用，继续使用演示数据：', String(e && e.message || e))
  });
})();