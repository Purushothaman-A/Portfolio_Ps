# Purushothaman A: portfolio

Static HTML, CSS and JavaScript. No build step, framework or server.

## Preview on your computer
In this folder run `python -m http.server 8000`, then open http://localhost:8000
(Double-clicking index.html also works.)

## Deploy to GitHub Pages
The included `.github/workflows/static.yml` publishes the whole repository on every push to `main`.
1. Back up or branch your current repository.
2. Copy everything in this folder, including `.github`, into the repository root, replacing the old files.
3. Commit and push to `main`.
4. Watch the Actions tab; the site updates at https://purushothaman-a.github.io/Portfolio_Cyber/

## Editing
- Text: `index.html`
- Colours and layout: `assets/css/styles.css` (design tokens are at the top)
- Hero map descriptions: the `NODES` list in `assets/js/main.js`
- Resume: replace `Purushothaman_Resume.pdf`, keeping the same file name

## Contact form
Uses Web3Forms. Its access key in `index.html` is designed to be public.
