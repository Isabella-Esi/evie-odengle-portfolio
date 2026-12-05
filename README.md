# Evie Odengle Portfolio

A dependency-free portfolio built with HTML, CSS and plain JavaScript. The site includes case studies and in-browser interactive prototypes for CareerAI, HealthHub, Panacea and Purrfect Pals. Portfolio copy, ordering, case studies and image paths are managed through a browser-based editor.

## Preview

The site has no build step or package installation. Preview it through a local web server or the published site; the project pages load structured JSON content.

## Update the site

- Homepage layout: `index.html`; project cards are generated from `content/projects.json`
- Project summaries and case study content: `content/projects.json`
- Browser content editor configuration: `.pages.yml`
- Uploaded project images: `assets/uploads/`
- Case study pages: `careerai-case-study.html`, `healthhub-case-study.html`, `panacea-case-study.html`, `purrfect-pals-case-study.html`
- Browser prototypes: matching `*-prototype.html` pages
- Visual style: `styles.css`, `case-study.css`, `prototype.css`
- Shared prototype interactions and click cues: `prototype-player.js`
- Project screen images: `assets/`
- Evie character illustrations: `assets/evie-mascot.png` (scrubs) and `assets/evie-designer.png` (designing)

## Edit without changing code

1. Visit [Pages CMS](https://app.pagescms.org/) and sign in with the GitHub account that can edit this repository.
2. Open `Isabella-Esi/evie-odengle-portfolio` on the `main` branch.
3. Choose **Portfolio projects** to edit a project or add a new project entry. Set **Show on portfolio** on, add its banner and selected screens, and set its homepage order.
4. Save. Pages CMS commits the content and uploaded images to GitHub; Cloudflare Pages publishes the new version automatically.

The editor stores content and image files in the public GitHub repository, so portfolio images and copy are public. Keep private or client-confidential material out of uploads. You do not need to edit HTML, CSS or JavaScript for ordinary project updates.

Keep case study claims tied to documented work. Add outcomes only when supported by evidence and approved for public sharing. Prototype listings and sample content are illustrative.

## Hosting

The static site is published on Cloudflare Pages from the GitHub `main` branch. Content saves make a GitHub commit and trigger a Cloudflare deployment; no database or paid CMS plan is required for this setup.

## Current state

All four case studies link to browser-based prototypes. Highlighted tap targets signal interactive areas; each prototype also has a screen map for direct navigation. Screens are concept work, not live services.
