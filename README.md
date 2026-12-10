# Aashish Raj — Builder | AI, Automation & Software

Static HTML, CSS, and JavaScript portfolio. The editorial typography and orange accent are retained; light and dark themes follow the system preference until a visitor saves a choice.

## Edit
- `dist/index.html`: semantic page content, navigation, theme bootstrap, and SEO/social metadata.
- `dist/app.js`: project detail data, dialogs, theme and motion controls, terminal commands, `workflowExamples`, and the `currentBuilds` content list.
- `dist/styles.css`: responsive layout and light/dark design tokens. Primary accent: `#d97757`.
- `dist/assets/Aashish-Raj-Resume.pdf`: supplied résumé download.

## Run locally

From the repository root, with Python installed, run:

```sh
python -m http.server 4173 --directory dist
```

On Windows, `py -m http.server 4173 --directory dist` also works. Open http://localhost:4173 in your browser.

This is a static HTML/CSS/JavaScript site. No npm installation, build step, API keys, or backend is required. Use HTTP rather than opening index.html directly because the 3D code uses JavaScript modules. All runtime libraries are included locally.

## Project structure

- `dist/index.html` — complete page markup and content.
- `dist/styles.css` — responsive styles and motion states.
- `dist/app.js` — navigation, project details, pointer previews, themes, motion preference, sharing, terminal, workflows, and current-focus data.
- `dist/stars.js` — Three.js geometry, materials, lighting, scroll and cursor animation.
- `dist/assets/` — runtime libraries, fonts, fallback images, license, and resume.
- `.openai/hosting.json` — configuration identifying the existing Sites project; not a credential.

## Hosting

The confirmed production domain is https://aaashish-portfolio.vercel.app/.
To host with a conventional static host, publish the contents of `dist/`; no compilation command is needed. The existing `.openai/hosting.json` was not changed and is separate from the Vercel URL. The Share button uses the current page URL; localhost sharing intentionally displays a local-preview message.

## Controls

- **Motion on/off** follows the system preference initially and remembers a visitor's explicit choice on their device.
- **Theme toggle** follows the system color scheme initially, saves an explicit light/dark choice locally, and is available in navigation and open dialogs.
- With motion enabled, scroll through the first dark section and move the cursor to interact with the stars.
- Hover over a project with a mouse for a moving workflow preview; click, tap, or use the keyboard to open its details.
- **Share portfolio** copies the public URL on desktop, uses native mobile sharing when available, and offers a selectable link if clipboard access fails.
- The Terminal section supports `help`, `about`, `projects`, `skills`, `experience`, `contact`, and `clear`; Up/Down navigates command history and Tab completes unique command prefixes.
- The AI workflow section has a general illustrative flow and a separately labeled WASH-inspired concept; the latter is not a verified description of WASH AI internals.
- Update the `currentBuilds` array in `dist/app.js` to maintain the Currently Building section. Project details are in the `projects` object; contribution details remain placeholders until confirmed.


## Project references
- https://github.com/aash1sh9/ai-attendance-monitoring-system
- https://github.com/aash1sh9/PayrollSystem
- https://github.com/aash1sh9/carbon-footprint-app
- https://verify.skilljar.com/c/syocbbu5giui

W.A.S.H AI is marked as ongoing development; no verified public repository or demo is linked. PayrollSystem is labeled an academic/learning project, with planned features distinguished from its described current console implementation. The Carbon repository advertises a placeholder demo URL that returned 404 during audit; the portfolio therefore links to the repository only. Portfolio contribution details remain placeholders pending the author's confirmation.

The separate PayrollSystem repository README is not part of this workspace. Its clone command points to a different repository URL and its documented file layout does not match the repository root listing; those external README corrections remain outstanding. The verified repository clone command is `git clone https://github.com/aash1sh9/PayrollSystem.git` followed by `cd PayrollSystem`.

## Visual assets
The supplied reference website is https://www.brilean.com/. Its public CDN provides Ease Semi Display Regular, TT Hoves Pro Regular, and the original Lottie sequences from which the two static fallback images were extracted. The original sources were inspected in the reference page's DOM:
- https://cdn.prod.website-files.com/691458736bf0347a5217a95b/691458736bf0347a5217a992_EaseSemiDisplay-Regular.ttf
- https://cdn.prod.website-files.com/691458736bf0347a5217a95b/691458736bf0347a5217a9a1_TT_Hoves_Pro_Regular.ttf
- https://cdn.prod.website-files.com/691458736bf0347a5217a95b/6930cde4e6a5394e3d9fd625_optimized-1920.json
- https://cdn.prod.website-files.com/691458736bf0347a5217a95b/691458736bf0347a5217a9ce_7ae619b09aafffcdecab2d2672209cf2_3d-mouseover.json

Runtime libraries are Three.js 0.180.0 and GSAP/ScrollTrigger 3.13.0, downloaded from jsDelivr. The recognition scene initializes near its section. Lottie is no longer a runtime dependency; two extracted frames remain as static fallback artwork.

## Validation
This repository has no build script or automated test suite. Current checks include `node --check` for the JavaScript files, editor diagnostics, `git diff --check`, and manual browser checks of themes, dialogs, terminal keyboard behavior, workflow interaction, internal anchors, résumé delivery, reduced motion, and layouts at 320, 375, 390, 768, 1024, and 1280 pixels. No backend form or live AI service is implied by this portfolio.


## Interactive experience
Real Three.js 0.180.0 rounded star meshes replace Lottie during normal rendering. RoomEnvironment reflections, orange physical transmission material, chrome material, scroll-orbit choreography, cursor rotation, and lazy recognition scene. Static WebP frames extracted from the existing Lottie art provide lightweight fallback images. Full animation sequences are no longer shipped. Three.js MIT license retained in assets/THREE-LICENSE.txt.

Motion respects the OS preference until the visitor explicitly changes the persistent toggle. Desktop project workflow previews follow the cursor; buttons provide keyboard and mobile details. Share uses mobile native sharing, desktop clipboard, and a selectable-link fallback. Local previews cannot be shared. The local browser checks reported no console or page errors and no horizontal overflow at the tested widths.
