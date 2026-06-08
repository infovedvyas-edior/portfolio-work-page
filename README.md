# Your Portfolio — Setup Guide

## File Structure

```
portfolio/
├── index.html      ← main page (open this in browser)
├── style.css       ← all styles
├── main.js         ← layout engine, scroll, interactions
├── projects.js     ← YOUR PROJECTS — edit this file
├── images/         ← drop your images in here
└── README.md       ← this file
```

---

## Quick Start

1. Open `projects.js` and replace the placeholder projects with your own.
2. Drop your images into the `images/` folder.
3. Open `index.html` in any browser — no server required.

To deploy: upload all files to any static host (Netlify, Vercel, GitHub Pages, etc.)

---

## Adding a Project

In `projects.js`, add an object to the `PROJECTS` array:

```js
{
  title: 'Project Name',
  sub:   'Category · Service',
  cat:   'film',            // 'film' | 'music' | 'commercial'
  img:   'images/my-photo.jpg',
  w:     1.4,               // relative width  (1 = normal, 2 = wide)
  h:     1.0,               // relative height (1 = normal, 1.5 = tall)
  color: '#0d1520',         // fallback bg color if no image
},
```

### Size guide

| Style    | w    | h    | Best for              |
|----------|------|------|-----------------------|
| Normal   | 1    | 1    | standard landscape    |
| Wide     | 1.8  | 1    | cinematic wide shots  |
| Tall     | 1    | 1.6  | portrait / editorial  |
| Featured | 2.2  | 1.5  | hero / showcase piece |
| Compact  | 0.9  | 0.9  | tight square frames   |

Mix sizes for a natural, organic layout — avoid making all cards the same.

### Recommended image dimensions

- Normal   → 600 × 400 px
- Wide     → 1100 × 400 px
- Tall     → 600 × 640 px
- Featured → 1200 × 600 px

---

## Customisation

### Change studio name
In `index.html`, replace `YOUR STUDIO` in the `.logo` div and `<title>` tag.

### Change nav links
Edit the `<a>` tags inside `<div class="nav-links">` in `index.html`.

### Change filter categories
1. Edit the `.filter-item` buttons in `index.html`.
2. Update `data-filter` values to match your `cat` values in `projects.js`.

### Adjust scroll speed
In `main.js`, change `AUTO_SPEED` in the `CFG` object (default `0.55` px/frame).

### Adjust columns
Change `COLS` in `main.js` CFG (default `5`).

### Add more pages (Home, Contact)
Create `home.html` and `contact.html` alongside `index.html`,
then update the `href` values in the nav links.

---

## Browser Support
Works in all modern browsers (Chrome, Firefox, Safari, Edge).
No build step, no dependencies, no npm required.
