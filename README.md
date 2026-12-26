# Spotter: gym log for iPhone

A home-screen web app (PWA). Pick exercises, watch the demo loop, read where each one hits and what people get wrong, and log weight × reps, reps only, or time (with a start/stop timer or typed in). Group exercises into a circuit to do them back to back, round after round. You don't need a Mac or the App Store.

- **Something to beat:** every exercise shows a target based on last week's best set (one more rep up to 12, then more weight).
- **Progress tab:** this week's best set against last week's for each exercise, with a graph of the last 12 sessions when you tap one. Past workouts are there too.
- **Food:** 227 mostly Indian foods in home portions (roti, katori, glass, piece). Type it the way you'd say it, like "4 eggs, 2 roti, mix veg 1 bowl". Shows protein and calories against a daily target for your goal.
- **Body:** weekly weigh-ins become a trend with advice, including a warning if your lifts drop along with your weight. Sets per muscle are counted against about 10 a week.
- **Calories:** an estimate per exercise from your body weight (Settings → Body weight), using the [2024 Adult Compendium of Physical Activities](https://pacompendium.com). Good for comparing workouts, not for planning what you eat.

## Put it on your iPhone (one time)

The app needs an `https://` address. GitHub Pages is free:

1. **GitHub Desktop** → *File → Add local repository* → pick this `Spotter` folder → it offers to *create a repository* → do that → **Commit** → **Publish repository**. Untick "Keep this code private" (free Pages needs a public repo; it contains no personal data).
2. On github.com open the repo → **Settings → Pages** → *Deploy from a branch* → `main` / `(root)` → **Save**. After about a minute it's live at `https://<your-username>.github.io/Spotter/`.
3. On the iPhone, open that link in **Safari** → **Share** → **Add to Home Screen** → open Spotter from the new icon.

Log workouts in the home-screen app, not in a Safari tab: each keeps its own data.

## Updating

**Never delete the app to update it. Deleting it from the Home Screen deletes its workouts.**

To release: change files, raise `VERSION` in `index.html`, Commit → Push in GitHub Desktop, and wait about a minute. That updates everyone; there is nothing to send out.

On each phone, Spotter looks for a new version when it's opened (at most every 10 minutes) and shows **New version ready · Update** on Today. **Settings → Check for Updates** does it on demand.

Phones still on 1.0 or 1.1 don't have that button: close Spotter fully (swipe it away in the app switcher), open it while online, and it reloads into the new version by itself within a few seconds.

Changing the icon: replace the files in `icons/` and raise the `?v=` number in `index.html` and `manifest.webmanifest`. iPhones keep the icon from the day the app was added, so only new installs get it. Never delete or rename a file listed in `sw.js`, or phones that have it stop getting updates.

## Your data

Workouts are saved only on the phone (no account, no server), and Spotter reminds you after 3 workouts without a backup. Back up via **Settings → Backup → Back Up Now** and keep the file in Files or iCloud Drive. **Restore a Backup** (same place, or on Today in an empty app) brings it back.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `data/coach.json` | Trainer notes: display name, where it hits, tips and common mistakes. Add more entries by exercise id |
| `data/foods.json` | Foods, one row each: id, name, other names, unit, grams, group number, diet (v veg, e egg, n non-veg), kcal, protein, carbs, fat. Worked out from the Indian Food Composition Tables 2017 and USDA data, checked against the [Indian Nutrient Databank](https://pmc.ncbi.nlm.nih.gov/articles/PMC11277795) (CC BY) |
| `data/exercises.json` | 897 exercises with photos and steps from [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (public domain) |
| `sw.js` | Offline support. Photos are cached the first time you view them |

## Run on the PC

```
python -m http.server 8765
```
Then open http://localhost:8765.
