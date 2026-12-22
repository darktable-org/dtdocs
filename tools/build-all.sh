#!/usr/bin/env bash

base_url="$1"

#go to project root
PROJECT_ROOT="$(cd `dirname $0`/..; pwd)"
cd "$PROJECT_ROOT"

#run one part of the build with a heading and its duration; in GitHub Actions
#each part becomes a collapsible group in the log, and a part that exits with
#an error gets a warning annotation. Returns the exit code of the part.
run_part() {
   local title="$1"
   shift
   if [ "$GITHUB_ACTIONS" = "true" ]
   then
      echo "::group::$title"
   else
      echo "=== $title"
   fi
   local start=$SECONDS
   "$@"
   local status=$?
   echo "=== $title: finished after $((SECONDS - start))s with exit code $status"
   if [ "$GITHUB_ACTIONS" = "true" ]
   then
      echo "::endgroup::"
      if [ $status -ne 0 ]
      then
         echo "::warning title=$title::exited with code $status, see the log of this part"
      fi
   fi
   return $status
}

run_part "Generate translated files" ./tools/generate-translations.sh --no-update

run_part "Build HTML" ./tools/build-html.sh "$base_url"

run_part "Build EPUB" ./tools/build-epub.sh

run_part "Build PDF" ./tools/build-pdf.sh
