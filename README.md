# Justin's Portfolio

Personal developer portfolio built with React + Vite. Static site, no backend.

## Run it on your MacBook

1. Install Node (if `node -v` fails in Terminal): download the LTS from https://nodejs.org, or with Homebrew run `brew install node`.
2. Unzip this folder, then in Terminal:

```bash
cd ~/Downloads/jdgoat-code.github.io   # adjust to wherever you unzipped it
npm install
npm run dev
```

3. Open the `http://localhost:5173` link it prints.

## Where to edit things

| What | Where |
|---|---|
| Your text, links, tech list, Flowstate details | `src/data/siteData.js` |
| Colors, fonts, spacing | top of `src/styles/global.css` (the `:root` block) |
| Page sections | `src/components/` |
| Resume PDF | put it at `public/resume.pdf` |
| Flowstate screenshot | put it at `public/flowstate-screenshot.png`, then set `screenshot: '/flowstate-screenshot.png'` in `siteData.js` |

## TODO before sharing

- [x] Resume added at `public/resume.pdf`
- [x] LinkedIn and email set in `siteData.js`
- [ ] Set the real Flowstate repo URL in `siteData.js`
- [x] Flowstate showcase image added (public/flowstate-showcase.webp)
- [ ] Replace the placeholder projects when you have real ones

**Screenshot note:** your current screenshots contain profanity in task names. Retake them with clean sample data (e.g. "Design landing page") before putting them on a recruiter-facing site. Dark screenshots on this light site look great, so no need to restyle.

## Deploy to GitHub Pages

1. On GitHub, create a **public** repo named exactly `jdgoat-code.github.io`.
2. In the project folder:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/jdgoat-code/jdgoat-code.github.io.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`. After about a minute your site is live at https://jdgoat-code.github.io.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with live reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |

## Contact form

The form in the Contact section has two modes:

- **Default (`formEndpoint: ''`)**: opens the visitor's email app with the message filled in. No setup needed.
- **Direct to your inbox**: sign up free at https://formspree.io, create a form with your email, copy its URL (looks like `https://formspree.io/f/xxxxxxxx`), and paste it into `formEndpoint` in `src/data/siteData.js`. Visitors then send messages without leaving your site.

## License and content

Copyright (c) 2026 Justin D. Vergara. All rights reserved. See [LICENSE](LICENSE).

This repository is public for viewing. Please don't copy or reuse the code or content without permission.
My photo, name, logo, resume, written content and Flowstate screenshots are personal and not licensed for reuse.
Certification badges and logos belong to their respective owners (Pearson, Certiport, Cisco Networking Academy, TOPCIT).
Technology logos in `public/tech/` come from [Devicon](https://devicon.dev) (MIT) and belong to their respective owners.
