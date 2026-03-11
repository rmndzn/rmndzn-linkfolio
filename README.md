# RMNDZN — Developer Profile Page

> **guns.lol × linktree** — cyber glassmorphism developer identity page

## Stack
- Vite + React
- Pure CSS (glassmorphism, custom animations)
- No extra UI libraries needed

## Setup

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`

## Assets

Drop your files into `public/assets/`:

| File | Description |
|------|-------------|
| `background.mp4` | Looping background video |
| `profile.gif` | Your profile picture (animated GIF works) |
| `badge1.gif` | First badge (animated) |
| `badge2.png` | Second badge |
| `badge3.gif` | Third badge (animated) |
| `cursor.png` | Custom cursor image |

## Customization

### Change links
Edit `src/components/ProfileCard.jsx` → `links` array

### Change colors
Edit `src/styles/global.css` → `:root` CSS variables

```css
:root {
  --blue-primary: #3b82f6;   /* Main blue */
  --blue-accent:  #60a5fa;   /* Lighter accent */
  --cyan:         #06b6d4;   /* Cyan glow */
}
```

### Change name/bio
Edit `src/components/ProfileCard.jsx` → JSX section

## Build for production

```bash
npm run build
npm run preview
```

Deploy `dist/` folder to Vercel, Netlify, or GitHub Pages.

---

Made with 💙 — RMNDZN
