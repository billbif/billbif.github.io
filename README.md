# billbif.github.io

Static GitHub Pages portfolio built with native HTML, CSS, and JavaScript. No build step or framework is required.

## Structure

- `index.html` — portfolio home and featured projects
- `projects/` — standalone project pages
- `css/style.css` — shared responsive visual layout
- `css/i18n.css` — language-switcher styling
- `js/sidebar.js` — shared sidebar navigation and mobile drawer
- `js/i18n.js` — English / Traditional Chinese translation dictionary and language persistence
- `js/project-translations.js` — Traditional Chinese translations for the source-backed project content
- `images/` and `assets/` — future images and downloadable assets

## Local preview

From a checkout containing only the public website files, run `python3 -m http.server --bind 127.0.0.1 8081` in the repository root, then open `http://127.0.0.1:8081/`.

## Adding a project

Create a page in `projects/`, assign its `<body>` a unique `data-page`, then add its filename and anchors to the `items` array in `js/sidebar.js`.

## Language switching

Add `data-i18n="translation.key"` to each translatable HTML element. English remains in the HTML, while Traditional Chinese is maintained in `js/i18n.js`; source-backed project copy is kept separately in `js/project-translations.js`. The selected language is saved in `localStorage` under `billbif-language`.
