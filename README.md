# Subhash Portfolio

Personal developer portfolio for **Subhash B** — third-year B.Tech Artificial Intelligence and Machine Learning student at **St. Joseph's College of Engineering, Chennai** (`CGPA: 8.06`), building scalable full-stack systems, stateful AI agents, geospatial/ML pipelines, and interactive motion-driven web experiences.

---

## Visual & Engineering Highlights

- **Custom Optical `"S"` Preloader & Section Transitions**: Optical corner-bracket lock-on and lime scanline preloader featuring the custom `S` monogram ([`Preloader.jsx`](src/components/Preloader.jsx)), paired with a handwritten cursive signature wipe transition between navigation sections ([`SignatureTransition.jsx`](src/components/SignatureTransition.jsx)).
- **Editorial Dark Graphite & Neon Lime Identity**: Built on `#111112` dark graphite, `#f4f4ed` off-white editorial sections, and `#d2ff00` neon lime accents with chamfered containers, subtle technical grids, and SVG orbital/radar backdrops ([`HeroBackground.jsx`](src/components/HeroBackground.jsx), [`SectionBackdrop.jsx`](src/components/SectionBackdrop.jsx)).
- **Smooth Inertial Scrolling & Scroll Choreography**: Powered by **Lenis** synchronized with **GSAP + ScrollTrigger**, plus active-section tracking in the fixed navbar.
- **Coding Telemetry (`#streaks`)**: Dedicated cards for **LeetCode** (`@subhash21022`), **AtCoder** (`@Subhashb21022`), and **GitHub** (`@Subhash21022`) featuring contest rating curves ([`RatingGraph.jsx`](src/components/RatingGraph.jsx)) and 20-week activity heatmaps ([`CodingStreaksSection.jsx`](src/components/CodingStreaksSection.jsx)).
- **Featured Research & Engineering Projects (`#projects`)**: Typography-driven 3-project showcase ([`ProjectsSection.jsx`](src/components/ProjectsSection.jsx)):
  1. **01 — Lunar Subsurface Ice Detection** (`ISRO Bharatiya Antariksh Hackathon 2026`): Chandrayaan-2 DFSAR L-band Stokes/CPR/DoP polarimetric pipeline (`Python`, `NumPy`, `QGIS`, `GDAL`, `MIDAS`, `PRADAN`).
  2. **02 — Chennai Metro Ridership Prediction** (`Mapathon / Geospatial Analytics`): Automated CMRL daily ridership dataset collector (`CMRL-DATASETS`) + 5D walkable catchment modeling across Phase 1 & Phase 2 stations (`Python`, `Pandas`, `GeoPandas`, `Scikit-Learn`, `OSMnx`, `QGIS`).
  3. **03 — Dead Reckoning** (`Navigation / Position Estimation`): Multi-modal 100 Hz IMU sensor fusion with a 5-State Extended Kalman Filter, ZUPT/ZARU decoupling, and ONNX speed estimators (`Python`, `PyTorch`, `ONNX Runtime`, `Flutter`, `FastAPI`, `MapLibre GL`).
- **Verified Certifications (`#certifications`) & Experience (`#experience`)**:
  - Side-by-side verified credentials for **Meta Front-End Developer Professional Certificate** and **GirlScript Summer of Code (GSSoC) 2026** ([`CertificationsSection.jsx`](src/components/CertificationsSection.jsx)).
  - Interactive **framed hover previews** backed by high-resolution certificate and leaderboard images in [`public/certificates/`](public/certificates) via [`CertificateHoverTrigger.jsx`](src/components/CertificateHoverTrigger.jsx).
  - Achievement cards linked directly to verified LinkedIn posts, plus direct PDF resume opening via [`SUBHASH_B_Resume.pdf`](public/SUBHASH_B_Resume.pdf).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | React 19, Vite 8 |
| Animation & Smooth Scroll | GSAP (`ScrollTrigger`), Lenis |
| Icons & UI | Lucide React, CSS Custom Properties |
| Code Quality | Oxlint |

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── certificates/              # Full-resolution certificate & leaderboard previews
│   ├── apple-touch-icon.png
│   ├── favicon.ico / favicon.png
│   ├── logo-s.png
│   └── SUBHASH_B_Resume.pdf
├── src/
│   ├── components/
│   │   ├── AboutSection.*         # Bio, technical skills, education, internship & links
│   │   ├── CertificateHoverTrigger.* # Portal-rendered framed certificate hover preview
│   │   ├── CertificationsSection.*# 2-card Meta & GSSoC 2026 credential showcase
│   │   ├── CodingStreaksSection.* # LeetCode, AtCoder & GitHub metrics, graphs & heatmaps
│   │   ├── ContactFooter.*        # Email copy, Resume PDF link & social links
│   │   ├── CustomCursor.*         # Contextual custom cursor
│   │   ├── ExperienceSection.*    # Internship & linked achievement cards
│   │   ├── Hero.* & HeroBackground.*
│   │   ├── Navbar.*               # Progress bar & scroll-tracked navigation
│   │   ├── Preloader.*            # Optical scanline 'S' logo preloader
│   │   ├── ProjectsSection.*      # 3-project research & engineering grid
│   │   ├── RatingGraph.jsx        # Contest rating SVG chart
│   │   ├── SectionBackdrop.*      # Subtle SVG technical/orbital watermarks
│   │   └── SignatureTransition.*  # Cursive Subhash B route wipe
│   ├── data/
│   │   ├── contestHistory.json
│   │   ├── portfolioData.js       # Central portfolio content & verified links
│   │   └── realActivity.json      # 20-week activity telemetry dataset
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run linter checks
npm run lint

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Profiles & Contact

- **Email**: [subhashbabu869@gmail.com](mailto:subhashbabu869@gmail.com)
- **GitHub**: [@Subhash21022](https://github.com/Subhash21022)
- **LinkedIn**: [Subhash B](https://www.linkedin.com/in/subhash-b-a7ba72304/)
- **LeetCode**: [@subhash21022](https://leetcode.com/u/subhash21022/)
- **AtCoder**: [@Subhashb21022](https://atcoder.jp/users/Subhashb21022)
- **X / Twitter**: [@subhashB788840](https://x.com/subhashB788840)
