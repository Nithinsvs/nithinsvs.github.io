# Gamera — Game Development Portfolio

Static HTML/CSS/JS portfolio for **Nithin SVS**, replacing the original Wix site with a fast, responsive, ad-free static site ready for **GitHub Pages**.

## Structure

- `index.html` — Unity3D projects (*Bob - The Runner*, *Flappy Bird*, *Ball-Bounce*) and asset credits
- `unreal.html` — Unreal Engine works (*Interior Walkthrough* and *Final Year Project*)
- `showreel.html` — Dedicated Showreel tab with the embedded `unity-showreel.mp4` player and *Nithin_Showreel* showcase card
- `about.html` — Bio, skills, direct contact channels, and static `mailto:` contact form
- `styles.css` & `script.js` — Responsive styling, mobile navigation, project/gallery modal, and email helpers
- `assets/` — Local images and `unity-showreel.mp4`
- `.nojekyll` — Disables Jekyll processing on GitHub Pages

## Local Preview

Run any static file server inside `portfolio-site/`:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages

1. Move or copy `portfolio-site` to its own folder outside `SpaceShooter_New` (so it stays separate from your Unity project repo), for example:
   ```powershell
   Move-Item "I:\Education\Works\Unity\SpaceShooter_New\portfolio-site" "I:\Education\Works\gamera-portfolio"
   cd "I:\Education\Works\gamera-portfolio"
   ```
2. Initialize Git and push to a new GitHub repository:
   - Use repo name `<your-github-username>.github.io` to publish at `https://<your-github-username>.github.io/`, **or**
   - Use any repo name (e.g., `gamera-portfolio`) to publish at `https://<your-github-username>.github.io/gamera-portfolio/`.
   ```powershell
   git init -b main
   git add .
   git commit -m "Initial Gamera portfolio site"
   git remote add origin https://github.com/<your-github-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**:
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select branch `main` and folder `/ (root)`, then click **Save**.
4. Wait 1–2 minutes for the Pages workflow to finish and visit your live URL.

> **Optional:** If you have the local MP4 file for `Nithin_Showreel`, save it as `assets/video/unreal-showreel.mp4` and swap the card in `showreel.html` for a `<video controls>` player.
