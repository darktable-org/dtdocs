---
title: development & deployment
id: development-and-deployment
weight: 2
---

darktable's documentation is maintained in the [dtdocs repository](https://github.com/darktable-org/dtdocs). Changes are introduced through pull requests (see [workflow](workflow.md)). Translations are maintained through weblate; see [translations](translations-setup.md). 

## Building

The full set of outputs (HTML site, EPUB, and per-language PDFs) is built by `./tools/build-all.sh <base_url>`

This generates the translated content from the PO files, then builds the HTML site, the EPUB, and one PDF per enabled language. Outputs are written under `public/`, with PDFs at `public/<lang>/darktable_user_manual.pdf`.

Requirements: `Hugo`, `dart-sass` (for the PDF and EPUB), `weasyprint`, and `po4a` for the translation step.

 
## GitHub Pages deployment (for development)
 
For development purposes, the docs are deployed to GitHub Pages on every push: A GitHub Action runs `tools/build-all.sh` in the same container image as the official deployment, which generates HTML, EPUB and PDF outputs for all enabled languages. The links within the built site are then checked; broken links in the English manual stop the deployment. The outputs are then published with GitHub's own Pages deployment and served at https://darktable-org.github.io/dtdocs/.

Pull requests run the same build and link check.
 
## Official deployment to darktable.org
 
The official deployment of the manual is on the pixls.us server at [docs.darktable.org/usermanual/stable/](https://docs.darktable.org/usermanual/stable/) for the current release and [docs.darktable.org/usermanual/development/](https://docs.darktable.org/usermanual/development/) for darktable's current development snapshot. 

The repositories are pulled regularly and the documentation is built with Hugo, including translations as well as EPUB and PDF outputs. The build log can be found [here](https://docs.darktable.org/buildlog.txt).

The official deployment uses the container `registry.opensuse.org/home/darix/apps/containers/hugo:latest`, which is the reference environment. The CI on Github uses the same container. 

To run the complete build (translations, HTML, EPUB and PDF) using said container with podman locally:

```
podman run --rm --user root -v "$PWD":/dtdocs:Z -w /dtdocs registry.opensuse.org/home/darix/apps/containers/hugo:latest ./tools/build-all.sh
```

## Versioning and archiving of the manual

For each new version of darktable released a manual intervention is required:

* on the dtdocs repository
  * create a new branch `release-X.X` (from master)
  * In the newly created branch remove the note "This manual tracks the current development version of darktable." from the [landing page](https://github.com/darktable-org/dtdocs/blob/master/content/_index.md).
  * in all deployed branches update [versions.yaml](https://github.com/darktable-org/dtdocs/blob/master/data/versions.yaml), which feeds the version switchers.
* on the pixls server, by the admin:
  * update the build script to pull and build the new branch
  * update the nginx config to serve `https://docs.darktable.org/usermanual/<X.X>/` from the deployment of the new branch
  * update the redirect from `https://docs.darktable.org/usermanual/stable/` to point to the new version
  * possibly take down deployments of older versions. 
 
This is especially important as darktables internal help function (clicking first on `?` and then on an UI element) resolves to the version specific URL. 

Older versions of the docs are taken offline from time to time and are archived in EPUB and PDF format as releases on GitHub:

* https://github.com/darktable-org/dtdocs/releases/tag/v4.8
* https://github.com/darktable-org/dtdocs/releases/tag/v4.6
* https://github.com/darktable-org/dtdocs/releases/tag/v4.2
* https://github.com/darktable-org/dtdocs/releases/tag/v4.0
* https://github.com/darktable-org/dtdocs/releases/tag/v3.8
* https://github.com/darktable-org/dtdocs/releases/tag/v3.6

Between 4.8 and 5.6 no snapshots are available because versioning of the manual had been suspended in that period.

## Theme

The theme is written in plain CSS and JavaScript and as opposed to the previous theme, has no other dependencies. Its structure and conventions are described in the [theme's README](https://github.com/darktable-org/dtdocs/blob/master/themes/hugo-darktable-docs-theme/README.md). The master branch is the source of truth for the theme. Changes are pushed to master first, then transferred to the deployed release-branches via `git cherry-pick -x`.
