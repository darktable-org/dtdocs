# hugo-darktable-docs-theme

The theme of darktable's documentation website.

Needs Hugo 0.158 or newer (`hugo.toml`). Hugo bundles the
plain CSS in `assets/css/` with `css.Build` (entry point `main.css`, design values
in `tokens.css`) and the JavaScript in `assets/js/` with `js.Build` (entry point
`main.js`, one module per feature).

## Naming

- Theme components: `dt-component`, their parts `dt-component__part`, variants
  `dt-component--variant` (e.g. `dt-switcher`, `dt-switcher__menu`, `dt-switcher--up`).
- States: `is-state` (`is-open`, `is-in-trail`, `is-menu-open`). Where an ARIA attribute
  already says it (`aria-expanded`, `aria-current`, `aria-selected`), the CSS styles that
  attribute instead.
- Without a prefix: classes set by the content (`w50`, `icon`, `inline` from image
  paths, `technical-info` from the details shortcode) and the helpers `visually-hidden`
  and `visually-hidden-focusable`.
- JavaScript finds elements by `data-` attributes only, never by these classes.
- IDs: `dt-…` in kebab-case. Custom properties: see `tokens.css` (`--color-…`, `--z-…`, …);
  the inner geometry of one component is named in that component's rule (`--nav-…`, `--toc-…`).
- Indentation: 2 spaces in templates, 4 in CSS and JavaScript.

## Page titles

Wherever a page title appears in the page, it goes through `markdownify`, so it is
set like the text: typographic quotes and apostrophes (darktable’s), and markdown if a
title ever has any. Text-only places (`<title>`, meta tags, the search index) use the
plain title.

## Settings of a site

The user manual (dtdocs) and the Lua documentation (luadocs) use the same theme. What
differs between them is set under `params` in the site config; the values of the user
manual are the defaults (`hugo.toml`, which also describes each setting):

- `logos`: the logos in the header
- `colors`: the colors of the bar below the header and of the top-level sections
- `versionsPath`: the path on the server that holds the versions in `data/versions.yaml`
- `pdf`: whether there is a PDF to link to
- `editURL`, `weblateURL`: the "edit" and "translate" links below a page (no default:
  without them there is no such link)

`colors` takes two or more colors, however many top-level sections there are:

- The sections run through them in navigation order: the first section gets the first color,
  the last one the last color, the ones in between are interpolated. Pages below a section
  have its color.
- The bar below the header is not interpolated: it shows the colors as they are, in stripes
  of equal width.
- The interpolation mixes the RGB values, so the middle between two very different colors
  looks dull. Another color in between helps.

The logos of both sites are part of the theme (`assets/images/`, with the terms of the Lua
logo), so switching between the two takes nothing but these settings.

Change the theme in dtdocs only: luadocs holds an exact copy of this folder. Nothing in
the theme asks which site it is used for: a new difference becomes a setting.

## Site configuration the theme expects

- `markup.highlight.noClasses: false`: highlighted code gets CSS classes, which
  `assets/css/syntax.css` colors (Hugo takes this setting from the site, not from the theme).
- `build.noJSConfigInAssets: true`, if the site has an `assets/` folder of its own: otherwise
  Hugo writes a `jsconfig.json`, which only code editors use, into it.

## Texts

The theme's texts are in `i18n/`. `en.yaml` holds every one of them; Hugo uses it
for any text a language has not translated yet, so the templates have no fallbacks of their own.
A language's file is named like its key in the site config (`de.yaml`, `pt_br.yaml`). Hugo
finds it only if that key is a valid language tag; a key such as `pt_br` needs a `locale`
in the site config (`locale: pt-BR`), or the language gets the English texts.

## Third-party files

Copied into the theme, unchanged unless noted, with their licenses:

- `assets/icons/`: a few [Bootstrap Icons](https://icons.getbootstrap.com) (MIT), inlined by `layouts/_partials/icon.html`
- `assets/images/lua.svg`: the Lua logo, redrawn as SVG (origin and terms in `assets/images/README.md`)
- `assets/js/vendor/lunr.js`: [lunr](https://lunrjs.com) (MIT), the site search

## Site search

`js/search.js` builds a lunr index from `index.json`, which `layouts/home.json`
generates for every language (`outputs: home: [HTML, JSON]` in the site config).
