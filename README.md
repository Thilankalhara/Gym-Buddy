# Gym Buddy

**A free, browser-based workout planner for progressive strength and muscle gain.**

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Static site](https://img.shields.io/badge/site-static-informational)
![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)
![Vanilla JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)

**Live app:** [Gym Buddy on GitHub Pages](https://thilankalhara.github.io/Gym-Buddy/)

Gym Buddy is a responsive static web app: no account, framework, build step, or paid API key is required. Choose gym or bodyweight training, build a plan around your profile, and track workouts in your browser.

## Features

- Four-day full-body gym and bodyweight plans.
- Plan Builder targets based on age, body measurements, experience, goal, gym baselines, or bodyweight tests.
- Progressive overload driven by saved sets, reps, and weights.
- Rep-driven progression that adjusts targets from logged reps without reducing sets for underperformance.
- Bodyweight starting targets based on push-up, squat, and plank baseline tests.
- Automatic next-week targets after all four workout days are saved with every set marked done.
- Deload weeks and recurring training cycles.
- Workout chooser, exercise guides, animations, and video links.
- Licensed exercise reference media with in-app source links; exercise GIFs load from separate local assets to keep JavaScript bundles light. See [image credits](./EXERCISE-IMAGE-CREDITS.md).
- Workout history, notes, custom exercises, and JSON import/export.
- New CSV and JSON backups restore the complete saved plan, including workout history, cycle/week, exercises, profile, notes, settings, and checklist.
- Country-based budget meal ideas and personalized adult calorie/protein estimates; no live local prices.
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
2. Record the reps you completed in each set and mark each set complete before saving the training day.
3. After all four days in the week are saved as complete, saving the fourth day advances the plan and recalculates targets from the logged performance.
4. Every fourth week is a deload. Training continues through recurring cycles.

Completed sets with at least one rep count toward the weekly muscle-volume summary. If you complete fewer reps than prescribed, the next exposure lowers its rep target to reflect your performance; successful sessions gradually increase it. Low-rep sessions do not reduce set counts. Bodyweight baseline tests set conservative starting targets, which continue adapting from workout logs across recurring training cycles.

### Importing and saving progress

Successful imports are saved immediately when browser saving is enabled. Choose “Save my progress” in the consent prompt to keep the restored save after a refresh; choosing visit-only storage means imported data is not retained after closing or refreshing. New CSV exports are complete save files that restore workout history and resume the saved week/cycle. Older exercise/weight CSV files remain supported, but do not contain complete workout history.

### Research-informed training

The home plan uses research-informed exercises and progressive overload based on logged performance. Sources: [Currier et al. (2023)](https://pubmed.ncbi.nlm.nih.gov/37414459/), [Schoenfeld et al. (2017)](https://pubmed.ncbi.nlm.nih.gov/27433992/), and [ACSM progression models](https://pubmed.ncbi.nlm.nih.gov/19204579/).

The meal planner on the main app and standalone 6-month plan offers a country chooser and budget-friendly local food ideas. Calorie and protein targets use the entered age, height, weight, sex, and goal, and update as these inputs change. Estimates use the [Mifflin–St Jeor equation](https://pubmed.ncbi.nlm.nih.gov/2305711/) and an exercise protein target informed by [ISSN guidance](https://pubmed.ncbi.nlm.nih.gov/28642676/). Food ideas are not a country-specific price database, and prices and availability are not live. Targets are estimates, not medical advice.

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
included workflow and publish the repository root. The live site is available at:
<https://thilankalhara.github.io/Gym-Buddy/>

## License

Distributed under the [MIT License](LICENSE).
