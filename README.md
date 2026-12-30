# Nithin SVS — Game Dev Portfolio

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

Run any static file server inside the repository root:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages

1. Push this repository to `<your-github-username>.github.io` (e.g., `Nithinsvs/nithinsvs.github.io`) to publish at `https://<your-github-username>.github.io/`, **or** use any repo name to publish at `https://<your-github-username>.github.io/<repo-name>/`.
   ```powershell
   git add .
   git commit -m "Update portfolio site"
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**:
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select branch `main` and folder `/ (root)`, then click **Save**.
3. Wait 1–2 minutes for the Pages workflow to finish and visit your live URL.

> **Optional:** If you have the local MP4 file for `Nithin_Showreel`, save it as `assets/video/unreal-showreel.mp4` and swap the card in `showreel.html` for a `<video controls>` player.
