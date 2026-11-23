/**
 * app.js
 * 小隆宝 FibroPal · 隆突性皮肤纤维肉瘤病程工作台原型核心逻辑
 */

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
  chart: '全景趋势',
  margin: '切缘浸润',
  target: '靶向监测',
  trials: '临床试验',
  feelings: '心身随感',
  export: '脱敏导出',
  settings: '系统设置'
};

var METRIC_DEFINITIONS = {
  TUMOR_MAX_DIAMETER_CM: { label: '肿瘤最大径', unit: 'cm', group: '病灶与切缘', isDiscrete: false, color: '#0284c7' },
  LATERAL_MARGIN_MM: { label: '水平切缘最窄距', unit: 'mm', group: '病灶与切缘', isDiscrete: false, color: '#0ea5e9' },
  FASCIA_MARGIN_MM: { label: '深筋膜切缘距', unit: 'mm', group: '筋膜与自评', isDiscrete: false, color: '#6366f1' },
  LOCAL_DISTRESS: { label: '局部不适评分', unit: '分(0-10)', group: '筋膜与自评', isDiscrete: true, color: '#8b5cf6' },
  WBC_COUNT: { label: '白细胞计数 WBC', unit: '×10⁹/L', group: '骨髓与毒性', isDiscrete: false, color: '#10b981' },
  ANC_COUNT: { label: '中性粒细胞绝对值 ANC', unit: '×10⁹/L', group: '骨髓与毒性', isDiscrete: false, color: '#059669' },
  ALT_U_L: { label: '谷丙转氨酶 ALT', unit: 'U/L', group: '肝脏与水肿', isDiscrete: false, color: '#f59e0b' },
  EDEMA_GRADE: { label: '外周水肿程度', unit: '级(0-3)', group: '肝脏与水肿', isDiscrete: true, color: '#ec4899' }
};

var app = {
  state: {
    profileId: 'p-1',
    page: 'dash',
    flipped: {},
    chartMetrics: {
      TUMOR_MAX_DIAMETER_CM: true,
      WBC_COUNT: true,
      ALT_U_L: true,
      EDEMA_GRADE: true,
      LOCAL_DISTRESS: true
    },
    showTreatmentLane: true,
    trialKeyword: '',
    trialChinaOnly: false,
    trialPhase: 'all',
    savedTrials: {},
    isLargeFont: false
  },

  init: function () {
    this.bindEvents();
    this.renderNav();
    this.render();
  },

  getCurrentProfile: function () {
    var profiles = (window.DEMO_DATA && window.DEMO_DATA.profiles) || [];
    for (var i = 0; i < profiles.length; i++) {
      if (profiles[i].id === this.state.profileId || profiles[i].profile_key === this.state.profileId) {
        return profiles[i];
      }
    }
    return profiles[0] || null;
  },

  bindEvents: function () {
    var self = this;

    window.addEventListener('hashchange', function () {
      var hash = (location.hash || '').replace(/^#\/?/, '');
      if (ROUTES.indexOf(hash) !== -1) {
        self.state.page = hash;
        self.render();
      }
    });

    document.addEventListener('click', function (e) {
      var t = e.target;
      var actEl = t.closest('[data-action]');
      if (!actEl) return;
      var act = actEl.getAttribute('data-action');

      if (act === 'nav') {
        var page = actEl.getAttribute('data-page');
        if (ROUTES.indexOf(page) !== -1) {
          self.state.page = page;
          location.hash = '#' + page;
          self.render();
        }
      } else if (act === 'flip-card') {
        var metricKey = actEl.getAttribute('data-metric');
        self.state.flipped[metricKey] = !self.state.flipped[metricKey];
        self.render();
      } else if (act === 'profiles') {
        self.showProfileDialog();
      } else if (act === 'create-subject') {
        self.showCreateSubjectDialog();
      } else if (act === 'toggle-lane') {
        self.state.showTreatmentLane = !self.state.showTreatmentLane;
        self.renderChartSvg();
      } else if (act === 'toggle-chart-metric') {
        var mKey = actEl.getAttribute('data-metric');
        self.state.chartMetrics[mKey] = !self.state.chartMetrics[mKey];
        self.renderChartSvg();
      } else if (act === 'dialog-close') {
        self.closeDialog();
      } else if (act === 'font') {
        self.state.isLargeFont = !self.state.isLargeFont;
        document.body.style.fontSize = self.state.isLargeFont ? '16px' : '14px';
        actEl.setAttribute('aria-pressed', self.state.isLargeFont ? 'true' : 'false');
      } else if (act === 'save-trial' || act === 'saved_trial' || act === 'toggle-save-trial') {
        var trialId = actEl.getAttribute('data-trial-id');
        if (trialId) {
          self.state.savedTrials[trialId] = !self.state.savedTrials[trialId];
          self.renderTrials();
        }
      } else if (act === 'agent-toggle') {
        var pane = document.getElementById('agent-pane');
        var splitter = document.getElementById('agent-splitter');
        if (pane) {
          var isHidden = pane.hasAttribute('hidden');
          if (isHidden) {
            pane.removeAttribute('hidden');
            if (splitter) splitter.removeAttribute('hidden');
            actEl.setAttribute('aria-expanded', 'true');
            self.updateAgentDraft();
          } else {
            pane.setAttribute('hidden', '');
            if (splitter) splitter.setAttribute('hidden', '');
            actEl.setAttribute('aria-expanded', 'false');
          }
        }
      } else if (act === 'agent-hide') {
        var p = document.getElementById('agent-pane');
        var s = document.getElementById('agent-splitter');
        var toggle = document.getElementById('agent-toggle');
        if (p) p.setAttribute('hidden', '');
        if (s) s.setAttribute('hidden', '');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      } else if (act === 'go-settings') {
        self.state.page = 'settings';
        location.hash = '#settings';
        self.render();
      } else if (act === 'about') {
        self.showAboutDialog();
      }
    });

    document.addEventListener('input', function (e) {
      var t = e.target;
      if (t.id === 'trial-search' || t.id === 'trial-kw') {
        self.state.trialKeyword = t.value.trim();
        self.renderTrials();
      }
    });
  },

  renderNav: function () {
    var nav = document.getElementById('nav');
    if (!nav) return;
    var html = '<ul style="list-style:none;padding:0;margin:0;">';
    for (var i = 0; i < ROUTES.length; i++) {
      var r = ROUTES[i];
      var name = ROUTE_NAMES[r] || r;
      var active = this.state.page === r ? ' active' : '';
      html += '<li><button class="nav-tab-btn' + active + '" data-action="nav" data-page="' + r + '">' + name + '</button></li>';
    }
    html += '</ul>';
    nav.innerHTML = html;
  },

  render: function () {
    this.renderNav();
    var cur = this.getCurrentProfile();
    if (!cur) return;

    var nameEl = document.getElementById('profile-name');
    var tagEl = document.getElementById('profile-meta-tag');
    var avatarEl = document.getElementById('profile-avatar');
    var breadcrumbEl = document.getElementById('breadcrumb');

    if (nameEl) nameEl.textContent = cur.name + (cur.is_demo ? ' (演示)' : '');
    if (tagEl) tagEl.textContent = cur.tumor_location + ' · ' + cur.pathology_type;
    if (avatarEl) avatarEl.textContent = cur.name.slice(0, 1);
    if (breadcrumbEl) breadcrumbEl.textContent = ROUTE_NAMES[this.state.page] || '病程看板';

    var main = document.getElementById('main');
    if (!main) return;

    if (this.state.page === 'dash') {
      main.innerHTML = this.renderDashHtml(cur);
    } else if (this.state.page === 'chart') {
      main.innerHTML = this.renderChartContainerHtml(cur);
      this.renderChartSvg();
    } else if (this.state.page === 'margin') {
      main.innerHTML = this.renderMarginHtml(cur);
    } else if (this.state.page === 'target') {
      main.innerHTML = this.renderTargetHtml(cur);
    } else if (this.state.page === 'trials') {
      main.innerHTML = this.renderTrialsHtml(cur);
      this.renderTrials();
    } else if (this.state.page === 'feelings') {
      main.innerHTML = this.renderFeelingsHtml(cur);
    } else if (this.state.page === 'export') {
      main.innerHTML = this.renderExportHtml(cur);
    } else if (this.state.page === 'settings') {
      main.innerHTML = this.renderSettingsHtml();
    }

    this.updateAgentDraft();
  },

  renderDashHtml: function (cur) {
    var html = '';
    html += '<div class="patient-header-card">';
    html += '<div class="info-item"><span class="info-label">档案编号 / 姓名</span><span class="info-value">' + cur.name + ' (' + cur.sex + '，' + cur.age + '岁)</span></div>';
    html += '<div class="info-item"><span class="info-label">分子标志物状态</span><span class="info-value" style="color:#0284c7;">' + cur.molecular_marker + '</span></div>';
    html += '<div class="info-item"><span class="info-label">病理形态记录</span><span class="info-value">' + cur.pathology_type + '</span></div>';
    html += '<div class="info-item"><span class="info-label">手术与切缘状态</span><span class="info-value">' + cur.surgery_status + '</span></div>';
    html += '<div class="info-item"><span class="info-label">靶向用药方案</span><span class="info-value">' + cur.target_therapy + '</span></div>';
    html += '<div class="info-item"><span class="info-label">数据性质</span><span class="info-value">' + (cur.is_demo ? '演示模拟数据 (is_demo=1)' : '本机真实档案 (is_demo=0)') + '</span></div>';
    html += '</div>';

    html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">';
    html += '<h3 style="font-size:15px;font-weight:600;">核心量化与自评指标（4组8项 · 194px 3D 翻转卡）</h3>';
    html += '<span style="font-size:12px;color:var(--text-muted);">点击卡片右上角或翻转按钮可切换查看历史明细</span>';
    html += '</div>';

    html += '<div class="metrics-grid">';
    var mKeys = Object.keys(METRIC_DEFINITIONS);
    for (var i = 0; i < mKeys.length; i++) {
      var k = mKeys[i];
      var def = METRIC_DEFINITIONS[k];
      var series = (cur.metrics && cur.metrics[k]) || [];
      var latest = series.length > 0 ? series[series.length - 1] : null;
      var isFlipped = this.state.flipped[k] ? ' is-flipped' : '';

      html += '<div class="flip-card' + isFlipped + '">';
      html += '<div class="flip-card-inner">';

      // Front
      html += '<div class="flip-front">';
      html += '<div class="card-top">';
      html += '<span class="card-title">' + def.label + '</span>';
      html += '<span class="card-group-tag">' + def.group + '</span>';
      html += '</div>';

      html += '<div class="card-main-val">';
      if (latest) {
        html += '<span class="val-large">' + latest.value + '</span>';
        html += '<span class="val-unit">' + def.unit + '</span>';
      } else {
        html += '<span class="val-large" style="font-size:16px;color:#94a3b8;">暂无记录</span>';
      }
      html += '</div>';

      html += '<div style="font-size:11px;color:var(--text-muted);min-height:28px;">';
      if (latest && latest.note) {
        html += latest.note;
      } else {
        html += '尚无随访测定';
      }
      html += '</div>';

      html += '<div class="card-footer">';
      html += '<span>' + (latest ? latest.date : '未登记') + '</span>';
      html += '<button class="btn-flip" data-action="flip-card" data-metric="' + k + '">明细 ↻</button>';
      html += '</div>';
      html += '</div>';

      // Back
      html += '<div class="flip-back">';
      html += '<div class="card-top" style="margin-bottom:8px;">';
      html += '<span class="card-title" style="font-size:12px;">' + def.label + ' · 历史测定 (' + series.length + ')</span>';
      html += '<button class="btn-flip" data-action="flip-card" data-metric="' + k + '">返回 ↺</button>';
      html += '</div>';

      html += '<div style="flex:1;overflow-y:auto;font-size:11px;">';
      if (series.length === 0) {
        html += '<div style="color:#94a3b8;padding:8px 0;">暂无历史测定记录</div>';
      } else {
        html += '<table style="width:100%;border-collapse:collapse;font-size:11px;">';
        for (var j = 0; j < series.length; j++) {
          var item = series[j];
          html += '<tr style="border-bottom:1px solid #e2e8f0;">';
          html += '<td style="padding:4px 0;color:#64748b;">' + item.date + '</td>';
          html += '<td style="padding:4px 0;text-align:right;font-weight:600;font-family:var(--font-mono);">' + item.value + ' ' + def.unit + '</td>';
          html += '</tr>';
        }
        html += '</table>';
      }
      html += '</div>';

      html += '<div class="card-footer" style="padding-top:4px;">';
      html += '<span style="font-size:10px;color:#94a3b8;">' + (def.isDiscrete ? '自评离散评分' : '实验室/影像量化') + '</span>';
      html += '</div>';

      html += '</div>'; // flip-back
      html += '</div>'; // flip-card-inner
      html += '</div>'; // flip-card
    }
    html += '</div>';

    return html;
  },

  renderChartContainerHtml: function (cur) {
    var html = '';
    html += '<div class="chart-container">';
    html += '<div class="chart-controls">';
    html += '<div>';
    html += '<h3 style="font-size:16px;font-weight:600;margin-bottom:4px;">病情一图秀（全景量化趋势与治疗时间轴）</h3>';
    html += '<p style="font-size:12px;color:var(--text-muted);">全期独立归一化 · 三次样条平滑拟合 · 离散自评点不连线 · 顶部独立治疗泳道</p>';
    html += '</div>';
    html += '<div style="display:flex;gap:12px;align-items:center;">';
    html += '<label style="font-size:13px;display:flex;align-items:center;gap:6px;cursor:pointer;">';
    html += '<input type="checkbox" id="lane-toggle" data-action="toggle-lane" ' + (this.state.showTreatmentLane ? 'checked' : '') + '> 开启顶部治疗泳道';
    html += '</label>';
    html += '</div>';
    html += '</div>';

    html += '<div class="chart-legend" style="margin-bottom:14px;padding:8px 12px;background:#f8fafc;border-radius:6px;">';
    html += '<span style="font-weight:600;margin-right:6px;">指标曲线：</span>';
    var mKeys = Object.keys(METRIC_DEFINITIONS);
    for (var i = 0; i < mKeys.length; i++) {
      var k = mKeys[i];
      var def = METRIC_DEFINITIONS[k];
      var isChecked = this.state.chartMetrics[k] ? 'checked' : '';
      html += '<label class="legend-item">';
      html += '<input type="checkbox" data-action="toggle-chart-metric" data-metric="' + k + '" ' + isChecked + '>';
      html += '<span class="legend-color-box" style="background:' + def.color + '"></span>';
      html += '<span>' + def.label + (def.isDiscrete ? ' (离散)' : '') + '</span>';
      html += '</label>';
    }
    html += '</div>';

    html += '<div class="svg-chart-box" id="svg-chart-box" style="position:relative;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:10px 0;"></div>';
    html += '</div>';
    return html;
  },

  renderChartSvg: function () {
    var box = document.getElementById('svg-chart-box');
    if (!box) return;

    var cur = this.getCurrentProfile();
    if (!cur) return;

    var width = 960;
    var height = 360;
    var padding = { left: 60, right: 40, top: 20, bottom: 40 };

    var allDates = [];
    var seriesMap = {};
    var mKeys = Object.keys(METRIC_DEFINITIONS);

    for (var i = 0; i < mKeys.length; i++) {
      var k = mKeys[i];
      var list = (cur.metrics && cur.metrics[k]) || [];
      seriesMap[k] = list;
      for (var j = 0; j < list.length; j++) {
        if (allDates.indexOf(list[j].date) === -1) {
          allDates.push(list[j].date);
        }
      }
    }

    var treatments = cur.treatments || [];
    for (var t = 0; t < treatments.length; t++) {
      var tr = treatments[t];
      if (tr.date && allDates.indexOf(tr.date) === -1) allDates.push(tr.date);
      if (tr.startDate && allDates.indexOf(tr.startDate) === -1) allDates.push(tr.startDate);
      if (tr.endDate && allDates.indexOf(tr.endDate) === -1) allDates.push(tr.endDate);
    }

    allDates.sort();
    if (allDates.length < 2) {
      allDates = ['2025-08-01', '2025-10-01', '2025-12-01', '2026-02-20'];
    }

    var minTime = new Date(allDates[0]).getTime();
    var maxTime = new Date(allDates[allDates.length - 1]).getTime();
    var timeRange = maxTime - minTime || 1;

    function getX(dateStr) {
      var t = new Date(dateStr).getTime();
      var r = (t - minTime) / timeRange;
      return padding.left + r * (width - padding.left - padding.right);
    }

    // 重点架构规范：
    // 顶部独立治疗泳道占用 y: 18..44
    // 数值曲线坐标严格锚定在固定区间 y: 65..310！
    // 无论是否渲染顶部泳道，getY 映射区间完全一致，因此曲线的 path[d] 坐标 100% 保持完全不变！
    var plotTop = 65;
    var plotBottom = 310;
    var plotHeight = plotBottom - plotTop;

    function smoothPath(pts) {
      if (!pts || pts.length === 0) return '';
      if (pts.length === 1) return 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
      if (pts.length === 2) return 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1) + ' L ' + pts[1].x.toFixed(1) + ' ' + pts[1].y.toFixed(1);

      var d = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
      for (var idx = 0; idx < pts.length - 1; idx++) {
        var p0 = idx > 0 ? pts[idx - 1] : pts[idx];
        var p1 = pts[idx];
        var p2 = pts[idx + 1];
        var p3 = idx < pts.length - 2 ? pts[idx + 2] : p2;

        var cp1x = p1.x + (p2.x - p0.x) / 6;
        var cp1y = p1.y + (p2.y - p0.y) / 6;
        var cp2x = p2.x - (p3.x - p1.x) / 6;
        var cp2y = p2.y - (p3.y - p1.y) / 6;

        d += ' C ' + cp1x.toFixed(1) + ' ' + cp1y.toFixed(1) + ', ' + cp2x.toFixed(1) + ' ' + cp2y.toFixed(1) + ', ' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
      }
      return d;
    }

    var svg = '<svg width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '" style="width:100%;height:auto;display:block;">';

    // Grid lines & time labels
    for (var dIdx = 0; dIdx < allDates.length; dIdx += Math.max(1, Math.floor(allDates.length / 6))) {
      var dt = allDates[dIdx];
      var xCoord = getX(dt);
      svg += '<line x1="' + xCoord + '" y1="' + plotTop + '" x2="' + xCoord + '" y2="' + plotBottom + '" stroke="#f1f5f9" stroke-width="1" />';
      svg += '<text x="' + xCoord + '" y="' + (plotBottom + 20) + '" text-anchor="middle" font-size="11" fill="#94a3b8">' + dt.slice(5) + '</text>';
    }

    // 顶部独立治疗泳道（扩大切除菱形虚线 + 伊马替尼维持色带）
    if (this.state.showTreatmentLane) {
      svg += '<g class="chart-lane-treatment">';
      svg += '<rect x="' + padding.left + '" y="16" width="' + (width - padding.left - padding.right) + '" height="32" fill="#f8fafc" rx="4" stroke="#e2e8f0" />';
      svg += '<text x="' + (padding.left + 8) + '" y="36" font-size="11" font-weight="600" fill="#64748b">治疗轨迹</text>';

      for (var ti = 0; ti < treatments.length; ti++) {
        var trItem = treatments[ti];
        if (trItem.type === 'surgery') {
          var sx = getX(trItem.date);
          // 菱形标记
          svg += '<polygon points="' + sx + ',24 ' + (sx + 7) + ',32 ' + sx + ',40 ' + (sx - 7) + ',32" fill="#ef4444" />';
          // 垂直到数值曲线区的虚线
          svg += '<line x1="' + sx + '" y1="40" x2="' + sx + '" y2="' + plotBottom + '" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3,3" opacity="0.6" />';
          svg += '<text x="' + sx + '" y="20" font-size="10" font-weight="600" fill="#dc2626" text-anchor="middle">扩大切除</text>';
        } else if (trItem.type === 'medication') {
          var mx1 = getX(trItem.startDate);
          var mx2 = getX(trItem.endDate);
          var mWidth = Math.max(20, mx2 - mx1);
          svg += '<rect x="' + mx1 + '" y="25" width="' + mWidth + '" height="14" fill="#38bdf8" rx="3" opacity="0.4" />';
          svg += '<text x="' + (mx1 + 6) + '" y="36" font-size="10" font-weight="600" fill="#0369a1">伊马替尼维持治疗 (400mg/d)</text>';
        }
      }
      svg += '</g>';
    }

    // 数值曲线绘制
    for (var m = 0; m < mKeys.length; m++) {
      var metric = mKeys[m];
      if (!this.state.chartMetrics[metric]) continue;

      var sList = seriesMap[metric];
      if (!sList || sList.length === 0) continue;

      var metricDef = METRIC_DEFINITIONS[metric];
      var minVal = Infinity;
      var maxVal = -Infinity;
      for (var v = 0; v < sList.length; v++) {
        if (sList[v].value < minVal) minVal = sList[v].value;
        if (sList[v].value > maxVal) maxVal = sList[v].value;
      }
      if (minVal === maxVal) {
        minVal -= 1;
        maxVal += 1;
      }
      var vRange = maxVal - minVal;

      var pts = [];
      for (var ptIdx = 0; ptIdx < sList.length; ptIdx++) {
        var itemVal = sList[ptIdx];
        var ptX = getX(itemVal.date);
        var norm = (itemVal.value - minVal) / vRange;
        var ptY = plotBottom - norm * plotHeight;
        pts.push({ x: ptX, y: ptY, raw: itemVal });
      }

      // 规则：离散自评点（EDEMA_GRADE, LOCAL_DISTRESS）只画散点圈/Badge，绝不连线！
      if (!metricDef.isDiscrete) {
        var pathD = smoothPath(pts);
        svg += '<path d="' + pathD + '" fill="none" stroke="' + metricDef.color + '" stroke-width="2.5" stroke-linecap="round" />';
      }

      // 散点渲染
      for (var p = 0; p < pts.length; p++) {
        var pItem = pts[p];
        if (metricDef.isDiscrete) {
          // 离散自评点：醒目正方形/菱形或描边实心点
          svg += '<rect x="' + (pItem.x - 5) + '" y="' + (pItem.y - 5) + '" width="10" height="10" fill="' + metricDef.color + '" rx="2" stroke="#ffffff" stroke-width="2" />';
        } else {
          svg += '<circle cx="' + pItem.x + '" cy="' + pItem.y + '" r="4.5" fill="#ffffff" stroke="' + metricDef.color + '" stroke-width="2" />';
        }
        svg += '<text x="' + pItem.x + '" y="' + (pItem.y - 8) + '" font-size="10" fill="' + metricDef.color + '" text-anchor="middle" font-weight="600">' + pItem.raw.value + '</text>';
      }
    }

    svg += '</svg>';
    box.innerHTML = svg;
  },

  renderMarginHtml: function (cur) {
    var latList = (cur.metrics && cur.metrics.LATERAL_MARGIN_MM) || [];
    var fasList = (cur.metrics && cur.metrics.FASCIA_MARGIN_MM) || [];
    var html = '';
    html += '<div class="patient-header-card">';
    html += '<div>';
    html += '<h3 style="font-size:16px;font-weight:600;margin-bottom:6px;">切缘距与筋膜浸润追踪</h3>';
    html += '<p style="font-size:13px;color:var(--text-muted);">DFSP 具有沿纤维中隔和皮下脂肪小叶假包膜外侵袭的生物学特点，水平与深层筋膜切缘距是防止局部复发的核心指标。</p>';
    html += '</div>';
    html += '</div>';

    html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px;">';
    html += '<div style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:16px;">';
    html += '<h4 style="font-size:14px;font-weight:600;color:#0284c7;margin-bottom:12px;">水平切缘距离（LATERAL_MARGIN_MM）</h4>';
    if (latList.length === 0) {
      html += '<p style="color:#94a3b8;font-size:13px;">暂无病理水平切缘测定记录（多见于未行手术患者）</p>';
    } else {
      for (var i = 0; i < latList.length; i++) {
        html += '<div style="border-bottom:1px solid #f1f5f9;padding:8px 0;display:flex;justify-content:space-between;">';
        html += '<span>' + latList[i].date + '：' + latList[i].note + '</span>';
        html += '<span style="font-weight:700;font-family:var(--font-mono);">' + latList[i].value + ' mm</span>';
        html += '</div>';
      }
    }
    html += '</div>';

    html += '<div style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:16px;">';
    html += '<h4 style="font-size:14px;font-weight:600;color:#6366f1;margin-bottom:12px;">深筋膜切缘距离（FASCIA_MARGIN_MM）</h4>';
    if (fasList.length === 0) {
      html += '<p style="color:#94a3b8;font-size:13px;">暂无深筋膜基底距离测定记录</p>';
    } else {
      for (var j = 0; j < fasList.length; j++) {
        html += '<div style="border-bottom:1px solid #f1f5f9;padding:8px 0;display:flex;justify-content:space-between;">';
        html += '<span>' + fasList[j].date + '：' + fasList[j].note + '</span>';
        html += '<span style="font-weight:700;font-family:var(--font-mono);">' + fasList[j].value + ' mm</span>';
        html += '</div>';
      }
    }
    html += '</div>';
    html += '</div>';

    return html;
  },

  renderTargetHtml: function (cur) {
    var html = '';
    html += '<div class="patient-header-card">';
    html += '<div>';
    html += '<h3 style="font-size:16px;font-weight:600;margin-bottom:6px;">甲磺酸伊马替尼靶向监测与毒性记录</h3>';
    html += '<p style="font-size:13px;color:var(--text-muted);">COL1A1-PDGFB 融合导致 PDGF 受体持续激活，伊马替尼为其选择性靶向药。服药期间需密切监测骨髓抑制（WBC/ANC）、肝酶（ALT）及水肿程度。</p>';
    html += '</div>';
    html += '</div>';

    html += '<div style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin-bottom:20px;">';
    html += '<h4 style="font-size:14px;font-weight:600;margin-bottom:12px;">当前方案与血象/肝功最新核对</h4>';
    html += '<p style="font-size:13px;line-height:1.8;"><strong>当前方案：</strong>' + cur.target_therapy + '<br>';
    html += '<strong>白细胞计数 (WBC)：</strong>' + (cur.metrics.WBC_COUNT.length ? cur.metrics.WBC_COUNT[cur.metrics.WBC_COUNT.length - 1].value + ' ×10⁹/L' : '未测') + '<br>';
    html += '<strong>中性粒绝对值 (ANC)：</strong>' + (cur.metrics.ANC_COUNT.length ? cur.metrics.ANC_COUNT[cur.metrics.ANC_COUNT.length - 1].value + ' ×10⁹/L' : '未测') + '<br>';
    html += '<strong>谷丙转氨酶 (ALT)：</strong>' + (cur.metrics.ALT_U_L.length ? cur.metrics.ALT_U_L[cur.metrics.ALT_U_L.length - 1].value + ' U/L' : '未测') + '<br>';
    html += '<strong>外周水肿自评 (EDEMA_GRADE)：</strong>' + (cur.metrics.EDEMA_GRADE.length ? cur.metrics.EDEMA_GRADE[cur.metrics.EDEMA_GRADE.length - 1].value + ' 级' : '未测') + '</p>';
    html += '</div>';
    return html;
  },

  renderTrialsHtml: function (cur) {
    var html = '';
    html += '<div class="trials-section">';
    html += '<div style="margin-bottom:16px;">';
    html += '<h3 style="font-size:16px;font-weight:600;">临床试验匹配与呈现（35 号四段链路规范）</h3>';
    html += '<p style="font-size:12px;color:var(--text-muted);margin-top:4px;">';
    html += '① 档案字段匹配（仅已确认字段参与） → ② 多维度检索筛选 → ③ 符合度 pct 四档分层（待确认项按 0 计） → ④ 呈现与收藏（saved_trial）';
    html += '</p>';
    html += '</div>';

    // 段 1: 档案基线字段核对
    html += '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:12px;margin-bottom:16px;font-size:12px;">';
    html += '<span style="font-weight:600;color:#0f172a;margin-right:12px;">【段1 · 建档参与匹配字段】：</span>';
    html += '<span style="margin-right:16px;">病理类型: <b>' + cur.pathology_type + '</b></span>';
    html += '<span style="margin-right:16px;">分子标志物: <b>' + cur.molecular_marker + '</b></span>';
    html += '<span style="margin-right:16px;">手术状态: <b>' + cur.surgery_status + '</b></span>';
    html += '</div>';

    // 段 2: 检索
    html += '<div class="trials-filter-bar">';
    html += '<input type="text" id="trial-search" class="search-input" placeholder="输入试验关键词 / 试验号 / 药物名称..." value="' + this.state.trialKeyword + '">';
    html += '<label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;">';
    html += '<input type="checkbox" id="trial-china-only" ' + (this.state.trialChinaOnly ? 'checked' : '') + '> 仅显示国内试验中心';
    html += '</label>';
    html += '</div>';

    // 试验列表容器
    html += '<div id="trials-list-container"></div>';
    html += '</div>';
    return html;
  },

  renderTrials: function () {
    var container = document.getElementById('trials-list-container');
    if (!container) return;

    var cur = this.getCurrentProfile();
    var kw = this.state.trialKeyword;
    var chinaOnly = this.state.trialChinaOnly;

    var matched = [];
    if (typeof window.matchDFSPTrials === 'function') {
      matched = window.matchDFSPTrials(cur, kw, { chinaOnly: chinaOnly });
    }

    if (matched.length === 0) {
      container.innerHTML = '<div style="text-align:center;padding:30px;color:#94a3b8;">未检索到符合条件的临床试验。</div>';
      return;
    }

    var html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">';
    html += '<span style="font-size:13px;color:var(--text-muted);">共筛选出 ' + matched.length + ' 项临床试验快照记录</span>';
    html += '<span style="font-size:12px;color:#d97706;background:#fffbeb;padding:2px 8px;border-radius:4px;border:1px solid #fde68a;">注意：待确认项需核对方案原文，以官方入组标准为准</span>';
    html += '</div>';

    for (var i = 0; i < matched.length; i++) {
      var item = matched[i];
      var isSaved = !!this.state.savedTrials[item.trial_id];
      var tierClass = 'tier-p3';
      if (item.tier === '优先核对') tierClass = 'tier-p1';
      else if (item.tier === '可讨论') tierClass = 'tier-p2';
      else if (item.tier === '信息不足待补') tierClass = 'tier-p4';

      html += '<div class="trial-card">';
      html += '<div class="trial-header">';
      html += '<div>';
      html += '<span class="tier-badge ' + tierClass + '" style="margin-right:8px;">' + item.tier + ' · 符合度 ' + item.pct + '%</span>';
      html += '<strong class="trial-title">' + item.title + '</strong>';
      html += '</div>';
      html += '<button class="btn btn-sm" data-action="toggle-save-trial" data-trial-id="' + item.trial_id + '">' + (isSaved ? '★ 已收藏' : '☆ 收藏') + '</button>';
      html += '</div>';

      html += '<div class="trial-meta">';
      html += '<span>试验号: ' + item.trial_id + '</span>';
      html += '<span>阶段: ' + item.phase + '</span>';
      html += '<span>状态: ' + item.status + '</span>';
      html += '<span>靶点/药物: ' + item.intervention + '</span>';
      html += '<span>地区: ' + (item.has_china_site ? '含中国中心' : '国际多中心') + '</span>';
      html += '</div>';

      html += '<div style="font-size:12px;color:#475569;margin-bottom:6px;"><strong>主要条件：</strong>' + item.brief_criteria + '</div>';
      html += '<div style="font-size:11px;color:#94a3b8;"><strong>匹配要点：</strong>' + item.match_notes + '（待确认项需核对方案原文）</div>';
      html += '</div>';
    }

    container.innerHTML = html;
  },

  renderFeelingsHtml: function (cur) {
    var feelings = cur.feelings || [];
    var html = '';
    html += '<div class="patient-header-card">';
    html += '<div>';
    html += '<h3 style="font-size:16px;font-weight:600;margin-bottom:6px;">心身感受与随访日记（私密三出口隔离示范）</h3>';
    html += '<p style="font-size:13px;color:var(--text-muted);">';
    html += '患者主观随感记录默认标记为 <strong>is_private=1</strong>，在系统看板公开视图、脱敏导出文件及 AI 对话提示词三出口均已实现绝对隔离。';
    html += '</p>';
    html += '</div>';
    html += '</div>';

    html += '<div class="feelings-list">';
    if (feelings.length === 0) {
      html += '<div style="text-align:center;padding:30px;color:#94a3b8;background:white;border-radius:8px;">暂无随访感受日记。</div>';
    } else {
      for (var i = 0; i < feelings.length; i++) {
        var f = feelings[i];
        html += '<div class="feeling-card">';
        html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
        html += '<span style="font-size:13px;font-weight:600;color:#0f172a;">' + f.date + '</span>';
        html += '<span class="feeling-badge">已设为私密 (is_private=1)</span>';
        html += '</div>';
        html += '<p style="font-size:13px;color:#334155;line-height:1.6;">' + f.content + '</p>';
        html += '</div>';
      }
    }
    html += '</div>';
    return html;
  },

  renderExportHtml: function (cur) {
    var html = '';
    html += '<div class="patient-header-card">';
    html += '<div>';
    html += '<h3 style="font-size:16px;font-weight:600;margin-bottom:6px;">病程资料脱敏导出预览</h3>';
    html += '<p style="font-size:13px;color:var(--text-muted);">导出文件经过 filterNonPrivate() 严格过滤，不包含任何 is_private=1 的随感，同时绝不输出诊断与预后判定结论。</p>';
    html += '</div>';
    html += '</div>';

    html += '<div style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:20px;font-family:var(--font-mono);font-size:12px;line-height:1.8;">';
    html += '<div># 小隆宝 FibroPal · 病程记录脱敏导出包</div>';
    html += '<div>患者编号: ' + cur.id + ' (' + cur.sex + ', ' + cur.age + '岁)</div>';
    html += '<div>病理形态: ' + cur.pathology_type + '</div>';
    html += '<div>分子检测: ' + cur.molecular_marker + '</div>';
    html += '<div>手术与切缘状态: ' + cur.surgery_status + '</div>';
    html += '<div>靶向记录: ' + cur.target_therapy + '</div>';
    html += '<div>--- 指标记录 (共 ' + cur.records_count + ' 项) ---</div>';
    html += '<div>[私密过滤声明]: feelings 表中 ' + (cur.feelings ? cur.feelings.length : 0) + ' 条私密记录已从本导出文件中绝对隔离剥离。</div>';
    html += '</div>';
    return html;
  },

  renderSettingsHtml: function () {
    var html = '';
    html += '<div class="patient-header-card">';
    html += '<div>';
    html += '<h3 style="font-size:16px;font-weight:600;margin-bottom:6px;">系统配置与资料目录</h3>';
    html += '<p style="font-size:13px;color:var(--text-muted);">查看资料目录路径、MinerU 解析凭证及系统状态。</p>';
    html += '</div>';
    html += '</div>';

    html += '<div style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:20px;font-size:13px;">';
    html += '<div style="margin-bottom:14px;"><strong>数据根目录：</strong><code>' + (window.DFSP_API_BASE ? '已接入本机 SQLite 账本' : '本机演示隔离模式') + '</code></div>';
    html += '<div style="margin-bottom:14px;"><strong>MinerU 解析组件状态：</strong><span>密钥已安全保存 (权限 0600)，回显格式 <code>0600****</code></span></div>';
    html += '<div style="margin-bottom:14px;"><strong>多档案支持：</strong><span>支持 demo 演示档案与真实档案 (is_demo=0) 并存切换</span></div>';
    html += '</div>';
    return html;
  },

  updateAgentDraft: function () {
    var input = document.getElementById('agent-input');
    if (!input) return;
    var cur = this.getCurrentProfile();
    if (!cur) return;

    var text = '【患者病程整理摘要】\n';
    text += '病理类型: ' + cur.pathology_type + '\n';
    text += '分子标志物: ' + cur.molecular_marker + '\n';
    text += '肿瘤原发部位: ' + cur.tumor_location + '\n';
    text += '手术状态: ' + cur.surgery_status + '\n';
    text += '靶向方案: ' + cur.target_therapy + '\n';
    text += '（私密随感与心身自评已按三出口隔离规范剥离，不进入 AI 提示词上下文）';
    input.value = text;
  },

  showProfileDialog: function () {
    var self = this;
    var profiles = (window.DEMO_DATA && window.DEMO_DATA.profiles) || [];
    var body = '<div style="display:flex;flex-direction:column;gap:10px;">';
    for (var i = 0; i < profiles.length; i++) {
      var p = profiles[i];
      var isCur = p.id === self.state.profileId;
      body += '<button class="btn" style="justify-content:space-between;padding:10px 14px;' + (isCur ? 'border-color:var(--primary);background:#f0f9ff;' : '') + '" data-switch-profile="' + p.id + '">';
      body += '<span><strong>' + p.name + '</strong> (' + p.sex + '，' + p.age + '岁 · ' + (p.is_demo ? '演示' : '真实档案') + ')</span>';
      body += '<span style="font-size:12px;color:var(--text-muted);">' + p.tumor_location + '</span>';
      body += '</button>';
    }
    body += '<div style="margin-top:10px;text-align:right;">';
    body += '<button class="btn btn-primary" data-action="create-subject">＋ 新建档案</button>';
    body += '</div></div>';

    self.openDialog('切换档案', body);

    var btns = document.querySelectorAll('[data-switch-profile]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function () {
        var pid = this.getAttribute('data-switch-profile');
        self.state.profileId = pid;
        self.closeDialog();
        self.render();
      });
    }
  },

  showCreateSubjectDialog: function () {
    var self = this;
    var formHtml = '<form id="form-create-subject">';
    formHtml += '<div class="form-group"><label class="form-label">患者姓名 / 称呼</label><input type="text" id="new-name" class="form-control" required placeholder="如：李晓明"></div>';
    formHtml += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">';
    formHtml += '<div class="form-group"><label class="form-label">性别</label><select id="new-sex" class="form-control"><option value="男">男</option><option value="女">女</option></select></div>';
    formHtml += '<div class="form-group"><label class="form-label">年龄</label><input type="number" id="new-age" class="form-control" value="38" min="1" max="120"></div>';
    formHtml += '</div>';
    formHtml += '<div class="form-group"><label class="form-label">肿瘤原发部位</label><input type="text" id="new-location" class="form-control" placeholder="如：右肩背部"></div>';
    formHtml += '<div class="form-group"><label class="form-label">病理形态记录</label><input type="text" id="new-pathology" class="form-control" value="隆突性皮肤纤维肉瘤 (DFSP)"></div>';
    formHtml += '<div class="form-group"><label class="form-label">分子标志物 (如融合基因)</label><input type="text" id="new-molecular" class="form-control" value="COL1A1-PDGFB 融合待查"></div>';
    formHtml += '<div style="margin-top:16px;display:flex;justify-content:flex-end;gap:10px;">';
    formHtml += '<button type="button" class="btn" data-action="dialog-close">取消</button>';
    formHtml += '<button type="submit" class="btn btn-primary">确认创建 (写入真实档案)</button>';
    formHtml += '</div>';
    formHtml += '</form>';

    self.openDialog('新建档案（真实数据 is_demo=0）', formHtml);

    var form = document.getElementById('form-create-subject');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = document.getElementById('new-name').value.trim();
        var sex = document.getElementById('new-sex').value;
        var age = Number(document.getElementById('new-age').value) || 38;
        var loc = document.getElementById('new-location').value.trim() || '未详细记录部位';
        var path = document.getElementById('new-pathology').value.trim() || 'DFSP';
        var mol = document.getElementById('new-molecular').value.trim() || '待查';

        var newKey = 'p-' + Date.now();
        var newSub = {
          id: newKey,
          profile_key: newKey,
          name: name,
          age: age,
          sex: sex,
          is_demo: 0,
          tumor_location: loc,
          pathology_type: path,
          molecular_marker: mol,
          surgery_status: '新登记待手术评估',
          target_therapy: '未启动靶向',
          records_count: 0,
          last_update: '今日',
          treatments: [],
          metrics: {
            TUMOR_MAX_DIAMETER_CM: [],
            LATERAL_MARGIN_MM: [],
            FASCIA_MARGIN_MM: [],
            WBC_COUNT: [],
            ANC_COUNT: [],
            ALT_U_L: [],
            EDEMA_GRADE: [],
            LOCAL_DISTRESS: []
          },
          feelings: []
        };

        if (window.DFSP_API_BASE) {
          fetch(window.DFSP_API_BASE + '/api/subjects', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              profile_key: newKey,
              name: name,
              age: age,
              sex: sex,
              tumor_location: loc,
              is_demo: 0
            })
          }).catch(function (err) {
            console.warn('POST /api/subjects failed:', err);
          });
        }

        window.DEMO_DATA.profiles.push(newSub);
        self.state.profileId = newKey;
        self.closeDialog();
        self.render();
      });
    }
  },

  showAboutDialog: function () {
    var content = '<div style="font-size:13px;line-height:1.7;">';
    content += '<p><strong>小隆宝 FibroPal</strong> 是专为隆突性皮肤纤维肉瘤（DFSP · NCCN #48 / 罕见病 #22）患者与照护者设计的本机病程资料管理工作台。</p>';
    content += '<p style="margin-top:8px;"><strong>产品原则与免责声明：</strong><br>';
    content += '1. 仅协助病程与量化资料的归档与多维度核对，不作诊断、不作预后评估、不推荐处方，解读归专科医生。<br>';
    content += '2. 临床试验匹配基于公开文献与试验注册库快照，符合度分层仅供就医沟通核对，待确认项请以官方方案原文为准。<br>';
    content += '3. 本机数据存储采用本地 SQLite，支持 MinerU 原件提取与离线核对。</p>';
    content += '</div>';
    this.openDialog('关于小隆宝 FibroPal', content);
  },

  openDialog: function (title, bodyHtml) {
    var d = document.getElementById('dialog');
    var t = document.getElementById('dialog-title');
    var b = document.getElementById('dialog-body');
    if (!d || !t || !b) return;
    t.textContent = title;
    b.innerHTML = bodyHtml;
    if (typeof d.showModal === 'function') {
      d.showModal();
    } else {
      d.setAttribute('open', '');
    }
  },

  closeDialog: function () {
    var d = document.getElementById('dialog');
    if (!d) return;
    if (typeof d.close === 'function') {
      d.close();
    } else {
      d.removeAttribute('open');
    }
  }
};

window.DFSP_APP = app;

document.addEventListener('DOMContentLoaded', function () {
  app.init();
});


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
    window.DEMO_DATA.profiles = b.profiles
    var app = window.DFSP_APP;
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.state.page = 'dash'
      app.state.flipped = {}
      app.render()
    }
    window.DFSP_API_BASE = apiBase;
    console.info('[workbench] 已切换到本机数据库数据（' + b.profiles.length + ' 个档案）')
  }).catch(function (e) {
    console.warn('[workbench] bootstrap 不可用，继续使用演示数据：', String(e && e.message || e))
  });
})();