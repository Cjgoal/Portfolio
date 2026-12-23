<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Colin Jennings | Mechanical Engineering and Robotics</title>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-2FGZPS91XB"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-2FGZPS91XB');</script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light;--bg:#fff;--card:#f5f5f7;--ink:#1d1d1f;--mute:#6e6e73;--blue:#0066cc;--bar:#fffc}
@media(prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#000;--card:#1d1d1f;--ink:#f5f5f7;--mute:#a1a1a6;--blue:#2997ff;--bar:#161617cc}}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:60px}
body{font:400 17px/1.5 -apple-system,BlinkMacSystemFont,Inter,sans-serif;background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased}
h1,h2,h3{line-height:1.08;letter-spacing:-.022em;font-weight:600}
a{color:var(--blue);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1200px;margin:auto;padding:0 12px}
.bar{position:sticky;top:0;z-index:5;background:var(--bar);backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px)}
nav{display:flex;justify-content:space-between;max-width:1000px;margin:auto;padding:12px 20px;font-size:13px}
nav a{margin-left:28px;color:var(--ink)}
header{text-align:center;padding:96px 20px 80px}
h1{font-size:clamp(2.8rem,8vw,6rem)}
header p{font-size:clamp(1.2rem,2.5vw,1.7rem);color:var(--mute);max-width:30ch;margin:20px auto 28px}
.pill{display:inline-block;background:#0071e3;color:#fff;border-radius:99px;padding:9px 20px;margin:4px}
.pill.ghost{background:none;color:var(--blue);border:1px solid}
main>h2,footer h2{text-align:center;font-size:clamp(2rem,5vw,3.5rem);margin-bottom:32px}
#grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.card{display:flex;flex-direction:column;overflow:hidden;background:var(--card);color:var(--ink);font:inherit;text-align:center;border:0;border-radius:18px;cursor:pointer}
.card.featured{grid-column:1/-1}
.card:hover{text-decoration:none}
.card:hover img{transform:scale(1.03)}
.card div{order:-1;position:relative;z-index:1;width:100%;padding:40px 24px 24px;background:var(--card)}
.card h3{font-size:clamp(1.7rem,3.5vw,2.5rem)}
.card p{font-size:1.15rem;margin-top:8px}
.card div::after{content:"View details ›";display:block;color:var(--blue);margin-top:10px}
.card img{width:100%;aspect-ratio:4/3;object-fit:cover;margin-top:auto;transition:transform .5s}
.card.featured img{aspect-ratio:2/1}
.tags{display:none}
@media(max-width:700px){#grid{grid-template-columns:1fr}.card.featured img{aspect-ratio:4/3}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
dialog{margin:auto;width:min(900px,94vw);max-height:90vh;border:0;border-radius:18px;background:var(--card);color:var(--ink);padding:32px}
dialog::backdrop{background:#0009;backdrop-filter:blur(12px)}
dialog h2{font-size:2.2rem;margin-bottom:12px}
.close{float:right;font:inherit;font-size:14px;border:0;border-radius:99px;padding:6px 14px;background:#8884;color:inherit;cursor:pointer}
iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:12px;margin-top:20px}
.gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;margin-top:20px}
.gallery img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;cursor:pointer}
#viewer img{display:block;max-width:100%;max-height:75vh;margin:12px auto 0;clear:both}
footer{text-align:center;padding-block:96px 40px}
/* swipeable row */
#grid{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 0 20px;scrollbar-width:none}
.card,.card.featured{flex:0 0 min(380px,85%);scroll-snap-align:start}
.card img,.card.featured img{aspect-ratio:4/5}
.arrows{display:flex;justify-content:flex-end;gap:12px}
.arrows button{width:40px;height:40px;border-radius:50%;border:0;background:var(--card);color:var(--ink);font-size:22px;cursor:pointer}
/* project page */
[hidden]{display:none!important}
#page{max-width:1000px;margin:auto;padding:32px 20px 80px;text-align:center}
#page h1{font-size:clamp(2.4rem,6vw,4.5rem);margin:32px 0 16px}
#page .lead{font-size:1.5rem;color:var(--mute)}
#page .body{max-width:65ch;margin:40px auto;text-align:left;font-size:1.2rem}
#page .hero{width:100%;max-height:70vh;object-fit:cover;border-radius:18px;margin-top:32px}
#page .gallery{grid-template-columns:repeat(auto-fill,minmax(300px,1fr));margin:40px 0}
#page .tags{display:flex;justify-content:center}
.next{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px}
/* hover tiles */
#grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;overflow:visible;padding:0}
#grid .card{position:relative;aspect-ratio:1;grid-column:auto}
#grid .card img{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto}
#grid .card div{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:16px;background:#000b;color:#fff;opacity:0;transition:opacity .25s}
#grid .card div::after{content:none}
#grid .card h3{font-size:1.6rem}
#grid .card p{color:#ddd;font-size:1rem}
#grid .card:hover div,#grid .card:focus-visible div{opacity:1}
@media(max-width:850px){#grid{grid-template-columns:1fr 1fr}}
@media(max-width:580px){#grid{grid-template-columns:1fr}}
@media(hover:none){#grid .card div{opacity:1;top:auto;background:#000b}}
/* contact */
footer{padding-block:96px 32px}
.contact{background:var(--card);border-radius:18px;padding:72px 24px}
.contact h2{margin-bottom:12px}
.contact p{color:var(--mute);font-size:1.25rem;margin-bottom:24px}
.contact .email{font-size:1rem;margin:20px 0 0;user-select:all;overflow-wrap:anywhere}
footer small{display:block;margin-top:24px;color:var(--mute)}
</style>
</head>
<body>
<div class="bar"><nav><strong>Colin Jennings</strong><span><a href="#projects">Projects</a><a href="#contact">Contact</a></span></nav></div>
<header>
  <h1>Colin Jennings.</h1>
  <p>Mechanical engineering student at UC Riverside, focused on design, fabrication, and robotics.</p>
  <a class="pill" href="#projects">View Projects</a><a class="pill ghost" href="#contact">Contact Me</a>
</header>
<main class="wrap" id="projects"><h2>Projects</h2><div id="grid"></div></main>
<article id="page" hidden></article>
<footer class="wrap" id="contact">
  <div class="contact">
    <h2>Get in touch.</h2>
    <p>I welcome conversations about internships, projects, and engineering.</p>
    <a class="pill" href="mailto:Colinjenn123@gmail.com">Email Me</a><a class="pill ghost" href="https://www.linkedin.com/in/colinj07/" target="_blank" rel="noopener">LinkedIn</a><a class="pill ghost" href="https://github.com/Cjgoal" target="_blank" rel="noopener">GitHub</a>
    <p class="email">Colinjenn123@gmail.com</p>
  </div>
  <small>© 2026 Colin Jennings</small>
</footer>

<dialog id="viewer"><button class="close">Close</button><img alt=""></dialog>

<script src="projects.js"></script>
<script>
const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids.filter(Boolean));
  return node;
};
const viewer = $('#viewer'), page = $('#page');
const pages = projects.filter(p => !p.link);

for (const p of projects) {
  const card = el('a', { className: 'card', href: p.link || '#' + p.id },
    el('img', { src: p.thumbnail, alt: '', loading: 'lazy' }),
    el('div', {}, el('h3', { textContent: p.title }), el('p', { textContent: p.category || '' })));
  if (p.link) Object.assign(card, { target: '_blank', rel: 'noopener' });
  $('#grid').append(card);
}

const photo = (p, src, i) => el('img', { src, alt: `${p.title}, photo ${i + 1}`, loading: 'lazy', tabIndex: 0,
  onclick: () => { viewer.querySelector('img').src = src; viewer.showModal(); },
  onkeydown: e => { if (e.key === 'Enter') e.target.click(); } });

// The part of the address after # decides which page shows
function route() {
  const i = pages.findIndex(x => '#' + x.id === location.hash), p = pages[i];
  viewer.close();
  $('header').hidden = $('main').hidden = !!p;
  page.hidden = !p;
  page.replaceChildren();
  document.title = (p ? p.title + ' | ' : '') + 'Colin Jennings';
  if (!p) { if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView(); return; }
  const next = pages[(i + 1) % pages.length];
  page.append(...[
    el('a', { href: '#projects', textContent: '‹ All projects' }),
    el('h1', { textContent: p.title }),
    el('p', { className: 'lead', textContent: p.summary || '' }),
    el('img', { className: 'hero', src: p.thumbnail, alt: p.title }),
    p.details && el('p', { className: 'body', textContent: p.details }),
    p.tags && el('ul', { className: 'tags' }, ...p.tags.map(t => el('li', { textContent: t }))),
    p.video && el('iframe', { src: p.video, title: p.title + ' video', allowFullscreen: true }),
    p.pdf && el('p', {}, el('a', { href: p.pdf, target: '_blank', textContent: 'View project slides (PDF)' })),
    el('div', { className: 'gallery' }, ...(p.images || []).map((s, n) => photo(p, s, n))),
    el('div', { className: 'next' },
      el('a', { href: '#projects', textContent: '‹ All projects' }),
      el('a', { href: '#' + next.id, textContent: 'Next: ' + next.title + ' ›' }))
  ].filter(Boolean));
  scrollTo({ top: 0, behavior: 'instant' });
}
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
viewer.querySelector('button').onclick = () => viewer.close();
addEventListener('hashchange', route);
route();
</script>
</body>
</html>
