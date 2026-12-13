# Sa Kib portfolio

Personal portfolio of Abdullah Al Sakib. Plain HTML, CSS and JavaScript. No build step and no libraries.

**To run it:** open `index.html` in a browser. To put it online, upload the whole folder to
Netlify, GitHub Pages or any static host.

## Folder layout

```
sa-kib-portfolio/
├── index.html              the whole page (structure and text only)
├── assets/
│   ├── images/             portrait.jpg, about-working.gif
│   └── icons/              tech and social SVG logos
├── css/
│   ├── base/               tokens (colors, fonts, spacing), reset, typography, layout helpers
│   ├── components/         buttons, header, footer, card glow
│   ├── sections/           hero, about, skills, projects, contact
│   └── motion.css          scroll reveals and hero entrance (loaded last)
└── js/
    ├── utils.js            shared helper (reduced-motion check)
    ├── typing.js           typing line in the hero
    ├── reveal.js           fade-in on scroll
    ├── header.js           progress bar, header background, mobile menu, active link
    ├── interactions.js     card glow, hero scroll effect, copy-email button
    └── contact-form.js     opens the mail app from the form
```

Each folder has one job: HTML is the structure, CSS is the look, JavaScript is the behavior.

## Where to change things

| I want to change...                    | Edit                                                        |
| -------------------------------------- | ----------------------------------------------------------- |
| Colors, fonts, shadows, spacing        | `css/base/tokens.css`                                       |
| The words typed in the hero            | `words` list in `js/typing.js`                              |
| About text, skills, project, contact   | `index.html`                                                |
| Name in the header (top-left logo)     | `.logo` link in `index.html` (`Sa Kib`)                     |
| Browser tab title                      | `<title>` in `index.html`                                   |
| Email address                          | `index.html`, `js/contact-form.js` and `js/interactions.js` |
| Portrait photo                         | replace `assets/images/portrait.jpg` (keep roughly the same shape) |

## Spacing and colors

All gaps come from the scale at the top of `css/base/tokens.css` (`--space-xs` to `--space-xl`).
`--section-y` is the space above and below each section, and `--head-gap` is the space between a
section title and its content. Change a value there and the whole page follows.

The header height (`--header-height`) is also in that file, because the mobile menu opens right under it.

## Social links

The three links in the Contact section are pill buttons (icon + name). To add another one, copy a
`<li>` inside `.social-pills` in `index.html`. The styles are in `css/sections/contact.css`.

## Font weights

Only the section titles use the heavy Anton font. Everything else steps down:
600 for card titles and bold words, 500 for nav, buttons and facts, 400 for paragraphs and labels,
300 for the first name in the hero.

## Scripts

`index.html` loads `utils.js` first, because the other scripts use `reduceMotion` from it.
The scripts are normal scripts (not modules), so the site also works when opened straight from the
file system.

There is also one tiny inline script in the `<head>` of `index.html`. It adds a `js` class to the
page, so the scroll animations only hide things when JavaScript is running. It stays inline on
purpose: if it loaded later, the page would flash.

## Adding a KeyVEX screenshot

There is no project screenshot in the files yet, so the KeyVEX card shows its info and links only.
To add one: save the image as `assets/images/keyvex-preview.png`, then put this inside the
`<article class="project-featured ...">` in `index.html`, above `project-info`:

```html
<img class="project-preview" src="assets/images/keyvex-preview.png" alt="KeyVEX app screenshot" loading="lazy">
```

Then make the card three rows or a wider layout in `css/sections/projects.css`, however you like.

## Contact form

The site is static (GitHub Pages), so there is no server to receive form data. "Send message"
opens the visitor's email app with the message filled in. To receive messages straight in your
inbox without a mail app, connect a form service such as Formspree and point the form's `action`
at it.
