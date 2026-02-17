# CLAUDE.md

## Project Overview

**AI Marketing Doc Generator** — a client-side web tool that generates 4 professional marketing documents using AI (OpenAI API). Users upload their sales page, research documents, and templates, and the tool guides them through a multi-step wizard to produce:

1. **ResearchDOC** — deep product research document
2. **AvatarDOC** — customer avatar profile sheet
3. **Offer Brief** — product offer brief
4. **Necessary Beliefs** — core customer beliefs based on the E5 method

Hosted on **GitHub Pages** — everything runs in the browser, no backend required.

## Repository Structure

```
hello-world/
├── index.html          # Main page — multi-step wizard UI
├── styles.css          # Global stylesheet (dark theme, responsive)
├── app.js              # Application logic (uploads, AI API, generation)
├── images/
│   └── create-octocat.png
├── README.md           # Original GitHub tutorial README
└── CLAUDE.md           # This file — guidance for AI assistants
```

## Tech Stack

- **HTML5** — semantic markup, single page
- **CSS3** — custom properties, grid, flexbox, dark theme, responsive
- **Vanilla JavaScript** — no frameworks, no bundler
- **PDF.js** (CDN) — client-side PDF text extraction
- **OpenAI API** — called directly from the browser via `fetch` with streaming
- **No package manager** — no `package.json`, no `node_modules`
- **No build step** — files are served as-is by GitHub Pages

## Architecture

### State Management
All application state lives in a single `state` object inside an IIFE in `app.js`. It holds:
- User config (API key, model, product description)
- Uploaded files per category
- Extracted text from files
- Generated document contents
- Full conversation histories per document stage

### Document Generation Flow
The tool follows a sequential prompt chain that mirrors the user's copywriting methodology:

1. **Step 2 (Research):** 3 prompts in sequence — analyze sales page → learn research methodology → produce deep research
2. **Step 3 (Avatar & Offer):** 2 prompts — fill avatar template → fill offer brief template (builds on research conversation)
3. **Step 4 (Beliefs):** 2 prompts — analyze E5 method transcript → produce necessary beliefs (builds on all prior conversation)

Each stage appends to the OpenAI conversation history so context accumulates.

### File Upload
- Drag-and-drop or click-to-select
- PDF files extracted via `pdf.js`
- TXT files read via `File.text()`
- Images noted but not OCR'd

### OpenAI Integration
- Streaming responses via `fetch` + `ReadableStream`
- User provides their own API key (stored only in JS memory, never persisted)
- Model selectable: GPT-4o, GPT-4o Mini, GPT-4 Turbo

## Development Workflow

### Running Locally
Open `index.html` directly in a browser — no server required. For PDF upload to work across origins, use a local server:
```
python3 -m http.server 8000
```

### Deployment
The site deploys automatically via **GitHub Pages** on push to the default branch.

### Making Changes
1. Edit `index.html`, `styles.css`, or `app.js` directly
2. Commit and push — the site updates automatically

## Key Conventions

- Single-page app — all UI in `index.html`, all logic in `app.js`, all styles in `styles.css`
- CSS uses custom properties (`:root` variables) for consistent theming
- UI language is **Polish**; AI prompts are in **English**
- The E5 method transcript is embedded directly in `app.js` as a constant
- Step navigation is controlled by `goToStep(n)` toggling `.active` class
- Toast notifications for user feedback
- No external JS frameworks — vanilla only

## Branching

- `master` is the default / production branch
- Feature branches should be merged back into `master`
