# NutriCare BD — Submission, ZIP & Repository Checklist

Use this checklist before packaging a ZIP submission, copying files into a standalone Git repository, or delivering a live teacher demonstration.

---

## 1. Clean Project ZIP Packaging Checklist

Prepare the ZIP from `react-app/` cleanly so recipients can run `npm install` and `npm run build` immediately without machine-specific clutter.

### Include in Clean Portable ZIP
- [ ] `src/` (complete folder: all 47 files across `src/App.jsx`, `src/main.jsx`, `src/core/`, and `src/features/`)
- [ ] `index.html`
- [ ] `package.json`
- [ ] `package-lock.json`
- [ ] `vite.config.js`
- [ ] `.gitignore`
- [ ] `README.md`
- [ ] `TESTING_AND_DEMO.md`
- [ ] `SUBMISSION_CHECKLIST.md`

### Exclude from Portable ZIP
- [ ] `node_modules/` (rebuilt via `npm install`)
- [ ] `dist/` (rebuilt via `npm run build`)
- [ ] `.nutricare-preview.json` (local Windows runtime state)
- [ ] `nutricare-preview.log` (local Windows runtime log)
- [ ] Optional Windows-only local launcher helpers (`Start-NutriCare.bat`, `Start-NutriCare.lnk`, `Launch-NutriCare-Background.vbs`, `Start-NutriCare-Background.lnk`, `Stop-NutriCare-Background.vbs`, `Stop-NutriCare-Background.lnk`, `scripts/`) — *omit for clean cross-platform submission; keep only if Windows desktop shortcuts are specifically requested for local demo use.*

---

## 2. Manual Copy to Separate Git Submission Repository Checklist

If transferring code manually into a separate Git-connected submission folder:

- [ ] Copy only the **Include** list above (never copy `node_modules/`, `dist/`, `.nutricare-preview.json`, or `nutricare-preview.log`).
- [ ] Ensure no legacy Vanilla HTML/CSS/JS files from outside `react-app/` are mixed into the target root.
- [ ] Verify `.gitignore` in the destination blocks `node_modules`, `dist`, `.env*`, `*.log`, `*.lnk`, and `.nutricare-*` runtime files.
- [ ] Inside the destination folder, run a clean verification before committing:
  ```bash
  npm install
  npm run build
  ```
- [ ] Launch `npm run preview` (or `npm run dev`) in the destination folder to verify the rendered app starts on Home Dashboard with working navigation and no console errors.

---

## 3. Pre-Demo Classroom / Viva Readiness Checklist

- [ ] Node.js and npm confirmed available on the demo machine.
- [ ] `npm run build` passed after final documentation updates with zero errors.
- [ ] Browser opens `http://localhost:5173/` (dev) or `http://localhost:4173/` (preview) cleanly.
- [ ] Internet connectivity confirmed if demonstrating Supabase Sign Up / Sign In and cloud sync (guest mode ready as offline fallback).
- [ ] Demo test account credentials (if used) kept private outside project source files and logs.
- [ ] Walked through the 11-step sequence in `TESTING_AND_DEMO.md` covering all 13 feature areas.
