// Runs after `vite build`. Writes a static index.html per public route with its
// own title, description, canonical, social tags and readable body text, so
// crawlers and link previews get content without running JavaScript. React
// replaces the body on mount. The untouched shell is kept as app.html and is
// what vercel.json serves for every other route.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { publishedWorks, upcomingWorks, bookPages } from '../src/data/catalogueData.js';
import { primaryMessage, aboutShort, imprintNote } from '../src/data/siteContent.js';
import { pressBio, interviewTopics, startHere } from '../src/data/pressContent.js';
import { liminal } from '../src/data/liminalAnnouncement.js';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../dist/apps/web');
const SITE = 'https://www.elianvoigt.com';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const template = readFileSync(path.join(dist, 'index.html'), 'utf8');
// The shell serves many routes, so it must not claim the homepage as canonical.
writeFileSync(path.join(dist, 'app.html'), template.replace(/\s*<link rel="canonical"[^>]*>/, ''));

const p = (t) => `<p>${esc(t)}</p>`;
const a = (href, t) => `<a href="${esc(href)}">${esc(t)}</a>`;
const work = (w) => `<h2>${a(`/catalogue/${w.id}`, w.title)}</h2>${p(w.description)}<p>${w.formats.map((f) => esc(`${f.key}: ${f.value}`)).join(' · ')}</p>`;
const nav = `<nav>${[['/', 'Home'], ['/start-here', 'Start here'], ['/publishing-catalogue', 'Catalogue'], ['/press', 'Press'], ['/about', 'About']].map(([h, t]) => a(h, t)).join(' · ')}</nav>`;

function write(route, { title, description, body, image }) {
  const url = `${SITE}${route}`;
  const set = (html, re, tag) => html.replace(re, () => tag);
  // data-react-helmet lets the client-side <Helmet> replace these instead of duplicating them.
  const meta = (attr, key, value) => `<meta ${attr}="${key}" content="${esc(value)}" data-react-helmet="true" />`;
  let html = template;
  html = set(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = set(html, /<meta\s+name="description"[\s\S]*?\/>/, meta('name', 'description', description));
  html = set(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}"${route.startsWith('/books/') ? ' data-react-helmet="true"' : ''} />`);
  for (const [attr, key, value] of [
    ['property', 'og:title', title], ['property', 'og:description', description], ['property', 'og:url', url],
    ['name', 'twitter:title', title], ['name', 'twitter:description', description],
    ...(image ? [['property', 'og:image', image], ['name', 'twitter:image', image]] : []),
  ]) {
    html = set(html, new RegExp(`<meta\\s+${attr}="${key}"[\\s\\S]*?/>`), meta(attr, key, value));
  }
  html = set(html, /<noscript>[\s\S]*?<\/noscript>/, '');
  html = set(html, /<div id="root"><\/div>/, `<div id="root"><main style="max-width:42rem;margin:0 auto;padding:4rem 1.5rem">${nav}${body}</main></div>`);
  const dir = path.join(dist, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, 'index.html'), html);
}

write('/', {
  title: 'Elian Voigt | Literary Fiction, Language, Memory & the Unreal',
  description: primaryMessage,
  body: `<h1>Elian Voigt</h1>${p(primaryMessage)}${aboutShort.map(p).join('')}${p(imprintNote)}${publishedWorks.map(work).join('')}`,
});
write('/publishing-catalogue', {
  title: 'Publishing Catalogue — Elian Voigt',
  description: 'The collected works of Elian Voigt, published by FORMÆTRIX Imprint.',
  body: `<h1>The Collected Works</h1>${publishedWorks.map(work).join('')}<h2>Forthcoming</h2>${upcomingWorks.map((w) => `<h3>${esc(w.title)}</h3>${p(w.description)}`).join('')}`,
});
write('/about', {
  title: 'About — Elian Voigt',
  description: primaryMessage,
  body: `<h1>About Elian Voigt</h1>${p(pressBio)}${aboutShort.map(p).join('')}<p>${a('https://ryanpyles.com/about', 'About Ryan J. Pyles')}</p>`,
});
write('/press', {
  title: 'Press — Elian Voigt',
  description: 'Author biography, book details, cover downloads and review copies for Elian Voigt.',
  body: `<h1>Press</h1>${p(pressBio)}<p>${a('/press/elian-voigt-media-kit.zip', 'Media kit (ZIP)')}</p><h2>Interview topics</h2><ul>${interviewTopics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>${publishedWorks.map(work).join('')}`,
});
write('/start-here', {
  title: 'Start Here — Elian Voigt',
  description: 'New to Elian Voigt? Pick a first book by what you like to read.',
  body: `<h1>Start here</h1>${startHere.map(({ id, href, forYou }) => { const w = publishedWorks.find((b) => b.id === id); return `<h2>${a(href || `/catalogue/${id}`, w.title)}</h2>${p(forYou)}${p(w.description)}`; }).join('')}`,
});
const absolute = (src) => (src.startsWith('http') ? src : `${SITE}${src}`);
for (const b of bookPages) {
  const route = b.id === 'terms-of-unbeing' ? '/books/terms-of-unbeing' : `/catalogue/${b.id}`;
  const page = {
    title: `${b.title} — Elian Voigt`,
    description: b.positioningLine || b.shortDescription,
    image: absolute(b.coverImage),
    body: `<h1>${esc(b.title)}</h1>${p(b.shortDescription)}${p(b.expandedSynopsis)}`,
  };
  write(route, page);
  // The catalogue links here too; point its canonical at the dedicated page.
  if (b.id === 'terms-of-unbeing') {
    write(`/catalogue/${b.id}`, page);
    const f = path.join(dist, 'catalogue', b.id, 'index.html');
    writeFileSync(f, readFileSync(f, 'utf8').replace(`href="${SITE}/catalogue/${b.id}"`, `href="${SITE}${route}"`));
  }
}
write(liminal.path, {
  title: `${liminal.title} — Elian Voigt`,
  description: liminal.opening,
  image: absolute(liminal.cover),
  body: `<h1>${esc(liminal.title)}</h1>${p('Advance reader copies available.')}${p(liminal.opening)}${liminal.description.map(p).join('')}`,
});
console.log('prerender: done');
