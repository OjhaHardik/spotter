# Spotter: gym log for iPhone

A home-screen web app (PWA). Pick exercises, watch the demo loop, read where each one hits and what people get wrong, and log weight × reps, reps only, or time (with a start/stop timer or typed in). Group exercises into a circuit to do them back to back, round after round. You don't need a Mac or the App Store.

## Put it on your iPhone (one time)

The app needs an `https://` address. GitHub Pages is free:

1. **GitHub Desktop** → *File → Add local repository* → pick this `Spotter` folder → it offers to *create a repository* → do that → **Commit** → **Publish repository**. Untick "Keep this code private" (free Pages needs a public repo; it contains no personal data).
2. On github.com open the repo → **Settings → Pages** → *Deploy from a branch* → `main` / `(root)` → **Save**. After about a minute it's live at `https://<your-username>.github.io/Spotter/`.
3. On the iPhone, open that link in **Safari** → **Share** → **Add to Home Screen** → open Spotter from the new icon.

Log workouts in the home-screen app, not in a Safari tab: each keeps its own data.

## Updating

Change files → Commit → Push in GitHub Desktop. The app downloads the update in the background and shows it the next time you open it.

## Your data

Workouts are saved only on the phone (no account, no server). Back up via **History → ··· → Export Backup** and keep the file in Files or iCloud Drive. **Import Backup** restores it.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `data/coach.json` | Trainer notes: display name, where it hits, tips and common mistakes. Add more entries by exercise id |
| `data/exercises.json` | 897 exercises with photos and steps from [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (public domain) |
| `sw.js` | Offline support. Photos are cached the first time you view them |

## Run on the PC

```
python -m http.server 8765
```
Then open http://localhost:8765.
