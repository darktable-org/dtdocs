#!/usr/bin/env bash

#go to project root
PROJECT_ROOT="$(cd `dirname $0`/..; pwd)"
cd "$PROJECT_ROOT"

OUTPUT=pdf
HUGO_DIR="$PROJECT_ROOT/public-${OUTPUT}"
HUGO_PUBLIC="$PROJECT_ROOT/public"
HUGO_CONFIG="$PROJECT_ROOT/config-${OUTPUT}.yaml"

if [ ! -d "$PROJECT_ROOT/po" ]
then
   echo "po files not found"
   echo "exiting"
   exit 1
fi

#get list of disabled languages
disabled_languages=$(cat "$PROJECT_ROOT/disable-languages")

#remove disabled languages from the list
for lang in `find po -name '*.po' | cut -d . -f 2 | sort -u`
do
   if [[ ! "$disabled_languages" == *$lang* ]]
   then
      languages="$languages $lang"
   fi
done

# add English to the start of the list
languages=$(echo "en $languages")

#check for config
if [ ! -f "$HUGO_CONFIG" ]
then
   echo "config not found"
   echo "exiting"
   exit 1
fi

#initialise directories
rm -r "${HUGO_DIR}"
mkdir -p "$HUGO_DIR"

#start hugo server
env HUGO_DISABLELANGUAGES="$disabled_languages " hugo --config "${HUGO_CONFIG}" server --bind 127.0.0.1 --port 1313 --disableFastRender -d "${HUGO_DIR}" &
hugo_pid=$!

#wait until the server delivers the English start page (at most 5 minutes;
#index.html itself is answered with a redirect to the directory);
#uses bash's /dev/tcp because curl is not available everywhere
server_ready() {
   (
      exec 3<>/dev/tcp/127.0.0.1/1313 || exit 1
      printf 'GET /dtdocs/en/ HTTP/1.0\r\nHost: 127.0.0.1\r\n\r\n' >&3
      read -r status <&3
      [[ "$status" == *" 200 "* ]]
   ) 2>/dev/null
}

for i in $(seq 300)
do
   server_ready && break
   if ! kill -0 "$hugo_pid" 2>/dev/null
   then
      echo "hugo server exited, see the messages above"
      exit 1
   fi
   sleep 1
done

if ! server_ready
then
   echo "hugo server not ready after 5 minutes"
   pkill hugo
   exit 1
fi

#make pdfs for each language, one after the other; set PDF_JOBS to render
#several in parallel (each WeasyPrint process needs a fair amount of memory)
pdf_jobs=${PDF_JOBS:-1}

for language in $languages
do
  if [ -d "$HUGO_DIR/$language" ]
  then
     mkdir -p "$HUGO_PUBLIC/$language"
     echo "$language"
  else
     echo "$language directory not found" >&2
  fi
done | xargs -P "$pdf_jobs" -I '{}' bash -c '
   echo "processing language {}"
   weasyprint --pdf-variant pdf/ua-1 "http://127.0.0.1:1313/dtdocs/{}/index.html" "$1/{}/darktable_user_manual.pdf" 2>&1 | sed "s/^/[{}] /"
   echo "finished language {}"
' _ "$HUGO_PUBLIC"

pkill hugo
