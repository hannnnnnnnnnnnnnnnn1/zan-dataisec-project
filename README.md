# ZAN × DATAISEC — DAM+ Cloud Journey

Single-page graduation-project showcase. The current delivery intentionally focuses on the opening film sequence and the first `About the collaboration` chapter.

## Run

```bash
npm install
npm run dev
```

Open the displayed local address. Production check:

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

This project deploys automatically through GitHub Actions after every push to the `main` branch.

1. Create a new empty repository on GitHub (for example, `zan-dataisec-project`). Do not initialize it with a README, `.gitignore`, or license.
2. In this folder, run:

   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```

3. On GitHub, open **Settings → Pages**. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Open the repository's **Actions** tab and wait for **Deploy to GitHub Pages** to finish. The deployment address appears in that workflow's summary and in **Settings → Pages**.

For a normal repository, the public address is:

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/
```

For a repository named `YOUR_USERNAME.github.io`, the public address is:

```text
https://YOUR_USERNAME.github.io/
```

The Vite configuration detects GitHub Actions and uses the correct Pages base path automatically. All project files except `node_modules/` and `dist/` should be committed, including `index.html`, `zan-content.js`, `Jesko Jets_files/`, `package.json`, `package-lock.json`, `vite.config.js`, and `.github/workflows/deploy-pages.yml`.

## Interaction

* The opening sequence replays after a refresh.
* Use **Skip intro** or the `Esc` key to reach the page immediately.
* With **Reduce Motion** enabled in the OS, the final hero appears without timed animation.
* The first scroll leads to `01 / About the collaboration`.

## Motion documentation

The editable timing, state, stacking, easing, and responsive notes are in [docs/motion-spec.md](docs/motion-spec.md).

## Assets to replace

No reference-site asset is used. The opening and home images are deliberately CSS-made architectural/wing/runway placeholders because the expected `public/assets` folder was not available in this workspace. Replace `.window-light`, `.wing`, `.runway`, and `.landing-image` with licensed project imagery once supplied. The component already carries descriptive alt text for those visual roles.

## Visual validation status

The opening stage and post-intro home screen were inspected in the in-app Playwright browser at desktop size; the first-scroll chapter was also checked. The browser viewport override did not apply to newly created tabs in this environment, so the requested `390 × 844` and `1920 × 1080` captures require a local Playwright/Chromium run before formal handoff. No MOV/trace is claimed: this environment has no installed video decoder for sampling the supplied MOV and no standalone Playwright trace runner configured.
