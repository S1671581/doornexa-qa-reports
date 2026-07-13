# Deploying the DoorNexa prototype to Vercel

This is a Vite + React app. Verified build: `vite build` → 35 modules, clean `dist/`, zero console errors.

## Option A — Vercel CLI (fastest, no GitHub)
```bash
npm install
npm install -g vercel
vercel            # accept prompts; it auto-detects Vite
```
Prints your live https://…vercel.app URL. The persona switcher (top-left) lets reviewers click between Manager, Tenant, Owner, and Applicant.

## Option B — GitHub → Vercel (auto-redeploys on every push)
1. Create an empty GitHub repo `doornexa-prototype` (no README).
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "DoorNexa prototype: foundation, shell, persona homes"
   git branch -M main
   git remote add origin https://github.com/<you>/doornexa-prototype.git
   git push -u origin main
   ```
3. vercel.com → Add New → Project → Import `doornexa-prototype`.
4. Vercel auto-detects Vite (confirmed by `vercel.json`). Click Deploy.

## What's included for deploy
- `index.html` — Vite entry (loads Inter + tokens.css)
- `src/main.jsx` — app entry, mounts the shell + persona switcher
- `vite.config.js` — React plugin, outputs to `dist/`
- `vercel.json` — explicit framework/build/output config
- `.gitignore` — excludes node_modules, dist, .vercel

## Reviewer note
Open the live URL → use the workspace switcher (top-left) to move between the 4 personas. Each shows that persona's role-filtered nav and home screen. Theme toggle (top-right) switches light/dark.
