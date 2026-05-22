# TOONHUB 🎨

A full-viewport hero carousel for **TOONHUB** — a 3D character figurine showcase. Built with **Next.js 16**, **TypeScript**, and vanilla CSS-in-JS (no Tailwind). Just playing around with carousel interactions and smooth animated transitions.

---

## ✨ Features

- **Animated 3D Carousel** — 4-slot carousel with center, left, right, and back positions. Each slot has its own scale, blur, opacity, and `z-index` so figures feel layered and dimensional.
- **Smooth Transitions** — All positional changes animate at 650ms with a custom `cubic-bezier(0.4, 0, 0.2, 1)` easing for a polished, fluid feel.
- **Dynamic Background** — The page background color transitions to match the active figurine's theme color.
- **Grain Overlay** — A subtle SVG fractal noise grain texture sits over the entire page for a premium tactile look.
- **Giant Ghost Typography** — "3D SHAPE" text rendered in Anton font at `clamp(90px, 28vw, 380px)` as a large decorative background element.
- **Responsive Layout** — Mobile-aware layout using `window.innerWidth` detection; all positions, sizes, and spacing adapt for small screens.
- **DarkReader Protection** — `darkreader-lock` meta tag and `color-scheme: light only` prevent browser dark-mode extensions from ruining the color palette.

---

## 🚀 Getting Started

> **Windows users:** If you hit a 500 error on first launch (a known `.next` cache file-locking issue on Windows), run the clean-start command below instead.

```bash
# Standard start
npm run dev

# Clean start (clears .next cache first — recommended on Windows)
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue; npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗂 Project Structure

```
toonhub/
├── app/
│   ├── layout.tsx        # Root layout — fonts, meta, DarkReader guard
│   ├── page.tsx          # Home page — mounts the carousel
│   └── globals.css       # Global resets
├── components/
│   └── ToonHubCarousel.tsx  # The entire carousel component
└── public/               # Static assets
```

---

## 🎠 Playing Around with the Carousel

The carousel logic lives entirely in `components/ToonHubCarousel.tsx`. Here are some things you can tweak to experiment:

| What to tweak | Where | Effect |
|---|---|---|
| **Number of slides** | `IMAGES` array | Add/remove figurine entries |
| **Background colors** | `bg` / `panel` in `IMAGES` | Change per-slide color theme |
| **Transition speed** | `650ms` in `getRoleStyle` | Faster or slower slide animation |
| **Center figure scale** | `scale(1.68)` in `'center'` case | Make the hero figure bigger/smaller |
| **Side figure blur** | `blur(2px)` in `'left'` / `'right'` | Adjust depth-of-field effect |
| **Auto-play** | Add a `setInterval` in `useEffect` | Make the carousel advance automatically |
| **Ghost text** | `"3D SHAPE"` string | Change the background watermark text |

---

## 🛠 Tech Stack

- [Next.js 16](https://nextjs.org/) — React framework
- [React 19](https://react.dev/) — UI library
- [TypeScript 5](https://www.typescriptlang.org/) — Type safety
- [Lucide React](https://lucide.dev/) — Arrow icons
- [Google Fonts](https://fonts.google.com/) — Anton + Inter typefaces
