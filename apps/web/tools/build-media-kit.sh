#!/usr/bin/env bash
# Regenerates public/press/elian-voigt-media-kit.zip. Run from apps/web.
set -euo pipefail
tmp=$(mktemp -d); mkdir "$tmp/covers"
node -e "
Promise.all([import('./src/data/catalogueData.js'), import('./src/data/pressContent.js')]).then(([c, p]) => {
  const fs = require('fs');
  const books = c.publishedWorks.map((w) => [w.title, ...w.formats.map((f) => f.key + ': ' + f.value), '', w.description].join('\n'));
  fs.writeFileSync('$tmp/elian-voigt-press.txt', ['ELIAN VOIGT', '', p.pressBio, '', 'Press contact: author@elianvoigt.com', '', ...books.flatMap((b) => [b, ''])].join('\n'));
  for (const w of c.publishedWorks) if (w.coverImage.startsWith('/')) fs.copyFileSync('public' + w.coverImage, '$tmp/covers/' + w.id + require('path').extname(w.coverImage));
});
"
out="$PWD/public/press/elian-voigt-media-kit.zip"; rm -f "$out"
(cd "$tmp" && zip -qrX "$out" .)
rm -rf "$tmp"
