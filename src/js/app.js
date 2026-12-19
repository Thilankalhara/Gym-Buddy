/* Gym Buddy — app.js
   No build step. Open index.html in any browser.
   Free APIs: WGER (no key). Everything else is local. */

let lang = localStorage.getItem(CONFIG.LANG_KEY) || CONFIG.defaultLang || "en";
let state = loadState();
try { const cp = (typeof CookieStore !== "undefined") ? CookieStore.loadPrefs() : {}; if (cp && cp.lang && !localStorage.getItem(CONFIG.LANG_KEY)) lang = cp.lang; if (cp && cp.oneRM) state.oneRM = { ...state.oneRM, ...cp.oneRM }; if (cp && cp.currentWeek) state.currentWeek = cp.currentWeek; } catch(e){}

function loadState() {
  try {
    const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    name: "", level: "intermediate", daysPerWeek: 4, goal: "strength",
    startDate: new Date().toISOString().slice(0, 10),
    oneRM: { ...DEFAULT_1RM },
    logs: [], // {date, week, exercise, sets, reps, weight}
    adjustments: {}, // exerciseId -> extra kg to add (from logs / import)
    currentWeek: 1,
    doneSets: {},
  };
}
function saveState() { try { localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state)); sessionStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(state)); } catch(e){} try { if (typeof CookieStore !== "undefined") CookieStore.savePrefs(state, lang); } catch(e){} }

function t(key) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return dict[key] || TRANSLATIONS.en[key] || key;
}
function phaseForWeek(w) {
  return CONFIG.PLAN.phases.find(p => p.weeks.includes(w)) || CONFIG.PLAN.phases[0];
}
function isDeload(w) { return CONFIG.PLAN.deloadWeeks.includes(w); }
function isTest(w) { return w === CONFIG.PLAN.testWeek; }

/* Weight for one exercise in a given week */
function weightFor(ex, week) {
  const phase = phaseForWeek(week);
  if (ex.bodyweight) return 0;
  const base1RM = state.oneRM[ex.main] || 60;
  const pct = ex.pct || 1;
  let w = base1RM * phase.intensity * pct;
  if (isDeload(week)) w *= CONFIG.OVERLOAD.deloadWeightFactor;
  w += (state.adjustments[ex.id] || 0);
  // Small weekly progression inside a phase (except deload/test weeks)
  if (!isDeload(week) && !isTest(week)) {
    const idx = phase.weeks.indexOf(week); // 0..3
    w *= (1 + idx * 0.025);
  }
  return Math.max(2.5, roundTo2_5(w));
}
function setsRepsFor(week) {
  const phase = phaseForWeek(week);
  let sets = phase.sets, repMin = phase.repMin, repMax = phase.repMax;
  if (isDeload(week)) sets = Math.max(2, Math.round(sets * CONFIG.OVERLOAD.deloadVolumeFactor));
  if (isTest(week)) { sets = 3; repMin = 3; repMax = 5; }
  return { sets, repMin, repMax };
}

/* ---- Progressive overload engine ---- */
function suggestNext(ex, repsDone, repMax, weightDone) {
  const lower = !!ex.lower;
  const inc = lower ? CONFIG.OVERLOAD.lowerBodyIncreaseKg : CONFIG.OVERLOAD.upperBodyIncreaseKg;
  if (repsDone >= repMax) return { action: "increase", delta: inc, next: roundTo2_5(weightDone + inc) };
  if (repsDone <= Math.max(3, repMax - 3)) return { action: "decrease", delta: -Math.round(weightDone * CONFIG.OVERLOAD.decreasePercent / 2.5) * 2.5, next: roundTo2_5(weightDone * 0.95) };
  return { action: "keep", delta: 0, next: weightDone };
}
function applyLogToAdjustments(log) {
  const ex = EXERCISES.find(e => e.id === log.exercise);
  if (!ex) return null;
  const phase = phaseForWeek(log.week || state.currentWeek);
  const s = suggestNext(ex, log.reps, phase.repMax, log.weight);
  state.adjustments[ex.id] = (state.adjustments[ex.id] || 0) + s.delta;
  return s;
}

/* ---- i18n ---- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t("appTitle");
  localStorage.setItem(CONFIG.LANG_KEY, lang);
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][k]) el.textContent = t(k);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.placeholder = t(el.getAttribute("data-i18n-ph"));
  });
  const sel = document.getElementById("langSelect");
  if (sel) sel.value = lang;
  renderAll();
}

/* ---- Rendering ---- */
function renderAll() { renderPlan(); renderThisWeek(); renderProgress(); fillSetupForm(); }

function renderPlan() {
  const grid = document.getElementById("planGrid");
  if (!grid) return;
  grid.innerHTML = "";
  for (let w = 1; w <= 24; w++) {
    const ph = phaseForWeek(w);
    const sr = setsRepsFor(w);
    const card = document.createElement("div");
    card.className = "week-card" + (isDeload(w) ? " deload" : "") + (isTest(w) ? " test" : "");
    card.innerHTML = `<strong>${t("week")} ${w}</strong>
      <span class="badge ${isDeload(w) ? "amber" : "green"}">${t("phase")} ${ph.id} · ${t("phase" + ph.id + "Name")}</span><br>
      <span class="muted">${sr.sets} × ${sr.repMin}–${sr.repMax} · ${Math.round(ph.intensity * 100)}% 1RM</span><br>
      ${isDeload(w) ? `<span class="badge amber">${t("deload")}</span> ` : ""}
      ${isTest(w) ? `<span class="badge green">${t("testWeek")}</span>` : ""}
      <div class="muted" style="margin-top:6px">${t("phase" + ph.id + "Desc")}</div>`;
    card.onclick = () => { state.currentWeek = w; saveState(); showTab("thisWeek"); renderAll(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    grid.appendChild(card);
  }
  const info = document.getElementById("planInfo");
  if (info) info.textContent = `${t("howOverload")}: ${t("howOverloadText")}`;
}

function dayName(dayIdx) {
  return [t("dayPush"), t("dayPull"), t("dayLegs"), t("dayUpper")][dayIdx - 1] || ("Day " + dayIdx);
}

function renderThisWeek() {
  const w = state.currentWeek || 1;
  const title = document.getElementById("thisWeekTitle");
  if (title) title.textContent = `${t("week")} ${w} — ${t("phase")} ${phaseForWeek(w).id} · ${t("phase" + phaseForWeek(w).id + "Name")}${isDeload(w) ? " · " + t("deload") : ""}${isTest(w) ? " · " + t("testWeek") : ""}`;
  const sr = setsRepsFor(w);
  const wrap = document.getElementById("weekWorkouts");
  if (!wrap) return;
  wrap.innerHTML = "";
  [1, 2, 3, 4].forEach(day => {
    const sec = document.createElement("div");
    sec.innerHTML = `<h3>${t("week")} ${w} · Day ${day} — ${dayName(day)}</h3>`;
    const table = document.createElement("table");
    table.innerHTML = `<tr><th>${t("exercise")}</th><th>${t("sets")}</th><th>${t("reps")}</th><th>${t("weight")}</th><th></th></tr>`;
    WEEK_TEMPLATE[day].forEach(item => {
      const ex = EXERCISES.find(e => e.id === item.ex);
      const wt = weightFor(ex, w);
      const doneKey = `${w}-${day}-${ex.id}`;
      const done = !!state.doneSets[doneKey];
      const tr = document.createElement("tr");
      tr.innerHTML = `<td><strong>${ex.name}</strong><br><span class="muted">${ex.muscle}</span></td>
        <td>${sr.sets}</td><td>${sr.repMin}–${sr.repMax}</td>
        <td>${ex.bodyweight ? "BW" : wt + " " + t("kgUnit")}</td>
        <td><button class="secondary" data-done="${doneKey}">${done ? "✓ " + t("done") : t("markDone")}</button></td>`;
      table.appendChild(tr);
    });
    sec.appendChild(table);
    wrap.appendChild(sec);
  });
  wrap.querySelectorAll("[data-done]").forEach(btn => {
    btn.onclick = () => {
      const k = btn.getAttribute("data-done");
      state.doneSets[k] = !state.doneSets[k];
      saveState(); renderThisWeek(); renderProgress();
    };
  });
  const sel = document.getElementById("weekSelect");
  if (sel && sel.options.length === 0) {
    for (let i = 1; i <= 24; i++) { const o = document.createElement("option"); o.value = i; o.textContent = t("week") + " " + i; sel.appendChild(o); }
    sel.onchange = () => { state.currentWeek = parseInt(sel.value, 10); saveState(); renderThisWeek(); };
  }
  if (sel) sel.value = String(w);
  const bar = document.getElementById("weekProgressBar");
  const label = document.getElementById("weekProgressLabel");
  if (bar) {
    const total = Object.keys(state.doneSets).filter(k => k.startsWith(w + "-") && state.doneSets[k]).length;
    const all = 20; // 4 days x 5 exercises
    bar.style.width = Math.min(100, Math.round(total / all * 100)) + "%";
    if (label) label.textContent = `${total} / ${all} ${t("setsCompleted")}`;
  }
}

function renderProgress() {
  const el = document.getElementById("progressSummary");
  if (!el) return;
  const totalVol = state.logs.reduce((s, l) => s + (l.sets * l.reps * l.weight), 0);
  const best = {};
  state.logs.forEach(l => {
    const e = estimate1RM(l.weight, l.reps);
    if (!best[l.exercise] || e > best[l.exercise]) best[l.exercise] = e;
  });
  const rows = Object.entries(best).map(([id, v]) => {
    const ex = EXERCISES.find(e => e.id === id);
    return `<tr><td>${ex ? ex.name : id}</td><td>${v} kg</td><td>${t("estimated1RM")}</td></tr>`;
  }).join("");
  el.innerHTML = `<p><strong>${t("totalVolume")}:</strong> ${Math.round(totalVol).toLocaleString()} kg · <strong>${t("logWorkout")}:</strong> ${state.logs.length}</p>
    ${rows ? `<table><tr><th>${t("exercise")}</th><th>${t("estimated1RM")}</th><th></th></tr>${rows}</table>` : `<p class="muted">${t("logHint")}</p>`}`;
  drawChart();
}

function drawChart() {
  const c = document.getElementById("progressChart");
  if (!c) return;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);
  // Weekly volume from logs, grouped by week
  const byWeek = {};
  state.logs.forEach(l => { byWeek[l.week] = (byWeek[l.week] || 0) + l.sets * l.reps * l.weight; });
  const weeks = Object.keys(byWeek).map(Number).sort((a, b) => a - b);
  ctx.fillStyle = "#94a3b8"; ctx.font = "12px system-ui";
  if (!weeks.length) { ctx.fillText(t("logHint"), 10, 20); return; }
  const max = Math.max(...weeks.map(w => byWeek[w]), 1);
  weeks.forEach((w, i) => {
    const h = (byWeek[w] / max) * 110;
    const x = 20 + i * 34;
    ctx.fillStyle = "#22c55e";
    ctx.fillRect(x, 140 - h, 22, h);
    ctx.fillStyle = "#f1f5f9";
    ctx.fillText("W" + w, x, 155);
  });
}

/* ---- Setup form ---- */
function fillSetupForm() {
  const set = (id, v) => { const el = document.getElementById(id); if (el && el.value === "") el.value = v; };
  set("fName", state.name); set("fSquat", state.oneRM.squat); set("fBench", state.oneRM.bench);
  set("fDeadlift", state.oneRM.deadlift); set("fOHP", state.oneRM.overheadPress); set("fRow", state.oneRM.barbellRow);
  const sd = document.getElementById("fStartDate"); if (sd && !sd.value) sd.value = state.startDate;
}

/* ---- Tabs ---- */
function showTab(name) {
  document.querySelectorAll(".tab").forEach(el => el.classList.remove("active"));
  const tab = document.getElementById("tab-" + name);
  if (tab) tab.classList.add("active");
  document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
}

/* ---- Import / Export ---- */
function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  const head = lines[0].split(",").map(h => h.trim().toLowerCase());
  const out = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",");
    const row = {};
    head.forEach((h, j) => row[h] = (cols[j] || "").trim());
    out.push(row);
  }
  return out;
}
function normaliseExerciseName(name) {
  const n = (name || "").toLowerCase();
  const found = EXERCISES.find(e => e.name.toLowerCase().includes(n) || n.includes(e.id) || n.includes(e.name.toLowerCase().split(" ")[0]));
  return found ? found.id : null;
}
function importText(text, filename) {
  let lifts = {}, logs = [], notes = [];
  try {
    if (filename.endsWith(".json") || text.trim().startsWith("{")) {
      const data = JSON.parse(text);
      if (data.oneRM) lifts = data.oneRM;
      if (data.lifts) lifts = { ...lifts, ...data.lifts };
      if (data.logs) logs = data.logs;
      if (Array.isArray(data)) logs = data;
    } else {
      const rows = parseCSV(text);
      rows.forEach(r => {
        const exId = normaliseExerciseName(r.exercise || r.name || "");
        const weight = parseFloat(r.weight || r.weight_kg || 0);
        const reps = parseInt(r.reps || 0, 10);
        const sets = parseInt(r.sets || 1, 10);
        if (exId && weight) logs.push({ date: r.date || new Date().toISOString().slice(0, 10), week: parseInt(r.week || state.currentWeek, 10), exercise: exId, sets, reps, weight });
      });
    }
  } catch (e) { return { ok: false, message: "Parse error: " + e.message }; }

  // 1) Update 1RM from best lifts in the file
  const bestByEx = {};
  logs.forEach(l => {
    const e = estimate1RM(l.weight, l.reps);
    if (!bestByEx[l.exercise] || e > bestByEx[l.exercise]) bestByEx[l.exercise] = e;
  });
  const mapBack = { squat: "squat", bench: "bench", deadlift: "deadlift", ohp: "overheadPress", row: "barbellRow" };
  Object.entries(bestByEx).forEach(([exId, est]) => {
    const key = mapBack[exId];
    if (key) { state.oneRM[key] = Math.round(est); notes.push(`${exId}: 1RM → ${Math.round(est)} kg`); }
  });
  Object.entries(lifts).forEach(([k, v]) => {
    if (state.oneRM[k] !== undefined && v) { state.oneRM[k] = Number(v); notes.push(`${k}: 1RM → ${v} kg (from file)`); }
  });
  // 2) Add logs + apply overload adjustments
  logs.forEach(l => {
    state.logs.push(l);
    const s = applyLogToAdjustments(l);
    if (s && s.action !== "keep") notes.push(`${l.exercise} ${l.weight}kg × ${l.reps}: ${t(s.action)} → ${s.next}kg ${t("nextWeek")}`);
  });
  saveState(); renderAll();
  return { ok: true, message: t("importedOk") + "\n\n" + notes.join("\n") + `\n\n${t("logWorkout")}: ${logs.length} rows` };
}

/* ---- WGER free API ---- */
async function searchExercises(q) {
  const box = document.getElementById("exerciseResults");
  if (box) box.innerHTML = `<p class="muted">${t("loading")}</p>`;
  // Try free API first
  try {
    const res = await fetch(CONFIG.FREE_APIS.wger_search + encodeURIComponent(q));
    if (!res.ok) throw new Error("API " + res.status);
    const data = await res.json();
    const items = (data.results || []).slice(0, 10);
    if (box) box.innerHTML = items.length ? items.map(it =>
      `<div class="ex-item"><strong>${it.name}</strong><br><span class="muted">${(it.category && it.category.name) || ""} · WGER #${it.id}</span></div>`).join("")
      : `<p class="muted">No results — try the built-in list below.</p>`;
    return;
  } catch (e) {
    // Fallback: local library, no key needed
    const local = EXERCISES.filter(ex => ex.name.toLowerCase().includes(q.toLowerCase()) || ex.muscle.toLowerCase().includes(q.toLowerCase()));
    if (box) box.innerHTML = `<p class="muted">${t("apiStatus")}</p>` + (local.map(ex =>
      `<div class="ex-item"><strong>${ex.name}</strong><br><span class="muted">${ex.muscle}</span></div>`).join("") || `<p class="muted">No match.</p>`);
  }
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  const langSel = document.getElementById("langSelect");
  if (langSel) langSel.addEventListener("change", e => { lang = e.target.value; applyLang(); });

  document.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));

  const setupForm = document.getElementById("setupForm");
  if (setupForm) setupForm.addEventListener("submit", e => {
    e.preventDefault();
    state.name = document.getElementById("fName").value;
    state.level = document.getElementById("fLevel").value;
    state.daysPerWeek = parseInt(document.getElementById("fDays").value, 10);
    state.goal = document.getElementById("fGoal").value;
    state.startDate = document.getElementById("fStartDate").value;
    state.oneRM = {
      squat: parseFloat(document.getElementById("fSquat").value) || 80,
      bench: parseFloat(document.getElementById("fBench").value) || 60,
      deadlift: parseFloat(document.getElementById("fDeadlift").value) || 100,
      overheadPress: parseFloat(document.getElementById("fOHP").value) || 40,
      barbellRow: parseFloat(document.getElementById("fRow").value) || 60,
    };
    saveState(); renderAll();
    const msg = document.getElementById("setupMsg"); if (msg) msg.textContent = t("saved");
    showTab("plan");
  });

  const logForm = document.getElementById("logForm");
  if (logForm) {
    const sel = document.getElementById("logExercise");
    EXERCISES.forEach(ex => { const o = document.createElement("option"); o.value = ex.id; o.textContent = ex.name; sel.appendChild(o); });
    logForm.addEventListener("submit", e => {
      e.preventDefault();
      const log = {
        date: new Date().toISOString().slice(0, 10),
        week: state.currentWeek,
        exercise: sel.value,
        sets: parseInt(document.getElementById("logSets").value, 10),
        reps: parseInt(document.getElementById("logReps").value, 10),
        weight: parseFloat(document.getElementById("logWeight").value) || 0,
      };
      state.logs.push(log);
      const s = applyLogToAdjustments(log);
      saveState(); renderAll();
      const msg = document.getElementById("logMsg");
      if (msg) msg.textContent = t("logSaved") + (s ? ` ${t(s.action)} → ${s.next}kg ${t("nextWeek")}.` : "");
    });
  }

  // Import
  const fileInput = document.getElementById("importFile");
  const drop = document.getElementById("dropZone");
  const doImport = file => {
    if (!file) { alert(t("noFile")); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const res = importText(String(reader.result), file.name);
      const out = document.getElementById("importResult");
      if (out) out.textContent = res.message;
    };
    reader.readAsText(file);
  };
  if (fileInput) fileInput.addEventListener("change", () => doImport(fileInput.files[0]));
  if (drop) {
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("over"); });
    drop.addEventListener("dragleave", () => drop.classList.remove("over"));
    drop.addEventListener("drop", e => { e.preventDefault(); drop.classList.remove("over"); doImport(e.dataTransfer.files[0]); });
  }
  const expBtn = document.getElementById("exportBtn");
  if (expBtn) expBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ app: CONFIG.appName, version: CONFIG.version, exported: new Date().toISOString(), oneRM: state.oneRM, logs: state.logs, adjustments: state.adjustments }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "overload-plan-export.json"; a.click();
  });
  const searchBtn = document.getElementById("searchBtn");
  if (searchBtn) searchBtn.addEventListener("click", () => searchExercises(document.getElementById("exerciseQuery").value || "squat"));
  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) resetBtn.addEventListener("click", () => {
    if (confirm(t("confirmReset"))) { localStorage.removeItem(CONFIG.STORAGE_KEY); state = loadState(); saveState(); renderAll(); }
  });

  applyLang();
  showTab("plan");
  try { if (typeof showCookieBanner !== "undefined") showCookieBanner(TRANSLATIONS[lang] || TRANSLATIONS.en); } catch(e){}
});
