# Aashish Raj — New Portfolio

This is the new Brilean-inspired portfolio. It is separate from the previously published aashish-raj-portfolio Site.

## Edit
- `dist/index.html`: page copy, skills, experience, links, project rows.
- `dist/app.js`: project detail data, modal behavior, navigation, animations.
- `dist/styles.css`: layout and design tokens. Primary accent: `#d97757`.
- `dist/assets/Aashish-Raj-Resume.pdf`: supplied résumé download.

## Run locally

1. Extract this ZIP and open a terminal in the `portfolio` folder.
2. With Python installed, run:

```sh
python -m http.server 4173 --directory dist
```

On Windows, `py -m http.server 4173 --directory dist` also works.
3. Open http://localhost:4173 in your browser.

This is a static HTML/CSS/JavaScript site. No npm installation, build step, API keys, or backend is required. Use HTTP rather than opening index.html directly because the 3D code uses JavaScript modules. All runtime libraries are included locally.

## Project structure

- `dist/index.html` — complete page markup and content.
- `dist/styles.css` — responsive styles and motion states.
- `dist/app.js` — navigation, project details, pointer previews, motion preference, sharing.
- `dist/stars.js` — Three.js geometry, materials, lighting, scroll and cursor animation.
- `dist/assets/` — runtime libraries, fonts, fallback images, license, and resume.
- `.openai/hosting.json` — configuration identifying the existing Sites project; not a credential.

## Hosting

The public site is https://aashish-raj-new-portfolio.aashishsingh09a.chatgpt.site/.
To host with a conventional static host, publish the contents of `dist/`. No compilation command is needed. The `.openai` directory is only used by Sites hosting. The Share button uses the actual hosted URL; localhost sharing intentionally displays a local-preview message.

## Controls

- **Motion on/off** follows the system preference initially and remembers a visitor's explicit choice on their device.
- With motion enabled, scroll through the first dark section and move the cursor to interact with the stars.
- Hover over a project with a mouse for a moving workflow preview; click, tap, or use the keyboard to open its details.
- **Share portfolio** copies the public URL on desktop, uses native mobile sharing when available, and offers a selectable link if clipboard access fails.


## Content sources
- User-supplied `gdg.pdf`: background, skills, education, campus roles, hackathon achievement, certification.
- https://github.com/aash1sh9/ai-attendance-monitoring-system
- https://github.com/aash1sh9/PayrollSystem
- https://github.com/aash1sh9/carbon-footprint-app
- https://github.com/aash1sh9/aash1sh9 : WASH AI context and certificate URL.

PayrollSystem is marked Currently building at the user's request. Its detail panel distinguishes the current Java implementation from planned features. WASH AI has no verified public repository URL and therefore uses a contact action instead of a placeholder link.

## Visual assets
The supplied reference website is https://www.brilean.com/. Its public CDN provides Ease Semi Display Regular, TT Hoves Pro Regular, and the original Lottie sequences from which the two static fallback images were extracted. The original sources were inspected in the reference page's DOM:
- https://cdn.prod.website-files.com/691458736bf0347a5217a95b/691458736bf0347a5217a992_EaseSemiDisplay-Regular.ttf
- https://cdn.prod.website-files.com/691458736bf0347a5217a95b/691458736bf0347a5217a9a1_TT_Hoves_Pro_Regular.ttf
- https://cdn.prod.website-files.com/691458736bf0347a5217a95b/6930cde4e6a5394e3d9fd625_optimized-1920.json
- https://cdn.prod.website-files.com/691458736bf0347a5217a95b/691458736bf0347a5217a9ce_7ae619b09aafffcdecab2d2672209cf2_3d-mouseover.json

Runtime libraries are Three.js 0.180.0 and GSAP/ScrollTrigger 3.13.0, downloaded from jsDelivr. The recognition scene initializes near its section. Lottie is no longer a runtime dependency; two extracted frames remain as static fallback artwork.

## Validation
Checked local asset paths, anchor destinations, JavaScript syntax, desktop/mobile layouts, project panel opening and closing, and navigation. No backend form or live AI service is implied by this portfolio.


## Interactive experience
Real Three.js 0.180.0 rounded star meshes replace Lottie during normal rendering. RoomEnvironment reflections, orange physical transmission material, chrome material, scroll-orbit choreography, cursor rotation, and lazy recognition scene. Static WebP frames extracted from the existing Lottie art provide lightweight fallback images. Full animation sequences are no longer shipped. Three.js MIT license retained in assets/THREE-LICENSE.txt.

Motion respects the OS preference until the visitor explicitly changes the persistent toggle. Desktop project workflow previews follow the cursor; buttons provide keyboard and mobile details. Share uses mobile native sharing, desktop clipboard, and a selectable-link fallback. Local previews cannot be shared.

Validation: JavaScript syntax, local asset/module and anchor checks; desktop 1280px and mobile 390px browser checks; both WebGL canvases rendered with no console errors; cursor preview, motion toggle, mobile menu, Payroll dialog/Escape, and local share feedback checked. No horizontal overflow at 390px.
