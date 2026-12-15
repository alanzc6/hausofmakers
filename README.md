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
