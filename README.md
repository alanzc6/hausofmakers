# Haus of Makers

*Where making is for everyone.*

Haus of Makers is a resource library about makerspaces. It has guides on starting and running a shared shop, 3D printing, laser cutting, electronics and shop tools.

## What's here

A plain static site with no build step and no dependencies apart from Google Fonts:

- `index.html`: the homepage
- `guides/`: one page per guide
- `tools/`: interactive calculators and the printer quiz
- `software/`: the free software list
- `css/site.css`: shared styles
- `js/art.js`: the illustrations, drawn in SVG
- `CNAME`: the custom domain, hausofmakers.com

- **Masthead and topic navigation.** The menu filters the guides by topic (run a makerspace, 3D printing, laser cutting, electronics and tools). The URL hash changes with it, for example `#3d-printing`.
- **Lead stories and guide grid.** Each guide has an illustration drawn in inline SVG.
- **Footer.** Has a newsletter signup form. The form isn't connected to an email service yet.
- **Light and dark mode.** Follows the visitor's system setting.

The homepage list of guides is the `A` array near the bottom of `index.html`. A guide with a `u` field links to its page; the rest show as coming soon.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Next ideas

- Full article pages for each guide
- Real photos and a logo
- Connect the newsletter form to an email service

## Planned guides

Removed from the homepage until they are written. To publish one, write its page, add a `u:` link, and paste its entry back into the `A` array in index.html:

```js
{t:'Diode or CO₂: choosing a laser',c:'laser-cutting',k:'Buying guide',d:'Coming soon',i:'laser',x:'What each laser type can cut and engrave, ventilation needs, and the questions to ask before you buy for a shared shop.'},
{t:'Organizing a pegboard tool wall',c:'shop-tools',k:'Shop setup',d:'Coming soon',i:'pegboard',x:'Shadow boards, labels and a reset routine that keeps hand tools where the next person expects them.'},
{t:'Desktop CNC for wood signs',c:'shop-tools',k:'Project',d:'Coming soon',i:'cnc',x:'Workholding, bit choice and feeds and speeds for a carved sign on a small CNC router.'},
{t:'Supports, bridges and overhangs',c:'3d-printing',k:'Technique',d:'Coming soon',i:'printer',bg:'#8fb4cc',x:'When a model needs supports, how to orient it so it doesn’t, and settings that make supports peel off cleanly.'},
{t:'Laying out a small makerspace',c:'run-a-space',k:'Space planning',d:'Coming soon',i:'plan',bg:'#d8cbb3',x:'Separate the dusty from the clean, give the laser an exhaust path, and keep a classroom corner free of machine noise.'},
{t:'Engraving photos on wood and slate',c:'laser-cutting',k:'Project',d:'Coming soon',i:'laser',bg:'#d8cbb3',x:'Dithering, line interval and test grids for crisp photo engraving on common materials.'}
```
