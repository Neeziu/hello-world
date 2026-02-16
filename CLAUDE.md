# CLAUDE.md

## Project Overview

This is a **GitHub Pages** starter repository — a simple, static website hosted directly from this GitHub repo. It serves as a personal landing page built with plain HTML and CSS (no build tools, frameworks, or dependencies).

## Repository Structure

```
hello-world/
├── index.html          # Main website page (entry point)
├── styles.css          # Global stylesheet
├── images/
│   └── create-octocat.png  # Octocat image asset
├── README.md           # Project documentation / GitHub tutorial
└── CLAUDE.md           # This file — guidance for AI assistants
```

## Tech Stack

- **HTML5** — static markup, no templating
- **CSS** — plain CSS, no preprocessors (Sass, Less, etc.)
- **No JavaScript**
- **No package manager** — no `package.json`, no `node_modules`
- **No build step** — files are served as-is by GitHub Pages

## Development Workflow

### Running Locally

Open `index.html` directly in a browser — no server required.

### Deployment

The site deploys automatically via **GitHub Pages** when changes are pushed to the default branch. No CI/CD pipeline or build commands are needed.

### Making Changes

1. Edit `index.html` or `styles.css` directly
2. Commit and push — the site updates automatically

## Key Conventions

- The `index.html` file is the single page of the site; keep it simple
- CSS lives in `styles.css` (linked via `<LINK>` tag in the HTML head)
- Image assets go in the `images/` directory
- The Octocat gif is loaded from an external URL (`octodex.github.com`)
- The `#octocat` element is styled as a centered block image
- Text uses Monaco / monospace font stack

## Branching

- `master` is the default / production branch
- Feature branches should be merged back into `master`
