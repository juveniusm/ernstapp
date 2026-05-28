# Ernst Angle Visualizer

Interactive teaching tool for MRI: shows spoiled gradient-echo (SPGR / FLASH)
signal vs. flip angle for Fat, Muscle, and CSF, with an editable TR slider and
editable per-tissue T1 values. Hosted on GitHub Pages and packaged as a
PowerPoint **content add-in** so you can embed the live visualizer directly
inside slides.

## Local development

```powershell
npm install
npm run dev
```

Opens at http://localhost:5173.

## Deploy to GitHub Pages

Repo: <https://github.com/juveniusm/ernstapp>. Pushing to `main` triggers
[.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds and
publishes to <https://juveniusm.github.io/ernstapp/>.

One-time setup in the GitHub repo: **Settings → Pages → Source = GitHub Actions**.

## PowerPoint content add-in

The manifest is [public/manifest.xml](public/manifest.xml) and is also kept in
the trusted catalog at `C:\OfficeAddins\ernstapp-manifest.xml` (alongside the
user's other MRI add-in manifests).

To use in PowerPoint: **Insert → Get Add-ins → SHARED FOLDER → Ernst Angle → Add**.
Restart PowerPoint after the manifest file changes.

Icons (`public/icon-{32,64,80,128}.png`) are placeholder α glyphs on the teal
palette — the manifest references the 64 and 128 px versions.

## How it works (formulas)

For spoiled gradient-echo, with `E1 = exp(-TR/T1)`:

- **Ernst angle:** `α_E = arccos(E1)` — flip angle that maximizes signal for a given TR/T1.
- **Signal:** `S(α) = sin(α) · (1 − E1) / (1 − cos(α) · E1)`.

Implemented in [src/ernst.ts](src/ernst.ts). All times in milliseconds.
