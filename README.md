# darktable Documentation

This repository maintains the user documentation for [darktable](https://darktable.org). The content is authored in Markdown and rendered to HTML using [Hugo](https://gohugo.io) as well as to PDF and EPUB.

The official documentation for the stable release is hosted at [docs.darktable.org](https://docs.darktable.org/usermanual/stable/en/) (build from the branch [release-5.6](https://github.com/darktable-org/dtdocs/tree/release-5.6)). The ([master branch](https://github.com/darktable-org/dtdocs/tree/master) branch) is also [available](https://docs.darktable.org/usermanual/development/en/). The auto-built development preview is at [darktable-org.github.io/dtdocs](https://darktable-org.github.io/dtdocs/).

## Contributing

Please see https://darktable-org.github.io/dtdocs/en/contributing for information about contributing content and how dtdocs are maintained. 

For a list of outstanding work please see the [issues](https://github.com/darktable-org/dtdocs/issues) in this repository and a list of [undocumented pull requests](https://github.com/darktable-org/darktable/pulls?q=is%3Apr+is%3Aclosed+label%3A%22documentation:%20pending%22) in the darktable repository.

Translations are maintained through [Weblate](https://hosted.weblate.org/projects/darktable-documentation/). 

<a href="https://hosted.weblate.org/engage/darktable-documentation/"><img src="https://hosted.weblate.org/widget/darktable-documentation/svg-badge.svg" alt="Translation status"></a>

## Obtaining and Building

### Cloning

From a terminal:

```
git clone https://github.com/darktable-org/dtdocs.git
```

#### Generating stylesheets

If cloning the repo fresh, remember to build the bootstrap assets locally:


```
cd ./themes/hugo-darktable-docs-theme/assets/
npm ci --ignore-scripts
```

`npm ci` installs exactly the versions pinned in `package-lock.json`; `--ignore-scripts` prevents the packages from running install scripts, which none of them needs. Run it again whenever `package-lock.json` changes.

### Updating

From the project root:

```
git pull
```

And finally make sure the stylesheets are up to date by rebuilding them (see [Generating stylesheets](#generating-stylesheets)).

## Building

This site is built with the static site generator [Hugo](https://github.com/gohugoio/hugo). It also needs the dependency dart-sass.

You can use a prebuilt binary of the latest  version for your system. A detailed guide for installation of the prebuilt binaries is given in the [Hugo installation documentation](https://gohugo.io/installation/).

### Deployment image

docs.darktable.org is built with `./tools/build-all.sh` inside the container image `registry.opensuse.org/home/darix/apps/containers/hugo:latest`. The GitHub workflows use the same image. It is the reference environment.

To run the complete build (translations, HTML, EPUB and PDF) using said container with podman locally:

```
podman run --rm --user root -v "$PWD":/dtdocs:Z -w /dtdocs registry.opensuse.org/home/darix/apps/containers/hugo:latest ./tools/build-all.sh
```

### Local Website for development

Building the site to test locally can be done from the root of the repo.

```
hugo server -D --disableFastRender
```

This builds the pages locally to the `public` directory and makes the site available at http://localhost:1313/usermanual/development/ (you can see the URL in the output of the `hugo server` command).

Note that unless international .md files have been generated with `generate-translations.sh --no-update` only the english sites will be available. 

### Production Website

Run `hugo` to generate the HTML output files.

```
hugo
```

The static files are now available to deploy to a webhost in the `public` directory. For docs.darktable.org this is automated, see *Deployment* below.

### PDF

PDFs can be built with:

```
./tools/build-pdf.sh
```

The script generates PDFs by deploying the .html files with `hugo server` using the `config-pdf.yaml` and then rendered to PDF with `weasyprint`. They are written to the `public` directory. International PDFs will only properly be built if internationalized .md files have been generated with  `generate-translations.sh --no-update` beforehand.

### EPUB

The EPUB can be built with: 

```
./tools/build-epub.sh
```

This builds an EPUB for every enabled language and writes them to
`public/<lang>/darktable_user_manual.epub`. As with the PDF, a language is only built if its translated content has been generated first.

## Deployment

See [development & deployment](https://docs.darktable.org/usermanual/development/en/contributing/development-deployment/) within the docs for more detailed information on how dtdocs is deployed.
