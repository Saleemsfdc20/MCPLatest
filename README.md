# Cinematic MCP Educational Website

A world-class, premium, highly-animated educational website that explains **“What is MCP (Model Context Protocol)?”** in the simplest and most visually beautiful way possible. Designed with a blend of Apple product storytelling, Stripe-like animation smoothness, and futuristic dark-mode AI aesthetics.

## 🚀 Live Demo & Local Preview

- **Local Development Server**: `http://localhost:5173/`

To launch the server locally, run:
```bash
npm install
npm run dev
```

---

## ⚡ Performance Optimizations (Production-Ready)

This project is fully optimized for speed, buttery-smooth scrolling (60fps), and responsive rendering across both desktop and mobile devices:

1. **Active Viewport Throttling**: The background canvas (`#ambient-canvas`) and connection particle flow canvas (`#flow-particles-canvas`) automatically pause updating and rendering when scrolled out of view.
2. **Page Focus Observability**: The rendering loops pause automatically when the browser tab is hidden or minimized using the Page Visibility API.
3. **GPU Hardware Acceleration**: Animated components leverage hardware rendering (`will-change: transform, opacity`, `backface-visibility: hidden`) to prevent CPU-bound layout thrashing.
4. **Transform-based Animations**: Timeline progress metrics utilize composite-only `scaleY` translations rather than triggering expensive layout reflows via `height`.
5. **Mobile Throttling**: On screens narrower than 768px:
   - Ambient particle count is minimized.
   - Constellation line checks ($O(N^2)$ checks) are completely disabled.
   - Resource-heavy card hover 3D tilts are deactivated.
   - Pinned visual sections are disabled via GSAP matchMedia to prevent scroll jumps on mobile address bar shifts.

---

## 🛠️ Technology Stack

- **Structure**: HTML5 Semantic markup
- **Styling**: Modern CSS3 (Vanilla Custom Variables, Flexbox, CSS Grid, Glassmorphism, 3D Transforms)
- **Smooth Scroll**: [Lenis Smooth Scroll](https://github.com/darkroomengineering/lenis)
- **Animations**: [GSAP (GreenSock Animation Platform)](https://gsap.com/) & ScrollTrigger
- **Visuals**: Double HTML5 Canvas rendering & inline responsive SVGs
- **Build Tool**: [Vite](https://vitejs.dev/)

---

## 📂 Project Structure

```text
├── index.html         # Main page skeleton and SVG templates
├── style.css          # Core design tokens, gradients, layouts, and animations
├── app.js             # Lenis, GSAP, Canvas, and interaction controllers
├── package.json       # Dependencies (Vite)
├── .gitignore         # Build and dependency exclusions
└── README.md          # Project documentation
```

---

## 👤 Created By

**Saleem Shaikh**  
*Salesforce | Copado | AI | Agentforce*  
- LinkedIn Profile: [https://www.linkedin.com/in/thesaleemshaikh/](https://www.linkedin.com/in/thesaleemshaikh/)

If this guide helped you understand the Model Context Protocol (MCP), share it with someone curious about AI agents!
