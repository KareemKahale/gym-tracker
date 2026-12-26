/* Data Layer: Seeded program, measurements, localStorage persistence, and Export/Import validation */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'gym_tracker_v1';
  const DRAFT_KEY = 'gym_tracker_draft_v1';
  const SCHEMA_VERSION = 1;

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function calculateUSNavy(params) {
    const sex = params.sex === 'female' ? 'female' : 'male';
    const heightCm = Number(params.heightCm);
    const weightKg = Number(params.weightKg);
    const neckCm = Number(params.neckCm);
    const waistCm = Number(params.waistCm);
    const hipCm = params.hipCm != null && params.hipCm !== '' ? Number(params.hipCm) : null;

    if (!isFinite(heightCm) || heightCm <= 0) return { valid: false, error: 'أدخل طولاً صحيحاً بالسنتيمتر.' };
    if (!isFinite(neckCm) || neckCm <= 0) return { valid: false, error: 'أدخل محيط رقبة صحيحاً.' };
    if (!isFinite(waistCm) || waistCm <= 0) return { valid: false, error: 'أدخل محيط خصر صحيحاً.' };

    let bf = NaN;
    if (sex === 'female') {
      if (!isFinite(hipCm) || hipCm <= 0) return { valid: false, error: 'أدخل محيط الورك لحساب معادلة الإناث.' };
      const diff = waistCm + hipCm - neckCm;
      if (diff <= 0) return { valid: false, error: 'مجموع الخصر والورك يجب أن يكون أكبر من الرقبة.' };
      const denom = 1.29579 - 0.35004 * Math.log10(diff) + 0.22100 * Math.log10(heightCm);
      if (!isFinite(denom) || denom <= 0) return { valid: false, error: 'القياسات المدخلة غير صالحة للحساب.' };
      bf = 495 / denom - 450;
    } else {
      const diff = waistCm - neckCm;
      if (diff <= 0) return { valid: false, error: 'محيط الخصر يجب أن يكون أكبر من محيط الرقبة.' };
      const denom = 1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(heightCm);
      if (!isFinite(denom) || denom <= 0) return { valid: false, error: 'القياسات المدخلة غير صالحة للحساب.' };
      bf = 495 / denom - 450;
    }

    if (!isFinite(bf)) return { valid: false, error: 'تعذّر حساب نسبة الدهون.' };

    const roundedBf = Math.round(bf * 100) / 100;
    const validWeight = isFinite(weightKg) && weightKg > 0;
    const fatMassKg = validWeight ? Math.round((weightKg * (roundedBf / 100)) * 100) / 100 : null;
    const leanBodyMassKg = validWeight ? Math.round((weightKg - fatMassKg) * 100) / 100 : null;
    const waistToHeightRatio = Math.round((waistCm / heightCm) * 1000) / 1000;
    const outOfRange = roundedBf < 3 || roundedBf > 60;

    return {
      valid: true,
      outOfRange,
      bodyFatPct: roundedBf,
      fatMassKg,
      leanBodyMassKg,
      waistToHeightRatio
    };
  }

  function createSeedState() {
    const initialDate = todayIso();
    const initialDerived = calculateUSNavy({
      sex: 'male',
      heightCm: 165,
      weightKg: 75.5,
      neckCm: 39,
      waistCm: 93
    });

    return {
      schemaVersion: SCHEMA_VERSION,
      exportedAt: null,
      profile: {
        sex: 'male',
        heightCm: 165,
        units: { weight: 'kg', length: 'cm' }
      },
      settings: {
        activeProgramDayId: 'day-1-push',
        compoundRestSec: 120,
        isolationRestSec: 60,
        soundEnabled: true
      },
      exercises: {
        'incline-db-press': {
          id: 'incline-db-press',
          name: 'Incline DB Press',
          nameAr: 'ضغط صدر مائل بالدمبل',
          trackingType: 'weighted_reps',
          loadMode: 'per_hand',
          category: 'compound',
          restSeconds: 120,
          defaultSets: 3,
          repMin: 8,
          repMax: 12,
          currentWeightKg: 30,
          incrementKg: 2.5,
          safetyNote: null
        },
        'flat-db-bench-press': {
          id: 'flat-db-bench-press',
          name: 'Flat DB Bench Press',
          nameAr: 'ضغط صدر مسطح بالدمبل',
          trackingType: 'weighted_reps',
          loadMode: 'per_hand',
          category: 'compound',
          restSeconds: 120,
          defaultSets: 3,
          repMin: 8,
          repMax: 10,
          currentWeightKg: 27.5,
          incrementKg: 2.5,
          safetyNote: null
        },
        'cable-crossover': {
          id: 'cable-crossover',
          name: 'Cable Crossover',
          nameAr: 'تفتيح صدر بالكيبل',
          trackingType: 'weighted_reps',
          loadMode: 'per_side',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 12,
          repMax: 15,
          currentWeightKg: 12.5,
          incrementKg: 2.5,
          safetyNote: null
        },
        'lateral-raises': {
          id: 'lateral-raises',
          name: 'Lateral Raises',
          nameAr: 'رفرفة جانبي للكتف',
          trackingType: 'weighted_reps',
          loadMode: 'per_hand',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 4,
          repMin: 12,
          repMax: 15,
          currentWeightKg: 8,
          incrementKg: 1,
          safetyNote: null
        },
        'triceps-rope-pushdown': {
          id: 'triceps-rope-pushdown',
          name: 'Triceps Rope Pushdown',
          nameAr: 'دفع ترايسبس بالحبل',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 10,
          repMax: 12,
          currentWeightKg: 22.5,
          incrementKg: 2.5,
          safetyNote: null
        },
        'lat-pulldown-uni': {
          id: 'lat-pulldown-uni',
          name: 'Lat Pulldown (Unilateral)',
          nameAr: 'سحب علوي منفصل لكل جهة',
          trackingType: 'weighted_reps',
          loadMode: 'per_side',
          category: 'compound',
          restSeconds: 90,
          defaultSets: 3,
          repMin: 8,
          repMax: 12,
          currentWeightKg: 35,
          incrementKg: 2.5,
          safetyNote: null
        },
        'seated-cable-row': {
          id: 'seated-cable-row',
          name: 'Seated Cable Row',
          nameAr: 'تجديف جالس بالكيبل',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'compound',
          restSeconds: 90,
          defaultSets: 3,
          repMin: 10,
          repMax: 12,
          currentWeightKg: 45,
          incrementKg: 2.5,
          safetyNote: null
        },
        'straight-arm-cable-pulldown': {
          id: 'straight-arm-cable-pulldown',
          name: 'Straight-Arm Cable Pulldown',
          nameAr: 'سحب كيبل بذراع مستقيمة',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 12,
          repMax: 15,
          currentWeightKg: 15,
          incrementKg: 2.5,
          safetyNote: null
        },
        'face-pulls': {
          id: 'face-pulls',
          name: 'Face Pulls',
          nameAr: 'سحب للوجه (كتف خلفي)',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 15,
          repMax: 15,
          currentWeightKg: 15,
          incrementKg: 2.5,
          safetyNote: null
        },
        'bicep-curl': {
          id: 'bicep-curl',
          name: 'Bicep Curl',
          nameAr: 'تبادل/مرجحة بايسبس',
          trackingType: 'weighted_reps',
          loadMode: 'per_hand',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 10,
          repMax: 12,
          currentWeightKg: 12.5,
          incrementKg: 2.5,
          safetyNote: null
        },
        'leg-press': {
          id: 'leg-press',
          name: 'Leg Press',
          nameAr: 'دفع أرجل بالجهاز',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'compound',
          restSeconds: 120,
          defaultSets: 3,
          repMin: 10,
          repMax: 12,
          currentWeightKg: 140,
          incrementKg: 5,
          safetyNote: 'حماية الركبة: تحكّم كامل في النزول وتجنّب قفل المفصل.'
        },
        'romanian-deadlift': {
          id: 'romanian-deadlift',
          name: 'Romanian Deadlift',
          nameAr: 'رفعة رومانية للخلفي',
          trackingType: 'weighted_reps',
          loadMode: 'per_hand',
          category: 'compound',
          restSeconds: 120,
          defaultSets: 3,
          repMin: 10,
          repMax: 12,
          currentWeightKg: 22.5,
          incrementKg: 2.5,
          safetyNote: 'ثني ركبتين خفيف وثابت مع ظهر مستقيم.'
        },
        'leg-curl': {
          id: 'leg-curl',
          name: 'Seated/Lying Leg Curl',
          nameAr: 'ثني الأرجل الخلفية',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 12,
          repMax: 15,
          currentWeightKg: 35,
          incrementKg: 2.5,
          safetyNote: null
        },
        'leg-extension': {
          id: 'leg-extension',
          name: 'Leg Extension',
          nameAr: 'مد الأرجل الأمامية',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 12,
          repMax: 15,
          currentWeightKg: 35,
          incrementKg: 2.5,
          safetyNote: 'حماية الركبة: توقف قبل أي انزعاج وركّز على الصعود المتدرج.'
        },
        'calf-raises': {
          id: 'calf-raises',
          name: 'Calf Raises',
          nameAr: 'رفع السمانة',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 15,
          repMax: 15,
          currentWeightKg: 40,
          incrementKg: 2.5,
          safetyNote: null
        },
        'incline-walk': {
          id: 'incline-walk',
          name: 'Incline Walk',
          nameAr: 'مشي مائل على السير',
          trackingType: 'cardio',
          loadMode: 'none',
          category: 'cardio',
          restSeconds: 0,
          defaultDurationMin: 35,
          defaultIncline: 10,
          defaultSpeedKmh: 4.5,
          safetyNote: null
        },
        'leg-raises': {
          id: 'leg-raises',
          name: 'Leg Raises',
          nameAr: 'رفع أرجل للبطن',
          trackingType: 'bodyweight_reps',
          loadMode: 'bodyweight',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 12,
          repMax: 15,
          currentWeightKg: 0,
          incrementKg: 0,
          safetyNote: null
        },
        'cable-crunch': {
          id: 'cable-crunch',
          name: 'Cable Crunch',
          nameAr: 'طحن بطن بالكيبل',
          trackingType: 'weighted_reps',
          loadMode: 'total',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          repMin: 12,
          repMax: 15,
          currentWeightKg: 25,
          incrementKg: 2.5,
          safetyNote: null
        },
        'plank': {
          id: 'plank',
          name: 'Plank',
          nameAr: 'بلانك (ثبات الجذع)',
          trackingType: 'duration',
          loadMode: 'bodyweight',
          category: 'isolation',
          restSeconds: 60,
          defaultSets: 3,
          durationSecMin: 60,
          durationSecMax: 60,
          incrementSec: 10,
          safetyNote: null
        }
      },
      programs: [
        {
          id: 'day-1-push',
          order: 1,
          name: 'Push (دفع)',
          focusNote: null,
          exerciseIds: [
            'incline-db-press',
            'flat-db-bench-press',
            'cable-crossover',
            'lateral-raises',
            'triceps-rope-pushdown'
          ]
        },
        {
          id: 'day-2-pull',
          order: 2,
          name: 'Pull (سحب)',
          focusNote: null,
          exerciseIds: [
            'lat-pulldown-uni',
            'seated-cable-row',
            'straight-arm-cable-pulldown',
            'face-pulls',
            'bicep-curl'
          ]
        },
        {
          id: 'day-3-legs',
          order: 3,
          name: 'Legs (أرجل)',
          focusNote: 'حماية الركبة: لا تزد الوزن إذا شعرت بأي ألم أو ضغط غير طبيعي في المفصل.',
          exerciseIds: [
            'leg-press',
            'romanian-deadlift',
            'leg-curl',
            'leg-extension',
            'calf-raises'
          ]
        },
        {
          id: 'day-4-cardio-core-1',
          order: 4,
          name: 'Cardio & Core 1',
          focusNote: null,
          exerciseIds: ['incline-walk', 'leg-raises', 'cable-crunch', 'plank']
        },
        {
          id: 'day-5-cardio-core-2',
          order: 5,
          name: 'Cardio & Core 2',
          focusNote: null,
          sameAsDayId: 'day-4-cardio-core-1',
          exerciseIds: ['incline-walk', 'leg-raises', 'cable-crunch', 'plank']
        }
      ],
      sessions: [],
      measurements: [
        {
          id: 'meas-seed-1',
          date: initialDate,
          weightKg: 75.5,
          heightCm: 165,
          neckCm: 39,
          waistCm: 93,
          chestCm: 102,
          thighCm: 60,
          bicepsCm: 38,
          hipCm: null,
          derived: {
            bodyFatPct: initialDerived.bodyFatPct,
            fatMassKg: initialDerived.fatMassKg,
            leanBodyMassKg: initialDerived.leanBodyMassKg,
            waistToHeightRatio: initialDerived.waistToHeightRatio
          },
          notes: 'القياسات الأساسية المبدئية'
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedState();
        saveState(seed);
        return seed;
      }
      const parsed = JSON.parse(raw);
      const validation = validateState(parsed);
      if (!validation.valid) {
        const seed = createSeedState();
        return seed;
      }
      return normalizeState(parsed);
    } catch (_err) {
      return createSeedState();
    }
  }

  function saveState(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : 'تعذّر الحفظ في التخزين المحلي.' };
    }
  }

  function loadDraft() {
    try {
      const raw = global.localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.programDayId || !parsed.entries) return null;
      return parsed;
    } catch (_err) {
      return null;
    }
  }

  function saveDraft(draft) {
    try {
      if (!draft) {
        global.localStorage.removeItem(DRAFT_KEY);
      } else {
        global.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      }
      return true;
    } catch (_err) {
      return false;
    }
  }

  function resetAllData() {
    const seed = createSeedState();
    saveState(seed);
    saveDraft(null);
    return seed;
  }

  function validateState(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return { valid: false, error: 'الملف لا يحتوي على كائن JSON صالح.' };
    }
    if (!data.exercises || typeof data.exercises !== 'object' || Array.isArray(data.exercises)) {
      return { valid: false, error: 'حقل التمارين (exercises) مفقود أو غير صالح.' };
    }
    if (!Array.isArray(data.programs) || data.programs.length === 0) {
      return { valid: false, error: 'حقل البرامج (programs) مفقود أو فارغ.' };
    }
    if (!Array.isArray(data.sessions)) {
      return { valid: false, error: 'حقل السجل (sessions) مفقود أو غير صالح.' };
    }
    if (!Array.isArray(data.measurements)) {
      return { valid: false, error: 'حقل القياسات (measurements) مفقود أو غير صالح.' };
    }
    return { valid: true };
  }

  function normalizeState(data) {
    const profile = {
      sex: data.profile && data.profile.sex === 'female' ? 'female' : 'male',
      heightCm: data.profile && Number(data.profile.heightCm) > 0 ? Number(data.profile.heightCm) : 165,
      units: { weight: 'kg', length: 'cm' }
    };
    const settings = {
      activeProgramDayId:
        data.settings && data.settings.activeProgramDayId && data.programs.some(p => p.id === data.settings.activeProgramDayId)
          ? data.settings.activeProgramDayId
          : data.programs[0].id,
      compoundRestSec: data.settings && Number(data.settings.compoundRestSec) >= 30 ? Number(data.settings.compoundRestSec) : 120,
      isolationRestSec: data.settings && Number(data.settings.isolationRestSec) >= 15 ? Number(data.settings.isolationRestSec) : 60,
      soundEnabled: data.settings && typeof data.settings.soundEnabled === 'boolean' ? data.settings.soundEnabled : true
    };
    const measurements = data.measurements.map(m => {
      const calc = calculateUSNavy({
        sex: profile.sex,
        heightCm: m.heightCm || profile.heightCm,
        weightKg: m.weightKg,
        neckCm: m.neckCm,
        waistCm: m.waistCm,
        hipCm: m.hipCm
      });
      return {
        ...m,
        heightCm: Number(m.heightCm) || profile.heightCm,
        derived: calc.valid
          ? {
              bodyFatPct: calc.bodyFatPct,
              fatMassKg: calc.fatMassKg,
              leanBodyMassKg: calc.leanBodyMassKg,
              waistToHeightRatio: calc.waistToHeightRatio
            }
          : m.derived || null
      };
    });
    return {
      schemaVersion: SCHEMA_VERSION,
      exportedAt: data.exportedAt || null,
      profile,
      settings,
      exercises: data.exercises,
      programs: data.programs.map((p, idx) => ({
        ...p,
        order: Number(p.order) > 0 ? Number(p.order) : idx + 1,
        exerciseIds: Array.isArray(p.exerciseIds) ? p.exerciseIds.filter(id => Boolean(data.exercises[id])) : []
      })),
      sessions: data.sessions,
      measurements
    };
  }

  function exportJson(state) {
    const payload = {
      ...state,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString()
    };
    const jsonString = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gym-backup-${todayIso()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return a.download;
  }

  global.GymData = {
    STORAGE_KEY,
    DRAFT_KEY,
    SCHEMA_VERSION,
    todayIso,
    calculateUSNavy,
    createSeedState,
    loadState,
    saveState,
    loadDraft,
    saveDraft,
    resetAllData,
    validateState,
    normalizeState,
    exportJson
  };
})(window);
