# Boredom Lab

CS-181 Assignment 3 - a small website about beating boredom.

**Name:** Bisma Munawar
**Roll number:** 2602958
**Section:** (add your section here)

**Topic:** Boredom Lab - a small website that studies boredom and prescribes
creative experiments to cure it.

**Live site:** https://bismamunawar1122.github.io/cs181-website-2602958/

## What is this?

Boredom Lab is a four-page website for a fictional laboratory that treats
boredom like a problem worth experimenting on. Visitors can read the lab's
story, browse a gallery of experiments loaded from a JSON file, filter and
search them, switch to dark mode, and submit their own boredom cure through
the contact form.

## Pages

| Page | What it does |
| ---- | ------------ |
| `index.html` | Landing page: hero, the boredom scale table, how the lab works |
| `about.html` | The lab's story, house rules and a quote about boredom |
| `gallery.html` | Experiments loaded from `data/items.json`, with filters and live search |
| `contact.html` | A validated form for submitting your own cure, plus lab hours |

## Folder structure

```
cs181-website-2602958/
|-- index.html
|-- about.html
|-- gallery.html
|-- contact.html
|-- css/
|   `-- style.css
|-- js/
|   `-- app.js
|-- data/
|   `-- items.json
|-- images/
`-- README.md
```

## Features

**HTML (Week 9)**
- Four linked pages with a shared navigation bar and semantic structure
  (`header`, `nav`, `main`, `section`, `footer`)
- Contact form with five labelled fields (text, email, select, range, textarea)
- A table with a header row, ordered and unordered lists, a fragment link and
  an external link
- Every image has meaningful `alt` text

**CSS (Week 10)**
- One external stylesheet, no inline styles and no `<style>` blocks
- Element, class, ID, grouping, descendant/child, attribute, pseudo-class and
  pseudo-element selectors
- Link states in LVHA order, a Google Font, and CSS variables for the palette
- The box model used deliberately on cards, buttons and form fields

**Layout and responsive design (Week 11)**
- Flexbox navigation, a CSS Grid gallery and a sticky header
- Mobile-first media queries at 600px and 900px
- No horizontal scrolling at 360px wide

**JavaScript (Week 12)**
- Mobile menu toggle and a back-to-top button
- Form validation with `preventDefault()` and an error message next to the
  form (no `alert()`)
- Cards built with `createElement`, `textContent` and `append`
- Category filters (array `filter`) and live search

**Data and storage (Week 13)**
- `fetch` + `async/await` + `try/catch` to load `data/items.json`
  (6 objects, 7 properties each)
- Dark mode saved in `localStorage`
- The footer year is filled in by JavaScript

## Screenshots

Desktop (1280px):

![Desktop screenshot](images/screenshot-desktop.png)

Mobile (390px):

![Mobile screenshot](images/screenshot-mobile.png)

## Testing

- Microsoft Edge on Windows (headless screenshots)
- DevTools device mode at 360px, 600px and 900px widths; no horizontal
  scrolling at 360px
- Served with a local web server while developing (`fetch` does not work
  from `file://` addresses)
- `html-validate`: no errors on any page

## Credits

- Illustrations: original SVG artwork drawn for this project.
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and
  [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts.
- The quote on the About page is by Walter Benjamin.
- Some code was drafted with the help of an AI assistant (SubQ Savant via
  OpenCode) and then reviewed and explained by me.
