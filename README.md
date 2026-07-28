# Portfolio

A single-page portfolio site. No build step, no framework — plain
HTML/CSS/JS, so it deploys straight to GitHub Pages and is easy to
read in an interview if someone asks "walk me through your code."

## Structure

```
portfolio/
├── index.html              # everything lives here (single page, anchor nav)
├── site.webmanifest
├── robots.txt
├── favicon.ico              # replace with your own (see below)
│
├── assets/
│   ├── css/
│   │   ├── tokens.css       # colors, type scale, spacing — edit this first
│   │   ├── style.css        # layout + components
│   │   ├── animations.css   # keyframes + reduced-motion handling
│   │   └── responsive.css   # breakpoints
│   ├── js/
│   │   ├── terminal.js      # the interactive hero terminal — edit the `commands` object
│   │   └── script.js        # boot-line typing effect, scroll reveal, footer date
│   └── images/
│       ├── favicon.svg
│       ├── profile.jpg      # add your own headshot — shown in the hero;
│       │                    #   falls back to a soft gradient circle if missing
│       └── projects/        # screenshots for your project cards
│

```

## Customize this before you share it

Search `index.html` for anything in `[brackets]` — those are the
placeholders. At minimum:

- [ ] Replace "Your Name" everywhere (title tag, hero, footer, nav logo)
- [ ] The About section already has your real bio — just fill in
      `[Your city/country]` and `[Internships / ...]` in the quick-facts list
- [ ] Swap the three placeholder project cards for real projects
      (name, one-line description, tech tags, and real links)
- [ ] Update the skills lists to match what's actually true for you —
      the "core / learning / familiar" tags only work if they're honest
- [ ] Update the email, GitHub, and LinkedIn links in `#contact`
- [ ] Add `assets/images/profile.jpg` and `documents/resume.pdf`
- [ ] Edit the `commands` object in `assets/js/terminal.js` so the
      terminal answers with your actual info
- [ ] Replace `favicon.ico` / `favicon.svg` (the included one is a
      generic placeholder mark)
- [ ] Update the `og:title` / `og:description` meta tags in `index.html`,
      and optionally add a real `assets/images/og-image.png` (1200×630)
      for link previews

## Deploying to GitHub Pages

1. Create a new repo (e.g. `yourusername.github.io` for a root-domain
   site, or any name if you're fine with a `/reponame` path).
2. Push this folder's contents to the repo:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set **Source** to
   `Deploy from a branch`, branch `main`, folder `/ (root)`. Save.
4. GitHub will publish it at `https://yourusername.github.io/` (or
   `/your-repo/` if you didn't use the special repo name). It can take
   a minute or two the first time.

No build step is involved, so any push to `main` updates the live site.

## Notes for future-you

- The interactive terminal in the hero is the one deliberately "extra"
  element — everything else is kept quiet on purpose. If you add more
  sections, keep that restraint.
- Colors and type live in `tokens.css` only — change the palette or
  fonts there and it propagates everywhere.
- Accessibility basics are in: skip link, visible focus states,
  semantic headings, and `prefers-reduced-motion` support. Keep these
  if you extend the site.
