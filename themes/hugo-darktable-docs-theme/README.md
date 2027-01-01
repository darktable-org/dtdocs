# hugo-darktable-docs-theme

The theme of darktable's documentation websites: the user manual (dtdocs) and the Lua documentation (luadocs).

**dtdocs (master) is the source of truth for the theme:** luadocs holds an exact copy of dtdocs theme folder. What differs in luadocs is set in its `config.yaml`.

Needs Hugo 0.158 or newer (`hugo.toml`). Hugo bundles the plain CSS in `assets/css/` with `css.Build` (entry point `main.css`, design values in `tokens.css`) and the JavaScript in `assets/js/` with `js.Build` (entry point `main.js`, one module per feature). `theme-init.js` is built separately and written into the `<head>`, because it has to run before the page is drawn.

## Conventions

- Theme components: `dt-component`, their parts `dt-component__part`, variants `dt-component--variant` (e.g. `dt-switcher`, `dt-switcher__menu`, `dt-switcher--up`).
- States: `is-state` (`is-open`, `is-in-trail`, `is-menu-open`). Where an ARIA attribute already says it (`aria-expanded`, `aria-current`, `aria-selected`, `aria-pressed`), the CSS styles that attribute instead.
- Without a prefix: classes set by the content (`w50`, `icon`, `inline` from image paths, `technical-info` from the details shortcode) and the helpers `visually-hidden` and `visually-hidden-focusable`.
- JavaScript finds elements by `data-` attributes only, never by these classes.
- IDs: `dt-…` in kebab-case. Custom properties: see `tokens.css` (`--color-…`, `--z-…`, …); the inner geometry of one component is named in that component's rule (`--nav-…`, `--toc-…`).
- Indentation: 2 spaces in templates, 4 in CSS and JavaScript.

## Color themes

There are three themes: `gray`, `bright` and `dark`. `gray` is the default: its colors are set in `tokens.css`. `theme-bright.css` and `theme-dark.css` override the tokens that differ.

The theme can be chosen in the header. The default, "System setting", applies:

| system | normal contrast | more contrast |
| ------ | --------------- | ------------- |
| light  | `gray`          | `bright`      |
| dark   | `dark`          | `dark`        |

Without JavaScript the theme is `gray`. Prints use its colors too, whatever theme is chosen.

- `js/theme-state.js` stores the choice and sets `<html data-theme>`. `js/theme-init.js` does this before the page is drawn, `js/theme.js` runs the switcher.
- New color token: set its gray value in `tokens.css`, then check whether `bright` and `dark` need their own. A forgotten one silently stays gray.
- Images for the dark theme: put `foo.dark.png` next to `foo.png`; `render-image.html` finds it by its name. The PDF and EPUB configs leave these files out (`ignoreFiles`).
- Adding a new theme: add a file like `theme-dark.css`, import it in `main.css`, add its name to `switcher-theme.html` and its label `theme-<name>` to `i18n/en.yaml`.

## Page titles

Wherever a page title appears in the page, it goes through `markdownify`, so it is set like the text: typographic quotes and apostrophes (darktable’s), and markdown if a title ever has any. Text-only places (`<title>`, meta tags, the search index) use the plain title.

## Settings of a site

The user manual (dtdocs) and the Lua documentation (luadocs) use the same theme. What differs between them is set under `params` in the site config. The defaults are the values of the user manual; they are in `hugo.toml`, with a description of each:

- `logos`: the logos in the header
- `colors`: the colors of the bar below the header and of the top-level sections
- `versionsPath`: the path on the server that holds the versions in `data/versions.yaml`
- `pdf`: whether there is a PDF to link to in the footer area
- `editURL`, `weblateURL`: the "edit" and "translate" links below a page (no default: without them there is no such link)

`colors` takes two or more colors, however many top-level sections there are:

- The sections run through them in navigation order: the first section gets the first color, the last one the last color, the ones in between are interpolated. Pages below a section have its color.
- The bar below the header is not interpolated: it shows the colors as they are, in stripes of equal width.
- The interpolation mixes the RGB values, so the middle between two very different colors looks dull. Another color in between helps.
- One exception is hardcoded: the bright yellow of the darktable logo (`#f7f10e`) is barely visible on light gray, so the sections use a slightly deeper yellow (`#f2de0c`) instead. The bar keeps the bright one. The replacement is in `_partials/section-colors.html` (`$onGray`) and only applies to exactly this color value: if the yellow in `colors` changes, adjust it there too.

The logos of both sites are part of the theme (`assets/images/`, with the terms of the Lua logo), so switching between the two takes nothing but these settings.

## What the theme expects from a site

- `markup.highlight.noClasses: false`: highlighted code gets CSS classes, which `assets/css/syntax.css` colors (Hugo takes this setting from the site, not from the theme).
- `build.noJSConfigInAssets: true`, if the site has an `assets/` folder of its own: otherwise Hugo writes a `jsconfig.json`, which only code editors use, into it.
- `outputs.home` includes `JSON`: the index of the site search.
- `data/versions.yaml`: the versions in the version switcher, as a list of their path segments below `versionsPath`. A named version such as `development` needs a text in `i18n/`; a number does not, the list shows it as "Version 5.8". Put numbers in quotes, or YAML turns `5.10` into `5.1`.

## Texts

The theme's texts are in `i18n/`. `en.yaml` holds every one of them; Hugo uses it for any text a language has not translated yet, so the templates have no fallbacks of their own. A language's file is named like its key in the site config (`de.yaml`, `pt_br.yaml`). Hugo finds it only if that key is a valid language tag; a key such as `pt_br` needs a `locale` in the site config (`locale: pt-BR`), or the language gets the English texts.

## Third-party files

Copied into the theme, unchanged unless noted, with their licenses:

- `assets/icons/`: a few [Bootstrap Icons](https://icons.getbootstrap.com) (MIT), inlined by `layouts/_partials/icon.html`
- `assets/images/lua.svg`: the Lua logo, redrawn as SVG (origin and terms in `assets/images/README.md`)
- `assets/js/vendor/lunr.js`: [lunr](https://lunrjs.com) (MIT), the site search

## Site search

`js/search.js` builds a lunr index from `index.json`, which `layouts/home.json` generates for every language.
