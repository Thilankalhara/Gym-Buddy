/* ============================================================
   Gym Buddy — config.js
   FREE APIs only. No paid key is required to run this app.
   All keys below are OPTIONAL. Leave them empty and the app
   still works 100% offline with its built-in exercise library.
   ============================================================ */

const CONFIG = {
  appName: "Gym Buddy",
  version: "2.0.0",
  defaultLang: "en", // en | si | fr | ta | ar | es
  defaultUnit: "kg",

  /* ---------- FREE APIs (no key needed) ---------- */
  FREE_APIS: {
    // WGER — free, open exercise database. No API key required.
    // Docs: https://wger.de/en/software/api
    wger_exercises: "https://wger.de/api/v2/exercise/?language=2&limit=20&offset=0",
    wger_search: "https://wger.de/api/v2/exercise/?language=2&limit=20&search=",
    wger_info: "https://wger.de/api/v2/exerciseinfo/?limit=20",

    // LibreTranslate — free public instance for on-demand translation.
    // Only used if the user clicks "Translate with free API".
    // No key needed on the public demo instance.
    libretranslate: "https://libretranslate.com/translate",

    // MyMemory — free translation memory API, no key for light use.
    mymemory: "https://api.mymemory.translated.net/get",
  },

  /* ---------- OPTIONAL API KEYS (leave empty = free mode) ---------- */
  // If you ever want them, paste a key here. The app NEVER requires them.
  // ExerciseDB (RapidAPI) — optional, for exercise images / GIFs.
  // OpenAI / other — optional, for AI coaching notes. Not used by default.
  API_KEYS: {
    exercisedb_rapidapi_key: "", // e.g. "your-rapidapi-key"
    openai_api_key: "",
  },

  /* ---------- PROGRESSIVE OVERLOAD RULES ---------- */
  OVERLOAD: {
    // If you hit the TOP of the rep range on ALL sets -> add weight
    upperBodyIncreaseKg: 2.5,
    lowerBodyIncreaseKg: 5,
    percentIncrease: 0.025, // 2.5% — whichever is larger is used in app.js
    // If you hit the middle of the range -> keep the same weight
    // If you miss the bottom of the range on 2+ sets -> drop 5%
    decreasePercent: 0.05,
    // Deload every 4th week: -40% volume, -20% weight
    deloadWeekEvery: 4,
    deloadVolumeFactor: 0.6,
    deloadWeightFactor: 0.8,
    // 1RM estimate (Epley formula)
    // 1RM = weight * (1 + reps / 30)
  },

  /* ---------- PLAN STRUCTURE ---------- */
  PLAN: {
    totalWeeks: 24,
    daysPerWeek: 4,
    phases: [
      { id: 1, weeks: [1, 2, 3, 4],  sets: 3, repMin: 12, repMax: 15, intensity: 0.65 },
      { id: 2, weeks: [5, 6, 7, 8],  sets: 4, repMin: 8,  repMax: 12, intensity: 0.72 },
      { id: 3, weeks: [9, 10, 11, 12], sets: 5, repMin: 5, repMax: 5,  intensity: 0.82 },
      { id: 4, weeks: [13, 14, 15, 16], sets: 4, repMin: 8, repMax: 10, intensity: 0.75 },
      { id: 5, weeks: [17, 18, 19, 20], sets: 5, repMin: 3, repMax: 5,  intensity: 0.87 },
      { id: 6, weeks: [21, 22, 23, 24], sets: 3, repMin: 5, repMax: 8,  intensity: 0.78 },
    ],
    deloadWeeks: [4, 8, 12, 16, 20],
    testWeek: 24,
  },

  STORAGE_KEY: "overload-plan-v2",
  LANG_KEY: "overload-plan-lang",
};

if (typeof module !== "undefined") module.exports = CONFIG;
