# CONTURE

**Where every room finds its story.**

A multi-page interior design website. Pick a room, choose furniture from several options
(for example 3-seater, L-shaped or Chesterfield sofas), drag pieces onto a floor plan and get
live hints on how to finish the room. Save your layouts to a lookbook.

Designed by **Sakshi S Jain**.

## Pages
Home, Room Designer, Styles and Lookbook. They switch without reloading, using the URL hash
(`#home`, `#designer`, `#styles`, `#lookbook`).

## Project structure
```
conture-web/
├── index.html      page markup
├── css/style.css   all styles (butter yellow, brown and navy theme + dark mode)
├── js/data.js      styles, room sizes, essentials and every furniture option
├── js/app.js       page routing, theme toggle, room designer, hints, lookbook
├── README.md
├── LICENSE
└── .nojekyll
```

## Run locally
Open `index.html` in a browser. No build step or dependencies.

## Customise
- **Colours:** edit the variables at the top of `css/style.css` (`--bg`, `--text`, `--accent`, `--navy`, `--brown`).
- **Furniture options:** edit the `VAR` object in `js/data.js` (format: `"Name|width cm|depth cm|description|price tier"`).
- **Rooms and hints:** edit `DES` in `js/data.js`.

## Deploy with GitHub Pages
1. Push this folder to a GitHub repository.
2. Repo **Settings → Pages → Build and deployment**.
3. Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. Your site appears at `https://<your-username>.github.io/<repo-name>/`.

## Notes
- Designs and the theme choice are saved in your browser (localStorage), not on a server.
- Layout hints are rule-based, not AI.
- Fonts load from Google Fonts, so the first visit needs internet.
