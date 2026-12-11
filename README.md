# Aashish Raj — Portfolio

**Builder | AI, Automation & Software**

A personal portfolio built with static HTML, CSS, and JavaScript, featuring interactive 3D visuals, smooth animations, responsive layouts, and light/dark themes.

🌐 **Live:** [aashish.page](https://aashish.page)

---

## Overview

The portfolio showcases my projects, technical interests, experience, and ongoing explorations in AI, automation, and software development.

The design combines editorial typography, a minimal layout, and a warm orange accent (`#d97757`).

### Highlights

- Responsive design with light and dark themes.
- System-based theme detection with saved user preferences.
- Interactive 3D star animations powered by Three.js.
- GSAP and ScrollTrigger animations.
- Interactive project cards with workflow previews.
- Built-in terminal with developer commands.
- Interactive AI workflow illustrations.
- Motion controls with reduced-motion support.
- Native sharing and résumé download.
- SEO and social sharing metadata.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Interactions and functionality |
| Three.js 0.180.0 | 3D visuals |
| GSAP 3.13.0 | Animations |
| ScrollTrigger | Scroll-based interactions |
| Git & GitHub | Version control |
| Vercel | Deployment and hosting |

---

## Getting Started

The project is completely static. No npm installation, build process, backend, or API keys are required.

### Prerequisites

- Python installed on your system.
- Git (optional, for cloning).

### Run Locally

Clone the repository:

```bash
git clone <your-repository-url>
cd <repository-folder>
```

Start the local server:

**Windows:**
```powershell
py -m http.server 4173 --directory dist
```

**macOS / Linux:**
```bash
python3 -m http.server 4173 --directory dist
```

Open:

```text
http://localhost:4173
```

Use a local HTTP server rather than opening `index.html` directly, as the 3D experience uses JavaScript modules.

---

## Project Structure

```text
.
├── dist/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── stars.js
│   └── assets/
│       ├── Aashish-Raj-Resume.pdf
│       ├── fonts/
│       ├── images/
│       ├── runtime-libraries/
│       └── THREE-LICENSE.txt
│
├── .openai/
│   └── hosting.json
│
└── README.md
```

### Key Files

| File | Responsibility |
|---|---|
| `dist/index.html` | Page structure, navigation and SEO |
| `dist/styles.css` | Responsive styling and theme tokens |
| `dist/app.js` | Interactions, projects, terminal and controls |
| `dist/stars.js` | Three.js scenes and animations |
| `dist/assets/` | Fonts, images, libraries and résumé |

---

## Customization

Most portfolio content can be updated directly in `dist/app.js` and `dist/index.html`.

- **Projects:** Update the `projects` object in `dist/app.js`.
- **Currently Building:** Update the `currentBuilds` array.
- **AI Workflows:** Update the `workflowExamples` content.
- **Page Content:** Edit `dist/index.html`.
- **Colors and Themes:** Modify the design tokens in `dist/styles.css`.
- **Résumé:** Replace `dist/assets/Aashish-Raj-Resume.pdf`.

Project contribution details should reflect verified work and actual implementations.

---

## Interactive Features

### Theme & Motion
- Automatically follows the operating system's theme and motion preferences.
- Saves explicit visitor preferences locally.
- Provides theme and motion controls in the interface.

### Interactive Terminal

Available commands:

```text
help
about
projects
skills
experience
contact
clear
```

Supports command history and Tab-based completion for unique command prefixes.

### Project Interactions
- Hover over project cards for animated workflow previews.
- Click, tap, or use the keyboard to view project details.
- Share the portfolio using native sharing or clipboard support.

### 3D Experience
- Rounded Three.js star geometry.
- RoomEnvironment reflections.
- Orange transmission and chrome materials.
- Scroll-based camera movement and cursor interaction.
- Static WebP fallback artwork.

---

## Hosting & Deployment

The portfolio is hosted on **Vercel** with a custom domain.

**Production URL:** [https://aashish.page](https://aashish.page)

The project is static and can also be hosted on any platform that supports serving HTML, CSS, JavaScript, and static assets.

To deploy using another static host, publish the contents of the `dist/` directory.

The `.openai/hosting.json` file belongs to an existing OpenAI Sites project and is separate from the Vercel deployment configuration.

---

## Project References

| Project | Repository |
|---|---|
| AI Attendance Monitoring System | [GitHub](https://github.com/aash1sh9/ai-attendance-monitoring-system) |
| PayrollSystem | [GitHub](https://github.com/aash1sh9/PayrollSystem) |
| Carbon Footprint App | [GitHub](https://github.com/aash1sh9/carbon-footprint-app) |
| Claude 101 Credential | [Verify](https://verify.skilljar.com/c/syocbbu5giui) |

**Project notes:**
- W.A.S.H AI is an ongoing development project; no verified public repository or demo is currently linked.
- PayrollSystem is an academic/learning project. Planned features are distinguished from the current console implementation.
- The Carbon Footprint repository's advertised demo returned 404 during the last audit, so only its repository is linked.
- The AI workflow illustrations are conceptual. The W.A.S.H-inspired flow is not a verified representation of its internal architecture.

---

## Design References & Credits

The visual direction references [Brilean](https://www.brilean.com/).

Typography and animation assets were sourced from its publicly served CDN:

- Ease Semi Display Regular
- TT Hoves Pro Regular
- Original Lottie animation assets, used to extract static fallback artwork.

Runtime libraries:
- [Three.js](https://threejs.org/) — MIT License.
- [GSAP](https://gsap.com/) — GSAP 3.13.0.

The Three.js license is retained in `dist/assets/THREE-LICENSE.txt`.

---

## Validation

There is currently no automated build script or test suite.

Validation includes:

- JavaScript syntax checks using `node --check`.
- Editor diagnostics and `git diff --check`.
- Manual browser testing of themes, dialogs, terminal interactions, navigation and sharing.
- Responsive layout checks at widths from 320px to 1280px.
- Reduced-motion behaviour and résumé delivery checks.
- Browser console and horizontal-overflow checks.

No backend form processing or live AI service is implied by this portfolio.

---

**Built and maintained by Aashish Raj.**

[Portfolio](https://aashish.page) · [GitHub](https://github.com/aash1sh9)
