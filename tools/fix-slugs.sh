#!/bin/sh
# Lavastustel 2+2=22, Tempo ja Zuga zuug on mõlemas keeles sama slug ja Astro
# jätab alles vaid ühe keeleversiooni. Keele-eesliide teeb eestikeelse slug'i
# kordumatuks, aadressi see ei muuda.
# Kasutus: sh tools/fix-slugs.sh <mitselek/zuga.ee koopia>
set -e
for s in 2-2-22 tempo zugazuugzuh-zuh-zuh; do
  sed -i.bak "s#^slug: $s\$#slug: et/$s#" "$1/apps/web/src/content/pages/et/etendused/$s.md"
  rm -f "$1/apps/web/src/content/pages/et/etendused/$s.md.bak"
done
