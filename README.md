# Anjusha B S — Personal Developer Portfolio

A minimalist, black-and-crimson-red editorial developer portfolio built with **HTML5**, **CSS3**, and **vanilla JavaScript** for **Anjusha B S**, Python Full Stack Developer based in Trivandrum, Kerala, India.

---

## Project Structure

```text
Portfolio/
├── index.html           # Semantic HTML structure for all portfolio sections
├── style.css            # Black & crimson-red editorial theme, layout, and responsive rules
├── scripts.js           # Navigation state, IntersectionObserver reveals, and timeline progress
├── image.png            # Hero portrait photograph
├── cakes.png            # Cover visual for Project 01 (Cakes Project)
├── project-planner.png  # Cover visual for Project 02 (Project Planner)
└── README.md            # Portfolio documentation
```

---

## Design System

### Color Palette
Defined via CSS custom properties in `style.css`:

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-black` | `#080808` | Primary page background |
| `--bg-elevated` / `--bg-card` | `#111111` | Cards, timeline steps, and framed containers |
| `--red-bright` | `#D71920` | Primary crimson accent, buttons, borders, and active highlights |
| `--red-deep` | `#8B0000` | Deep red badges, gradients, and quote panel |
| `--text-white` | `#FFFFFF` | Headings, primary copy, and tag labels |
| `--text-light` | `#B5B5B5` | Secondary descriptions and supporting text |

### Typography
Loaded via Google Fonts in `index.html` with system fallbacks:
- **Display / Headings:** `Barlow Condensed` (weights `500`, `600`, `700`, `800`)
- **Body Copy:** `Inter` (weights `300`, `400`, `500`, `600`)
- **Technical Labels & Indices:** `JetBrains Mono` (weights `400`, `500`)

---

## Sections Overview

1. **Sticky Navigation Bar (`#navbar`)**
   - Fixed blurred dark header with the `ANJUSHA B S` brand mark, smooth-scrolling links (`Projects`, `Education & Skills`, `Process`, `Contact`), active-section highlighting, and a responsive mobile menu drawer (`#navToggle` / `#navMenu`).

2. **Hero / Introduction (`#hero`)**
   - Two-column layout:
     - **Left:** `"HELLO, I'M"`, **`ANJUSHA B S`**, **`PYTHON FULL STACK DEVELOPER`**, brief intro, **`VIEW PROJECTS`** button, and **`CONTACT ME`** button.
     - **Right:** Uncropped portrait (`image.png`) framed in a charcoal container with a subtle crimson border and soft red radial glow.
   - Responsive stacking on mobile (`<= 820px`): introduction first, portrait centered below.

3. **Selected Projects (`#projects`)**
   - **01 — Cakes Project** (`BACKEND DEVELOPMENT`)
     - Cover image: `cakes.png`
     - Stack: `Python`, `Django`, `Django REST Framework`
     - Repository link (`View Backend Code`): `https://github.com/anjusha25/Cakes---Project`
   - **02 — Project Planner** (`BACKEND DEVELOPMENT`)
     - Cover image: `project-planner.png`
     - Features: Project and task management, coordinator and developer roles, developer assignment, task filtering, and REST API development.
     - Stack: `Python`, `Django`, `Django REST Framework`
     - Repository link (`View Source Code`): `https://github.com/anjusha25/Project-Planner`

4. **Education & Skills (`#education-skills`)**
   - **Left — Education:** `MSc Physics (Electronics)` — University of Kerala (`2023–2025`).
   - **Right — Technical Skills:** Outlined tags for `Python`, `Django`, `Django REST Framework`, `SQL`, `MySQL`, `HTML`, `CSS`, `Bootstrap`, `Git`, and `GitHub`.

5. **My Work Process (`#process`)**
   - Five-step vertical timeline (`01 – UNDERSTAND`, `02 – PLAN`, `03 – DEVELOP`, `04 – TEST`, `05 – IMPROVE`) paired with a scroll-driven crimson progress line (`#timelineProgress`).

6. **Quote Panel**
   - Deep-red editorial quote band: *"Good technology is not just about writing code. It's about solving real problems."*

7. **Contact & Footer (`#contact`)**
   - Heading: **`LET'S BUILD SOMETHING TOGETHER`**
   - Clickable links for Email (`anjusha252@gmail.com`), GitHub (`https://github.com/anjusha25`), and LinkedIn (`https://www.linkedin.com/in/anjusha-b-s`), plus Location (`Trivandrum, Kerala, India`) and a custom black-and-crimson workspace SVG illustration.
   - Dynamic copyright year (`#currentYear`) and **`BACK TO TOP`** link in the footer.

---

## Animations & Accessibility

- **Hero Entrance (`style.css`):** Pure CSS `@keyframes heroFadeUp` animations ensure the hero text and portrait fade in smoothly and stay visible without blocking on JavaScript.
- **Scroll-Triggered Reveals (`scripts.js`):** Uses `IntersectionObserver` to animate `.reveal` sections and stagger `.reveal-stagger` project cards (`120ms` delay per card).
- **Timeline Progress (`scripts.js`):** Uses `requestAnimationFrame` on passive `scroll` events to update `#timelineProgress` smoothly.
- **Reduced Motion Support:** Respects `@media (prefers-reduced-motion: reduce)` in CSS and `window.matchMedia('(prefers-reduced-motion: reduce)')` in `scripts.js`.

---

## How to Run & Preview Locally

### Option 1: Python Built-in HTTP Server
```powershell
cd "c:\Users\Anjusha BS\OneDrive\Desktop\Anjusha Works\Portfolio"
python -m http.server 8000
```
Open `http://localhost:8000` in your browser. Press `Ctrl + C` in the terminal to stop the server.

### Option 2: Direct Browser Open
Double-click `index.html` in File Explorer to open it directly in your browser.

### Option 3: VS Code Live Server
Open the `Portfolio` folder in VS Code, open `index.html`, and click **Go Live** in the bottom-right status bar.
