# Pradeep Kaloori — Portfolio

A responsive, dependency-free static portfolio for cloud reliability engineering and AIOps. The project needs no build step or secrets.

## Preview

Open `index.html` in a browser, or serve this directory using any static web server. The site works without JavaScript; the small script only keeps the footer year current.

The design uses Google Fonts when available and falls back to system fonts otherwise.

## Local Testing Runbook

### Prerequisites

- A modern browser such as Chrome, Safari, or Firefox
- Python 3 or Node.js 18+ to run a local static server
- Node.js 18+ to run the automated tests

No package installation, environment variables, or build step is required.

### 1. Open the project

```sh
cd /path/to/portfolio
```

Confirm the required files exist:

```sh
ls index.html styles.css script.js portfolio.test.cjs
```

### 2. Start a local server

Using Python:

```sh
python3 -m http.server 8000
```

Or using Node.js:

```sh
npx serve . -l 8000
```

Keep the terminal running and open `http://localhost:8000` in a browser. Use the local-server URL instead of opening `index.html` directly so browser behavior matches the deployed site more closely.

### 3. Run automated checks

Open a second terminal in the project directory and run:

```sh
node --test portfolio.test.cjs
```

Expected result: all three tests pass with no failures. The tests cover the dynamic footer year, missing-element resilience, navigation targets, and profile links.

### 4. Complete the browser checklist

- Open the floating portfolio assistant and verify suggested and typed questions return relevant answers.
- Confirm GitHub and LinkedIn links shown by the assistant open in a new tab.
- Close the assistant with its close button and the Escape key.
- Confirm the hero, About, Expertise, Selected Work, and Contact sections load.
- Scroll from top to bottom and verify sections and cards reveal smoothly.
- Confirm the cloud orbits rotate, the operations card floats, and the status indicator pulses.
- Hover over expertise cards, project rows, buttons, and GitHub links.
- Click About, Expertise, Work, and Let's Connect; each should scroll to the correct section.
- Verify the active navigation item updates while scrolling.
- Click the GitHub and LinkedIn links and confirm they open the expected profiles.
- Confirm the browser displays no missing-resource errors and the footer shows the current year.

### 5. Test responsive layouts

Open the browser developer tools and test common widths:

- Mobile: 375 × 812
- Tablet: 768 × 1024
- Desktop: 1440 × 900

At each size:

- No horizontal scrollbar should appear.
- Navigation and buttons should remain readable and clickable.
- Text must not overlap the orbit illustration or cards.
- Expertise cards should reorganize without clipping.
- Contact and footer content should remain visible.

### 6. Test accessibility behavior

- Navigate with `Tab` and `Shift+Tab`; links and buttons must show a visible focus indicator.
- Test the `prefers-reduced-motion` setting in browser developer tools. Animations should stop and content should remain visible.
- Zoom to 200% and verify the page remains readable without losing content.
- Use the browser accessibility inspector or an installed accessibility extension to check for critical errors.

### 7. Test offline fallbacks

Block network access or reload with the network disconnected. The portfolio content and local assets should still render; only Google Fonts may fall back to the system fonts.

### 8. Validate before publishing

```sh
node --test portfolio.test.cjs
git diff --check
git status --short
```

Publishing is ready when all tests pass, `git diff --check` reports no errors, and the browser checklist is complete. Stop the local server with `Ctrl+C`.

## Customize

- Edit `index.html` for the biography, expertise, project descriptions, and profile links.
- Edit `styles.css` for colors, typography, and layout.
- Update `favicon.svg` to change the browser icon.

## Publish

Deploy the contents of this folder to any static hosting provider, such as GitHub Pages, Netlify, or Cloudflare Pages. No server-side configuration or environment variables are required. Preview changes in a staging environment before publishing them to production.

## Portfolio Assistant

The floating assistant is a client-side portfolio guide. It matches visitor questions against curated answers about Pradeep's experience, cloud capabilities, AIOps work, projects, and contact options. Messages are never stored or transmitted, and no API key is required. It intentionally does not impersonate Pradeep or make claims beyond the portfolio content.