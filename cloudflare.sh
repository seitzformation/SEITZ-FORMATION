#!/bin/sh
# Lancé par Cloudflare avant chaque mise en ligne (réglage « Build command » : sh cloudflare.sh).
# 1. Copie dans _public/ les seuls fichiers permis ; lui seul est publié. Tout autre fichier reste privé et est signalé.
# 2. Écrit _redirects : chaque page répond à /page.html ET à /page sans changer d'adresse, comme chez GitHub.
set -e
rm -rf _public; mkdir _public
find . -type f -not -path '*/.*' -not -path './_public/*' -not -path './node_modules/*' | sed 's|^\./||' | sort > /tmp/tous.txt
grep -E '\.(html|css|js|webp|png|jpg|svg|ico|woff2|pdf)$|^(chapitres\.json|robots\.txt|sitemap\.xml|_headers)$|^fonts/OFL-[A-Za-z-]*\.txt$' /tmp/tous.txt > /tmp/permis.txt
while read -r f; do mkdir -p "_public/$(dirname "$f")"; cp "$f" "_public/$f"; done < /tmp/permis.txt
{ echo "/ /index.html 200"
  grep '\.html$' /tmp/permis.txt | while read -r f; do echo "/${f%.html} /$f 200"; done
} > _public/_redirects
echo "Fichiers publiés : $(wc -l < /tmp/permis.txt). Laissés de côté :"
grep -vxFf /tmp/permis.txt /tmp/tous.txt || true
