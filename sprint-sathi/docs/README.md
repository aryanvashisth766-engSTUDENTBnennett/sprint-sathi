# Sprint Sathi — Study • Grow • Build

## Elevator Pitch
> **"Sprint Sathi is the single operating system that takes you from missed deadlines to high-income careers and launch-ready businesses."**
>
> Students struggle with what to study, when to study, and which task comes first — until deadlines crash on them. Working professionals work hard yet miss the exact high-ROI skills that unlock senior roles and top salaries. And both dream of building a business but don't know which industry fits their skills, budget, or schedule. Sprint Sathi solves all three in one installable app: an auto-priority engine with real-time *"can't finish on time"* alerts, full student career roadmaps, high-salary professional skill trackers, and a personalized business setup builder.

## Key Features
- **Command Center** — Shows your #1 priority task right now, live countdown, focus sprint timer, risk radar, and progress across all 3 tracks.
- **Auto-Priority & Study Planner** — Dynamically scores every task based on impact, deadline urgency, and estimated duration; organizes your day into Morning, Afternoon, Evening, and Night study blocks.
- **Always-On Deadline Alerts** — Continuously checks whether `time remaining < minutes needed`, triggers pulsing alert banners, optional sound chimes, and browser notifications *before* you miss a deadline.
- **Student Career Roadmaps** — Complete phase-by-phase study guides for 8 fields (Software Engineering, AI/ML & Data Science, Cybersecurity & Cloud, Product Management, Finance & FinTech, UI/UX Design, Core Engineering/Robotics/IoT, and Healthcare Tech/Med Prep) with one-click "+ Plan".
- **High-Salary Skills Engine** — For working professionals across 5 tracks (Engineering, Data/AI, Product, Sales/Growth, Finance/Consulting) with salary-impact estimates, proficiency sliders, gap analysis, and target levels up to Executive/CXO.
- **Business & Industry Builder** — Explore 6 scalable industries for both students & working pros, configure your hours/capital/risk profile for a tailored setup plan, and track your launch checklist.
- **Downloadable App (PWA) & Source ZIP** — Install directly to desktop/mobile from the browser, works offline via `sw.js`, and includes a 1-click source code `.zip` download at `/api/download-zip`.

## Files Organized by Language & Folder
| File Path | Language | Role |
|---|---|---|
| `index.html` | HTML5 | Entry point, semantic layout, 7 views, task modal |
| `sw.js` | JavaScript (SW) | Root service worker for offline caching |
| `css/styles.css` | CSS3 | Dark/light design system, responsive mobile drawer |
| `js/data.js` | JavaScript | Curated student roadmaps, pro skills, business blueprints |
| `js/app.js` | JavaScript | Priority engine, live alert system, timer, PWA install, API sync |
| `config/manifest.json` | JSON | PWA install manifest |
| `assets/icon.svg` | SVG | Vector app icon |
| `python/server.py` | Python 3 | Local HTTP server, JSON database API (`/api/state`), ZIP exporter |
| `docs/README.md` | Markdown | Documentation & deployment guide |

## How to Run Locally
```bash
cd sprint-sathi
python3 python/server.py
```
Then open **http://localhost:8000** in your browser.

## How to Download / Install as an App
- **Desktop (Chrome / Edge / Brave):** Open the app URL and click the **Install Sprint Sathi App** button in the sidebar (or the install icon in the address bar).
- **Mobile (Android / iOS):** Once hosted on HTTPS, open the URL and choose **Add to Home Screen / Install app**.
- **Source Code Archive:** Click **Download Source Code (.zip)** inside the *Pitch & Download* tab (or visit `/api/download-zip`).

## How to Get a Public Shareable URL (Free)
Because this app uses clean static files (`index.html`, `styles.css`, `data.js`, `app.js`, `sw.js`, `manifest.json`, `icon.svg`) with automatic `localStorage` fallback:
1. **Netlify Drop:** Drag the `sprint-sathi` folder onto `https://app.netlify.com/drop` for an instant HTTPS URL.
2. **GitHub Pages:** Push this folder to a GitHub repo → Settings → Pages → Deploy from `main`.
3. **Vercel:** Run `npx vercel` inside the folder.
