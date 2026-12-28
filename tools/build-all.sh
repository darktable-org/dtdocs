#!/usr/bin/env bash

base_url="$1"

#go to project root
PROJECT_ROOT="$(cd `dirname $0`/..; pwd)"
cd "$PROJECT_ROOT"

echo "=== Generate translated files"
./tools/generate-translations.sh --no-update

echo "=== Build HTML"
./tools/build-html.sh "$base_url"

echo "=== Build EPUB"
./tools/build-epub.sh

echo "=== Build PDF"
./tools/build-pdf.sh
