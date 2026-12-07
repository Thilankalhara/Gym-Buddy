# Gym Buddy

**A free, browser-based workout planner for progressive strength and muscle gain.**

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Static site](https://img.shields.io/badge/site-static-informational)
![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)
![Vanilla JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)

**GitHub Pages:** Expected URL after deployment: [https://thilankalhara.github.io/Gym-Buddy/](https://thilankalhara.github.io/Gym-Buddy/)

Gym Buddy is a responsive static web app: no account, framework, build step, or paid API key is required. Choose gym or bodyweight training, build a plan around your profile, and track workouts in your browser.

## Features

- Four-day full-body gym and bodyweight plans.
- Plan Builder targets based on age, body measurements, experience, goal, gym baselines, or bodyweight tests.
- Progressive overload driven by saved sets, reps, and weights.
- Automatic next-week targets after all four workout days are saved with every set marked done.
- Deload weeks and recurring training cycles.
- Workout chooser, exercise guides, animations, and video links.
- Workout history, notes, custom exercises, and JSON import/export.
- Meal-planning and training guidance.
- English, Sinhala, French, Tamil, Arabic (RTL), and Spanish.
- Responsive interface with a green theme and keyboard focus styles.

## Screenshots

### Workout chooser

![Gym Buddy workout chooser](screenshots/workout-chooser.png)

### Today's workout and set tracker

![Gym Buddy workout tracker](screenshots/today-workout.png)

### Meal plan

![Gym Buddy meal plan](screenshots/meal-plan.png)

### Tips and weekly checklist

![Gym Buddy tips and checklist](screenshots/tips-checklist.png)

## Run locally

Open `index.html` in a browser, or serve the folder locally:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>. Python is only needed for the local server; the app itself has no package installation step.

### Entry points

- `index.html` — primary app page.
- `6-month-progressive-overload-plan.html` — standalone/exported app page.
- `index-app.js` and `index-styles.css` — logic and styling for `index.html`.
- `planner.js` and `styles.css` — logic and styling for the standalone page.
- `app.js`, `config.js`, `plan-data.js`, `storage.js`, `translations.js` — supporting project modules.
- `sample-import.csv` and `sample-import.json` — example import files.

Keep each HTML page beside its matching CSS and JavaScript files.

## How progression works

1. Select the training mode and build a plan.
2. Record your reps and mark each set complete, then save each training day.
3. After all four days in the week are saved as complete, saving the fourth day advances the plan and recalculates targets from the logged performance.
4. Every fourth week is a deload. Training continues through recurring cycles.

### Research-informed exercise volume

The home plan uses 5–6 movements per session across four full-body days. It spreads the movements in the shared routine across the week rather than asking you to do all eight every day; the Pike Push-Up is included as a two-set shoulder-focused accessory. Progress it with good form through the rep range, then let the plan add a set or reps as performance allows. Deloads remain part of the cycle.

Research links higher weekly resistance-training set volume with greater muscle growth on average, but does not establish a magic number of exercises per day. A 2023 network meta-analysis found multiple-set training effective for hypertrophy across several loads and frequencies. More is not automatically better, so increase gradually and allow recovery. See [Currier et al., 2023 (systematic review and network meta-analysis)](https://pubmed.ncbi.nlm.nih.gov/37414459/), [Schoenfeld et al., 2017 (systematic review and meta-analysis)](https://pubmed.ncbi.nlm.nih.gov/27433992/), and the [ACSM progression models position stand](https://pubmed.ncbi.nlm.nih.gov/19204579/).

Building a replacement plan asks for confirmation first. If confirmed, the current week, workout history, and imported exercises are cleared; notes and preferences are kept. Invalid or out-of-range numeric entries are rejected before the plan is rebuilt.

## Data and privacy

Plan details, profile inputs, workout logs, and notes are stored in the browser's local storage. The app does not require an account or its own application server. Exercise information, images, date lookup, and video links may use third-party services, so those requests can reveal normal connection metadata such as your IP address. Do not put secret API keys in client-side files.

Use the app's export feature to keep a backup before clearing browser data or replacing a plan.
The local `.env` file is ignored by Git and is not loaded by this static site. GitHub Pages cannot keep a browser-side API key secret; do not add private keys to frontend files or deploy artifacts.

## Deploy to GitHub Pages

Before the first deployment, a repository administrator must open
**Settings → Pages** and set the source to **GitHub Actions**. The workflow
cannot enable Pages itself: GitHub does not allow the default `GITHUB_TOKEN`
to create the Pages site. Once Pages is enabled, pushes to `main` run the
included workflow and publish the repository root. The site should be
available at:
<https://thilankalhara.github.io/Gym-Buddy/>

## License

Distributed under the [MIT License](LICENSE).
