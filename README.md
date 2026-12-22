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

- Four-day full-body **Gym** and **Home (Bodyweight)** plans covering Chest, Back, Shoulders, Biceps, Triceps, Forearms, Quads, Hamstrings, Glutes, Calves, and Core/Abs.
- **Personalized Plan Builder:** Age, height, body weight, sex, training experience (`new` / `some` / `regular` / `advanced`), goal (`muscle` / `strength` / `lose` / `fit`), gym 1RM baselines, and bodyweight tests tune starting variations, set volume (up to 4–5 sets), rep ranges, rest intervals, progression rate, and deload cadence (every 3–5 weeks).
- **Day-by-day progressive overload:** Hitting the top of your rep range on all sets advances Home variations/tempo or Gym working weights immediately on the next session; incomplete workouts and unstarted days automatically carry over without skipping or resetting.
- **Automatic next workout:** Saving a completed workout selects the next day in your split the next calendar day, including if the app remains open overnight; unfinished workouts resume on the same day.
- **Full bodyweight progression ladders:** True beginner regressions (Wall/Incline/Knee Push-Up, Chair Box Squat, Bent-Knee Table Row, Knee Plank) through advanced variations (Decline/Diamond/Archer/One-Arm Push-Ups, Bulgarian Split/Pistol/Shrimp Squats, Nordic Hamstring Curls, Pull-Ups, Doorframe/Towel Curls, Hollow Body) plus optional `+ kg` backpack/band loading.
- **Minimalist tabbed interface:** Clean Today's Workout tracker, segmented Gym/Home switch, and single-row tabbed hub (Workout Chooser, 4 Phases, Overload Lab, Exercise Guides, Import/Export & Custom Exercises, Tips & Checklist).
- **100% local exercise media:** Every built-in exercise and progression variation maps to local GIF/WebP/photo form demos plus YouTube tutorials.
- **Complete backups & legacy imports:** Export/import full JSON or CSV saves, plus legacy workout-log CSVs (`examples/sample-import.csv`) and `oneRM` JSONs (`examples/sample-import.json`).
- **Country-based Meal Plan:** Adult calorie (Mifflin–St Jeor) and goal/age-adjusted protein estimates (`1.6–2.0 g/kg`) with regional budget food ideas.
- **Multilingual & theme-aware:** English, Sinhala, French, Tamil, Arabic (RTL), and Spanish, with Dark/Light/System themes.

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

### Project Structure

- `index.html` — primary app entry point (served at root).
- `src/css/` — stylesheets (`index-styles.css`, `styles.css`).
- `src/js/` — application logic (`index-app.js`, `planner.js`, and supporting modules).
- `pages/6-month-progressive-overload-plan.html` — standalone/exported app page.
- `assets/exercise-media/` — local exercise GIFs, illustrations, and photos. See [image credits](docs/EXERCISE-IMAGE-CREDITS.md).
- `examples/` — example import files (`sample-import.csv`, `sample-import.json`).
- `docs/` — [image credits](docs/EXERCISE-IMAGE-CREDITS.md) and [security review](docs/SECURITY-REVIEW.md).

## How progression works

1. Select **Gym** or **Home** mode and enter your details in the **Plan Builder** (age, height, weight, experience, goal, and baseline tests).
2. Log the reps completed in each set and mark each set done (or optionally tap `+ kg` in Home mode to track added backpack/band weight).
3. **Session-to-session overload:** Completing all sets at the top of your rep range promotes that exercise's bodyweight variation/tempo (or increases working weight) right away for your next session. After saving a completed workout, the following split day is selected on your next calendar day. If you don't finish or miss a day, your current day and any checked sets carry over automatically.
4. Saving all four days (`1/4` → `4/4`) advances to the next week and continues seamlessly across 24-week cycles, with age-adjusted deload weeks.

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
