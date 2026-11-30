<div align="center">

  # ✦ VARUN PANDEY ✦
  ### **FULL STACK DEVELOPER &bull; SOFTWARE ENGINEER &bull; CSE UNDERGRADUATE**
  
  <p align="center">
    <i>Building scalable web applications, robust backend architectures, and fluid interactive digital experiences.</i>
  </p>

  <p align="center">
    <a href="https://linkedin.com/in/varun-pandey-0208a4435"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
    <a href="mailto:pandeyvarun2006@gmail.com"><img src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
    <img src="https://img.shields.io/badge/Location-Bengaluru%2C%20India-e52535?style=for-the-badge&logo=googlemaps&logoColor=white" alt="Location" />
    <img src="https://img.shields.io/badge/Status-Open%20To%20Roles-success?style=for-the-badge" alt="Status" />
  </p>

  <p align="center">
    <a href="#-key-features">Key Features</a> &bull;
    <a href="#-the-animation-engine">Animation Engine</a> &bull;
    <a href="#-featured-projects">Featured Projects</a> &bull;
    <a href="#-technical-stack">Tech Stack</a> &bull;
    <a href="#-getting-started">Getting Started</a> &bull;
    <a href="#-contact--connect">Connect</a>
  </p>

  ---
</div>

<br />

## 🌟 Overview

This repository houses the source code for **Varun Pandey's Animated Developer Portfolio**. Inspired by modern high-end editorial and cyber-aesthetic web design, the site pairs a deep crimson & obsidian color palette with a **custom 192-frame HTML5 Canvas video scrubbing engine**.

As the visitor scrolls, the engine synchronizes frame playback via sub-pixel linear interpolation (LERP), creating an ultra-smooth 60+ FPS scrub of a 3D model render while seamlessly presenting full-stack engineering projects, skills, certifications, and experience.

---

## ⚡ Key Features

- **🎬 192-Frame Canvas Playback Engine**: Zero-lag, progressive video-frame scrubber driven directly by viewport scroll progress.
- **✨ Sub-Pixel LERP Physics**: Smooth mathematical damping (`currentProgress += (target - current) * 0.09`) ensures fluid momentum scrolling regardless of mouse wheel notches or touchpad variations.
- **💎 Glassmorphic Dark UI**: High-contrast dark obsidian (`#050505`) with crimson red accents (`#E52535`), semi-transparent frosted cards, and subtle neon glows.
- **🛡️ Intelligent Preloader & Zero-Flicker Fallback**: Frame 1 renders instantaneously. If a user scrubs rapidly ahead of background caching, a bidirectional heuristic automatically renders the nearest loaded frame to eliminate black flashes.
- **📱 Retina & UltraWide Adaptive**: Automatically scales with `window.devicePixelRatio` (clamped to 2 for optimal GPU fill-rate) and executes aspect-ratio `cover` coordinate transforms on resize.
- **🌊 Lenis Momentum Scrolling**: Native inertial physics integration with graceful fallback for offline or standalone runtimes.
- **🚀 Zero-Dependency Deployment**: Includes a built-in Node.js HTTP server ready to run anywhere with a single command.

---

## 🔬 The Animation Engine

The scroll animation does not rely on heavy video players or bloated GIF files. Instead, it utilizes an array of 192 lossless PNG frames decoded into GPU memory and drawn to an HTML5 2D Canvas context:

```
[ User Scroll Event ]
         │
         ▼
[ Compute Scroll Ratio ] ───►  targetProgress = scrollY / (scrollHeight - innerHeight)
         │
         ▼
[ requestAnimationFrame Loop ]
         │
         ├──► delta = targetProgress - currentProgress
         ├──► currentProgress += delta * LERP_FACTOR (0.09)
         │
         ▼
[ Target Frame Calculation ] ──► frameIndex = Math.round(currentProgress * (192 - 1))
         │
         ▼
[ Heuristic Fallback Search ] ─► Returns exact frame OR nearest cached neighbor
         │
         ▼
[ Canvas 2D Draw Image ] ──────► High-DPI scaled with aspect-ratio "cover" center crop
```

### 🧠 Core Interpolation Code Snippet
```javascript
function tick() {
  const delta = targetProgress - currentProgress;
  if (Math.abs(delta) > 0.00005) {
    currentProgress += delta * CONFIG.lerpFactor;
    render();
  } else if (currentProgress !== targetProgress) {
    currentProgress = targetProgress;
    render();
  }
  requestAnimationFrame(tick);
}
```

---

## 💻 Technical Stack

<div align="center">

| Category | Technologies & Tools |
| :--- | :--- |
| **Languages** | ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) ![Java](https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white) ![C](https://img.shields.io/badge/C-A8B9CC?style=flat-square&logo=c&logoColor=black) |
| **Frontend** | ![React](https://img.shields.io/badge/React.js-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![Canvas](https://img.shields.io/badge/HTML5_Canvas-E52535?style=flat-square&logo=html5&logoColor=white) |
| **Backend & APIs** | ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white) ![REST APIs](https://img.shields.io/badge/REST_APIs-005571?style=flat-square) |
| **Database** | ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) ![DBMS](https://img.shields.io/badge/DBMS-336791?style=flat-square) |
| **Dev Tools** | ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) ![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white) ![npm](https://img.shields.io/badge/npm-CB3837?style=flat-square&logo=npm&logoColor=white) |
| **Specialized** | Machine Learning Fundamentals &bull; Computer Networking &bull; Wireless Networking &bull; Data Analytics |

</div>

---

## 🚀 Featured Projects

### 01. StudentPulse &mdash; AI-Powered Performance Predictor
> **Tech**: `React.js` &bull; `Node.js` &bull; `Machine Learning` &bull; `Data Analytics`
- Engineered an end-to-end intelligent web application designed to forecast and analyze academic trajectories.
- Implemented ML-driven trend analysis models feeding into responsive interactive data dashboards.
- Enabled early identification of academic risk factors with actionable student feedback.

---

### 02. College Chatbot &mdash; Conversational AI Assistant
> **Tech**: `React.js` &bull; `Vite` &bull; `NLP` &bull; `Modern Conversational UI`
- Developed an intuitive campus AI chatbot assisting students with instant access to academic schedules, administrative notices, and department queries.
- Designed with micro-interactions and instant message streaming for low-latency user engagement.

---

### 03. Full-Stack Authentication System (AuthShield)
> **Tech**: `MongoDB` &bull; `Express.js` &bull; `React.js` &bull; `Node.js` &bull; `JWT` &bull; `Bcrypt`
- Built an enterprise-grade secure authentication system featuring hashed credential persistence, JWT access tokens, and protected routes.
- Robust validation, error handling, session lifecycle management, and scalable MongoDB schema design.

---

### 04. FitTrack &mdash; Gym Membership & Access System (CP-086)
> **Tech**: `Java` &bull; `Object-Oriented Programming (OOP)` &bull; `Modular Architecture`
- Architected a standalone Java management system streamlining member onboarding, subscription lifecycle, and access verification.
- Enforced clean OOP principles (Inheritance, Polymorphism, Encapsulation) with modular design.

---

## 🎓 Education & Experience

```
2024 ── PRESENT    🎓 B.E. in Computer Science & Engineering
                   Atria Institute of Technology, Bengaluru, India

Nov 2025 ─ Jan 2026 💼 Full Stack Engineer
                   Rotaract Club of Atria Institute of Technology, Bengaluru

Sep 2026           📊 Data Analytics Job Simulation
                   Deloitte (Forage)

2022 ── 2024       🏫 Class XII (PCMC)
                   Kendriya Vidyalaya

2022               🏫 Class X
                   Kendriya Vidyalaya
```

### 📜 Professional Certifications
- **AI Bootcamp (AI Tools & Claude Workshop)** &mdash; *Be10x (Sep 2026)*
- **Strategic Planning in AI** &mdash; *HP LIFE (Oct 2026)*
- **Cisco Networking Basics** &mdash; *Cisco Networking Academy (Oct 2026)*
- **Python Foundation** &mdash; *Be10x*

---

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- Modern web browser (Chrome, Edge, Firefox, Safari)

### 1. Clone the Repository
```bash
git clone https://github.com/VARUNPANDEy20629/varunpandey-dev.git
cd varunpandey-dev
```

### 2. Launch the Local Server
```bash
npm start
```
The console will display:
```
Server running at http://localhost:3000/
```

### 3. Open in Browser
Visit **[http://localhost:3000](http://localhost:3000)** to experience the full interactive animation.

---

## 📂 Project Architecture

```plaintext
varunpandey-dev/
├── frames/                           # 192 lossless animation frames
│   ├── frame_000001.png
│   ├── ...
│   ├── frame_000192.png
│   └── manifest.json                # Video source metadata (1280x720, 24fps)
├── index.html                        # Semantic HTML5 layout and sections
├── style.css                         # Dark crimson CSS3 design system & glassmorphism
├── script.js                         # Canvas rendering engine, LERP physics, reveals
├── server.js                         # Zero-dependency Node.js HTTP server
├── package.json                      # Project metadata and start script
├── .gitignore                        # Git exclusion rules
└── README.md                         # Project documentation
```

---

## 📬 Contact & Connect

I am actively open to **Software Developer roles, Full Stack Engineering opportunities, and technical collaborations**.

- **Email**: [pandeyvarun2006@gmail.com](mailto:pandeyvarun2006@gmail.com) &bull; [varunpandey4518@gmail.com](mailto:varunpandey4518@gmail.com)
- **LinkedIn**: [linkedin.com/in/varun-pandey-0208a4435](https://linkedin.com/in/varun-pandey-0208a4435)
- **Location**: Bengaluru, Karnataka, India
- **Languages**: English, Hindi

<div align="center">
  <sub>Designed & Developed with ❤️ by <b>Varun Pandey</b> &bull; &copy; 2026 All Rights Reserved</sub>
</div>
