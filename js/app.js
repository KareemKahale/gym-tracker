/* Application Layer: State, Domain Logic (Double Progression & US Navy), Rest Timer, Charts, Bottom Sheets, and DOM Rendering */
(function () {
  'use strict';

  const Data = window.GymData;

  /* ─────────────────────────── SVG Icons (Lucide style) ─────────────────────────── */
  const ICONS = {
    check: '<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>',
    plus: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>',
    minus: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>',
    arrowUpRight: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>',
    shield: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>',
    edit: '<svg class="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"></path></svg>',
    trash: '<svg class="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>',
    play: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>',
    pause: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>',
    chevronLeft: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>',
    arrowUp: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"></path></svg>',
    arrowDown: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>',
    download: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>',
    upload: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" x2="12" y1="3" y2="15"></line></svg>',
    rotateCcw: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>',
    sliders: '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="4" y1="21" y2="14"></line><line x1="4" x2="4" y1="10" y2="3"></line><line x1="12" x2="12" y1="21" y2="12"></line><line x1="12" x2="12" y1="8" y2="3"></line><line x1="20" x2="20" y1="21" y2="16"></line><line x1="20" x2="20" y1="12" y2="3"></line><line x1="2" x2="6" y1="14" y2="14"></line><line x1="10" x2="14" y1="8" y2="8"></line><line x1="18" x2="22" y1="16" y2="16"></line></svg>',
    clock: '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    historyEmpty: '<svg class="icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>',
    link: '<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>'
  };

  /* ─────────────────────────── App State ─────────────────────────── */
  let state = Data.loadState();
  let draft = Data.loadDraft();
  let activeTab = 'today';
  let progressSubTab = 'measurements'; // 'measurements' | 'weights'
  let progressMetric = 'weightKg';     // 'weightKg' | 'waistCm' | 'bodyFatPct' | 'chestCm'
  let selectedExerciseId = 'incline-db-press';
  let lastSessionUndo = null;

  // Floating Rest Timer state
  let restTimer = {
    active: false,
    remainingSec: 0,
    totalSec: 90,
    endAtMs: 0,
    intervalId: null
  };

  // Inline Plank / Duration set timer state
  let plankTimer = {
    key: null,
    remainingSec: 0,
    endAtMs: 0,
    intervalId: null
  };

  // Active workout elapsed clock
  let sessionClockInterval = null;

  // DOM refs
  const appMain = document.getElementById('appMain');
  const navButtons = Array.from(document.querySelectorAll('.nav-item'));
  const restTimerBar = document.getElementById('restTimerBar');
  const restTimerDisplay = document.getElementById('restTimerDisplay');
  const restTimerProgress = document.getElementById('restTimerProgress');
  const restAdd15Btn = document.getElementById('restAdd15Btn');
  const restSkipBtn = document.getElementById('restSkipBtn');
  const toastHost = document.getElementById('toastHost');
  const sheetOverlay = document.getElementById('sheetOverlay');
  const sheetTitle = document.getElementById('sheetTitle');
  const sheetBody = document.getElementById('sheetBody');
  const sheetCloseBtn = document.getElementById('sheetCloseBtn');
  const importFileInput = document.getElementById('importFileInput');

  let sheetOnClose = null;

  /* ─────────────────────────── Utilities ─────────────────────────── */
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function slugifyId(text) {
    const clean = String(text || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    return clean ? `${clean}-${Math.random().toString(36).slice(2, 5)}` : uid('ex');
  }

  function formatNumber(n, maxDecimals = 2) {
    if (!isFinite(n)) return '—';
    const factor = Math.pow(10, maxDecimals);
    const rounded = Math.round(n * factor) / factor;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  }

  function formatDurationMMSS(totalSec) {
    const sec = Math.max(0, Math.ceil(totalSec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function formatArabicDate(isoDate) {
    if (!isoDate) return '—';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
    } catch (_e) {
      return isoDate;
    }
  }

  function formatArabicShortDate(isoDate) {
    if (!isoDate) return '';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' }).format(d);
    } catch (_e) {
      return isoDate.slice(5);
    }
  }

  function formatArabicMonthYear(isoDate) {
    const parts = (isoDate || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return 'أخرى';
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { month: 'long', year: 'numeric' }).format(d);
    } catch (_e) {
      return `${parts[0]}-${String(parts[1]).padStart(2, '0')}`;
    }
  }

  function getLoadModeLabel(loadMode) {
    switch (loadMode) {
      case 'per_hand': return 'لكل يد';
      case 'per_side': return 'لكل جهة';
      case 'total': return 'وزن إجمالي';
      case 'bodyweight': return 'وزن الجسم';
      default: return '';
    }
  }

  function getTargetRangeText(ex) {
    if (!ex) return '';
    if (ex.trackingType === 'cardio') {
      return `${ex.defaultDurationMin} د • ميل ${ex.defaultIncline} • سرعة ${ex.defaultSpeedKmh}`;
    }
    if (ex.trackingType === 'duration') {
      const range = ex.durationSecMin === ex.durationSecMax
        ? `${ex.durationSecMax} ث`
        : `${ex.durationSecMin}-${ex.durationSecMax} ث`;
      return `${ex.defaultSets}×${range}`;
    }
    const reps = ex.repMin === ex.repMax ? `${ex.repMax}` : `${ex.repMin}-${ex.repMax}`;
    return `${ex.defaultSets}×${reps}`;
  }

  function persistState() {
    const result = Data.saveState(state);
    if (!result.ok) {
      showToast('تعذّر الحفظ محلياً: تحقق من مساحة التخزين.', { type: 'danger' });
    }
    return result.ok;
  }

  function persistDraft() {
    Data.saveDraft(draft);
  }

  function playGentleChime() {
    if (state.settings && state.settings.soundEnabled === false) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
      setTimeout(() => {
        if (ctx.close) ctx.close().catch(() => {});
      }, 450);
    } catch (_e) {
      // Ignore audio errors on restricted environments
    }
    try {
      if (navigator.vibrate) navigator.vibrate([120, 80, 120]);
    } catch (_e) {
      // Ignore vibration errors
    }
  }

  /* ─────────────────────────── Toast & Bottom Sheet ─────────────────────────── */
  function showToast(message, options = {}) {
    const { type = 'default', actionLabel = null, onAction = null, duration = 3600 } = options;
    const el = document.createElement('div');
    el.className = `toast ${type === 'success' ? 'toast-success' : type === 'danger' ? 'toast-danger' : ''}`;
    el.setAttribute('role', 'status');

    const msgSpan = document.createElement('span');
    msgSpan.textContent = message;
    el.appendChild(msgSpan);

    if (actionLabel && typeof onAction === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-action';
      btn.textContent = actionLabel;
      btn.addEventListener('click', () => {
        onAction();
        el.remove();
      });
      el.appendChild(btn);
    }

    toastHost.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, duration);
  }

  function openSheet({ title, html, onMount, onClose }) {
    sheetTitle.textContent = title;
    sheetBody.innerHTML = html;
    sheetOnClose = typeof onClose === 'function' ? onClose : null;
    sheetOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    if (typeof onMount === 'function') onMount(sheetBody);
    const firstInput = sheetBody.querySelector('input, select, textarea, button');
    if (firstInput && firstInput.tagName !== 'BUTTON') {
      setTimeout(() => firstInput.focus({ preventScroll: true }), 120);
    }
  }

  function closeSheet() {
    if (sheetOverlay.hidden) return;
    sheetOverlay.hidden = true;
    sheetBody.innerHTML = '';
    document.body.style.overflow = '';
    const cb = sheetOnClose;
    sheetOnClose = null;
    if (cb) cb();
  }

  sheetCloseBtn.addEventListener('click', closeSheet);
  sheetOverlay.addEventListener('click', (e) => {
    if (e.target === sheetOverlay) closeSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheetOverlay.hidden) closeSheet();
  });

  /* ─────────────────────────── Rest Timer ─────────────────────────── */
  function startRestTimer(seconds) {
    const dur = Math.max(15, Number(seconds) || 60);
    if (restTimer.intervalId) clearInterval(restTimer.intervalId);
    restTimer.active = true;
    restTimer.totalSec = dur;
    restTimer.remainingSec = dur;
    restTimer.endAtMs = Date.now() + dur * 1000;
    restTimerBar.hidden = false;
    updateRestTimerUI();
    restTimer.intervalId = setInterval(tickRestTimer, 250);
  }

  function tickRestTimer() {
    if (!restTimer.active) return;
    const rem = Math.max(0, (restTimer.endAtMs - Date.now()) / 1000);
    restTimer.remainingSec = rem;
    updateRestTimerUI();
    if (rem <= 0) {
      stopRestTimer();
      playGentleChime();
      showToast('انتهت الراحة — جاهز للجولة التالية', { type: 'success', duration: 3000 });
    }
  }

  function updateRestTimerUI() {
    restTimerDisplay.textContent = formatDurationMMSS(restTimer.remainingSec);
    const ratio = restTimer.totalSec > 0 ? Math.min(1, Math.max(0, restTimer.remainingSec / restTimer.totalSec)) : 0;
    restTimerProgress.style.transform = `scaleX(${ratio})`;
  }

  function addRestTime(deltaSec) {
    if (!restTimer.active) return;
    restTimer.endAtMs += deltaSec * 1000;
    restTimer.totalSec = Math.max(restTimer.totalSec, Math.ceil((restTimer.endAtMs - Date.now()) / 1000));
    restTimer.remainingSec = Math.max(0, (restTimer.endAtMs - Date.now()) / 1000);
    updateRestTimerUI();
  }

  function stopRestTimer() {
    if (restTimer.intervalId) clearInterval(restTimer.intervalId);
    restTimer.intervalId = null;
    restTimer.active = false;
    restTimer.remainingSec = 0;
    restTimerBar.hidden = true;
  }

  restAdd15Btn.addEventListener('click', () => addRestTime(15));
  restSkipBtn.addEventListener('click', stopRestTimer);

  /* ─────────────────────────── Inline Duration Timer (Plank) ─────────────────────────── */
  function stopPlankTimer() {
    if (plankTimer.intervalId) clearInterval(plankTimer.intervalId);
    plankTimer.intervalId = null;
    plankTimer.key = null;
    plankTimer.remainingSec = 0;
  }

  function togglePlankTimer(exerciseId, setIndex, targetSec) {
    const key = `${exerciseId}:${setIndex}`;
    if (plankTimer.key === key) {
      stopPlankTimer();
      renderToday();
      return;
    }
    stopPlankTimer();
    plankTimer.key = key;
    plankTimer.remainingSec = targetSec;
    plankTimer.endAtMs = Date.now() + targetSec * 1000;
    renderToday();
    plankTimer.intervalId = setInterval(() => {
      const rem = Math.max(0, (plankTimer.endAtMs - Date.now()) / 1000);
      plankTimer.remainingSec = rem;
      const btnEl = appMain.querySelector(`[data-plank-timer="${key}"]`);
      if (btnEl) {
        const labelEl = btnEl.querySelector('.plank-timer-text');
        if (labelEl) labelEl.textContent = formatDurationMMSS(rem);
      }
      if (rem <= 0) {
        stopPlankTimer();
        const entry = draft && draft.entries[exerciseId];
        if (entry && entry.sets[setIndex]) {
          entry.sets[setIndex].durationSec = targetSec;
          entry.sets[setIndex].completed = true;
          persistDraft();
          startRestTimer(state.exercises[exerciseId].restSeconds || 60);
        }
        playGentleChime();
        showToast('تم إتمام جولة البلانك', { type: 'success' });
        renderToday();
      }
    }, 250);
  }

  /* ─────────────────────────── Domain Logic: History & Double Progression ─────────────────────────── */
  function getSortedPrograms() {
    return [...state.programs].sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  function getSortedSessions() {
    return [...state.sessions].sort((a, b) => {
      const cmp = (b.date || '').localeCompare(a.date || '');
      if (cmp !== 0) return cmp;
      return (b.finishedAt || '').localeCompare(a.finishedAt || '');
    });
  }

  function getSortedMeasurementsAsc() {
    return [...state.measurements].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  }

  function getLastLoggedEntry(exerciseId) {
    const sessions = getSortedSessions();
    for (const s of sessions) {
      if (!Array.isArray(s.entries)) continue;
      const found = s.entries.find(e => e.exerciseId === exerciseId);
      if (found) {
        if (found.cardio && found.cardio.completed) {
          return { date: s.date, sessionId: s.id, entry: found };
        }
        if (Array.isArray(found.sets) && found.sets.some(st => st.completed)) {
          return { date: s.date, sessionId: s.id, entry: found };
        }
      }
    }
    return null;
  }

  function getExerciseHistorySeries(exerciseId) {
    const sessions = [...state.sessions].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const points = [];
    for (const s of sessions) {
      const found = (s.entries || []).find(e => e.exerciseId === exerciseId);
      if (!found || !Array.isArray(found.sets)) continue;
      const doneSets = found.sets.filter(st => st.completed && st.type !== 'warmup');
      if (doneSets.length === 0) continue;
      let maxWeight = 0;
      let bestSet = doneSets[0];
      let best1RM = 0;
      for (const st of doneSets) {
        const w = Number(st.weightKg) || 0;
        const r = Number(st.reps) || 0;
        const est = r > 0 ? w * (1 + r / 30) : w;
        if (w > maxWeight || (w === maxWeight && r > (bestSet.reps || 0))) {
          maxWeight = w;
          bestSet = st;
        }
        if (est > best1RM) best1RM = est;
      }
      points.push({
        date: s.date,
        value: maxWeight,
        reps: bestSet.reps || 0,
        est1RM: Math.round(best1RM * 10) / 10,
        setsCount: doneSets.length
      });
    }
    return points;
  }

  /**
   * Double Progression evaluator:
   * - Checks live completed sets in current draft first (if enough sets completed), otherwise checks last logged session.
   * - Ready when all required working sets hit >= repMax at >= current target weight.
   */
  function evaluateProgression(exercise, liveEntry = null) {
    if (!exercise) return { status: 'none' };

    if (exercise.trackingType === 'weighted_reps') {
      const targetSets = Number(exercise.defaultSets) || 3;
      const repMax = Number(exercise.repMax) || 12;
      const baseWeight = Number(exercise.currentWeightKg) || 0;
      const inc = Number(exercise.incrementKg) > 0 ? Number(exercise.incrementKg) : 2.5;

      const checkSets = (sets, source) => {
        const working = (sets || []).filter(s => s.completed && s.type !== 'warmup');
        if (working.length < targetSets) return null;
        const allTopReps = working.every(s => Number(s.reps) >= repMax && Number(s.weightKg) >= baseWeight);
        if (allTopReps) {
          return {
            status: 'ready',
            source,
            suggestedWeightKg: Math.round((baseWeight + inc) * 100) / 100,
            incrementKg: inc,
            message: `جاهز لزيادة الوزن إلى ${formatNumber(baseWeight + inc)} كغ`
          };
        }
        return { status: 'building', source };
      };

      if (liveEntry && Array.isArray(liveEntry.sets)) {
        const liveRes = checkSets(liveEntry.sets, 'live');
        if (liveRes && liveRes.status === 'ready') return liveRes;
      }

      const last = getLastLoggedEntry(exercise.id);
      if (last && Array.isArray(last.entry.sets)) {
        const lastRes = checkSets(last.entry.sets, 'history');
        if (lastRes && lastRes.status === 'ready') return lastRes;
      }
      return { status: 'building' };
    }

    if (exercise.trackingType === 'duration') {
      const targetSets = Number(exercise.defaultSets) || 3;
      const secMax = Number(exercise.durationSecMax) || 60;
      const incSec = Number(exercise.incrementSec) > 0 ? Number(exercise.incrementSec) : 10;
      const checkDur = (sets, source) => {
        const working = (sets || []).filter(s => s.completed && s.type !== 'warmup');
        if (working.length < targetSets) return null;
        if (working.every(s => Number(s.durationSec) >= secMax)) {
          return {
            status: 'ready',
            source,
            suggestedDurationSec: secMax + incSec,
            incrementSec: incSec,
            message: `جاهز لرفع المدة إلى ${secMax + incSec} ثانية`
          };
        }
        return null;
      };
      if (liveEntry && Array.isArray(liveEntry.sets)) {
        const res = checkDur(liveEntry.sets, 'live');
        if (res) return res;
      }
      const last = getLastLoggedEntry(exercise.id);
      if (last && Array.isArray(last.entry.sets)) {
        const res = checkDur(last.entry.sets, 'history');
        if (res) return res;
      }
      return { status: 'building' };
    }

    if (exercise.trackingType === 'bodyweight_reps') {
      const targetSets = Number(exercise.defaultSets) || 3;
      const repMax = Number(exercise.repMax) || 15;
      const checkBw = (sets, source) => {
        const working = (sets || []).filter(s => s.completed && s.type !== 'warmup');
        if (working.length < targetSets) return null;
        if (working.every(s => Number(s.reps) >= repMax)) {
          return {
            status: 'ready',
            source,
            message: 'أكملت الحد الأعلى — يمكنك زيادة الصعوبة أو التكرار'
          };
        }
        return null;
      };
      if (liveEntry && Array.isArray(liveEntry.sets)) {
        const res = checkBw(liveEntry.sets, 'live');
        if (res) return res;
      }
      const last = getLastLoggedEntry(exercise.id);
      if (last && Array.isArray(last.entry.sets)) {
        const res = checkBw(last.entry.sets, 'history');
        if (res) return res;
      }
    }

    return { status: 'none' };
  }

  function formatLastPerfSummary(lastInfo, exercise) {
    if (!lastInfo) return 'لا يوجد أداء مسجل بعد';
    const e = lastInfo.entry;
    if (exercise.trackingType === 'cardio' && e.cardio) {
      return `${e.cardio.durationMin} د • ميل ${e.cardio.incline} • سرعة ${e.cardio.speedKmh}`;
    }
    const done = (e.sets || []).filter(s => s.completed);
    if (done.length === 0) return 'لا يوجد أداء مسجل بعد';
    if (exercise.trackingType === 'duration') {
      return done.map(s => `${s.durationSec}ث`).join(' / ');
    }
    if (exercise.trackingType === 'bodyweight_reps') {
      return done.map(s => `${s.reps}`).join(' / ') + ' عدة';
    }
    const firstW = done[0].weightKg;
    const sameW = done.every(s => Number(s.weightKg) === Number(firstW));
    if (sameW) {
      return `${formatNumber(firstW)} كغ × (${done.map(s => s.reps).join('، ')})`;
    }
    return done.map(s => `${formatNumber(s.weightKg)}×${s.reps}`).join(' | ');
  }

  function ensureDraftForDay(programDayId) {
    const day = state.programs.find(p => p.id === programDayId) || getSortedPrograms()[0];
    if (!day) return null;

    if (!draft || draft.programDayId !== day.id) {
      draft = {
        programDayId: day.id,
        startedAt: null,
        entries: {}
      };
    }

    for (const exId of day.exerciseIds) {
      const ex = state.exercises[exId];
      if (!ex) continue;
      if (!draft.entries[exId]) {
        const last = getLastLoggedEntry(exId);
        if (ex.trackingType === 'cardio') {
          draft.entries[exId] = {
            exerciseId: exId,
            cardio: {
              durationMin: ex.defaultDurationMin,
              incline: ex.defaultIncline,
              speedKmh: ex.defaultSpeedKmh,
              completed: false
            }
          };
        } else {
          const count = Math.max(1, Number(ex.defaultSets) || 3);
          const sets = [];
          for (let i = 0; i < count; i++) {
            const prevSet = last && Array.isArray(last.entry.sets) ? last.entry.sets[i] : null;
            if (ex.trackingType === 'duration') {
              sets.push({
                type: 'working',
                durationSec: Number(ex.durationSecMax) || 60,
                completed: false
              });
            } else if (ex.trackingType === 'bodyweight_reps') {
              sets.push({
                type: 'working',
                reps: prevSet ? Number(prevSet.reps) || ex.repMin : Number(ex.repMin) || 12,
                completed: false
              });
            } else {
              sets.push({
                type: 'working',
                weightKg: Number(ex.currentWeightKg) || 0,
                reps: prevSet && Number(prevSet.weightKg) === Number(ex.currentWeightKg)
                  ? Number(prevSet.reps) || ex.repMin
                  : Number(ex.repMin) || 8,
                completed: false
              });
            }
          }
          draft.entries[exId] = { exerciseId: exId, sets };
        }
      }
    }

    // Remove deleted exercises from draft
    Object.keys(draft.entries).forEach(exId => {
      if (!day.exerciseIds.includes(exId)) delete draft.entries[exId];
    });

    persistDraft();
    return draft;
  }

  function countDraftCompletedSets(day) {
    if (!draft || !day) return 0;
    let total = 0;
    for (const exId of day.exerciseIds) {
      const entry = draft.entries[exId];
      if (!entry) continue;
      if (entry.cardio && entry.cardio.completed) total += 1;
      if (Array.isArray(entry.sets)) total += entry.sets.filter(s => s.completed).length;
    }
    return total;
  }

  function countDraftCompletedExercises(day) {
    if (!draft || !day) return 0;
    let total = 0;
    for (const exId of day.exerciseIds) {
      const entry = draft.entries[exId];
      if (!entry) continue;
      if (entry.cardio && entry.cardio.completed) {
        total += 1;
      } else if (Array.isArray(entry.sets) && entry.sets.length > 0 && entry.sets.every(s => s.completed)) {
        total += 1;
      }
    }
    return total;
  }

  /* ─────────────────────────── SVG Line Chart Renderer ─────────────────────────── */
  function buildSvgLineChart(points, options = {}) {
    const { unit = '', color = '#EB6D2C', chartId = 'chart' } = options;
    if (!Array.isArray(points) || points.length === 0) {
      return '<div class="chart-empty">لا توجد بيانات كافية للرسم بعد.</div>';
    }
    if (points.length === 1) {
      const p = points[0];
      return `
        <div class="chart-empty">
          <div style="font-size:1.25rem;font-weight:700;color:var(--text-primary);margin-bottom:4px;" class="num">${formatNumber(p.value)} ${escapeHtml(unit)}</div>
          <div>${escapeHtml(formatArabicDate(p.date))} — أضف قراءة ثانية لعرض منحنى التطور.</div>
        </div>
      `;
    }

    const width = 380;
    const height = 168;
    const padLeft = 44;
    const padRight = 22;
    const padTop = 16;
    const padBottom = 30;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    const vals = points.map(p => Number(p.value));
    let minV = Math.min(...vals);
    let maxV = Math.max(...vals);
    if (minV === maxV) {
      minV = minV - 1;
      maxV = maxV + 1;
    } else {
      const pad = (maxV - minV) * 0.16;
      minV -= pad;
      maxV += pad;
    }

    const xFor = (i) => padLeft + (i / (points.length - 1)) * plotW;
    const yFor = (v) => padTop + plotH - ((v - minV) / (maxV - minV)) * plotH;

    const coords = points.map((p, i) => ({ x: xFor(i), y: yFor(p.value), ...p }));
    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');

    const midV = (minV + maxV) / 2;
    const yTicks = [maxV, midV, minV];

    const gridHtml = yTicks.map(t => {
      const y = yFor(t).toFixed(1);
      return `
        <line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-width="1"></line>
        <text x="${padLeft - 6}" y="${Number(y) + 4}" fill="#8E9299" font-size="10" text-anchor="end" style="font-variant-numeric:tabular-nums;">${formatNumber(t, 1)}</text>
      `;
    }).join('');

    const firstDate = formatArabicShortDate(points[0].date);
    const lastDate = formatArabicShortDate(points[points.length - 1].date);

    const dotsHtml = coords.map((c, i) => `
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${i === coords.length - 1 ? 4.5 : 3.5}"
        fill="${i === coords.length - 1 ? color : '#16181D'}"
        stroke="${color}" stroke-width="2"
        data-chart-point="${escapeHtml(chartId)}"
        data-point-index="${i}"
        style="cursor:pointer;">
        <title>${escapeHtml(formatArabicDate(c.date))}: ${formatNumber(c.value)} ${escapeHtml(unit)}</title>
      </circle>
    `).join('');

    const last = points[points.length - 1];
    const first = points[0];
    const delta = Math.round((last.value - first.value) * 100) / 100;
    const deltaText = delta === 0 ? 'ثابت' : `<span class="ltr-num">${delta > 0 ? '+' : ''}${formatNumber(delta)}</span> ${escapeHtml(unit)}`;

    return `
      <div class="chart-wrap">
        <svg class="chart-svg" direction="ltr" viewBox="0 0 ${width} ${height}" role="img" aria-label="رسم بياني للتطور">
          ${gridHtml}
          <path d="${linePath}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
          ${dotsHtml}
          <text x="${padLeft}" y="${height - 6}" fill="#8E9299" font-size="10" text-anchor="start">${escapeHtml(firstDate)}</text>
          <text x="${width - padRight}" y="${height - 6}" fill="#8E9299" font-size="10" text-anchor="end">${escapeHtml(lastDate)}</text>
        </svg>
        <div class="chart-readout" id="readout-${escapeHtml(chartId)}">
          <span>آخر قراءة: <strong style="color:var(--text-primary)" class="num">${formatNumber(last.value)} ${escapeHtml(unit)}</strong> (${escapeHtml(formatArabicShortDate(last.date))})</span>
          <span class="num">${deltaText}</span>
        </div>
      </div>
    `;
  }

  /* ─────────────────────────── Navigation ─────────────────────────── */
  function setActiveTab(tab) {
    activeTab = tab;
    navButtons.forEach(btn => {
      const isCurrent = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
  });

  function render() {
    if (sessionClockInterval) {
      clearInterval(sessionClockInterval);
      sessionClockInterval = null;
    }
    if (activeTab === 'today') renderToday();
    else if (activeTab === 'schedule') renderSchedule();
    else if (activeTab === 'progress') renderProgress();
    else if (activeTab === 'history') renderHistory();
  }

  /* ─────────────────────────── Screen 1: Today ─────────────────────────── */
  function renderToday() {
    const programs = getSortedPrograms();
    if (programs.length === 0) {
      appMain.innerHTML = `
        <div class="page-header"><h1 class="page-title">اليوم</h1></div>
        <div class="card empty-state">
          <div class="empty-state-title">لا توجد أيام في الجدول</div>
          <p class="empty-state-text">أضف يوماً تدريبياً من تبويب الجدول للبدء.</p>
          <button type="button" class="btn btn-primary" data-action="go-schedule">فتح الجدول</button>
        </div>
      `;
      appMain.querySelector('[data-action="go-schedule"]').addEventListener('click', () => setActiveTab('schedule'));
      return;
    }

    const activeDayId = programs.some(p => p.id === state.settings.activeProgramDayId)
      ? state.settings.activeProgramDayId
      : programs[0].id;
    state.settings.activeProgramDayId = activeDayId;
    const activeDay = programs.find(p => p.id === activeDayId);
    ensureDraftForDay(activeDay.id);

    const completedExCount = countDraftCompletedExercises(activeDay);
    const totalExCount = activeDay.exerciseIds.length;
    const completedSetsCount = countDraftCompletedSets(activeDay);

    const stripHtml = programs.map(p => `
      <button type="button" class="day-pill ${p.id === activeDay.id ? 'is-active' : ''}" data-select-day="${escapeHtml(p.id)}">
        <span class="day-pill-order num">${p.order}</span>
        <span>${escapeHtml(p.name)}</span>
      </button>
    `).join('');

    const noticeHtml = activeDay.focusNote
      ? `<div class="notice-line">${ICONS.shield}<span>${escapeHtml(activeDay.focusNote)}</span></div>`
      : '';

    const cardsHtml = activeDay.exerciseIds.map(exId => {
      const ex = state.exercises[exId];
      if (!ex) return '';
      const entry = draft.entries[exId];
      const lastInfo = getLastLoggedEntry(exId);
      const prog = evaluateProgression(ex, entry);
      const loadLabel = getLoadModeLabel(ex.loadMode);
      const targetText = getTargetRangeText(ex);
      const restLabel = ex.trackingType === 'cardio' ? '' : `راحة ${ex.restSeconds || 60}ث`;

      const progBadgeHtml = prog.status === 'ready'
        ? (ex.trackingType === 'weighted_reps'
            ? `<button type="button" class="progression-badge" data-bump-ex="${escapeHtml(ex.id)}" data-bump-weight="${prog.suggestedWeightKg}">
                 ${ICONS.arrowUpRight}
                 <span>جاهز لزيادة الوزن: ${formatNumber(prog.suggestedWeightKg)} كغ</span>
               </button>`
            : ex.trackingType === 'duration'
              ? `<button type="button" class="progression-badge" data-bump-dur-ex="${escapeHtml(ex.id)}" data-bump-sec="${prog.suggestedDurationSec}">
                   ${ICONS.arrowUpRight}
                   <span>جاهز لرفع المدة: ${prog.suggestedDurationSec} ث</span>
                 </button>`
              : `<div class="progression-badge progression-badge-static">${ICONS.arrowUpRight}<span>${escapeHtml(prog.message)}</span></div>`)
        : '';

      const safetyHtml = ex.safetyNote
        ? `<div class="exercise-ar text-warning" style="margin-top:6px;">${escapeHtml(ex.safetyNote)}</div>`
        : '';

      if (ex.trackingType === 'cardio') {
        const c = entry.cardio;
        return `
          <section class="card" data-exercise-card="${escapeHtml(ex.id)}">
            <div class="card-header">
              <div>
                <h2 class="exercise-title">${escapeHtml(ex.name)}</h2>
                ${ex.nameAr ? `<p class="exercise-ar">${escapeHtml(ex.nameAr)}</p>` : ''}
                <div class="exercise-meta">
                  <span class="meta-item num">${escapeHtml(targetText)}</span>
                </div>
              </div>
              <button type="button" class="icon-btn" data-edit-ex="${escapeHtml(ex.id)}" aria-label="تعديل التمرين">${ICONS.edit}</button>
            </div>
            <div class="last-perf">
              <span>آخر أداء مسجل</span>
              <span class="last-perf-value num">${escapeHtml(formatLastPerfSummary(lastInfo, ex))}</span>
            </div>
            <div class="cardio-row">
              <div class="stepper-field">
                <label class="stepper-label" for="cardio-dur-${escapeHtml(ex.id)}">المدة (د)</label>
                <input id="cardio-dur-${escapeHtml(ex.id)}" type="number" inputmode="decimal" step="1" min="1" class="field-input num" style="text-align:center;min-height:44px;padding:6px;" value="${c.durationMin}" data-cardio-field="durationMin" data-ex="${escapeHtml(ex.id)}">
              </div>
              <div class="stepper-field">
                <label class="stepper-label" for="cardio-inc-${escapeHtml(ex.id)}">الميل</label>
                <input id="cardio-inc-${escapeHtml(ex.id)}" type="number" inputmode="decimal" step="0.5" min="0" class="field-input num" style="text-align:center;min-height:44px;padding:6px;" value="${c.incline}" data-cardio-field="incline" data-ex="${escapeHtml(ex.id)}">
              </div>
              <div class="stepper-field">
                <label class="stepper-label" for="cardio-spd-${escapeHtml(ex.id)}">السرعة</label>
                <input id="cardio-spd-${escapeHtml(ex.id)}" type="number" inputmode="decimal" step="0.1" min="0.5" class="field-input num" style="text-align:center;min-height:44px;padding:6px;" value="${c.speedKmh}" data-cardio-field="speedKmh" data-ex="${escapeHtml(ex.id)}">
              </div>
            </div>
            <div class="cardio-footer">
              <span class="muted" style="font-size:0.8125rem;">${c.completed ? 'تم إتمام الكارديو' : 'اضغط للتأكيد بعد الإنهاء'}</span>
              <button type="button" class="check-btn ${c.completed ? 'is-checked' : ''}" data-cardio-check="${escapeHtml(ex.id)}" aria-label="تأكيد إتمام ${escapeHtml(ex.name)}">${ICONS.check}</button>
            </div>
          </section>
        `;
      }

      const setsHeaderHtml = ex.trackingType === 'duration'
        ? `<div class="sets-header sets-header-duration"><span>م</span><span>المدة (ث)</span><span>المؤقت</span><span>تم</span></div>`
        : ex.trackingType === 'bodyweight_reps'
          ? `<div class="sets-header sets-header-single"><span>م</span><span>العدات (وزن الجسم)</span><span>تم</span></div>`
          : `<div class="sets-header"><span>م</span><span>الوزن (كغ)</span><span>العدات</span><span>تم</span></div>`;

      const setsHtml = (entry.sets || []).map((st, idx) => {
        if (ex.trackingType === 'duration') {
          const tKey = `${ex.id}:${idx}`;
          const isRunning = plankTimer.key === tKey;
          const displayText = isRunning ? formatDurationMMSS(plankTimer.remainingSec) : `${st.durationSec} ث`;
          const durInputId = `inp-dur-${ex.id}-${idx}`;
          return `
            <div class="set-row set-row-duration ${st.completed ? 'is-done' : ''}">
              <span class="set-index num">${idx + 1}</span>
              <div class="stepper">
                <button type="button" class="stepper-btn" data-step-field="durationSec" data-step="-5" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="نقص 5 ثوانٍ">${ICONS.minus}</button>
                <input id="${escapeHtml(durInputId)}" name="${escapeHtml(durInputId)}" type="number" inputmode="numeric" step="5" min="5" class="stepper-input num" value="${st.durationSec}" data-input-field="durationSec" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="مدة الجولة ${idx + 1}">
                <button type="button" class="stepper-btn" data-step-field="durationSec" data-step="5" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="زيادة 5 ثوانٍ">${ICONS.plus}</button>
              </div>
              <button type="button" class="btn-chip" data-plank-timer="${escapeHtml(tKey)}" data-plank-ex="${escapeHtml(ex.id)}" data-plank-set="${idx}" data-plank-sec="${st.durationSec}" style="min-height:44px;display:inline-flex;align-items:center;gap:4px;">
                ${isRunning ? ICONS.pause : ICONS.play}
                <span class="plank-timer-text num">${escapeHtml(displayText)}</span>
              </button>
              <button type="button" class="check-btn ${st.completed ? 'is-checked' : ''}" data-check-set="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="تأكيد الجولة ${idx + 1}">${ICONS.check}</button>
            </div>
          `;
        }

        if (ex.trackingType === 'bodyweight_reps') {
          const bwInputId = `inp-reps-${ex.id}-${idx}`;
          return `
            <div class="set-row set-row-single ${st.completed ? 'is-done' : ''}">
              <span class="set-index num">${idx + 1}</span>
              <div class="stepper">
                <button type="button" class="stepper-btn" data-step-field="reps" data-step="-1" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="نقص عدة">${ICONS.minus}</button>
                <input id="${escapeHtml(bwInputId)}" name="${escapeHtml(bwInputId)}" type="number" inputmode="numeric" step="1" min="0" class="stepper-input num" value="${st.reps}" data-input-field="reps" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="عدات الجولة ${idx + 1}">
                <button type="button" class="stepper-btn" data-step-field="reps" data-step="1" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="زيادة عدة">${ICONS.plus}</button>
              </div>
              <button type="button" class="check-btn ${st.completed ? 'is-checked' : ''}" data-check-set="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="تأكيد الجولة ${idx + 1}">${ICONS.check}</button>
            </div>
          `;
        }

        const wInputId = `inp-w-${ex.id}-${idx}`;
        const rInputId = `inp-r-${ex.id}-${idx}`;
        return `
          <div class="set-row ${st.completed ? 'is-done' : ''}">
            <span class="set-index num">${idx + 1}</span>
            <div class="stepper">
              <button type="button" class="stepper-btn" data-step-field="weightKg" data-step="-2.5" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="نقص 2.5 كغ">${ICONS.minus}</button>
              <input id="${escapeHtml(wInputId)}" name="${escapeHtml(wInputId)}" type="number" inputmode="decimal" step="0.5" min="0" class="stepper-input num" value="${formatNumber(st.weightKg)}" data-input-field="weightKg" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="وزن الجولة ${idx + 1}">
              <button type="button" class="stepper-btn" data-step-field="weightKg" data-step="2.5" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="زيادة 2.5 كغ">${ICONS.plus}</button>
            </div>
            <div class="stepper">
              <button type="button" class="stepper-btn" data-step-field="reps" data-step="-1" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="نقص عدة">${ICONS.minus}</button>
              <input id="${escapeHtml(rInputId)}" name="${escapeHtml(rInputId)}" type="number" inputmode="numeric" step="1" min="0" class="stepper-input num" value="${st.reps}" data-input-field="reps" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="عدات الجولة ${idx + 1}">
              <button type="button" class="stepper-btn" data-step-field="reps" data-step="1" data-ex="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="زيادة عدة">${ICONS.plus}</button>
            </div>
            <button type="button" class="check-btn ${st.completed ? 'is-checked' : ''}" data-check-set="${escapeHtml(ex.id)}" data-set="${idx}" aria-label="تأكيد الجولة ${idx + 1}">${ICONS.check}</button>
          </div>
        `;
      }).join('');

      return `
        <section class="card" data-exercise-card="${escapeHtml(ex.id)}">
          <div class="card-header">
            <div>
              <h2 class="exercise-title">${escapeHtml(ex.name)}</h2>
              ${ex.nameAr ? `<p class="exercise-ar">${escapeHtml(ex.nameAr)}</p>` : ''}
              <div class="exercise-meta">
                <span class="meta-item ltr-num">${escapeHtml(targetText)}</span>
                ${loadLabel ? `<span class="meta-item">${escapeHtml(loadLabel)}</span>` : ''}
                ${restLabel ? `<span class="meta-item">${escapeHtml(restLabel)}</span>` : ''}
              </div>
              ${progBadgeHtml}
              ${safetyHtml}
            </div>
            <button type="button" class="icon-btn" data-edit-ex="${escapeHtml(ex.id)}" aria-label="تعديل التمرين">${ICONS.edit}</button>
          </div>
          <div class="last-perf">
            <span>آخر أداء مسجل</span>
            <span class="last-perf-value num">${escapeHtml(formatLastPerfSummary(lastInfo, ex))}</span>
          </div>
          <div class="sets-list">
            ${setsHeaderHtml}
            ${setsHtml}
          </div>
          <div class="set-actions">
            <button type="button" class="btn-ghost" data-add-set="${escapeHtml(ex.id)}">${ICONS.plus}<span>إضافة جولة</span></button>
            ${entry.sets.length > 1 ? `<button type="button" class="btn-ghost text-danger" data-remove-set="${escapeHtml(ex.id)}">حذف آخر جولة</button>` : ''}
          </div>
        </section>
      `;
    }).join('');

    const elapsedHtml = draft.startedAt
      ? `<span class="meta-item num" id="sessionElapsedClock">${ICONS.clock}<span>00:00</span></span>`
      : '';

    appMain.innerHTML = `
      <header class="page-header">
        <div>
          <h1 class="page-title">${escapeHtml(activeDay.name)}</h1>
          <div class="page-subtitle">
            <span class="num">${completedExCount} من ${totalExCount} تمارين</span>
            ${elapsedHtml}
          </div>
        </div>
        ${completedSetsCount > 0 ? `<button type="button" class="btn-ghost" data-action="discard-draft">إعادة تعيين</button>` : ''}
      </header>
      <div class="day-strip" role="tablist" aria-label="اختيار يوم التمرين">${stripHtml}</div>
      ${noticeHtml}
      ${cardsHtml || `<div class="card empty-state"><p class="empty-state-text">لا توجد تمارين في هذا اليوم بعد.</p><button type="button" class="btn btn-secondary" data-action="go-schedule">إضافة تمارين من الجدول</button></div>`}
      ${activeDay.exerciseIds.length > 0 ? `
        <div class="finish-section">
          <button type="button" class="btn btn-primary btn-block" id="finishSessionBtn" ${completedSetsCount === 0 ? 'disabled' : ''}>
            إنهاء وحفظ الحصة ${completedSetsCount > 0 ? `(${completedSetsCount} جولات)` : ''}
          </button>
          ${completedSetsCount === 0 ? '<div class="muted" style="text-align:center;font-size:0.8125rem;">أكّد جولة واحدة على الأقل لتفعيل الحفظ.</div>' : ''}
        </div>
      ` : ''}
    `;

    // Ensure active day pill is visible in horizontal strip
    const activePill = appMain.querySelector('.day-pill.is-active');
    if (activePill && typeof activePill.scrollIntoView === 'function') {
      activePill.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    }

    // Start elapsed clock update if session already started
    if (draft.startedAt) {
      const updateClock = () => {
        const el = document.querySelector('#sessionElapsedClock span');
        if (!el) return;
        const secs = Math.max(0, (Date.now() - new Date(draft.startedAt).getTime()) / 1000);
        const h = Math.floor(secs / 3600);
        const m = Math.floor((secs % 3600) / 60);
        const s = Math.floor(secs % 60);
        el.textContent = h > 0
          ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
          : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      };
      updateClock();
      sessionClockInterval = setInterval(updateClock, 1000);
    }

    // Bind day switching
    appMain.querySelectorAll('[data-select-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetDayId = btn.dataset.selectDay;
        if (targetDayId === activeDay.id) return;
        if (completedSetsCount > 0) {
          openConfirmSheet({
            title: 'تبديل يوم التمرين؟',
            message: `لديك ${completedSetsCount} جولات مؤكدة غير محفوظة في "${activeDay.name}". هل تريد الانتقال لليوم الجديد وإلغاء المسودة الحالية؟`,
            confirmLabel: 'تبديل اليوم',
            confirmClass: 'btn-primary',
            onConfirm: () => {
              stopPlankTimer();
              stopRestTimer();
              draft = null;
              state.settings.activeProgramDayId = targetDayId;
              persistState();
              persistDraft();
              renderToday();
            }
          });
        } else {
          stopPlankTimer();
          draft = null;
          state.settings.activeProgramDayId = targetDayId;
          persistState();
          persistDraft();
          renderToday();
        }
      });
    });

    // Discard draft
    const discardBtn = appMain.querySelector('[data-action="discard-draft"]');
    if (discardBtn) {
      discardBtn.addEventListener('click', () => {
        openConfirmSheet({
          title: 'إعادة تعيين الحصة الحالية؟',
          message: 'سيتم مسح علامات التأكيد الحالية دون حذف سجلاتك السابقة.',
          confirmLabel: 'إعادة تعيين',
          confirmClass: 'btn-danger',
          onConfirm: () => {
            stopPlankTimer();
            stopRestTimer();
            draft = null;
            persistDraft();
            renderToday();
            showToast('تمت إعادة تعيين مسودة اليوم');
          }
        });
      });
    }

    const goScheduleBtn = appMain.querySelector('[data-action="go-schedule"]');
    if (goScheduleBtn) goScheduleBtn.addEventListener('click', () => setActiveTab('schedule'));

    // Steppers (+/-)
    appMain.querySelectorAll('[data-step-field]').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.ex;
        const setIdx = Number(btn.dataset.set);
        const field = btn.dataset.stepField;
        const delta = Number(btn.dataset.step);
        const setObj = draft.entries[exId] && draft.entries[exId].sets[setIdx];
        if (!setObj) return;
        const minVal = field === 'durationSec' ? 5 : 0;
        const nextVal = Math.max(minVal, Math.round(((Number(setObj[field]) || 0) + delta) * 100) / 100);
        setObj[field] = nextVal;
        persistDraft();
        const input = appMain.querySelector(`input[data-input-field="${field}"][data-ex="${exId}"][data-set="${setIdx}"]`);
        if (input) input.value = formatNumber(nextVal);
        if (field === 'durationSec') {
          const timerBtn = appMain.querySelector(`[data-plank-ex="${exId}"][data-plank-set="${setIdx}"] .plank-timer-text`);
          if (timerBtn && plankTimer.key !== `${exId}:${setIdx}`) timerBtn.textContent = `${nextVal} ث`;
        }
      });
    });

    // Direct numeric inputs
    appMain.querySelectorAll('[data-input-field]').forEach(input => {
      input.addEventListener('change', () => {
        const exId = input.dataset.ex;
        const setIdx = Number(input.dataset.set);
        const field = input.dataset.inputField;
        const setObj = draft.entries[exId] && draft.entries[exId].sets[setIdx];
        if (!setObj) return;
        const val = Math.max(0, Number(input.value) || 0);
        setObj[field] = val;
        input.value = formatNumber(val);
        persistDraft();
      });
    });

    // Cardio inputs
    appMain.querySelectorAll('[data-cardio-field]').forEach(input => {
      input.addEventListener('change', () => {
        const exId = input.dataset.ex;
        const field = input.dataset.cardioField;
        if (!draft.entries[exId] || !draft.entries[exId].cardio) return;
        draft.entries[exId].cardio[field] = Math.max(0, Number(input.value) || 0);
        persistDraft();
      });
    });

    // Check set button (auto-starts rest timer!)
    appMain.querySelectorAll('[data-check-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.checkSet;
        const setIdx = Number(btn.dataset.set);
        const ex = state.exercises[exId];
        const setObj = draft.entries[exId] && draft.entries[exId].sets[setIdx];
        if (!ex || !setObj) return;
        const nextChecked = !setObj.completed;
        setObj.completed = nextChecked;
        if (nextChecked && !draft.startedAt) {
          draft.startedAt = new Date().toISOString();
        }
        persistDraft();
        if (nextChecked) {
          const restSec = Number(ex.restSeconds) > 0
            ? Number(ex.restSeconds)
            : (ex.category === 'compound' ? state.settings.compoundRestSec : state.settings.isolationRestSec);
          startRestTimer(restSec);
        }
        renderToday();
      });
    });

    // Cardio check button
    appMain.querySelectorAll('[data-cardio-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.cardioCheck;
        const c = draft.entries[exId] && draft.entries[exId].cardio;
        if (!c) return;
        c.completed = !c.completed;
        if (c.completed && !draft.startedAt) {
          draft.startedAt = new Date().toISOString();
        }
        persistDraft();
        if (c.completed) showToast('تم تسجيل إتمام الكارديو', { type: 'success' });
        renderToday();
      });
    });

    // Plank countdown buttons
    appMain.querySelectorAll('[data-plank-ex]').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.plankEx;
        const setIdx = Number(btn.dataset.plankSet);
        const setObj = draft.entries[exId] && draft.entries[exId].sets[setIdx];
        const sec = setObj ? Number(setObj.durationSec) || 60 : Number(btn.dataset.plankSec) || 60;
        togglePlankTimer(exId, setIdx, sec);
      });
    });

    // Add / Remove set
    appMain.querySelectorAll('[data-add-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.addSet;
        const ex = state.exercises[exId];
        const entry = draft.entries[exId];
        if (!ex || !entry || !Array.isArray(entry.sets)) return;
        const lastSet = entry.sets[entry.sets.length - 1];
        entry.sets.push(lastSet ? { ...lastSet, completed: false } : { type: 'working', weightKg: ex.currentWeightKg || 0, reps: ex.repMin || 10, completed: false });
        persistDraft();
        renderToday();
      });
    });

    appMain.querySelectorAll('[data-remove-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.removeSet;
        const entry = draft.entries[exId];
        if (!entry || !Array.isArray(entry.sets) || entry.sets.length <= 1) return;
        entry.sets.pop();
        persistDraft();
        renderToday();
      });
    });

    // Edit exercise directly from Today card
    appMain.querySelectorAll('[data-edit-ex]').forEach(btn => {
      btn.addEventListener('click', () => openExerciseSheet(activeDay.id, btn.dataset.editEx));
    });

    // Double progression bump confirmation
    appMain.querySelectorAll('[data-bump-ex]').forEach(btn => {
      btn.addEventListener('click', () => {
        openBumpWeightSheet(btn.dataset.bumpEx, Number(btn.dataset.bumpWeight));
      });
    });

    appMain.querySelectorAll('[data-bump-dur-ex]').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.bumpDurEx;
        const nextSec = Number(btn.dataset.bumpSec);
        const ex = state.exercises[exId];
        if (!ex) return;
        openConfirmSheet({
          title: 'اعتماد مدة جديدة',
          message: `رفع مدة ${ex.name} المستهدفة من ${ex.durationSecMax} ثانية إلى ${nextSec} ثانية؟`,
          confirmLabel: `اعتماد ${nextSec} ثانية`,
          confirmClass: 'btn-success',
          onConfirm: () => {
            ex.durationSecMin = nextSec;
            ex.durationSecMax = nextSec;
            if (draft && draft.entries[exId] && Array.isArray(draft.entries[exId].sets)) {
              draft.entries[exId].sets.forEach(s => { if (!s.completed) s.durationSec = nextSec; });
              persistDraft();
            }
            persistState();
            render();
            showToast(`تم اعتماد ${nextSec} ثانية لـ ${ex.name}`, { type: 'success' });
          }
        });
      });
    });

    // Finish & Save Session
    const finishBtn = document.getElementById('finishSessionBtn');
    if (finishBtn) {
      finishBtn.addEventListener('click', () => finishCurrentSession(activeDay));
    }
  }

  function finishCurrentSession(day) {
    const entries = [];
    for (const exId of day.exerciseIds) {
      const ex = state.exercises[exId];
      const draftEntry = draft && draft.entries[exId];
      if (!ex || !draftEntry) continue;

      if (ex.trackingType === 'cardio') {
        if (draftEntry.cardio && draftEntry.cardio.completed) {
          entries.push({
            exerciseId: ex.id,
            nameSnapshot: ex.name,
            trackingType: 'cardio',
            targetSnapshot: {
              durationMin: ex.defaultDurationMin,
              incline: ex.defaultIncline,
              speedKmh: ex.defaultSpeedKmh
            },
            cardio: { ...draftEntry.cardio }
          });
        }
      } else {
        const doneSets = (draftEntry.sets || []).filter(s => s.completed);
        if (doneSets.length > 0) {
          entries.push({
            exerciseId: ex.id,
            nameSnapshot: ex.name,
            trackingType: ex.trackingType,
            loadMode: ex.loadMode,
            targetSnapshot: ex.trackingType === 'duration'
              ? { sets: ex.defaultSets, durationSecMin: ex.durationSecMin, durationSecMax: ex.durationSecMax }
              : { sets: ex.defaultSets, repMin: ex.repMin, repMax: ex.repMax, weightKg: ex.currentWeightKg || 0 },
            sets: doneSets.map((s, i) => ({ ...s, setIndex: i + 1 }))
          });
        }
      }
    }

    if (entries.length === 0) {
      showToast('لم يتم تأكيد أي جولة بعد.', { type: 'danger' });
      return;
    }

    const finishedAt = new Date().toISOString();
    const session = {
      id: uid('sess'),
      date: Data.todayIso(),
      startedAt: draft.startedAt || finishedAt,
      finishedAt,
      programDayId: day.id,
      dayNameSnapshot: day.name,
      entries
    };

    state.sessions.push(session);

    // Advance active day to the next scheduled day
    const programs = getSortedPrograms();
    const idx = programs.findIndex(p => p.id === day.id);
    if (idx !== -1 && programs.length > 1) {
      state.settings.activeProgramDayId = programs[(idx + 1) % programs.length].id;
    }

    stopPlankTimer();
    stopRestTimer();
    draft = null;
    persistState();
    persistDraft();

    // Check if any exercise earned a progression badge in this saved session
    const readyCount = entries.filter(e => {
      const ex = state.exercises[e.exerciseId];
      return ex && evaluateProgression(ex).status === 'ready';
    }).length;

    renderToday();
    showToast(
      readyCount > 0
        ? `تم حفظ حصة "${day.name}" — لديك ${readyCount} تمرين جاهز لزيادة الوزن`
        : `تم حفظ حصة "${day.name}" بنجاح`,
      {
        type: 'success',
        actionLabel: 'عرض السجل',
        onAction: () => setActiveTab('history'),
        duration: 4800
      }
    );
  }

  function openBumpWeightSheet(exId, suggestedWeightKg) {
    const ex = state.exercises[exId];
    if (!ex) return;
    openSheet({
      title: 'جاهز لزيادة الوزن',
      html: `
        <div class="form-stack">
          <p style="margin:0;color:var(--text-secondary);font-size:0.9375rem;">
            وصلت إلى الحد الأعلى للتكرارات في جميع جولات <strong style="color:var(--text-primary);direction:ltr;unicode-bidi:isolate;">${escapeHtml(ex.name)}</strong>.
          </p>
          <div class="preview-strip">
            <div>
              <div class="muted" style="font-size:0.75rem;">الوزن الحالي</div>
              <div class="num" style="font-weight:700;font-size:1.125rem;">${formatNumber(ex.currentWeightKg)} كغ</div>
            </div>
            <div style="color:var(--success);font-weight:700;">←</div>
            <div>
              <div class="muted" style="font-size:0.75rem;">الوزن المقترح</div>
              <div class="num text-success" style="font-weight:700;font-size:1.125rem;">${formatNumber(suggestedWeightKg)} كغ</div>
            </div>
          </div>
          ${ex.safetyNote ? `<div class="notice-line" style="margin:0;">${ICONS.shield}<span>${escapeHtml(ex.safetyNote)}</span></div>` : ''}
          <div class="field">
            <label class="field-label" for="bumpWeightInput">تعديل الوزن الجديد (كغ)</label>
            <input id="bumpWeightInput" type="number" inputmode="decimal" step="0.5" min="0" class="field-input num" value="${formatNumber(suggestedWeightKg)}">
          </div>
          <div class="sheet-actions">
            <button type="button" class="btn btn-success btn-block" id="confirmBumpBtn">اعتماد الوزن الجديد</button>
            <button type="button" class="btn btn-secondary btn-block" id="cancelBumpBtn">إبقاء الوزن الحالي</button>
          </div>
        </div>
      `,
      onMount: (body) => {
        body.querySelector('#cancelBumpBtn').addEventListener('click', closeSheet);
        body.querySelector('#confirmBumpBtn').addEventListener('click', () => {
          const val = Number(body.querySelector('#bumpWeightInput').value);
          if (!isFinite(val) || val <= 0) return;
          ex.currentWeightKg = Math.round(val * 100) / 100;
          if (draft && draft.entries[exId] && Array.isArray(draft.entries[exId].sets)) {
            draft.entries[exId].sets.forEach(s => {
              if (!s.completed) {
                s.weightKg = ex.currentWeightKg;
                s.reps = Number(ex.repMin) || s.reps;
              }
            });
            persistDraft();
          }
          persistState();
          closeSheet();
          render();
          showToast(`تم اعتماد ${formatNumber(ex.currentWeightKg)} كغ لـ ${ex.name}`, { type: 'success' });
        });
      }
    });
  }

  /* ─────────────────────────── Screen 2: Schedule ─────────────────────────── */
  function renderSchedule() {
    const programs = getSortedPrograms();
    const cardsHtml = programs.map(day => {
      const namesPreview = day.exerciseIds
        .map(id => state.exercises[id] ? state.exercises[id].name : '')
        .filter(Boolean)
        .join(' • ');
      const linkedDay = day.sameAsDayId ? state.programs.find(p => p.id === day.sameAsDayId) : null;
      return `
        <section class="card">
          <div class="card-header">
            <div class="day-card-title-row">
              <span class="day-order-num num">${day.order}</span>
              <div>
                <h2 style="margin:0;font-size:1rem;font-weight:700;">${escapeHtml(day.name)}</h2>
                <div class="exercise-meta" style="margin-top:2px;">
                  <span class="meta-item num">${day.exerciseIds.length} تمارين</span>
                  ${linkedDay ? `<span class="meta-item">${ICONS.link}<span>نفس تمارين ${escapeHtml(linkedDay.name)}</span></span>` : ''}
                </div>
              </div>
            </div>
            <button type="button" class="icon-btn" data-edit-day="${escapeHtml(day.id)}" aria-label="تعديل ${escapeHtml(day.name)}">${ICONS.edit}</button>
          </div>
          ${day.focusNote ? `<div class="notice-line" style="margin-bottom:8px;">${ICONS.shield}<span>${escapeHtml(day.focusNote)}</span></div>` : ''}
          <p class="day-preview">${escapeHtml(namesPreview || 'لا توجد تمارين بعد')}</p>
          <div class="day-card-actions">
            <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-start-day="${escapeHtml(day.id)}">${ICONS.play}<span>ابدأ اليوم</span></button>
            <button type="button" class="btn btn-secondary btn-sm" data-manage-day="${escapeHtml(day.id)}">إدارة التمارين</button>
          </div>
        </section>
      `;
    }).join('');

    appMain.innerHTML = `
      <header class="page-header">
        <div>
          <h1 class="page-title">جدول التمارين</h1>
          <p class="page-subtitle">أيام PPL والكارديو — اضغط لإدارة الأيام والتمارين</p>
        </div>
      </header>
      ${cardsHtml}
      <button type="button" class="btn btn-secondary btn-block" id="addDayBtn" style="margin-top:4px;">
        ${ICONS.plus}<span>إضافة يوم جديد</span>
      </button>
    `;

    appMain.querySelector('#addDayBtn').addEventListener('click', () => openDaySheet(null));
    appMain.querySelectorAll('[data-edit-day]').forEach(btn => {
      btn.addEventListener('click', () => openDaySheet(btn.dataset.editDay));
    });
    appMain.querySelectorAll('[data-manage-day]').forEach(btn => {
      btn.addEventListener('click', () => openDaySheet(btn.dataset.manageDay));
    });
    appMain.querySelectorAll('[data-start-day]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dayId = btn.dataset.startDay;
        if (state.settings.activeProgramDayId !== dayId) {
          draft = null;
          persistDraft();
          state.settings.activeProgramDayId = dayId;
          persistState();
        }
        setActiveTab('today');
      });
    });
  }

  function openDaySheet(dayId) {
    const isNew = !dayId;
    const day = isNew ? null : state.programs.find(p => p.id === dayId);
    const exercisesListHtml = !isNew && day
      ? day.exerciseIds.map((exId, idx) => {
          const ex = state.exercises[exId];
          if (!ex) return '';
          return `
            <div class="list-row" style="padding-inline:0;">
              <div class="list-row-main">
                <div class="list-row-title" style="direction:ltr;text-align:right;unicode-bidi:isolate;">${escapeHtml(ex.name)}</div>
                <div class="list-row-sub num">${escapeHtml(getTargetRangeText(ex))}${ex.trackingType === 'weighted_reps' ? ` • ${formatNumber(ex.currentWeightKg)} كغ` : ''}</div>
              </div>
              <div class="list-row-end" style="gap:2px;">
                <button type="button" class="icon-btn" data-move-ex="${escapeHtml(exId)}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} aria-label="تحريك للأعلى">${ICONS.arrowUp}</button>
                <button type="button" class="icon-btn" data-move-ex="${escapeHtml(exId)}" data-dir="1" ${idx === day.exerciseIds.length - 1 ? 'disabled' : ''} aria-label="تحريك للأسفل">${ICONS.arrowDown}</button>
                <button type="button" class="icon-btn" data-sheet-edit-ex="${escapeHtml(exId)}" aria-label="تعديل">${ICONS.edit}</button>
              </div>
            </div>
          `;
        }).join('')
      : '';

    openSheet({
      title: isNew ? 'إضافة يوم جديد' : `تعديل: ${day.name}`,
      html: `
        <form id="dayForm" class="form-stack">
          <div class="field">
            <label class="field-label" for="dayNameInput">اسم اليوم</label>
            <input id="dayNameInput" type="text" class="field-input" required placeholder="مثال: Upper Body" value="${escapeHtml(day ? day.name : '')}">
          </div>
          <div class="field">
            <label class="field-label" for="dayNoteInput">ملاحظة تركيز أو حماية (اختياري)</label>
            <input id="dayNoteInput" type="text" class="field-input" placeholder="مثال: حماية الركبة" value="${escapeHtml(day && day.focusNote ? day.focusNote : '')}">
          </div>
          ${!isNew ? `
            <div>
              <div class="section-heading" style="margin:6px 0 4px;">
                <span>التمارين (${day.exerciseIds.length})</span>
                <button type="button" class="btn-ghost text-accent" id="addExToDayBtn" style="padding-inline:8px;">${ICONS.plus}<span>تمرين جديد</span></button>
              </div>
              ${day.sameAsDayId ? `<div class="muted" style="font-size:0.75rem;margin-bottom:6px;">تعديل الأوزان أو التكرارات يظهر أيضاً في اليوم المرتبط لأن التمرين مشترك.</div>` : ''}
              <div>${exercisesListHtml || '<p class="muted" style="font-size:0.875rem;">لا توجد تمارين بعد.</p>'}</div>
            </div>
          ` : ''}
          <div class="sheet-actions">
            <button type="submit" class="btn btn-primary btn-block">${isNew ? 'إضافة اليوم' : 'حفظ التغييرات'}</button>
            ${!isNew && state.programs.length > 1 ? `<button type="button" class="btn btn-danger btn-block" id="deleteDayBtn">${ICONS.trash}<span>حذف اليوم</span></button>` : ''}
          </div>
        </form>
      `,
      onMount: (body) => {
        body.querySelector('#dayForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const name = body.querySelector('#dayNameInput').value.trim();
          const focusNote = body.querySelector('#dayNoteInput').value.trim() || null;
          if (!name) return;
          if (isNew) {
            const newDay = {
              id: uid('day'),
              order: state.programs.length + 1,
              name,
              focusNote,
              exerciseIds: []
            };
            state.programs.push(newDay);
            persistState();
            closeSheet();
            renderSchedule();
            showToast(`تمت إضافة "${name}"`, { type: 'success' });
          } else {
            day.name = name;
            day.focusNote = focusNote;
            persistState();
            closeSheet();
            render();
            showToast('تم حفظ تعديلات اليوم', { type: 'success' });
          }
        });

        if (!isNew && day) {
          const addExBtn = body.querySelector('#addExToDayBtn');
          if (addExBtn) addExBtn.addEventListener('click', () => openExerciseSheet(day.id, null));

          body.querySelectorAll('[data-sheet-edit-ex]').forEach(btn => {
            btn.addEventListener('click', () => openExerciseSheet(day.id, btn.dataset.sheetEditEx));
          });

          body.querySelectorAll('[data-move-ex]').forEach(btn => {
            btn.addEventListener('click', () => {
              const exId = btn.dataset.moveEx;
              const dir = Number(btn.dataset.dir);
              const i = day.exerciseIds.indexOf(exId);
              const target = i + dir;
              if (i < 0 || target < 0 || target >= day.exerciseIds.length) return;
              const tmp = day.exerciseIds[i];
              day.exerciseIds[i] = day.exerciseIds[target];
              day.exerciseIds[target] = tmp;
              persistState();
              openDaySheet(day.id);
              renderSchedule();
            });
          });

          const delBtn = body.querySelector('#deleteDayBtn');
          if (delBtn) {
            delBtn.addEventListener('click', () => {
              openConfirmSheet({
                title: `حذف "${day.name}"؟`,
                message: 'سيتم إزالة هذا اليوم من الجدول، بينما تبقى جلساتك السابقة محفوظة في السجل.',
                confirmLabel: 'حذف اليوم',
                confirmClass: 'btn-danger',
                onConfirm: () => {
                  state.programs = state.programs.filter(p => p.id !== day.id);
                  state.programs.forEach((p, idx) => { p.order = idx + 1; });
                  if (state.settings.activeProgramDayId === day.id) {
                    state.settings.activeProgramDayId = state.programs[0].id;
                    draft = null;
                    persistDraft();
                  }
                  persistState();
                  renderSchedule();
                  showToast(`تم حذف "${day.name}"`);
                }
              });
            });
          }
        }
      }
    });
  }

  function openExerciseSheet(dayId, exId) {
    const isNew = !exId;
    const day = state.programs.find(p => p.id === dayId);
    const ex = isNew ? null : state.exercises[exId];
    const tracking = ex ? ex.trackingType : 'weighted_reps';

    openSheet({
      title: isNew ? 'إضافة تمرين جديد' : 'تعديل التمرين',
      html: `
        <form id="exerciseForm" class="form-stack">
          <div class="field">
            <label class="field-label" for="exNameInput">اسم التمرين (إنجليزي أو عربي)</label>
            <input id="exNameInput" type="text" class="field-input" required placeholder="مثال: Cable Lateral Raise" value="${escapeHtml(ex ? ex.name : '')}">
          </div>
          <div class="field">
            <label class="field-label" for="exNameArInput">وصف عربي مختصر (اختياري)</label>
            <input id="exNameArInput" type="text" class="field-input" placeholder="مثال: رفرفة جانبي بالكيبل" value="${escapeHtml(ex && ex.nameAr ? ex.nameAr : '')}">
          </div>
          <div class="form-row-2">
            <div class="field">
              <label class="field-label" for="exTypeSelect">نوع التتبع</label>
              <select id="exTypeSelect" class="field-select">
                <option value="weighted_reps" ${tracking === 'weighted_reps' ? 'selected' : ''}>وزن + عدات</option>
                <option value="bodyweight_reps" ${tracking === 'bodyweight_reps' ? 'selected' : ''}>وزن الجسم + عدات</option>
                <option value="duration" ${tracking === 'duration' ? 'selected' : ''}>مدة زمنية (ثوانٍ)</option>
                <option value="cardio" ${tracking === 'cardio' ? 'selected' : ''}>كارديو</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label" for="exCategorySelect">نوع التمرين (للراحة)</label>
              <select id="exCategorySelect" class="field-select">
                <option value="compound" ${(ex ? ex.category : 'compound') === 'compound' ? 'selected' : ''}>أساسي (90-120ث)</option>
                <option value="isolation" ${(ex && ex.category === 'isolation') ? 'selected' : ''}>عزل (60ث)</option>
                <option value="cardio" ${(ex && ex.category === 'cardio') ? 'selected' : ''}>كارديو</option>
              </select>
            </div>
          </div>

          <div id="exDynamicFields" class="form-stack"></div>

          <div class="field">
            <label class="field-label" for="exSafetyInput">ملاحظة أداء أو حماية (اختياري)</label>
            <input id="exSafetyInput" type="text" class="field-input" placeholder="مثال: تحكم في النزول وتجنب قفل الركبة" value="${escapeHtml(ex && ex.safetyNote ? ex.safetyNote : '')}">
          </div>

          <div class="sheet-actions">
            <button type="submit" class="btn btn-primary btn-block">${isNew ? 'إضافة التمرين' : 'حفظ التغييرات'}</button>
            ${!isNew && day ? `<button type="button" class="btn btn-danger btn-block" id="deleteExBtn">${ICONS.trash}<span>حذف التمرين من اليوم</span></button>` : ''}
          </div>
        </form>
      `,
      onMount: (body) => {
        const typeSelect = body.querySelector('#exTypeSelect');
        const catSelect = body.querySelector('#exCategorySelect');
        const dyn = body.querySelector('#exDynamicFields');

        function renderDynFields(typeVal) {
          if (typeVal === 'cardio') {
            dyn.innerHTML = `
              <div class="form-row-3">
                <div class="field">
                  <label class="field-label" for="exCardioDur">المدة (د)</label>
                  <input id="exCardioDur" type="number" min="1" step="1" class="field-input num" value="${ex && ex.defaultDurationMin ? ex.defaultDurationMin : 30}">
                </div>
                <div class="field">
                  <label class="field-label" for="exCardioInc">الميل</label>
                  <input id="exCardioInc" type="number" min="0" step="0.5" class="field-input num" value="${ex && ex.defaultIncline != null ? ex.defaultIncline : 10}">
                </div>
                <div class="field">
                  <label class="field-label" for="exCardioSpd">السرعة</label>
                  <input id="exCardioSpd" type="number" min="0.5" step="0.1" class="field-input num" value="${ex && ex.defaultSpeedKmh != null ? ex.defaultSpeedKmh : 4.5}">
                </div>
              </div>
            `;
            return;
          }
          if (typeVal === 'duration') {
            dyn.innerHTML = `
              <div class="form-row-3">
                <div class="field">
                  <label class="field-label" for="exSets">الجولات</label>
                  <input id="exSets" type="number" min="1" step="1" class="field-input num" value="${ex ? ex.defaultSets || 3 : 3}">
                </div>
                <div class="field">
                  <label class="field-label" for="exDurSec">المدة (ث)</label>
                  <input id="exDurSec" type="number" min="10" step="5" class="field-input num" value="${ex ? ex.durationSecMax || 60 : 60}">
                </div>
                <div class="field">
                  <label class="field-label" for="exRestSec">الراحة (ث)</label>
                  <input id="exRestSec" type="number" min="15" step="15" class="field-input num" value="${ex ? ex.restSeconds || 60 : 60}">
                </div>
              </div>
            `;
            return;
          }
          const isWeighted = typeVal === 'weighted_reps';
          dyn.innerHTML = `
            <div class="form-row-3">
              <div class="field">
                <label class="field-label" for="exSets">الجولات</label>
                <input id="exSets" type="number" min="1" step="1" class="field-input num" value="${ex ? ex.defaultSets || 3 : 3}">
              </div>
              <div class="field">
                <label class="field-label" for="exRepMin">أدنى عدات</label>
                <input id="exRepMin" type="number" min="1" step="1" class="field-input num" value="${ex ? ex.repMin || 8 : 8}">
              </div>
              <div class="field">
                <label class="field-label" for="exRepMax">أعلى عدات</label>
                <input id="exRepMax" type="number" min="1" step="1" class="field-input num" value="${ex ? ex.repMax || 12 : 12}">
              </div>
            </div>
            ${isWeighted ? `
              <div class="form-row-3">
                <div class="field">
                  <label class="field-label" for="exWeight">الوزن (كغ)</label>
                  <input id="exWeight" type="number" min="0" step="0.5" class="field-input num" value="${ex ? formatNumber(ex.currentWeightKg || 0) : 10}">
                </div>
                <div class="field">
                  <label class="field-label" for="exInc">الزيادة (كغ)</label>
                  <input id="exInc" type="number" min="0.5" step="0.5" class="field-input num" value="${ex ? formatNumber(ex.incrementKg || 2.5) : 2.5}">
                </div>
                <div class="field">
                  <label class="field-label" for="exRestSec">الراحة (ث)</label>
                  <input id="exRestSec" type="number" min="15" step="15" class="field-input num" value="${ex ? ex.restSeconds || 90 : 90}">
                </div>
              </div>
              <div class="field">
                <label class="field-label" for="exLoadMode">طريقة احتساب الوزن</label>
                <select id="exLoadMode" class="field-select">
                  <option value="total" ${(ex ? ex.loadMode : 'total') === 'total' ? 'selected' : ''}>وزن إجمالي</option>
                  <option value="per_hand" ${(ex && ex.loadMode === 'per_hand') ? 'selected' : ''}>لكل يد (دمبل)</option>
                  <option value="per_side" ${(ex && ex.loadMode === 'per_side') ? 'selected' : ''}>لكل جهة (منفصل)</option>
                </select>
              </div>
            ` : `
              <div class="field">
                <label class="field-label" for="exRestSec">الراحة بين الجولات (ثانية)</label>
                <input id="exRestSec" type="number" min="15" step="15" class="field-input num" value="${ex ? ex.restSeconds || 60 : 60}">
              </div>
            `}
          `;
        }

        renderDynFields(typeSelect.value);
        typeSelect.addEventListener('change', () => {
          if (typeSelect.value === 'cardio') catSelect.value = 'cardio';
          renderDynFields(typeSelect.value);
        });
        catSelect.addEventListener('change', () => {
          const restInput = body.querySelector('#exRestSec');
          if (restInput && isNew) {
            restInput.value = catSelect.value === 'compound' ? 120 : 60;
          }
        });

        body.querySelector('#exerciseForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const name = body.querySelector('#exNameInput').value.trim();
          if (!name) return;
          const t = typeSelect.value;
          const payload = {
            id: isNew ? slugifyId(name) : ex.id,
            name,
            nameAr: body.querySelector('#exNameArInput').value.trim() || null,
            trackingType: t,
            category: catSelect.value,
            safetyNote: body.querySelector('#exSafetyInput').value.trim() || null
          };

          if (t === 'cardio') {
            payload.loadMode = 'none';
            payload.restSeconds = 0;
            payload.defaultDurationMin = Math.max(1, Number(body.querySelector('#exCardioDur').value) || 30);
            payload.defaultIncline = Math.max(0, Number(body.querySelector('#exCardioInc').value) || 0);
            payload.defaultSpeedKmh = Math.max(0.5, Number(body.querySelector('#exCardioSpd').value) || 4.5);
          } else if (t === 'duration') {
            payload.loadMode = 'bodyweight';
            payload.defaultSets = Math.max(1, Number(body.querySelector('#exSets').value) || 3);
            const dur = Math.max(5, Number(body.querySelector('#exDurSec').value) || 60);
            payload.durationSecMin = dur;
            payload.durationSecMax = dur;
            payload.incrementSec = ex && ex.incrementSec ? ex.incrementSec : 10;
            payload.restSeconds = Math.max(15, Number(body.querySelector('#exRestSec').value) || 60);
          } else {
            payload.defaultSets = Math.max(1, Number(body.querySelector('#exSets').value) || 3);
            const rMin = Math.max(1, Number(body.querySelector('#exRepMin').value) || 8);
            const rMax = Math.max(rMin, Number(body.querySelector('#exRepMax').value) || rMin);
            payload.repMin = rMin;
            payload.repMax = rMax;
            payload.restSeconds = Math.max(15, Number(body.querySelector('#exRestSec').value) || 60);
            if (t === 'weighted_reps') {
              payload.currentWeightKg = Math.max(0, Number(body.querySelector('#exWeight').value) || 0);
              payload.incrementKg = Math.max(0.5, Number(body.querySelector('#exInc').value) || 2.5);
              payload.loadMode = body.querySelector('#exLoadMode').value;
            } else {
              payload.currentWeightKg = 0;
              payload.incrementKg = 0;
              payload.loadMode = 'bodyweight';
            }
          }

          state.exercises[payload.id] = payload;
          if (isNew && day) {
            day.exerciseIds.push(payload.id);
          }

          // Update uncompleted draft sets for this exercise
          if (draft && draft.entries[payload.id]) {
            if (t === 'cardio' && draft.entries[payload.id].cardio && !draft.entries[payload.id].cardio.completed) {
              draft.entries[payload.id].cardio.durationMin = payload.defaultDurationMin;
              draft.entries[payload.id].cardio.incline = payload.defaultIncline;
              draft.entries[payload.id].cardio.speedKmh = payload.defaultSpeedKmh;
            } else if (Array.isArray(draft.entries[payload.id].sets)) {
              draft.entries[payload.id].sets.forEach(st => {
                if (!st.completed && t === 'weighted_reps') st.weightKg = payload.currentWeightKg;
                if (!st.completed && t === 'duration') st.durationSec = payload.durationSecMax;
              });
            }
            persistDraft();
          }

          persistState();
          closeSheet();
          render();
          showToast(isNew ? `تمت إضافة "${name}"` : `تم تحديث "${name}"`, { type: 'success' });
        });

        const delExBtn = body.querySelector('#deleteExBtn');
        if (delExBtn && day && ex) {
          delExBtn.addEventListener('click', () => {
            openConfirmSheet({
              title: 'حذف التمرين؟',
              message: `إزالة "${ex.name}" من يوم "${day.name}"؟ تبقى البيانات المسجلة سابقاً في السجل.`,
              confirmLabel: 'حذف التمرين',
              confirmClass: 'btn-danger',
              onConfirm: () => {
                day.exerciseIds = day.exerciseIds.filter(id => id !== ex.id);
                if (draft && draft.programDayId === day.id) {
                  delete draft.entries[ex.id];
                  persistDraft();
                }
                persistState();
                render();
                showToast(`تم حذف "${ex.name}" من ${day.name}`);
              }
            });
          });
        }
      }
    });
  }

  /* ─────────────────────────── Screen 3: Progress ─────────────────────────── */
  function renderProgress() {
    appMain.innerHTML = `
      <header class="page-header">
        <div>
          <h1 class="page-title">التقدم والقياسات</h1>
          <p class="page-subtitle">تحليل الجسم بمعادلة البحرية الأمريكية وتطور الأوزان</p>
        </div>
      </header>
      <div class="segmented" role="tablist" aria-label="عرض التقدم">
        <button type="button" class="segmented-btn ${progressSubTab === 'measurements' ? 'is-active' : ''}" data-prog-tab="measurements">القياسات</button>
        <button type="button" class="segmented-btn ${progressSubTab === 'weights' ? 'is-active' : ''}" data-prog-tab="weights">الأوزان</button>
      </div>
      <div id="progressContent"></div>
    `;

    appMain.querySelectorAll('[data-prog-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        progressSubTab = btn.dataset.progTab;
        renderProgress();
      });
    });

    const container = document.getElementById('progressContent');
    if (progressSubTab === 'measurements') renderProgressMeasurements(container);
    else renderProgressWeights(container);
  }

  function renderProgressMeasurements(container) {
    const asc = getSortedMeasurementsAsc();
    const latest = asc[asc.length - 1] || null;
    const prev = asc.length >= 2 ? asc[asc.length - 2] : null;

    const latestBf = latest && latest.derived ? latest.derived.bodyFatPct : null;
    const prevBf = prev && prev.derived ? prev.derived.bodyFatPct : null;
    const bfDelta = latestBf != null && prevBf != null ? Math.round((latestBf - prevBf) * 100) / 100 : null;

    const metricMeta = {
      weightKg: { label: 'الوزن', unit: 'كغ', get: m => Number(m.weightKg) },
      waistCm: { label: 'الخصر', unit: 'سم', get: m => Number(m.waistCm) },
      bodyFatPct: { label: 'نسبة الدهون', unit: '%', get: m => m.derived ? Number(m.derived.bodyFatPct) : NaN },
      chestCm: { label: 'الصدر', unit: 'سم', get: m => Number(m.chestCm) }
    };
    const activeMeta = metricMeta[progressMetric] || metricMeta.weightKg;
    const chartPoints = asc
      .map(m => ({ date: m.date, value: activeMeta.get(m) }))
      .filter(p => isFinite(p.value) && p.value > 0);

    const deltaBadge = (cur, old, unit, invertGood = false) => {
      if (old == null || !isFinite(cur) || !isFinite(old)) return '';
      const d = Math.round((cur - old) * 100) / 100;
      if (d === 0) return '<span class="muted num" style="font-size:0.75rem;">ثابت</span>';
      const isGood = invertGood ? d < 0 : d > 0;
      return `<span class="num ${isGood ? 'text-success' : 'muted'}" style="font-size:0.75rem;"><span class="ltr-num">${d > 0 ? '+' : ''}${formatNumber(d)}</span> ${unit}</span>`;
    };

    const bodyRows = latest ? [
      { label: 'الوزن', val: latest.weightKg, old: prev ? prev.weightKg : null, unit: 'كغ', inv: true },
      { label: 'الطول', val: latest.heightCm || state.profile.heightCm, old: null, unit: 'سم', inv: false },
      { label: 'الرقبة', val: latest.neckCm, old: prev ? prev.neckCm : null, unit: 'سم', inv: false },
      { label: 'الخصر', val: latest.waistCm, old: prev ? prev.waistCm : null, unit: 'سم', inv: true },
      { label: 'الصدر', val: latest.chestCm, old: prev ? prev.chestCm : null, unit: 'سم', inv: false },
      { label: 'الفخذ', val: latest.thighCm, old: prev ? prev.thighCm : null, unit: 'سم', inv: false },
      { label: 'البايسبس', val: latest.bicepsCm, old: prev ? prev.bicepsCm : null, unit: 'سم', inv: false }
    ] : [];

    container.innerHTML = `
      ${latest ? `
        <section class="card">
          <div class="bf-summary-top">
            <div>
              <div class="muted" style="font-size:0.8125rem;margin-bottom:4px;">نسبة الدهون التقديرية (US Navy)</div>
              <div class="bf-value num">${latestBf != null ? `${formatNumber(latestBf)}%` : '—'}</div>
            </div>
            <div style="text-align:left;">
              ${bfDelta != null ? `<div class="badge-inline ${bfDelta <= 0 ? 'badge-success' : 'badge-neutral'} ltr-num">${bfDelta > 0 ? '+' : ''}${formatNumber(bfDelta)}%</div>` : `<div class="badge-inline badge-neutral num">${escapeHtml(formatArabicShortDate(latest.date))}</div>`}
            </div>
          </div>
          <div class="bf-stats-grid">
            <div>
              <div class="bf-stat-label">كتلة الدهون</div>
              <div class="bf-stat-value num">${latest.derived && latest.derived.fatMassKg != null ? `${formatNumber(latest.derived.fatMassKg)} كغ` : '—'}</div>
            </div>
            <div>
              <div class="bf-stat-label">الكتلة الصافية</div>
              <div class="bf-stat-value num">${latest.derived && latest.derived.leanBodyMassKg != null ? `${formatNumber(latest.derived.leanBodyMassKg)} كغ` : '—'}</div>
            </div>
            <div>
              <div class="bf-stat-label">الخصر / الطول</div>
              <div class="bf-stat-value num">${latest.derived && latest.derived.waistToHeightRatio != null ? formatNumber(latest.derived.waistToHeightRatio, 2) : '—'}</div>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="metric-tabs" role="tablist" aria-label="المؤشر">
            ${Object.entries(metricMeta).map(([key, meta]) => `
              <button type="button" class="metric-tab ${progressMetric === key ? 'is-active' : ''}" data-metric="${key}">${meta.label}</button>
            `).join('')}
          </div>
          ${buildSvgLineChart(chartPoints, { unit: activeMeta.unit, color: '#EB6D2C', chartId: 'measChart' })}
        </section>

        <h2 class="section-heading">
          <span>آخر القياسات المسجلة</span>
          <span class="section-note num">${escapeHtml(formatArabicDate(latest.date))}</span>
        </h2>
        <div class="card card-flush">
          ${bodyRows.map(r => `
            <div class="list-row">
              <div class="list-row-main"><div class="list-row-title">${r.label}</div></div>
              <div class="list-row-end" style="gap:10px;">
                ${deltaBadge(r.val, r.old, r.unit, r.inv)}
                <strong class="num">${isFinite(Number(r.val)) && Number(r.val) > 0 ? `${formatNumber(Number(r.val))} ${r.unit}` : '—'}</strong>
              </div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <button type="button" class="btn btn-primary btn-block" id="addMeasurementBtn" style="margin-top:8px;">
        ${ICONS.plus}<span>تسجيل قياسات جديدة</span>
      </button>

      ${asc.length > 1 ? `
        <h2 class="section-heading">سجل القياسات</h2>
        <div class="card card-flush">
          ${[...asc].reverse().map(m => `
            <div class="list-row">
              <div class="list-row-main">
                <div class="list-row-title num">${escapeHtml(formatArabicDate(m.date))}</div>
                <div class="list-row-sub num">${formatNumber(m.weightKg)} كغ • خصر ${formatNumber(m.waistCm)} سم • دهون ${m.derived ? `${formatNumber(m.derived.bodyFatPct)}%` : '—'}</div>
              </div>
              ${asc.length > 1 ? `<button type="button" class="icon-btn" data-delete-meas="${escapeHtml(m.id)}" aria-label="حذف القياس">${ICONS.trash}</button>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;

    container.querySelectorAll('[data-metric]').forEach(btn => {
      btn.addEventListener('click', () => {
        progressMetric = btn.dataset.metric;
        renderProgressMeasurements(container);
      });
    });

    bindChartInteractions(container, chartPoints, activeMeta.unit, 'measChart');

    container.querySelector('#addMeasurementBtn').addEventListener('click', () => openMeasurementSheet(latest));

    container.querySelectorAll('[data-delete-meas]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deleteMeas;
        openConfirmSheet({
          title: 'حذف سجل القياس؟',
          message: 'سيتم حذف هذه القراءة من منحنى التقدم.',
          confirmLabel: 'حذف',
          confirmClass: 'btn-danger',
          onConfirm: () => {
            state.measurements = state.measurements.filter(m => m.id !== id);
            persistState();
            renderProgress();
            showToast('تم حذف القياس');
          }
        });
      });
    });
  }

  function renderProgressWeights(container) {
    const weightedList = Object.values(state.exercises).filter(e => e.trackingType === 'weighted_reps');
    if (weightedList.length === 0) {
      container.innerHTML = '<div class="card empty-state"><p class="empty-state-text">لا توجد تمارين أوزان بعد.</p></div>';
      return;
    }

    if (!state.exercises[selectedExerciseId] || state.exercises[selectedExerciseId].trackingType !== 'weighted_reps') {
      selectedExerciseId = weightedList[0].id;
    }

    const activeEx = state.exercises[selectedExerciseId];
    const series = getExerciseHistorySeries(activeEx.id);
    const readyExercises = weightedList.filter(ex => evaluateProgression(ex).status === 'ready');

    container.innerHTML = `
      <section class="card">
        <div class="field" style="margin-bottom:12px;">
          <label class="field-label" for="exerciseProgressSelect">اختر التمرين</label>
          <select id="exerciseProgressSelect" class="field-select" style="direction:ltr;text-align:right;">
            ${weightedList.map(ex => `<option value="${escapeHtml(ex.id)}" ${ex.id === activeEx.id ? 'selected' : ''}>${escapeHtml(ex.name)} — ${formatNumber(ex.currentWeightKg)} kg</option>`).join('')}
          </select>
        </div>
        ${series.length > 0
          ? buildSvgLineChart(series, { unit: 'كغ', color: '#EB6D2C', chartId: 'exChart' })
          : `<div class="chart-empty">لا توجد حصص مسجلة لـ <strong style="direction:ltr;unicode-bidi:isolate;">${escapeHtml(activeEx.name)}</strong> بعد.<br>سجّل حصتك الأولى من تبويب "اليوم" ليظهر المنحنى.</div>`
        }
      </section>

      ${readyExercises.length > 0 ? `
        <h2 class="section-heading">جاهز لزيادة الوزن</h2>
        <div class="card card-flush">
          ${readyExercises.map(ex => {
            const p = evaluateProgression(ex);
            return `
              <div class="list-row">
                <div class="list-row-main">
                  <div class="list-row-title" style="direction:ltr;text-align:right;unicode-bidi:isolate;">${escapeHtml(ex.name)}</div>
                  <div class="list-row-sub text-success num">${formatNumber(ex.currentWeightKg)} ← ${formatNumber(p.suggestedWeightKg)} كغ</div>
                </div>
                <button type="button" class="btn btn-success btn-sm" data-prog-bump="${escapeHtml(ex.id)}" data-prog-weight="${p.suggestedWeightKg}">اعتماد</button>
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <h2 class="section-heading">جميع تمارين الأوزان</h2>
      <div class="card card-flush">
        ${weightedList.map(ex => {
          const pts = getExerciseHistorySeries(ex.id);
          const best = pts.length ? pts.reduce((a, b) => b.value > a.value ? b : a, pts[0]) : null;
          return `
            <button type="button" class="list-row list-row-clickable" data-pick-ex="${escapeHtml(ex.id)}">
              <div class="list-row-main">
                <div class="list-row-title" style="direction:ltr;text-align:right;unicode-bidi:isolate;">${escapeHtml(ex.name)}</div>
                <div class="list-row-sub num">${escapeHtml(getTargetRangeText(ex))}${best ? ` • أعلى وزن: ${formatNumber(best.value)} كغ (${best.reps} عدة)` : ''}</div>
              </div>
              <div class="list-row-end">
                <strong class="num">${formatNumber(ex.currentWeightKg)} كغ</strong>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;

    container.querySelector('#exerciseProgressSelect').addEventListener('change', (e) => {
      selectedExerciseId = e.target.value;
      renderProgressWeights(container);
    });

    container.querySelectorAll('[data-pick-ex]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedExerciseId = btn.dataset.pickEx;
        renderProgressWeights(container);
      });
    });

    container.querySelectorAll('[data-prog-bump]').forEach(btn => {
      btn.addEventListener('click', () => {
        openBumpWeightSheet(btn.dataset.progBump, Number(btn.dataset.progWeight));
      });
    });

    if (series.length > 0) bindChartInteractions(container, series, 'كغ', 'exChart');
  }

  function bindChartInteractions(container, points, unit, chartId) {
    const readout = container.querySelector(`#readout-${chartId}`);
    if (!readout) return;
    container.querySelectorAll(`[data-chart-point="${chartId}"]`).forEach(dot => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.pointIndex);
        const p = points[idx];
        if (!p) return;
        const extra = p.reps ? ` × ${p.reps} عدة (1RM ≈ ${formatNumber(p.est1RM)})` : '';
        readout.innerHTML = `
          <span><strong style="color:var(--text-primary);" class="num">${formatNumber(p.value)} ${escapeHtml(unit)}</strong>${escapeHtml(extra)}</span>
          <span class="num">${escapeHtml(formatArabicDate(p.date))}</span>
        `;
      });
    });
  }

  function openMeasurementSheet(latest) {
    const isFemale = state.profile.sex === 'female';
    openSheet({
      title: 'تسجيل قياسات جديدة',
      html: `
        <form id="measForm" class="form-stack">
          <div class="preview-strip" id="liveNavyPreview">
            <span class="muted">نسبة الدهون التقديرية</span>
            <strong class="num text-accent" style="font-size:1.125rem;">—</strong>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label class="field-label" for="mDate">التاريخ</label>
              <input id="mDate" type="date" class="field-input num" required value="${Data.todayIso()}">
            </div>
            <div class="field">
              <label class="field-label" for="mWeight">الوزن (كغ)</label>
              <input id="mWeight" type="number" inputmode="decimal" step="0.1" min="20" class="field-input num" required value="${latest ? latest.weightKg : 75.5}">
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label class="field-label" for="mHeight">الطول (سم)</label>
              <input id="mHeight" type="number" inputmode="decimal" step="0.5" min="100" class="field-input num" required value="${state.profile.heightCm}">
            </div>
            <div class="field">
              <label class="field-label" for="mNeck">الرقبة (سم)</label>
              <input id="mNeck" type="number" inputmode="decimal" step="0.1" min="15" class="field-input num" required value="${latest ? latest.neckCm : 39}">
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label class="field-label" for="mWaist">الخصر (سم)</label>
              <input id="mWaist" type="number" inputmode="decimal" step="0.1" min="30" class="field-input num" required value="${latest ? latest.waistCm : 93}">
            </div>
            <div class="field">
              <label class="field-label" for="mChest">الصدر (سم)</label>
              <input id="mChest" type="number" inputmode="decimal" step="0.1" min="40" class="field-input num" value="${latest ? latest.chestCm : 102}">
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label class="field-label" for="mThigh">الفخذ (سم)</label>
              <input id="mThigh" type="number" inputmode="decimal" step="0.1" min="20" class="field-input num" value="${latest ? latest.thighCm : 60}">
            </div>
            <div class="field">
              <label class="field-label" for="mBiceps">البايسبس (سم)</label>
              <input id="mBiceps" type="number" inputmode="decimal" step="0.1" min="15" class="field-input num" value="${latest ? latest.bicepsCm : 38}">
            </div>
          </div>
          ${isFemale ? `
            <div class="field">
              <label class="field-label" for="mHip">محيط الورك (سم - مطلوب للإناث)</label>
              <input id="mHip" type="number" inputmode="decimal" step="0.1" min="40" class="field-input num" required value="${latest && latest.hipCm ? latest.hipCm : ''}">
            </div>
          ` : ''}
          <div id="measError" class="field-error" hidden></div>
          <div class="sheet-actions">
            <button type="submit" class="btn btn-primary btn-block">حفظ القياس</button>
          </div>
        </form>
      `,
      onMount: (body) => {
        const previewEl = body.querySelector('#liveNavyPreview');
        const errEl = body.querySelector('#measError');

        function readForm() {
          return {
            date: body.querySelector('#mDate').value || Data.todayIso(),
            weightKg: Number(body.querySelector('#mWeight').value),
            heightCm: Number(body.querySelector('#mHeight').value),
            neckCm: Number(body.querySelector('#mNeck').value),
            waistCm: Number(body.querySelector('#mWaist').value),
            chestCm: Number(body.querySelector('#mChest').value) || null,
            thighCm: Number(body.querySelector('#mThigh').value) || null,
            bicepsCm: Number(body.querySelector('#mBiceps').value) || null,
            hipCm: isFemale ? Number(body.querySelector('#mHip').value) : null
          };
        }

        function updatePreview() {
          const vals = readForm();
          const res = Data.calculateUSNavy({ ...vals, sex: state.profile.sex });
          if (res.valid) {
            errEl.hidden = true;
            previewEl.innerHTML = `
              <span class="muted">نسبة الدهون (${res.outOfRange ? 'تحقق من القيم' : 'US Navy'})</span>
              <strong class="num text-accent" style="font-size:1.125rem;">${formatNumber(res.bodyFatPct)}% • صافي ${formatNumber(res.leanBodyMassKg)} كغ</strong>
            `;
          } else {
            previewEl.innerHTML = `<span class="muted">نسبة الدهون التقديرية</span><strong class="muted">—</strong>`;
            errEl.textContent = res.error;
            errEl.hidden = false;
          }
        }

        body.querySelectorAll('input').forEach(inp => inp.addEventListener('input', updatePreview));
        updatePreview();

        body.querySelector('#measForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const vals = readForm();
          const res = Data.calculateUSNavy({ ...vals, sex: state.profile.sex });
          if (!res.valid) {
            errEl.textContent = res.error;
            errEl.hidden = false;
            return;
          }
          state.profile.heightCm = vals.heightCm;
          state.measurements.push({
            id: uid('meas'),
            date: vals.date,
            weightKg: vals.weightKg,
            heightCm: vals.heightCm,
            neckCm: vals.neckCm,
            waistCm: vals.waistCm,
            chestCm: vals.chestCm,
            thighCm: vals.thighCm,
            bicepsCm: vals.bicepsCm,
            hipCm: vals.hipCm,
            derived: {
              bodyFatPct: res.bodyFatPct,
              fatMassKg: res.fatMassKg,
              leanBodyMassKg: res.leanBodyMassKg,
              waistToHeightRatio: res.waistToHeightRatio
            },
            notes: ''
          });
          persistState();
          closeSheet();
          renderProgress();
          showToast(`تم حفظ القياس (${formatNumber(res.bodyFatPct)}% دهون)`, { type: 'success' });
        });
      }
    });
  }

  /* ─────────────────────────── Screen 4: History & Settings ─────────────────────────── */
  function computeSessionVolume(session) {
    let volume = 0;
    let setsCount = 0;
    let cardioMin = 0;
    for (const e of session.entries || []) {
      if (e.cardio && e.cardio.completed) {
        setsCount += 1;
        cardioMin += Number(e.cardio.durationMin) || 0;
      } else if (Array.isArray(e.sets)) {
        for (const st of e.sets) {
          if (!st.completed) continue;
          setsCount += 1;
          if (e.trackingType === 'weighted_reps') {
            const mult = e.loadMode === 'per_hand' || e.loadMode === 'per_side' ? 2 : 1;
            volume += (Number(st.weightKg) || 0) * (Number(st.reps) || 0) * mult;
          }
        }
      }
    }
    return { volume: Math.round(volume), setsCount, cardioMin: Math.round(cardioMin) };
  }

  function renderHistory() {
    const sessions = getSortedSessions();
    const groups = new Map();
    for (const s of sessions) {
      const label = formatArabicMonthYear(s.date);
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(s);
    }

    let archiveHtml = '';
    if (sessions.length === 0) {
      archiveHtml = `
        <div class="card empty-state">
          <div class="empty-state-icon">${ICONS.historyEmpty}</div>
          <h2 class="empty-state-title">لا توجد حصص مسجلة بعد</h2>
          <p class="empty-state-text">ابدأ أول تمرين من شاشة "اليوم" وسيظهر أرشيف حصصك هنا تلقائياً.</p>
          <button type="button" class="btn btn-primary" data-action="start-today">ابدأ تمرين اليوم</button>
        </div>
      `;
    } else {
      for (const [monthLabel, items] of groups.entries()) {
        archiveHtml += `
          <div class="month-heading">${escapeHtml(monthLabel)}</div>
          <div class="card card-flush">
            ${items.map(s => {
              const stats = computeSessionVolume(s);
              const metaParts = [`${stats.setsCount} جولات`];
              if (stats.volume > 0) metaParts.push(`${stats.volume.toLocaleString('en-US')} كغ`);
              if (stats.cardioMin > 0) metaParts.push(`${stats.cardioMin} دقيقة كارديو`);
              return `
                <button type="button" class="list-row list-row-clickable" data-open-session="${escapeHtml(s.id)}">
                  <div class="list-row-main">
                    <div class="list-row-title">${escapeHtml(s.dayNameSnapshot || 'حصة تمرين')}</div>
                    <div class="list-row-sub num">${escapeHtml(formatArabicDate(s.date))} • ${escapeHtml(metaParts.join(' • '))}</div>
                  </div>
                  <div class="list-row-end muted">${ICONS.chevronLeft}</div>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }
    }

    appMain.innerHTML = `
      <header class="page-header">
        <div>
          <h1 class="page-title">السجل والإعدادات</h1>
          <p class="page-subtitle num">${sessions.length} حصص مسجلة • ${state.measurements.length} قياسات</p>
        </div>
      </header>

      ${archiveHtml}

      <h2 class="section-heading">البيانات والنسخ الاحتياطي</h2>
      <div class="card card-flush">
        <button type="button" class="list-row list-row-clickable" id="profileSettingsBtn">
          <div class="list-row-main">
            <div class="list-row-title">إعدادات الملف الشخصي والراحة</div>
            <div class="list-row-sub num">الطول ${state.profile.heightCm} سم • ${state.profile.sex === 'female' ? 'أنثى' : 'ذكر'} • صوت المؤقت: ${state.settings.soundEnabled !== false ? 'مفعّل' : 'مكتوم'}</div>
          </div>
          <div class="list-row-end muted">${ICONS.sliders}</div>
        </button>
        <button type="button" class="list-row list-row-clickable" id="exportJsonBtn">
          <div class="list-row-main">
            <div class="list-row-title">تصدير JSON</div>
            <div class="list-row-sub">تنزيل نسخة احتياطية كاملة من الجدول والسجل والقياسات</div>
          </div>
          <div class="list-row-end text-accent">${ICONS.download}</div>
        </button>
        <button type="button" class="list-row list-row-clickable" id="importJsonBtn">
          <div class="list-row-main">
            <div class="list-row-title">استيراد JSON</div>
            <div class="list-row-sub">استعادة البيانات من ملف نسخة احتياطية محفوظ مسبقاً</div>
          </div>
          <div class="list-row-end text-accent">${ICONS.upload}</div>
        </button>
        <button type="button" class="list-row list-row-clickable" id="resetDataBtn">
          <div class="list-row-main">
            <div class="list-row-title text-danger">إعادة ضبط البيانات</div>
            <div class="list-row-sub">استرجاع البرنامج الافتراضي ومسح السجل الحالي</div>
          </div>
          <div class="list-row-end text-danger">${ICONS.rotateCcw}</div>
        </button>
      </div>
    `;

    const startTodayBtn = appMain.querySelector('[data-action="start-today"]');
    if (startTodayBtn) startTodayBtn.addEventListener('click', () => setActiveTab('today'));

    appMain.querySelectorAll('[data-open-session]').forEach(btn => {
      btn.addEventListener('click', () => openSessionDetailSheet(btn.dataset.openSession));
    });

    appMain.querySelector('#profileSettingsBtn').addEventListener('click', openProfileSettingsSheet);

    appMain.querySelector('#exportJsonBtn').addEventListener('click', () => {
      const filename = Data.exportJson(state);
      showToast(`تم تصدير ${filename}`, { type: 'success' });
    });

    appMain.querySelector('#importJsonBtn').addEventListener('click', () => {
      importFileInput.value = '';
      importFileInput.click();
    });

    appMain.querySelector('#resetDataBtn').addEventListener('click', () => {
      openConfirmSheet({
        title: 'إعادة ضبط جميع البيانات؟',
        message: 'سيتم مسح جميع الحصص والقياسات المضافة واسترجاع البرنامج والقياسات الافتراضية. يُنصح بتصدير نسخة JSON أولاً.',
        confirmLabel: 'إعادة ضبط البيانات',
        confirmClass: 'btn-danger',
        onConfirm: () => {
          stopPlankTimer();
          stopRestTimer();
          state = Data.resetAllData();
          draft = null;
          render();
          showToast('تمت إعادة ضبط البيانات للقيم الافتراضية', { type: 'success' });
        }
      });
    });
  }

  function openSessionDetailSheet(sessionId) {
    const session = state.sessions.find(s => s.id === sessionId);
    if (!session) return;
    const stats = computeSessionVolume(session);

    const entriesHtml = (session.entries || []).map(e => {
      const exName = e.nameSnapshot || (state.exercises[e.exerciseId] ? state.exercises[e.exerciseId].name : e.exerciseId);
      if (e.cardio) {
        return `
          <div style="padding:10px 0;border-bottom:1px solid var(--border-subtle);">
            <div style="font-weight:700;direction:ltr;text-align:right;unicode-bidi:isolate;">${escapeHtml(exName)}</div>
            <div class="muted num" style="font-size:0.875rem;margin-top:4px;">${e.cardio.durationMin} دقيقة • ميل ${e.cardio.incline} • سرعة ${e.cardio.speedKmh}</div>
          </div>
        `;
      }
      const rows = (e.sets || []).map((st, idx) => {
        if (e.trackingType === 'duration') return `جولة ${idx + 1}: ${st.durationSec} ث`;
        if (e.trackingType === 'bodyweight_reps') return `جولة ${idx + 1}: ${st.reps} عدة`;
        return `جولة ${idx + 1}: ${formatNumber(st.weightKg)} كغ × ${st.reps}`;
      }).join(' • ');
      return `
        <div style="padding:10px 0;border-bottom:1px solid var(--border-subtle);">
          <div style="font-weight:700;direction:ltr;text-align:right;unicode-bidi:isolate;">${escapeHtml(exName)}</div>
          <div class="muted num" style="font-size:0.8125rem;margin-top:4px;line-height:1.7;">${escapeHtml(rows)}</div>
        </div>
      `;
    }).join('');

    openSheet({
      title: session.dayNameSnapshot || 'تفاصيل الحصة',
      html: `
        <div class="form-stack">
          <div class="preview-strip">
            <span class="num">${escapeHtml(formatArabicDate(session.date))}</span>
            <span class="num" style="color:var(--text-primary);font-weight:700;">${stats.setsCount} جولات${stats.volume > 0 ? ` • ${stats.volume.toLocaleString('en-US')} كغ` : ''}</span>
          </div>
          <div>${entriesHtml}</div>
          <div class="sheet-actions">
            <button type="button" class="btn btn-danger btn-block" id="deleteSessionBtn">${ICONS.trash}<span>حذف الحصة</span></button>
          </div>
        </div>
      `,
      onMount: (body) => {
        body.querySelector('#deleteSessionBtn').addEventListener('click', () => {
          openConfirmSheet({
            title: 'حذف هذه الحصة؟',
            message: `سيتم حذف حصة "${session.dayNameSnapshot}" بتاريخ ${formatArabicDate(session.date)}.`,
            confirmLabel: 'حذف الحصة',
            confirmClass: 'btn-danger',
            onConfirm: () => {
              lastSessionUndo = { session, index: state.sessions.findIndex(s => s.id === session.id) };
              state.sessions = state.sessions.filter(s => s.id !== session.id);
              persistState();
              renderHistory();
              showToast('تم حذف الحصة', {
                actionLabel: 'تراجع',
                onAction: () => {
                  if (!lastSessionUndo) return;
                  state.sessions.splice(Math.max(0, lastSessionUndo.index), 0, lastSessionUndo.session);
                  lastSessionUndo = null;
                  persistState();
                  renderHistory();
                }
              });
            }
          });
        });
      }
    });
  }

  function openProfileSettingsSheet() {
    openSheet({
      title: 'إعدادات الملف الشخصي والراحة',
      html: `
        <form id="profileForm" class="form-stack">
          <div class="form-row-2">
            <div class="field">
              <label class="field-label" for="profHeight">الطول (سم)</label>
              <input id="profHeight" type="number" inputmode="decimal" min="100" step="0.5" class="field-input num" required value="${state.profile.heightCm}">
            </div>
            <div class="field">
              <label class="field-label" for="profSex">الجنس (لمعادلة الدهون)</label>
              <select id="profSex" class="field-select">
                <option value="male" ${state.profile.sex === 'male' ? 'selected' : ''}>ذكر</option>
                <option value="female" ${state.profile.sex === 'female' ? 'selected' : ''}>أنثى</option>
              </select>
            </div>
          </div>
          <div class="form-row-2">
            <div class="field">
              <label class="field-label" for="profCompRest">راحة الأساسي (ث)</label>
              <input id="profCompRest" type="number" min="30" step="15" class="field-input num" value="${state.settings.compoundRestSec || 120}">
            </div>
            <div class="field">
              <label class="field-label" for="profIsoRest">راحة العزل (ث)</label>
              <input id="profIsoRest" type="number" min="15" step="15" class="field-input num" value="${state.settings.isolationRestSec || 60}">
            </div>
          </div>
          <label class="list-row" style="padding:10px 12px;border:1px solid var(--border-subtle);border-radius:var(--radius-control);cursor:pointer;">
            <span>تشغيل تنبيه صوتي عند انتهاء الراحة</span>
            <input id="profSound" type="checkbox" ${state.settings.soundEnabled !== false ? 'checked' : ''} style="width:20px;height:20px;accent-color:var(--accent);">
          </label>
          <div class="sheet-actions">
            <button type="submit" class="btn btn-primary btn-block">حفظ الإعدادات</button>
          </div>
        </form>
      `,
      onMount: (body) => {
        body.querySelector('#profileForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const h = Math.max(100, Number(body.querySelector('#profHeight').value) || 165);
          state.profile.heightCm = h;
          state.profile.sex = body.querySelector('#profSex').value === 'female' ? 'female' : 'male';
          state.settings.compoundRestSec = Math.max(30, Number(body.querySelector('#profCompRest').value) || 120);
          state.settings.isolationRestSec = Math.max(15, Number(body.querySelector('#profIsoRest').value) || 60);
          state.settings.soundEnabled = body.querySelector('#profSound').checked;
          state = Data.normalizeState(state);
          persistState();
          closeSheet();
          render();
          showToast('تم حفظ الإعدادات', { type: 'success' });
        });
      }
    });
  }

  function openConfirmSheet({ title, message, confirmLabel, confirmClass = 'btn-primary', onConfirm }) {
    openSheet({
      title,
      html: `
        <div class="form-stack">
          <p style="margin:0;color:var(--text-secondary);font-size:0.9375rem;line-height:1.6;">${escapeHtml(message)}</p>
          <div class="sheet-actions">
            <button type="button" class="btn ${escapeHtml(confirmClass)} btn-block" id="sheetConfirmYes">${escapeHtml(confirmLabel)}</button>
            <button type="button" class="btn btn-secondary btn-block" id="sheetConfirmNo">إلغاء</button>
          </div>
        </div>
      `,
      onMount: (body) => {
        body.querySelector('#sheetConfirmNo').addEventListener('click', closeSheet);
        body.querySelector('#sheetConfirmYes').addEventListener('click', () => {
          closeSheet();
          onConfirm();
        });
      }
    });
  }

  /* ─────────────────────────── JSON Import Handler ─────────────────────────── */
  importFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        const check = Data.validateState(parsed);
        if (!check.valid) {
          showToast(`ملف غير صالح: ${check.error}`, { type: 'danger', duration: 4800 });
          return;
        }
        const normalized = Data.normalizeState(parsed);
        const exportDateText = normalized.exportedAt ? formatArabicDate(normalized.exportedAt.slice(0, 10)) : 'غير محدد';
        openSheet({
          title: 'تأكيد استيراد النسخة الاحتياطية',
          html: `
            <div class="form-stack">
              <p style="margin:0;color:var(--text-secondary);font-size:0.9375rem;">سيتم استبدال البيانات الحالية بمحتوى الملف التالي:</p>
              <div class="card card-flush" style="margin:0;">
                <div class="list-row"><span class="muted">تاريخ التصدير</span><strong class="num">${escapeHtml(exportDateText)}</strong></div>
                <div class="list-row"><span class="muted">أيام الجدول</span><strong class="num">${normalized.programs.length}</strong></div>
                <div class="list-row"><span class="muted">التمارين</span><strong class="num">${Object.keys(normalized.exercises).length}</strong></div>
                <div class="list-row"><span class="muted">الحصص المسجلة</span><strong class="num">${normalized.sessions.length}</strong></div>
                <div class="list-row"><span class="muted">القياسات</span><strong class="num">${normalized.measurements.length}</strong></div>
              </div>
              <div class="sheet-actions">
                <button type="button" class="btn btn-primary btn-block" id="confirmImportBtn">استيراد واستبدال البيانات</button>
                <button type="button" class="btn btn-secondary btn-block" id="cancelImportBtn">إلغاء</button>
              </div>
            </div>
          `,
          onMount: (body) => {
            body.querySelector('#cancelImportBtn').addEventListener('click', closeSheet);
            body.querySelector('#confirmImportBtn').addEventListener('click', () => {
              const previousBackup = JSON.parse(JSON.stringify(state));
              state = normalized;
              if (!persistState()) {
                state = previousBackup;
                closeSheet();
                return;
              }
              stopPlankTimer();
              stopRestTimer();
              draft = null;
              persistDraft();
              closeSheet();
              render();
              showToast('تم استيراد النسخة الاحتياطية بنجاح', { type: 'success' });
            });
          }
        });
      } catch (_err) {
        showToast('تعذّرت قراءة ملف JSON. تأكد من صحة تنسيق الملف.', { type: 'danger', duration: 4800 });
      }
    };
    reader.readAsText(file, 'utf-8');
  });

  /* ─────────────────────────── Initial Boot ─────────────────────────── */
  render();

  /* ─────────────────────────── Service Worker Registration ─────────────────────────── */
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.protocol === 'http:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
        // Ignore registration errors in restricted preview environments
      });
    });
  }
})();
