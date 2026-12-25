# kanouche.com

Personal website of Ibrahim Kanouche, Software Engineer at Google.

It is a static, single-page site with no build step, served from the repository
root (the `CNAME` file points it at `kanouche.com`).

## Structure

```
.
├── index.html                  # Page markup and content
├── styles/
│   └── main.css                # Custom styles (theme variables, components)
├── scripts/
│   ├── tailwind.config.js      # Tailwind theme (fonts, colors, dark mode)
│   └── main.js                 # All interactive behavior
├── img/
│   └── Kanouche_headshot.jpeg  # Portrait used in the hero section
└── CNAME                       # Custom domain
```

## Sections

* **Hero**: introduction, portrait and live Ottawa clock.
* **Google**: engineering role switcher.
* **Ventures**: accordion of projects.
* **Education**: University of Ottawa, with an English / French toggle.
* **Beyond**: chess puzzle (mate in 2), backyard garden, passport stamp
  carousel and soccer tactical pitch.
* **Contact**: one click copy email, LinkedIn / GitHub links and a contact
  form.

The page also has a light / dark theme toggle (saved in `localStorage`), scroll
reveal animations and a scroll spy in the navigation bar.

## Dependencies

Everything is loaded from a CDN, so there is nothing to install:

* [Tailwind CSS](https://tailwindcss.com/) through `cdn.tailwindcss.com`.
* [Google Fonts](https://fonts.google.com/): Instrument Serif, Plus Jakarta
  Sans and JetBrains Mono.

`scripts/tailwind.config.js` must be loaded right after the Tailwind CDN script
and before the page body, as it is in `index.html`.

## Running locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Editing

* Text and layout: `index.html`.
* Colors and fonts: `scripts/tailwind.config.js` and the CSS variables at the
  top of `styles/main.css`.
* Interactive widgets: `scripts/main.js`, organized in numbered sections.
* Portrait: replace `img/Kanouche_headshot.jpeg`, keeping roughly a 4:5 ratio.

## Known limitations

* The contact form has no backend. It validates its fields, then opens the
  visitor's email app with the message addressed to `contact@kanouche.com`.
