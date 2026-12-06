/* Built-in exercise library — used offline, and as fallback if WGER is unreachable.
   Main lifts are linked to the 1RM inputs. Accessory lifts use % of main lift or RPE. */

const EXERCISES = [
  { id: "squat", name: "Back Squat", muscle: "Legs", main: "squat", lower: true },
  { id: "bench", name: "Bench Press", muscle: "Chest", main: "bench", lower: false },
  { id: "deadlift", name: "Deadlift", muscle: "Back / Legs", main: "deadlift", lower: true },
  { id: "ohp", name: "Overhead Press", muscle: "Shoulders", main: "overheadPress", lower: false },
  { id: "row", name: "Barbell Row", muscle: "Back", main: "barbellRow", lower: false },
  { id: "incline-bench", name: "Incline Dumbbell Press", muscle: "Chest", main: "bench", lower: false, pct: 0.6 },
  { id: "leg-press", name: "Leg Press", muscle: "Legs", main: "squat", lower: true, pct: 1.6 },
  { id: "romanian-deadlift", name: "Romanian Deadlift", muscle: "Hamstrings", main: "deadlift", lower: true, pct: 0.6 },
  { id: "lat-pulldown", name: "Lat Pulldown", muscle: "Back", main: "barbellRow", lower: false, pct: 0.7 },
  { id: "lateral-raise", name: "Lateral Raise", muscle: "Shoulders", main: "overheadPress", lower: false, pct: 0.25 },
  { id: "tricep-pushdown", name: "Tricep Pushdown", muscle: "Triceps", main: "bench", lower: false, pct: 0.35 },
  { id: "bicep-curl", name: "Bicep Curl", muscle: "Biceps", main: "barbellRow", lower: false, pct: 0.3 },
  { id: "plank", name: "Plank", muscle: "Core", main: null, lower: false, bodyweight: true },
  { id: "leg-curl", name: "Leg Curl", muscle: "Hamstrings", main: "squat", lower: true, pct: 0.4 },
  { id: "calf-raise", name: "Standing Calf Raise", muscle: "Calves", main: "squat", lower: true, pct: 0.6 },
  { id: "face-pull", name: "Face Pull", muscle: "Shoulders / Back", main: "barbellRow", lower: false, pct: 0.35 },
];

// 4-day split, same every week — sets/reps/weight change by phase
const WEEK_TEMPLATE = {
  1: [ // Push
    { ex: "bench", sets: null }, { ex: "ohp", sets: null },
    { ex: "incline-bench", sets: null }, { ex: "lateral-raise", sets: null },
    { ex: "tricep-pushdown", sets: null },
  ],
  2: [ // Pull
    { ex: "deadlift", sets: null }, { ex: "row", sets: null },
    { ex: "lat-pulldown", sets: null }, { ex: "bicep-curl", sets: null },
    { ex: "face-pull", sets: null },
  ],
  3: [ // Legs
    { ex: "squat", sets: null }, { ex: "romanian-deadlift", sets: null },
    { ex: "leg-press", sets: null }, { ex: "leg-curl", sets: null },
    { ex: "calf-raise", sets: null },
  ],
  4: [ // Upper + Core
    { ex: "bench", sets: null }, { ex: "row", sets: null },
    { ex: "ohp", sets: null }, { ex: "lat-pulldown", sets: null },
    { ex: "plank", sets: null },
  ],
};

const DEFAULT_1RM = { squat: 80, bench: 60, deadlift: 100, overheadPress: 40, barbellRow: 60 };

function estimate1RM(weight, reps) {
  if (!weight || !reps) return 0;
  return Math.round(weight * (1 + reps / 30) * 10) / 10;
}

function roundTo2_5(n) { return Math.round(n / 2.5) * 2.5; }
