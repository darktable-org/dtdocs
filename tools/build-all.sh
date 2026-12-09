#!/usr/bin/env bash

base_url="$1"

#go to project root
PROJECT_ROOT="$(cd `dirname $0`/..; pwd)"
cd "$PROJECT_ROOT"

#install theme assets (bootstrap, jquery, ...) exactly as pinned in package-lock.json
(cd themes/hugo-darktable-docs-theme/assets && npm ci --no-audit --no-fund)

#generate translated files
./tools/generate-translations.sh --no-update

#build html site
./tools/build-html.sh "$base_url"

#build epubs
./tools/build-epub.sh

#build pdfs
./tools/build-pdf.sh
