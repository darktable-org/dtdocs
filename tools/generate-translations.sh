#!/usr/bin/env bash

# Adapted from https://gitlab.com/fdroid/fdroid-website/-/raw/master/tools/i18n.sh
# Requires po4a version 0.58 or higher.

#go to project root
PROJECT_ROOT="$(cd `dirname $0`/..; pwd)"
cd "$PROJECT_ROOT"

set -e

# Is po4a installed?
if ! which po4a; then
    echo "ERROR: Install po4a from your package manager."
    exit 1
fi

# Is po4a new enough?
function version_gt() { test "$(printf '%s\n' "$@" | sort -V | head -n 1)" != "$1"; }

required_version='0.58'
current_version=$(po4a --version | sed -En 's,po4a version ([0-9][0-9.]+[0-9]).*,\1,p')
if version_gt $required_version $current_version; then
    echo "ERROR: po4a v0.58 or higher required."
    exit 1
fi

# Is the script argument correct
if [ "$1" == "--no-update" ]; then
    echo "Generating the translated files."
elif [ "$1" == "--no-translations" ]; then
    echo "Generating the POT and PO files."
elif [ "$1" == "--rm-translations" ]; then
    echo "Removing the translated files."
else
    echo "The argument to this script must be one of '--no-update', '--no-translations', or '--rm-translations'."
    exit 1
fi

#get list of all languages that have a PO file, disabled ones included
all_languages=$(find po -name '*.po' | cut -d . -f 2 | sort -u)

#get list of disabled languages
disabled_languages=$(cat "$PROJECT_ROOT/disable-languages")

#remove disabled languages from the list
for lang in $all_languages
do
   if [[ ! "$disabled_languages" == *$lang* ]]
   then
      languages="$languages $lang"
   fi
done

# Create a temporary po4a config file.
for section in content; do
    po4a_conf=$(mktemp)
    # po4a_conf=po/po_config
    echo "[po4a_langs] $languages" > $po4a_conf
    echo "[po4a_paths] po/${section}.pot \$lang:po/${section}.\$lang.po" >> $po4a_conf
    cat >> $po4a_conf <<EOF

[options] opt:"--addendum-charset=UTF-8" opt:"--localized-charset=UTF-8" opt:"--master-charset=UTF-8" opt:"--msgmerge-opt='--no-wrap'" opt:"--porefs=file" opt:"--wrap-po=newlines" opt:"--master-language=en_US"

[po4a_alias:markdown] text opt:"--option markdown" opt:"--option yfm_keys=title" opt:"--addendum-charset=UTF-8" opt:"--localized-charset=UTF-8" opt:"--master-charset=UTF-8" opt:"--option neverwrap"

EOF
    # Only the English sources are master files: skip the <name>.<lang>.md
    # files that po4a generated on a previous run (for every language with a
    # PO file, disabled ones included).
    exclude=()
    for lang in $all_languages; do exclude+=(! -name "*.$lang.md"); done
    for f in $(find content -type f -name '*.md' "${exclude[@]}"); do
	# Section index pages (_index.md) usually have only their title as a
	# translatable string. We want to generate them for every language even when
	# untranslated, so Hugo always has a section page in each language and
	# the subpages stay at the correct menu level. The title then falls
	# back to English. All other files keep the default 80% threshold.
	if [ "$(basename $f)" == "_index.md" ]; then
	    keep_opt=' opt:"--keep 0"'
	else
	    keep_opt=''
	fi
	echo "[type: markdown] $f \$lang:$(dirname $f)/$(basename $f .md).\$lang.md$keep_opt" >> $po4a_conf
    done
    po4a $1 --verbose $po4a_conf &
done
wait

# no need to keep these around
if test -f po/*.en.po; then
    rm -f po/*.en.po
fi
