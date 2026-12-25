# Spring 2027 Schedule · Baruch College

Your Spring 2027 semester schedule on a web page that works like an app on the iPhone: class status and key dates from the academic calendar, a notice of whether there are classes tomorrow, today's classes with what is already completed, current time with context, a countdown to the next class with a live progress bar (progress of the class in progress or of the wait until the next one), the full week with the "now" line, the semester calendar month by month (with past days dimmed, semester progress, class days, free days, closed days, spring recess, finals and milestones), `.ics` export for iPhone Calendar or Google Calendar, floor and room, and every course. Works offline once installed.

## Files

| File | What it is for |
| --- | --- |
| `index.html` | Page structure and app metadata (iPhone, theme, manifest). |
| `style.css` | Design (dark theme by default, optional light theme, print). |
| `app.js` | Schedule data (`COURSES`), academic calendar (`ACADEMIC_CALENDAR`), class status, live clock, countdown, views and install logic. |
| `manifest.webmanifest` | Installable app manifest (name, icon, full screen). |
| `sw.js` | Service worker: stores the app in cache so it can be used without internet. |
| `icons/` | App icons (SVG, 192/512 PNG and 180 Apple Touch Icon). |
| `.nojekyll` | Prevents GitHub Pages from processing the files with Jekyll. |

There are no external dependencies and no build step: these are static files.

## View on your computer

- Open `index.html` by double-clicking it (works with `file://`).
- Or serve the folder over HTTP: `python3 -m http.server 8000` and go to `http://localhost:8000`.
- The service worker and installation only activate over HTTPS or on `localhost`/`127.0.0.1` (not on `file://`).

## Publish on GitHub Pages (needed to install it on the iPhone)

1. Create a repository on GitHub (it can be public) and upload **all the contents of this folder**: `index.html`, `style.css`, `app.js`, `manifest.webmanifest`, `sw.js`, the `icons/` folder and `.nojekyll`. If you upload files by dragging them into GitHub, upload the `icons` folder first and then the rest of the files.
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment** choose **Deploy from a branch**, branch `main` and folder `/ (root)`. Save.
4. Wait 1–2 minutes. The address will be `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

## Install as an app on the iPhone

1. Open that address in **Safari** (it has to be Safari; Chrome or Instagram do not show the option).
2. Tap the **Share** button (the square with the upward arrow).
3. Swipe and tap **Add to Home Screen**.
4. Tap **Add**. The app icon appears on your home screen.

When opened from the icon it runs full screen, without the browser bar, and **works without internet**: the first time you open it online it saves everything on the phone. The **Install app** button in the footer shows these same steps (or opens the native installer in Chrome/Edge/Android).

## How to update the schedule

- All data lives in `COURSES`, at the top of `app.js`. Each course has `code`, `title`, `icon` and `meetings` (`days`, `start`, `end`, `room` or `online`).
- Academic calendar dates (no-class days, college closed, recess, schedule changes and deadlines) live in `ACADEMIC_CALENDAR`, right below. The "Class status" notice, the tomorrow notice and the semester calendar calculate themselves from the phone's date: there is nothing to turn on each week.
- The semester calendar shows January through June 2027. The side milestones (recess, end of classes, final exams and end of the semester) are calculated from `ACADEMIC_CALENDAR` and `TERM`.
- `.ics` export (`buildIcsText` in `app.js`) creates one event for each real class (including schedule changes), academic dates as all-day events and a reminder at 8:30 PM the night before each return to classes after a day without classes.
- If you publish changes, bump the cache version in `sw.js` (`const CACHE = 'baruch-schedule-v7'` → `v8`) so phones discard the previous copy. When online, the app always tries to fetch the new version first.
- The clock progress bar (`updateLiveProgress` in `app.js`) calculates itself every second: it shows the progress of the class in progress, the wait from the end of the previous class to the next one (even on another day) and, before the first class of the semester, runs an animated sweep with no percentage. It hides when there are no classes left (finals or semester ended).
- The schedule is calculated for the phone's time zone (New York time if you are in New York).

## Notes

- This is not a native `.ipa` app: it is an installable PWA. It behaves like an app (own icon, full screen, offline) without going through the App Store.
- The theme button (sun/moon, top right) switches between dark and light and remembers your choice.
- When printing the page only the weekly view comes out, in landscape and laid out for a single sheet.
