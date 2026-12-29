#!/bin/sh
# Lancé par Cloudflare avant chaque mise en ligne (réglage « Build command » : sh cloudflare.sh).
# Écrit _redirects : chaque page répond à /page.html ET à /page sans changer d'adresse, comme chez GitHub.
# Rien à tenir à jour à la main : une page ajoutée est prise toute seule.
set -e
{ echo "/ /index.html 200"
  find . -name '*.html' -not -path './.*' -not -path './node_modules/*' | sed 's|^\./||' | sort | while read -r f; do echo "/${f%.html} /$f 200"; done
} > _redirects
echo "_redirects : $(wc -l < _redirects) lignes"
