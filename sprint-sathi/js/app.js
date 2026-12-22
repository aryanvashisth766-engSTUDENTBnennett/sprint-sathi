/* ============================================================================
   Sprint Sathi — Core Application Engine (JavaScript)
   Priority Ranking • Live Deadline Alerts • Study Roadmaps • High-Salary
   Skills • Business Builder • Focus Timer • PWA Install • API/Local Sync
   ============================================================================ */

(() => {
  'use strict';

  const DATA = window.SPRINT_SATHI_DATA;
  const STORAGE_KEY = 'sprint_sathi_state_v1';

  const VIEW_META = {
    dashboard: { title: 'Command Center', subtitle: 'Your #1 priority, time plan, and deadline radar' },
    planner: { title: 'Priority & Study Planner', subtitle: 'Auto-ranked task queue and daily study time blocks' },
    student: { title: 'Student Career Roadmaps', subtitle: 'What to study step-by-step for the field you want to enter' },
    pro: { title: 'High-Salary Skills', subtitle: 'Close the skill gaps blocking senior roles & top pay' },
    business: { title: 'Business & Industry Builder', subtitle: 'Launch blueprints tailored for students & working pros' },
    alerts: { title: 'Alert Center', subtitle: 'Live pace alerts warning you before deadlines slip' },
    pitch: { title: 'Elevator Pitch & Download', subtitle: 'Share Sprint Sathi, install the app, or grab the code' }
  };

  const defaultState = () => ({
    theme: 'dark',
    mode: 'all',
    activeView: 'dashboard',
    tasks: DATA.createDemoTasks(),
    studentFieldId: 'swe',
    completedTopics: {}, // { 'swe:0:0': true }
    proTrackId: 'eng',
    proLevel: 'Lead',
    proProficiency: {}, // { 'eng:0': 45 }
    bizConfig: { persona: 'both', hours: 'med', budget: 'starter', risk: 'scalable' },
    selectedBizId: 'microsaas',
    bizChecklistDone: {}, // { 'microsaas:0': true }
    soundAlerts: true,
    plannerFilter: 'all',
    plannerSort: 'score',
    plannerSearch: '',
    updatedAt: Date.now()
  });

  let state = loadLocalState();
  let deferredInstallPrompt = null;
  let alertStripDismissed = false;
  let lastAlertedIds = new Set();
  let backendAvailable = false;

  // Focus Sprint Timer state
  let timerSeconds = 25 * 60;
  let timerRunning = false;
  let timerInterval = null;

  // ---------------- Utility Helpers ----------------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
    syncToBackend();
  }

  async function loadFromBackend() {
    if (location.protocol === 'file:') return;
    try {
      const res = await fetch('/api/state', { cache: 'no-store' });
      if (!res.ok) return;
      backendAvailable = true;
      const serverData = await res.json();
      if (serverData && serverData.tasks && (serverData.updatedAt || 0) > (state.updatedAt || 0)) {
        state = { ...defaultState(), ...serverData };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } else {
        await syncToBackend();
      }
      updateSyncLabel('Synced with Python server');
      renderAll();
    } catch {
      backendAvailable = false;
      updateSyncLabel('Saved locally (offline ready)');
    }
  }

  let syncTimeout = null;
  function syncToBackend() {
    if (!backendAvailable) {
      updateSyncLabel('Saved locally');
      return;
    }
    clearTimeout(syncTimeout);
    syncTimeout = setTimeout(async () => {
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(state)
        });
        if (res.ok) updateSyncLabel('Synced with Python server');
      } catch {
        backendAvailable = false;
        updateSyncLabel('Saved locally');
      }
    }, 280);
  }

  function updateSyncLabel(text) {
    const el = $('#syncStatusText');
    if (el) el.textContent = text;
  }

  function toast(message, type = 'info') {
    const stack = $('#toastStack');
    if (!stack) return;
    const node = document.createElement('div');
    node.className = `toast ${type}`;
    node.textContent = message;
    stack.appendChild(node);
    setTimeout(() => node.remove(), 4200);
  }

  function playAlertChime() {
    if (!state.soundAlerts) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    } catch {
      // Ignore autoplay blocks
    }
  }

  function toLocalInputValue(ms) {
    const d = new Date(ms);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatDuration(mins) {
    const m = Math.max(0, Math.round(mins));
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem ? `${h}h ${rem}m` : `${h}h`;
  }

  function formatTimeLeft(ms) {
    const abs = Math.abs(ms);
    const mins = Math.floor(abs / 60000);
    const hrs = Math.floor(mins / 60);
    const days = Math.floor(hrs / 24);
    let label = '';
    if (days >= 1) label = `${days}d ${hrs % 24}h`;
    else if (hrs >= 1) label = `${hrs}h ${mins % 60}m`;
    else label = `${Math.max(1, mins)}m`;
    return ms < 0 ? `${label} overdue` : `${label} left`;
  }

  function formatDeadline(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'No deadline';
    return d.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  // ---------------- Priority & Alert Engine ----------------
  function analyzeTask(task) {
    const now = Date.now();
    const deadlineMs = new Date(task.deadline).getTime();
    const msLeft = deadlineMs - now;
    const minsLeft = msLeft / 60000;
    const duration = Number(task.duration) || 30;
    const impact = Number(task.impact) || 2;

    // Alert classification: checks if user literally can't finish on time
    let status = 'ontrack';
    let statusLabel = 'On Track';
    let alertReason = '';

    if (task.done) {
      status = 'done';
      statusLabel = 'Completed';
    } else if (msLeft < 0) {
      status = 'overdue';
      statusLabel = 'OVERDUE';
      alertReason = `Deadline passed ${formatTimeLeft(msLeft).replace(' overdue', '')} ago. Complete immediately or reschedule.`;
    } else if (minsLeft < duration) {
      status = 'atrisk';
      statusLabel = "CAN'T FINISH ON TIME";
      alertReason = `Only ${formatDuration(minsLeft)} left, but task needs ~${formatDuration(duration)}. Start now or split/extend deadline!`;
    } else if (minsLeft <= 150) {
      status = 'soon';
      statusLabel = 'Due Soon';
      alertReason = `Due in ${formatDuration(minsLeft)}. Block ${formatDuration(duration)} now to stay safe.`;
    }

    // Auto-Priority Score (higher = do FIRST)
    let score = impact * 25;
    if (status === 'overdue') score += 120;
    else if (status === 'atrisk') score += 95;
    else if (status === 'soon') score += 60;
    else if (minsLeft <= 24 * 60) score += 35;
    else if (minsLeft <= 48 * 60) score += 18;

    // Boost shorter critical quick wins slightly
    if (duration <= 30 && impact >= 3) score += 8;

    return {
      ...task,
      msLeft,
      minsLeft,
      status,
      statusLabel,
      alertReason,
      score: Math.round(score)
    };
  }

  function getRankedTasks(includeDone = false) {
    const analyzed = state.tasks.map(analyzeTask);
    const active = analyzed.filter((t) => includeDone || !t.done);
    return active.sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return b.score - a.score;
    });
  }

  function checkLiveAlerts(triggerNotify = false) {
    const ranked = getRankedTasks(false);
    const urgent = ranked.filter((t) => t.status === 'overdue' || t.status === 'atrisk');
    const dueSoon = ranked.filter((t) => t.status === 'soon');

    // Update sidebar badges
    const b1 = $('#navAlertBadge');
    const b2 = $('#navAlertsTabBadge');
    if (b1) {
      b1.textContent = urgent.length;
      b1.classList.toggle('hidden', urgent.length === 0);
    }
    if (b2) {
      b2.textContent = urgent.length + dueSoon.length;
      b2.classList.toggle('hidden', urgent.length + dueSoon.length === 0);
    }

    // Global banner
    const strip = $('#globalAlertStrip');
    const stripText = $('#globalAlertText');
    if (strip && stripText) {
      if (urgent.length > 0 && !alertStripDismissed) {
        const top = urgent[0];
        stripText.textContent = `${urgent.length} Urgent Alert${urgent.length > 1 ? 's' : ''}: "${top.title}" — ${top.statusLabel} (${formatTimeLeft(top.msLeft)} vs ${formatDuration(top.duration)} needed)`;
        strip.classList.remove('hidden');
      } else {
        strip.classList.add('hidden');
      }
    }

    // Optional Desktop Notifications & Sound for newly urgent items
    if (triggerNotify && urgent.length > 0) {
      const newlyUrgent = urgent.filter((t) => !lastAlertedIds.has(t.id));
      if (newlyUrgent.length > 0) {
        newlyUrgent.forEach((t) => lastAlertedIds.add(t.id));
        playAlertChime();
        const first = newlyUrgent[0];
        toast(`⏰ ${first.statusLabel}: ${first.title}`, 'danger');
        if ('Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification(`Sprint Sathi Alert: ${first.statusLabel}`, {
              body: `${first.title} — ${first.alertReason}`,
              icon: 'assets/icon.svg'
            });
          } catch {
            // ignore
          }
        }
      }
    }
  }

  // ---------------- Theme, Navigation & Mode ----------------
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = $('#themeIcon');
    if (icon) icon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  function switchView(viewId) {
    if (!VIEW_META[viewId]) return;
    state.activeView = viewId;
    saveState();

    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewId}`));
    $$('.nav-item').forEach((btn) => btn.classList.toggle('active', btn.dataset.view === viewId));
    $('#pageTitle').textContent = VIEW_META[viewId].title;
    $('#pageSubtitle').textContent = VIEW_META[viewId].subtitle;

    // Close mobile sidebar
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'instant' });
    renderAll();
  }

  function applyMode(mode) {
    state.mode = mode;
    $$('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    saveState();
    renderDashboard();
    if (mode === 'student') switchView('student');
    else if (mode === 'pro') switchView('pro');
    else if (mode === 'business') switchView('business');
    else renderAll();
  }

  // ---------------- Render Functions ----------------
  function renderAll() {
    applyTheme();
    $$('.mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === state.mode));
    checkLiveAlerts(false);
    renderDashboard();
    renderPlanner();
    renderStudentRoadmaps();
    renderProSkills();
    renderBusinessBuilder();
    renderAlertCenter();
  }

  function calcStudentProgress() {
    const field = DATA.studentFields.find((f) => f.id === state.studentFieldId) || DATA.studentFields[0];
    let total = 0;
    let done = 0;
    field.phases.forEach((p, pi) => {
      p.topics.forEach((_, ti) => {
        total++;
        if (state.completedTopics[`${field.id}:${pi}:${ti}`]) done++;
      });
    });
    return { field, total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function calcProReadiness() {
    const track = DATA.proTracks.find((t) => t.id === state.proTrackId) || DATA.proTracks[0];
    const targetMap = { Senior: 70, Lead: 80, Director: 88, Executive: 94 };
    const targetProf = targetMap[state.proLevel] || 80;
    const skills = track.skills.map((s, idx) => {
      const key = `${track.id}:${idx}`;
      const prof = state.proProficiency[key] ?? s.defaultProf;
      const gap = Math.max(0, targetProf - prof);
      return { ...s, key, prof, targetProf, gap };
    });
    const avg = Math.round(skills.reduce((sum, s) => sum + Math.min(100, (s.prof / targetProf) * 100), 0) / skills.length);
    const topGaps = [...skills].sort((a, b) => b.gap - a.gap).slice(0, 3);
    return { track, targetProf, skills, avg, topGaps };
  }

  function calcBizProgress() {
    const biz = DATA.businessIndustries.find((b) => b.id === state.selectedBizId) || DATA.businessIndustries[0];
    const total = biz.steps.length;
    const done = biz.steps.filter((_, i) => state.bizChecklistDone[`${biz.id}:${i}`]).length;
    return { biz, total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function renderDashboard() {
    const ranked = getRankedTasks(false);
    const allAnalyzed = state.tasks.map(analyzeTask);
    const modeFiltered = state.mode === 'all' ? ranked : ranked.filter((t) => t.category === state.mode);
    const topTask = modeFiltered[0] || ranked[0];

    // Hero #1 Priority Card
    const hero = $('#heroPriorityCard');
    if (topTask) {
      const isUrgent = topTask.status === 'overdue' || topTask.status === 'atrisk';
      hero.innerHTML = `
        <div class="hero-left">
          <div class="hero-kicker">
            <span>${isUrgent ? '🚨 URGENT ALERT • #1 PRIORITY' : '🥇 #1 PRIORITY RIGHT NOW'}</span>
            <span>• Score ${topTask.score}</span>
          </div>
          <h2 class="hero-title">${escapeHtml(topTask.title)}</h2>
          <p>${escapeHtml(topTask.notes || 'Complete this first before switching to lower-priority tasks.')}</p>
          <div class="hero-meta">
            <span>⏱ Est: ${formatDuration(topTask.duration)}</span>
            <span>📅 Due: ${formatDeadline(topTask.deadline)}</span>
            <span>🏷 ${escapeHtml(topTask.subject || topTask.category)}</span>
          </div>
        </div>
        <div class="hero-right">
          <div class="hero-countdown">${escapeHtml(formatTimeLeft(topTask.msLeft))}</div>
          <div class="hero-actions">
            <button class="btn btn-light btn-sm" data-action="start-sprint" data-mins="${Math.min(topTask.duration, 45)}">▶ Start Sprint</button>
            <button class="btn btn-transparent btn-sm" data-action="done-task" data-id="${topTask.id}">✓ Mark Done</button>
            <button class="btn btn-transparent btn-sm" data-action="snooze-task" data-id="${topTask.id}">+2h</button>
          </div>
        </div>
      `;
    } else {
      hero.innerHTML = `
        <div class="hero-left">
          <div class="hero-kicker">🎉 ALL CAUGHT UP</div>
          <h2 class="hero-title">Zero pending tasks! Time to level up a skill or business step.</h2>
          <p>Add a new task or pull your next priority topic straight from Student Roadmaps, High-Salary Skills, or Business Builder.</p>
        </div>
        <div class="hero-right">
          <button class="btn btn-light" id="heroEmptyAddBtn">+ Add Priority Task</button>
        </div>
      `;
      $('#heroEmptyAddBtn')?.addEventListener('click', () => openTaskModal());
    }

    // KPI Grid
    const urgentCount = allAnalyzed.filter((t) => !t.done && (t.status === 'overdue' || t.status === 'atrisk')).length;
    const completedCount = allAnalyzed.filter((t) => t.done).length;
    const totalMins = ranked.reduce((s, t) => s + (Number(t.duration) || 0), 0);
    const sp = calcStudentProgress();
    const pr = calcProReadiness();
    const bp = calcBizProgress();

    $('#dashboardKpis').innerHTML = `
      <div class="kpi-card brand">
        <span class="kpi-label">Active Tasks</span>
        <span class="kpi-value">${ranked.length}</span>
        <span class="kpi-sub">${completedCount} completed overall</span>
      </div>
      <div class="kpi-card ${urgentCount > 0 ? 'danger' : 'success'}">
        <span class="kpi-label">At-Risk / Overdue Alerts</span>
        <span class="kpi-value">${urgentCount}</span>
        <span class="kpi-sub">${urgentCount > 0 ? 'Action needed immediately' : 'All deadlines safe'}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Focus Time Planned</span>
        <span class="kpi-value">${formatDuration(totalMins)}</span>
        <span class="kpi-sub">Across your priority queue</span>
      </div>
      <div class="kpi-card success">
        <span class="kpi-label">Growth Readiness</span>
        <span class="kpi-value">${Math.round((sp.pct + pr.avg + bp.pct) / 3)}%</span>
        <span class="kpi-sub">Student • Career • Business avg</span>
      </div>
    `;

    // Compact Schedule
    const sched = $('#dashboardSchedule');
    if (ranked.length === 0) {
      sched.innerHTML = `<div class="empty-state">No tasks scheduled yet. Add one to build your daily time plan.</div>`;
    } else {
      sched.innerHTML = DATA.timeSlots.map((slot) => {
        const items = ranked.filter((t) => t.slot === slot.id);
        if (items.length === 0) return '';
        return `
          <div class="slot-box">
            <div class="slot-head">
              <span>${slot.label}</span>
              <span class="muted small">${slot.window}</span>
            </div>
            ${items.slice(0, 3).map((t) => `
              <div class="slot-item">
                <div class="slot-item-left">
                  <span class="slot-item-title">${escapeHtml(t.title)}</span>
                  <span class="muted small">${formatDuration(t.duration)} • ${formatDeadline(t.deadline)}</span>
                </div>
                <span class="status-chip status-${t.status}">${escapeHtml(t.statusLabel)}</span>
              </div>
            `).join('')}
          </div>
        `;
      }).join('') || `<div class="empty-state">Add tasks with time slots to populate your schedule.</div>`;
    }

    // Compact Alerts
    const alertBox = $('#dashboardAlerts');
    const flagged = ranked.filter((t) => t.status !== 'ontrack').slice(0, 4);
    if (flagged.length === 0) {
      alertBox.innerHTML = `<div class="empty-state">✅ No deadline conflicts detected! You have enough time for all active tasks.</div>`;
    } else {
      alertBox.innerHTML = `<div class="check-list">${flagged.map((t) => `
        <div class="slot-item" style="align-items:flex-start;">
          <div class="slot-item-left" style="white-space:normal;">
            <span style="font-weight:700;">${escapeHtml(t.title)}</span>
            <span class="muted small">${escapeHtml(t.alertReason)}</span>
          </div>
          <span class="status-chip status-${t.status}">${escapeHtml(t.statusLabel)}</span>
        </div>
      `).join('')}</div>`;
    }

    // Track summary cards
    $('#dashStudentSummary').textContent = `${sp.field.name} (${sp.done}/${sp.total} topics done)`;
    $('#dashStudentPct').textContent = `${sp.pct}%`;
    $('#dashStudentBar').style.width = `${sp.pct}%`;

    $('#dashProSummary').textContent = `${pr.track.name} → ${state.proLevel} (${pr.track.roleTargets[state.proLevel]})`;
    $('#dashProPct').textContent = `${pr.avg}%`;
    $('#dashProBar').style.width = `${pr.avg}%`;

    $('#dashBizSummary').textContent = `${bp.biz.name} (${bp.done}/${bp.total} setup steps done)`;
    $('#dashBizPct').textContent = `${bp.pct}%`;
    $('#dashBizBar').style.width = `${bp.pct}%`;
  }

  function renderPlanner() {
    $$('#plannerFilterPills .pill').forEach((p) => p.classList.toggle('active', p.dataset.filter === state.plannerFilter));
    const searchVal = (state.plannerSearch || '').toLowerCase();

    let tasks = state.tasks.map(analyzeTask);
    if (state.plannerFilter === 'done') tasks = tasks.filter((t) => t.done);
    else if (state.plannerFilter === 'risk') tasks = tasks.filter((t) => !t.done && (t.status === 'overdue' || t.status === 'atrisk' || t.status === 'soon'));
    else if (['student', 'pro', 'business'].includes(state.plannerFilter)) tasks = tasks.filter((t) => !t.done && t.category === state.plannerFilter);
    else tasks = tasks.filter((t) => !t.done);

    if (searchVal) {
      tasks = tasks.filter((t) =>
        t.title.toLowerCase().includes(searchVal) ||
        (t.subject || '').toLowerCase().includes(searchVal) ||
        (t.notes || '').toLowerCase().includes(searchVal)
      );
    }

    if (state.plannerSort === 'deadline') tasks.sort((a, b) => a.msLeft - b.msLeft);
    else if (state.plannerSort === 'duration') tasks.sort((a, b) => a.duration - b.duration);
    else tasks.sort((a, b) => b.score - a.score);

    const listEl = $('#taskList');
    if (tasks.length === 0) {
      listEl.innerHTML = `<div class="empty-state">No tasks match this filter. Click "+ New Task" to plan your next priority!</div>`;
    } else {
      listEl.innerHTML = tasks.map((t, idx) => {
        const catClass = t.category === 'student' ? 'student-badge' : t.category === 'pro' ? 'pro-badge' : 'biz-badge';
        const catName = t.category === 'student' ? 'Student' : t.category === 'pro' ? 'Career Skill' : 'Business';
        const stateCls = t.done ? 'is-done' : t.status === 'overdue' ? 'is-overdue' : t.status === 'atrisk' ? 'is-atrisk' : '';
        return `
          <div class="task-item ${stateCls}">
            <div class="task-top">
              <div class="task-rank ${idx === 0 && !t.done ? 'rank-1' : ''}">#${idx + 1}</div>
              <div class="task-main">
                <div class="task-title">${escapeHtml(t.title)}</div>
                ${t.notes ? `<div class="task-notes">${escapeHtml(t.notes)}</div>` : ''}
              </div>
              <span class="status-chip status-${t.status}">${escapeHtml(t.statusLabel)}</span>
            </div>
            <div class="task-meta-row">
              <span class="track-badge ${catClass}">${catName}</span>
              <span>📅 ${formatDeadline(t.deadline)} (${formatTimeLeft(t.msLeft)})</span>
              <span>⏱ ${formatDuration(t.duration)}</span>
              <span>🎯 Score ${t.score}</span>
              ${t.subject ? `<span>🏷 ${escapeHtml(t.subject)}</span>` : ''}
            </div>
            <div class="task-actions">
              ${!t.done ? `<button class="btn btn-sm btn-primary" data-action="done-task" data-id="${t.id}">✓ Done</button>` : `<button class="btn btn-sm btn-outline" data-action="undone-task" data-id="${t.id}">↺ Reopen</button>`}
              ${!t.done ? `<button class="btn btn-sm btn-outline" data-action="start-sprint" data-mins="${Math.min(t.duration, 45)}">▶ Sprint</button>` : ''}
              ${!t.done ? `<button class="btn btn-sm btn-ghost" data-action="snooze-task" data-id="${t.id}">+2h</button>` : ''}
              <button class="btn btn-sm btn-ghost" data-action="edit-task" data-id="${t.id}">Edit</button>
              <button class="btn btn-sm btn-danger" data-action="delete-task" data-id="${t.id}">Delete</button>
            </div>
          </div>
        `;
      }).join('');
    }

    // Time-Blocked Board
    const activeRanked = getRankedTasks(false);
    $('#timeSlotBoard').innerHTML = DATA.timeSlots.map((slot) => {
      const items = activeRanked.filter((t) => t.slot === slot.id);
      const mins = items.reduce((sum, t) => sum + (Number(t.duration) || 0), 0);
      return `
        <div class="slot-box">
          <div class="slot-head">
            <span>${slot.label}</span>
            <span class="pill-xs">${formatDuration(mins)}</span>
          </div>
          <p class="muted small">${slot.window} • ${slot.tip}</p>
          ${items.length === 0 ? `<p class="muted small" style="margin-top:6px;">Open slot — assign a study or skill block.</p>` :
            items.map((t) => `
              <div class="slot-item">
                <div class="slot-item-left">
                  <span class="slot-item-title">${escapeHtml(t.title)}</span>
                  <span class="muted small">${formatDuration(t.duration)} • ${formatTimeLeft(t.msLeft)}</span>
                </div>
                <button class="btn btn-ghost btn-sm" data-action="done-task" data-id="${t.id}" title="Mark complete">✓</button>
              </div>
            `).join('')
          }
        </div>
      `;
    }).join('');
  }

  function renderStudentRoadmaps() {
    const sel = $('#studentFieldSelect');
    if (sel.options.length === 0) {
      sel.innerHTML = DATA.studentFields.map((f) => `<option value="${f.id}">${escapeHtml(f.name)}</option>`).join('');
    }
    sel.value = state.studentFieldId;

    $('#studentFieldCards').innerHTML = DATA.studentFields.map((f) => `
      <button class="field-chip ${f.id === state.studentFieldId ? 'active' : ''}" data-select-field="${f.id}">
        <span class="field-chip-title">${escapeHtml(f.name)}</span>
        <span class="field-chip-sub">${escapeHtml(f.short)}</span>
      </button>
    `).join('');

    const { field, total, done, pct } = calcStudentProgress();
    $('#studentRoadmapContainer').innerHTML = `
      <div class="card">
        <div class="roadmap-header">
          <div>
            <span class="track-badge student-badge">Complete Study Roadmap</span>
            <h2 style="margin-top:8px;">${escapeHtml(field.name)}</h2>
            <p class="muted">${escapeHtml(field.short)}</p>
          </div>
          <div style="min-width:220px;">
            <div class="progress-wrap">
              <div class="progress-meta"><span>Mastery Progress</span><span>${done}/${total} (${pct}%)</span></div>
              <div class="progress-bar"><div class="progress-fill student-fill" style="width:${pct}%"></div></div>
            </div>
          </div>
        </div>
        <div class="meta-grid">
          <div class="meta-box">
            <div class="meta-box-label">Typical Salary Potential</div>
            <div class="meta-box-val">${escapeHtml(field.salary)}</div>
          </div>
          <div class="meta-box">
            <div class="meta-box-label">Recommended Daily Study</div>
            <div class="meta-box-val">${escapeHtml(field.dailyHours)}</div>
          </div>
          <div class="meta-box">
            <div class="meta-box-label">Core Tools</div>
            <div class="meta-box-val">${escapeHtml(field.tools.join(', '))}</div>
          </div>
        </div>
        <div class="tag-row" style="margin-top:12px;">
          ${field.roles.map((r) => `<span class="mini-tag">Role: ${escapeHtml(r)}</span>`).join('')}
        </div>
      </div>

      <div class="phase-grid">
        ${field.phases.map((phase, pi) => `
          <div class="phase-card">
            <div>
              <h3>${escapeHtml(phase.phase)}</h3>
              <p class="muted small">${escapeHtml(phase.focus)}</p>
            </div>
            <div class="check-list">
              ${phase.topics.map((topic, ti) => {
                const key = `${field.id}:${pi}:${ti}`;
                const checked = Boolean(state.completedTopics[key]);
                return `
                  <label class="check-item ${checked ? 'checked' : ''}">
                    <input type="checkbox" data-topic-key="${key}" ${checked ? 'checked' : ''} />
                    <span class="check-item-text">${escapeHtml(topic)}</span>
                    <button type="button" class="btn btn-ghost btn-sm" data-add-study="${escapeHtml(topic)}" data-subject="${escapeHtml(field.name)}" title="Send to Priority Planner">+ Plan</button>
                  </label>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderProSkills() {
    const sel = $('#proTrackSelect');
    if (sel.options.length === 0) {
      sel.innerHTML = DATA.proTracks.map((t) => `<option value="${t.id}">${escapeHtml(t.name)}</option>`).join('');
    }
    sel.value = state.proTrackId;
    $('#proLevelSelect').value = state.proLevel;

    const { track, targetProf, skills, avg, topGaps } = calcProReadiness();

    $('#proReadinessBanner').innerHTML = `
      <div>
        <span class="track-badge pro-badge">${escapeHtml(track.name)} → ${escapeHtml(state.proLevel)}</span>
        <h2 style="margin-top:8px;">Target Comp Range: ${escapeHtml(track.roleTargets[state.proLevel])}</h2>
        <p class="muted" style="margin-top:6px;">
          Top 3 highest-ROI skill gaps to close next:
          <strong>${topGaps.map((g) => escapeHtml(g.name)).join(' • ')}</strong>
        </p>
      </div>
      <div>
        <div class="progress-wrap">
          <div class="progress-meta"><span>Readiness Score (Target ${targetProf}%/skill)</span><span>${avg}%</span></div>
          <div class="progress-bar" style="height:12px;"><div class="progress-fill pro-fill" style="width:${avg}%"></div></div>
        </div>
      </div>
    `;

    $('#proSkillsGrid').innerHTML = skills.map((s) => `
      <div class="skill-card">
        <div class="skill-head">
          <div>
            <h3>${escapeHtml(s.name)}</h3>
            <span class="muted small">Target Level: ${escapeHtml(s.level)}+ • Gap: ${s.gap === 0 ? 'Ready!' : `${s.gap} pts`}</span>
          </div>
          <span class="salary-pill">Salary ${escapeHtml(s.impact)}</span>
        </div>
        <p class="muted small">${escapeHtml(s.why)}</p>
        <div class="slider-row">
          <span>Your level</span>
          <input type="range" min="0" max="100" step="5" value="${s.prof}" data-skill-key="${s.key}" aria-label="Proficiency for ${escapeHtml(s.name)}" />
          <strong>${s.prof}%</strong>
        </div>
        <div class="meta-box">
          <div class="meta-box-label">Concrete Action Step</div>
          <div class="small" style="margin-top:2px;">${escapeHtml(s.action)}</div>
        </div>
        <div>
          <button class="btn btn-outline btn-sm" data-add-pro="${escapeHtml(s.name)}" data-note="${escapeHtml(s.action)}">+ Schedule Skill Sprint</button>
        </div>
      </div>
    `).join('');
  }

  function renderBusinessBuilder() {
    $('#bizPersona').value = state.bizConfig.persona;
    $('#bizHours').value = state.bizConfig.hours;
    $('#bizBudget').value = state.bizConfig.budget;
    $('#bizRisk').value = state.bizConfig.risk;

    // Personalized recommendation logic
    const { persona, hours, budget, risk } = state.bizConfig;
    let recId = 'microsaas';
    if (budget === 'boot' && risk === 'cashflow') recId = 'agency';
    else if (budget === 'boot' && hours === 'low') recId = 'edtech';
    else if (risk === 'cashflow' && persona === 'pro') recId = 'agency';
    else if (budget === 'growth' && risk !== 'venture') recId = 'd2c';
    else if (hours === 'low' && persona === 'pro') recId = 'b2bdata';
    else if (budget !== 'boot' && risk === 'cashflow') recId = 'localtech';

    const recBiz = DATA.businessIndustries.find((b) => b.id === recId) || DATA.businessIndustries[0];
    const hourText = hours === 'low' ? '5–8 hrs/wk (1 hr weekday + 2 hrs weekend)' : hours === 'med' ? '10–15 hrs/wk (90m evening sprint + Sat block)' : '20+ hrs/wk (daily deep build + outreach)';
    const splitText = persona === 'student'
      ? 'Keep 60% time on core exams/skills, 40% on your venture MVP & first customers.'
      : persona === 'pro'
      ? 'Protect your day-job income while building nights/weekends; replace salary only after 6 months runway.'
      : 'Pair your freshest domain skill directly with a paid service or micro-product offer.';

    $('#customBizRecommendation').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
        <div>
          <span class="track-badge biz-badge">Best Match For Your Profile</span>
          <h3 style="margin-top:6px;">${recBiz.emoji} ${escapeHtml(recBiz.name)}</h3>
          <p class="muted small" style="margin-top:4px;"><strong>Weekly Time Plan:</strong> ${hourText} — ${splitText}</p>
          <p class="muted small" style="margin-top:3px;"><strong>Core Stack to Set Up First:</strong> ${escapeHtml(recBiz.tools.join(' • '))}</p>
        </div>
        <button class="btn btn-primary btn-sm" data-select-biz="${recBiz.id}">Open This Blueprint</button>
      </div>
    `;

    // Industry Cards
    $('#bizIndustriesGrid').innerHTML = DATA.businessIndustries.map((b) => `
      <button class="industry-card ${b.id === state.selectedBizId ? 'active' : ''}" data-select-biz="${b.id}">
        <div style="font-size:1.5rem;">${b.emoji}</div>
        <h3>${escapeHtml(b.name)}</h3>
        <p class="muted small">${escapeHtml(b.bestFor)}</p>
        <div class="tag-row">
          <span class="mini-tag">Capital: ${escapeHtml(b.capital)}</span>
          <span class="mini-tag">${escapeHtml(b.margin)}</span>
        </div>
      </button>
    `).join('');

    // Selected Industry Blueprint
    const { biz, total, done, pct } = calcBizProgress();
    $('#bizDetailContainer').innerHTML = `
      <div class="card">
        <div class="roadmap-header">
          <div>
            <span class="track-badge biz-badge">90-Day Setup Blueprint</span>
            <h2 style="margin-top:8px;">${biz.emoji} ${escapeHtml(biz.name)}</h2>
            <p class="muted" style="margin-top:4px;">${escapeHtml(biz.why)}</p>
          </div>
          <div style="min-width:220px;">
            <div class="progress-wrap">
              <div class="progress-meta"><span>Launch Progress</span><span>${done}/${total} (${pct}%)</span></div>
              <div class="progress-bar"><div class="progress-fill biz-fill" style="width:${pct}%"></div></div>
            </div>
          </div>
        </div>
        <div class="meta-grid">
          <div class="meta-box">
            <div class="meta-box-label">Startup Capital</div>
            <div class="meta-box-val">${escapeHtml(biz.capital)}</div>
          </div>
          <div class="meta-box">
            <div class="meta-box-label">Time Needed</div>
            <div class="meta-box-val">${escapeHtml(biz.time)}</div>
          </div>
          <div class="meta-box">
            <div class="meta-box-label">Revenue Model</div>
            <div class="meta-box-val">${escapeHtml(biz.revenue)}</div>
          </div>
        </div>
        <div class="tag-row" style="margin:12px 0;">
          ${biz.skills.map((sk) => `<span class="mini-tag">Skill: ${escapeHtml(sk)}</span>`).join('')}
        </div>
        <h3 style="margin:14px 0 8px;">Step-by-Step Setup Checklist</h3>
        <div class="check-list">
          ${biz.steps.map((step, i) => {
            const key = `${biz.id}:${i}`;
            const checked = Boolean(state.bizChecklistDone[key]);
            return `
              <label class="check-item ${checked ? 'checked' : ''}">
                <input type="checkbox" data-biz-key="${key}" ${checked ? 'checked' : ''} />
                <span class="check-item-text"><strong>Step ${i + 1}:</strong> ${escapeHtml(step)}</span>
                <button type="button" class="btn btn-ghost btn-sm" data-add-biz="${escapeHtml(step)}" data-bizname="${escapeHtml(biz.name)}">+ Plan</button>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderAlertCenter() {
    $('#soundAlertToggle').checked = Boolean(state.soundAlerts);
    const ranked = getRankedTasks(false);
    const alerts = ranked.filter((t) => t.status === 'overdue' || t.status === 'atrisk' || t.status === 'soon');
    const container = $('#alertCenterList');

    if (alerts.length === 0) {
      container.innerHTML = `
        <div class="alert-card severity-ok">
          <div>
            <h3>✅ You're on pace for every single deadline!</h3>
            <p class="muted small">Sprint Sathi monitors your task queue continuously and will warn you immediately if time left drops below estimated duration.</p>
          </div>
          <button class="btn btn-outline btn-sm" data-goto="planner">Open Planner</button>
        </div>
      `;
      return;
    }

    container.innerHTML = alerts.map((t) => `
      <div class="alert-card ${t.status === 'overdue' ? 'severity-overdue' : ''}">
        <div style="flex:1;min-width:240px;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="status-chip status-${t.status}">${escapeHtml(t.statusLabel)}</span>
            <strong>${escapeHtml(t.title)}</strong>
          </div>
          <p class="muted small">${escapeHtml(t.alertReason)}</p>
          <p class="muted small" style="margin-top:3px;">Due: ${formatDeadline(t.deadline)} • Est: ${formatDuration(t.duration)} • Priority Score: ${t.score}</p>
        </div>
        <div class="task-actions">
          <button class="btn btn-primary btn-sm" data-action="start-sprint" data-mins="${Math.min(t.duration, 30)}">▶ Start Now</button>
          <button class="btn btn-outline btn-sm" data-action="snooze-task" data-id="${t.id}">Reschedule +2h</button>
          <button class="btn btn-ghost btn-sm" data-action="done-task" data-id="${t.id}">✓ Mark Done</button>
        </div>
      </div>
    `).join('');
  }

  // ---------------- Task Modal ----------------
  function openTaskModal(task = null, prefill = null) {
    const modal = $('#taskModal');
    $('#taskForm').reset();
    if (task) {
      $('#taskModalTitle').textContent = 'Edit Task';
      $('#taskIdInput').value = task.id;
      $('#taskTitleInput').value = task.title;
      $('#taskCategoryInput').value = task.category;
      $('#taskImpactInput').value = String(task.impact);
      $('#taskDeadlineInput').value = task.deadline;
      $('#taskDurationInput').value = task.duration;
      $('#taskSlotInput').value = task.slot;
      $('#taskSubjectInput').value = task.subject || '';
      $('#taskNotesInput').value = task.notes || '';
    } else {
      $('#taskModalTitle').textContent = 'Add Prioritized Task';
      $('#taskIdInput').value = '';
      $('#taskDeadlineInput').value = toLocalInputValue(Date.now() + 4 * 60 * 60 * 1000);
      $('#taskDurationInput').value = 45;
      if (prefill) {
        if (prefill.title) $('#taskTitleInput').value = prefill.title;
        if (prefill.category) $('#taskCategoryInput').value = prefill.category;
        if (prefill.subject) $('#taskSubjectInput').value = prefill.subject;
        if (prefill.notes) $('#taskNotesInput').value = prefill.notes;
      }
    }
    modal.classList.remove('hidden');
    $('#taskTitleInput').focus();
  }

  function closeTaskModal() {
    $('#taskModal').classList.add('hidden');
  }

  function quickAddTask(title, category, subject, notes = '', duration = 45, hoursAhead = 8) {
    const task = {
      id: `t-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      title: title.slice(0, 120),
      category,
      impact: 3,
      deadline: toLocalInputValue(Date.now() + hoursAhead * 60 * 60 * 1000),
      duration,
      slot: category === 'student' ? 'morning' : category === 'pro' ? 'afternoon' : 'evening',
      subject,
      notes,
      done: false,
      createdAt: Date.now()
    };
    state.tasks.unshift(task);
    saveState();
    renderAll();
    toast(`Added to Priority Planner: ${task.title}`, 'success');
  }

  // ---------------- Focus Timer ----------------
  function renderTimer() {
    const m = Math.floor(timerSeconds / 60);
    const s = timerSeconds % 60;
    $('#sidebarTimerDisplay').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    $('#sidebarTimerToggle').textContent = timerRunning ? 'Pause' : 'Start';
  }

  function toggleTimer(forceStartMins = null) {
    if (forceStartMins !== null) {
      clearInterval(timerInterval);
      timerSeconds = Math.max(5, Number(forceStartMins)) * 60;
      $('#sidebarTimerMode').textContent = `${Math.max(5, Number(forceStartMins))}m`;
      timerRunning = false;
    }
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          renderTimer();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          renderTimer();
          playAlertChime();
          toast('🎉 Focus Sprint Complete! Mark your task done or take a 5-min break.', 'success');
        }
      }, 1000);
    }
    renderTimer();
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    timerSeconds = 25 * 60;
    $('#sidebarTimerMode').textContent = '25m';
    renderTimer();
  }

  // ---------------- Event Wiring ----------------
  function bindEvents() {
    // Sidebar nav
    $$('.nav-item').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));

    // Mode switcher
    $$('.mode-btn').forEach((btn) => btn.addEventListener('click', () => applyMode(btn.dataset.mode)));

    // Mobile drawer
    $('#openSidebarBtn').addEventListener('click', () => {
      $('#sidebar').classList.add('open');
      $('#sidebarBackdrop').classList.add('open');
    });
    const closeDrawer = () => {
      $('#sidebar').classList.remove('open');
      $('#sidebarBackdrop').classList.remove('open');
    };
    $('#closeSidebarBtn').addEventListener('click', closeDrawer);
    $('#sidebarBackdrop').addEventListener('click', closeDrawer);

    // Topbar actions
    $('#themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    $('#quickAddTaskBtn').addEventListener('click', () => openTaskModal());
    $('#plannerAddBtn').addEventListener('click', () => openTaskModal());

    $('#notifToggleBtn').addEventListener('click', async () => {
      if (!('Notification' in window)) {
        toast('Browser notifications are not supported on this device; in-app alerts remain active.', 'warn');
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        $('#notifIcon').textContent = '🔔';
        $('#notifLabel').textContent = 'Alerts On';
        playAlertChime();
        toast('Desktop & sound deadline alerts enabled!', 'success');
      } else {
        toast('Permission denied — Sprint Sathi will still show live in-app alerts.', 'warn');
      }
    });

    // Global alert strip buttons
    $('#viewAlertsStripBtn').addEventListener('click', () => switchView('alerts'));
    $('#dismissAlertStripBtn').addEventListener('click', () => {
      alertStripDismissed = true;
      $('#globalAlertStrip').classList.add('hidden');
    });

    // Timer
    $('#sidebarTimerToggle').addEventListener('click', () => toggleTimer());
    $('#sidebarTimerReset').addEventListener('click', resetTimer);

    // Planner filters
    $$('#plannerFilterPills .pill').forEach((p) =>
      p.addEventListener('click', () => {
        state.plannerFilter = p.dataset.filter;
        saveState();
        renderPlanner();
      })
    );
    $('#plannerSearch').addEventListener('input', (e) => {
      state.plannerSearch = e.target.value;
      renderPlanner();
    });
    $('#plannerSort').addEventListener('change', (e) => {
      state.plannerSort = e.target.value;
      saveState();
      renderPlanner();
    });

    // Student & Pro selects
    $('#studentFieldSelect').addEventListener('change', (e) => {
      state.studentFieldId = e.target.value;
      saveState();
      renderStudentRoadmaps();
      renderDashboard();
    });
    $('#proTrackSelect').addEventListener('change', (e) => {
      state.proTrackId = e.target.value;
      saveState();
      renderProSkills();
      renderDashboard();
    });
    $('#proLevelSelect').addEventListener('change', (e) => {
      state.proLevel = e.target.value;
      saveState();
      renderProSkills();
      renderDashboard();
    });

    // Business configurator
    ['bizPersona', 'bizHours', 'bizBudget', 'bizRisk'].forEach((id) => {
      $(`#${id}`).addEventListener('change', () => {
        state.bizConfig = {
          persona: $('#bizPersona').value,
          hours: $('#bizHours').value,
          budget: $('#bizBudget').value,
          risk: $('#bizRisk').value
        };
        saveState();
        renderBusinessBuilder();
      });
    });

    // Alert center
    $('#soundAlertToggle').addEventListener('change', (e) => {
      state.soundAlerts = e.target.checked;
      saveState();
    });
    $('#testAlertBtn').addEventListener('click', () => {
      playAlertChime();
      toast('🚨 Sample Alert: "Revise Graphs & Solve 3 Problems" — only 45m left for a 75m task!', 'danger');
    });

    // Task modal submit
    $('#closeTaskModalBtn').addEventListener('click', closeTaskModal);
    $('#cancelTaskModalBtn').addEventListener('click', closeTaskModal);
    $('#taskModal').addEventListener('click', (e) => {
      if (e.target === $('#taskModal')) closeTaskModal();
    });
    $('#taskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = $('#taskIdInput').value;
      const payload = {
        title: $('#taskTitleInput').value.trim(),
        category: $('#taskCategoryInput').value,
        impact: Number($('#taskImpactInput').value),
        deadline: $('#taskDeadlineInput').value,
        duration: Number($('#taskDurationInput').value) || 30,
        slot: $('#taskSlotInput').value,
        subject: $('#taskSubjectInput').value.trim(),
        notes: $('#taskNotesInput').value.trim()
      };
      if (id) {
        const idx = state.tasks.findIndex((t) => t.id === id);
        if (idx >= 0) state.tasks[idx] = { ...state.tasks[idx], ...payload };
        lastAlertedIds.delete(id);
        toast('Task updated!', 'success');
      } else {
        state.tasks.unshift({ id: `t-${Date.now()}`, ...payload, done: false, createdAt: Date.now() });
        toast('Task added & auto-prioritized!', 'success');
      }
      alertStripDismissed = false;
      closeTaskModal();
      saveState();
      renderAll();
    });

    // Pitch copy
    $('#copyPitchBtn').addEventListener('click', async () => {
      const pitch = `Sprint Sathi is the single operating system that takes you from missed deadlines to high-income careers and launch-ready businesses. Students get clear study schedules, auto-prioritized #1 tasks, full career roadmaps, and real-time "can't finish on time" alerts. Working professionals get a high-ROI skill tracker mapped to senior roles and higher salaries. And both get tailored business & industry setup blueprints based on their hours and capital. Installable offline as an app and runnable anywhere.`;
      try {
        await navigator.clipboard.writeText(pitch);
        toast('Elevator pitch copied to clipboard!', 'success');
      } catch {
        toast('Copy blocked by browser — select the pitch text above manually.', 'warn');
      }
    });

    // Data backup / restore
    $('#exportDataBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sprint-sathi-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('Backup exported!', 'success');
    });

    $('#importDataInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          state = { ...defaultState(), ...imported };
          saveState();
          renderAll();
          toast('Backup restored successfully!', 'success');
        } catch {
          toast('Invalid JSON backup file.', 'danger');
        }
      };
      reader.readAsText(file);
    });

    $('#resetDemoBtn').addEventListener('click', () => {
      if (!confirm('Reset Sprint Sathi back to sample demo tasks and progress?')) return;
      state = defaultState();
      lastAlertedIds.clear();
      alertStripDismissed = false;
      saveState();
      renderAll();
      toast('Demo data restored.', 'info');
    });

    // Global delegated clicks
    document.body.addEventListener('click', (e) => {
      const goto = e.target.closest('[data-goto]');
      if (goto) {
        switchView(goto.dataset.goto);
        return;
      }

      const fieldBtn = e.target.closest('[data-select-field]');
      if (fieldBtn) {
        state.studentFieldId = fieldBtn.dataset.selectField;
        saveState();
        renderStudentRoadmaps();
        renderDashboard();
        return;
      }

      const bizBtn = e.target.closest('[data-select-biz]');
      if (bizBtn) {
        state.selectedBizId = bizBtn.dataset.selectBiz;
        saveState();
        renderBusinessBuilder();
        renderDashboard();
        return;
      }

      const addStudy = e.target.closest('[data-add-study]');
      if (addStudy) {
        e.preventDefault();
        quickAddTask(addStudy.dataset.addStudy, 'student', addStudy.dataset.subject, 'Pulled from Student Career Roadmap', 60, 12);
        return;
      }

      const addPro = e.target.closest('[data-add-pro]');
      if (addPro) {
        quickAddTask(`Skill Sprint: ${addPro.dataset.addPro}`, 'pro', 'High-Salary Skill', addPro.dataset.note, 60, 16);
        return;
      }

      const addBiz = e.target.closest('[data-add-biz]');
      if (addBiz) {
        e.preventDefault();
        quickAddTask(addBiz.dataset.addBiz, 'business', addBiz.dataset.bizname, 'Business setup action step', 45, 20);
        return;
      }

      const act = e.target.closest('[data-action]');
      if (!act) return;
      const action = act.dataset.action;
      const id = act.dataset.id;

      if (action === 'done-task' && id) {
        const t = state.tasks.find((x) => x.id === id);
        if (t) {
          t.done = true;
          saveState();
          renderAll();
          toast(`Completed: ${t.title} 🎉`, 'success');
        }
      } else if (action === 'undone-task' && id) {
        const t = state.tasks.find((x) => x.id === id);
        if (t) {
          t.done = false;
          saveState();
          renderAll();
        }
      } else if (action === 'delete-task' && id) {
        state.tasks = state.tasks.filter((x) => x.id !== id);
        saveState();
        renderAll();
        toast('Task deleted.', 'info');
      } else if (action === 'edit-task' && id) {
        const t = state.tasks.find((x) => x.id === id);
        if (t) openTaskModal(t);
      } else if (action === 'snooze-task' && id) {
        const t = state.tasks.find((x) => x.id === id);
        if (t) {
          const base = Math.max(Date.now(), new Date(t.deadline).getTime());
          t.deadline = toLocalInputValue(base + 2 * 60 * 60 * 1000);
          lastAlertedIds.delete(id);
          saveState();
          renderAll();
          toast(`Rescheduled +2h: ${t.title}`, 'warn');
        }
      } else if (action === 'start-sprint') {
        toggleTimer(Number(act.dataset.mins) || 25);
        toast('Focus Sprint started! Stay locked in.', 'info');
      }
    });

    // Delegated checkbox & slider changes
    document.body.addEventListener('change', (e) => {
      if (e.target.dataset.topicKey) {
        state.completedTopics[e.target.dataset.topicKey] = e.target.checked;
        saveState();
        renderStudentRoadmaps();
        renderDashboard();
      } else if (e.target.dataset.bizKey) {
        state.bizChecklistDone[e.target.dataset.bizKey] = e.target.checked;
        saveState();
        renderBusinessBuilder();
        renderDashboard();
      }
    });

    document.body.addEventListener('input', (e) => {
      if (e.target.dataset.skillKey) {
        state.proProficiency[e.target.dataset.skillKey] = Number(e.target.value);
        saveState();
        renderProSkills();
        renderDashboard();
      }
    });

    // PWA Install Prompt
    const installBtn1 = $('#installAppBtn');
    const installBtn2 = $('#installAppBtn2');
    const triggerInstall = async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          toast('Sprint Sathi installed! Launch it from your home screen or desktop.', 'success');
          installBtn1.classList.add('hidden');
        }
        deferredInstallPrompt = null;
      } else {
        toast('To install: click your browser menu (⋮ or Share) → "Install app" / "Add to Home Screen".', 'info');
      }
    };
    installBtn1.addEventListener('click', triggerInstall);
    installBtn2.addEventListener('click', triggerInstall);

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      installBtn1.classList.remove('hidden');
    });
  }

  // ---------------- Init ----------------
  function init() {
    applyTheme();
    bindEvents();
    renderTimer();
    switchView(state.activeView || 'dashboard');
    checkLiveAlerts(true);
    loadFromBackend();

    // Check deadline alerts continuously every 15 seconds
    setInterval(() => {
      checkLiveAlerts(true);
      if (state.activeView === 'dashboard') renderDashboard();
      else if (state.activeView === 'alerts') renderAlertCenter();
    }, 15000);

    // Register Service Worker for downloadable offline PWA
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent ignore when running via unsupported origin
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
