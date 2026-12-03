# Aileen A. Jumadas | Construction Virtual Assistant Portfolio

React + Vite + Tailwind CSS (v3) + Lucide icons. Single-page, responsive.

## Files
All files are at the top level (no folders). Edit `data.js` for your content and contact details; put images in a `public` folder if you add one.

## Run locally
Requires Node.js 18 or newer.
```bash
npm install
npm run dev        # opens http://localhost:5173
npm run build      # production build in /dist
npm run preview    # test the production build
```

## Add your details (src/data.js)
- `contact`: your email, OnlineJobs.ph URL, and LinkedIn URL. Empty values show the placeholders.
- `profileImage`: e.g. `"/images/profile.jpg"` (file in `public/images/`).
- Each project's `image`: e.g. `"/images/project-1.jpg"`.
Only use sample files with no real or confidential DPWH or employer data.

## Deploy
Push to GitHub first:
```bash
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/aileen-portfolio.git
git push -u origin main
```
**Vercel:** vercel.com > Add New > Project > import the repo. Framework: Vite (auto-detected). Build `npm run build`, output `dist`. Deploy.

**Netlify:** app.netlify.com > Add new site > Import from Git. Build command `npm run build`, publish directory `dist`. Deploy.

Every push to `main` redeploys automatically.
