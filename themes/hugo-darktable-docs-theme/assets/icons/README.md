# Icons

Unchanged SVG files from [Bootstrap Icons](https://icons.getbootstrap.com) 1.13.2 (MIT, see `LICENSE`).
They are inlined into the pages by `layouts/_partials/icon.html`, e.g. `{{ partial "icon.html" "globe" }}`.

To add an icon, copy its SVG from the Bootstrap Icons site or package into this folder, keeping the file name.
The files are copied rather than installed with npm: the theme needs only a handful of icons, and they do not change.
