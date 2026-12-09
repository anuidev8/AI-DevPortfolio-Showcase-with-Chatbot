/**
 * Builds the 33 slides of the deck as HTML strings from our own static content in ./content.
 * Markup mirrors the approved preview at design/aah-presentation/index.html, which is the spec.
 */
import { speakers, type DeckSpeaker } from "./content";

export type Slide = { label: string; cls: string; html: string; group: string };

const ROOT = "/events/rooftop-edition/presentation";
const cut = (s: DeckSpeaker) => `${ROOT}/cut-${s.cut}.webp`;
const qr = (s: DeckSpeaker) => `${ROOT}/qr/${s.id}.svg`;
const instagram = (s: DeckSpeaker) => `https://instagram.com/${s.ig.slice(1)}`;
const fullName = (s: DeckSpeaker) => `${s.first} ${s.last.join(" ")}`;

const lockup = `<div class="lockup"><div class="aah">AI AFTER<b>HOURS</b></div><i></i><div class="vb">VISIBLE<br>BUILDERS</div></div>`;

// A picture, or a muted looping video when the spec ends in .mp4. Videos play only on the slide on screen.
function img(spec: string, s: DeckSpeaker) {
  const [file, pos = "50% 50%", fit = "cover"] = spec.split("@");
  const style = `object-position:${pos};object-fit:${fit}`;
  return file.endsWith(".mp4")
    ? `<video src="${ROOT}/${s.id}/${file}" style="${style}" muted loop playsinline preload="metadata"></video>`
    : `<img src="${ROOT}/${s.id}/${file}" alt="" style="${style}" loading="lazy">`;
}

// The poster's X, top-right band and bottom wedge, in poster units (1086×1448), extended for 16:9.
const ART = `
<svg class="art" viewBox="-1030 0 2574 1448" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="gx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e33cf8"/><stop offset=".45" stop-color="#8a26f2"/><stop offset="1" stop-color="#2a0c8a"/></linearGradient>
    <linearGradient id="gb" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e83cf8"/><stop offset=".3" stop-color="#9a2af4"/><stop offset=".75" stop-color="#4a12c0"/><stop offset="1" stop-color="#2a0c8a"/></linearGradient>
    <linearGradient id="gt" x1="1" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#e03cf8"/><stop offset=".45" stop-color="#8f24f0"/><stop offset="1" stop-color="#3b10b0"/></linearGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#08061f" stop-opacity="0"/><stop offset="1" stop-color="#08061f" stop-opacity=".55"/></linearGradient>
  </defs>
  <polygon class="shape" fill="url(#gb)" points="915,235 1103,0 1544,0 1544,240 760,1010 620,960"/>
  <polygon class="shape" fill="url(#gx)" points="200,235 470,235 620,440 780,235 1020,235 760,640 900,820 700,960 560,880 215,800 385,520"/>
  <polygon class="shape" fill="url(#gt)" points="1544,285 1544,1448 383,1448"/>
  <rect x="-1030" y="0" width="2574" height="1448" fill="url(#fade)"/>
</svg>`;

const person = (s: DeckSpeaker, alt: string) =>
  `<img class="person lift" src="${cut(s)}" alt="${alt}" style="height:${s.shot.h}px;left:${Math.round((s.shot.c ?? 1240) - (s.shot.h * s.shot.r) / 2)}px">`;
const nameLines = (s: DeckSpeaker) =>
  `<span class="rise">${s.first}</span>${s.last.map((l, k) => `<span class="last rise" style="--d:${1 + k}">${l}</span>`).join("")}`;
const count = (i: number) => `<p class="count rise" style="--d:5">0${i + 1}<span>/04</span></p>`;
const place = `<p class="place rise">Medellín<br>La Rock</p>`;
const bands = `<div class="cover" style="position:absolute;inset:0"><div class="band l sweep"></div><div class="band r sweep"></div></div>`;

// The group poster, used to open and to close the night.
const cover = () => `
  <div class="band l sweep"></div><div class="band r sweep"></div>
  <div class="pillrow"><div class="pill rise">VISIBLE BUILDERS</div></div>
  <h1 class="rise" style="--d:1">AI AFTER <b>HOURS</b></h1>
  <p class="edition rise" style="--d:2">[ ROOFTOP PODCAST EDITION ]</p>
  <div class="cards" data-motion="lineup-arrive">
    ${speakers.map((s, i) => `<div class="card rise" style="--d:${3 + i}"><div class="plate"></div><div class="cutbox"><img class="cut" src="${cut(s)}" alt="${fullName(s)}"></div><div class="who"><b>${s.ig}</b><span>${s.role.join(" ")}</span></div></div>`).join("")}
  </div>
  <div class="glowline"></div>
  <div class="meta rise" style="--d:8">
    <span><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Dec 9</span><i></i>
    <span><svg viewBox="0 0 24 24"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>La Rock Medellín</span>
  </div>`;

const poster = (s: DeckSpeaker, i: number) => `
  ${ART}${lockup}${place}
  ${person(s, fullName(s))}
  <h2 class="name">${nameLines(s)}</h2>
  <p class="ig rise" style="--d:3">${s.ig}</p><div class="dash"></div>
  <p class="role rise" style="--d:4">${s.role.join("<br>")}</p>
  ${count(i)}`;

export function buildSlides(): Slide[] {
  const slides: Slide[] = [];
  const add = (label: string, cls: string, html: string, group = "") => slides.push({ label, cls, html, group });

  // Intro, with the copy of the event film
  add("Portada", "cover", cover());
  add("4 voces, 1 noche", "statement", `${bands}
    <p class="over rise">Medellín · 09.12 · La Rock</p>
    <h2 class="big rise" style="--d:1">4 voces<br><b>1 noche</b></h2>
    <p class="under rise" style="--d:2">4 voices · 1 night</p>`);
  add("Conversaciones reales", "statement", `${lockup}<div class="corner"></div>
    <p class="over rise">No son charlas</p>
    <h2 class="big rise" style="--d:1">Conversaciones<br><b>reales</b></h2>
    <p class="under rise" style="--d:2">Real conversations · Real builders</p>`);

  // Each speaker: poster, the five material slides of the film, then a scan-to-follow QR
  speakers.forEach((s, i) => {
    const name = fullName(s);
    const tag = `<div class="tag"><span>${s.ig}</span></div>`;
    const fit = s.fit ? " fit" : "";
    add(name, "poster", poster(s, i), name);
    add(`${s.first} · Fotos`, `content${fit}`, `${lockup}${tag}
      <div class="row"><div><p class="kick rise">02 · Fotos</p><h3 class="t rise" style="--d:1">${s.fotos.title}</h3></div><p class="s rise" style="--d:2">${s.fotos.sub}</p></div>
      <div class="trio">${s.fotos.imgs.map((x) => `<div class="drift">${img(x, s)}</div>`).join("")}</div>`, name);
    const p = s.proyecto;
    add(`${s.first} · Proyecto`, (p.video ? "content proj wide" : "content proj") + fit, `${lockup}${tag}
      <div class="txt"><p class="kick rise">03 · Proyecto</p><h3 class="t rise" style="--d:1">${p.title.join("<br>")}</h3><p class="s rise" style="--d:2">${p.sub}</p></div>
      ${p.video
        ? `<div class="film rise" style="--d:1" data-interaction="toggle-sound"><video class="sound" src="${ROOT}/${s.id}/${p.video}" ${p.poster ? `poster="${ROOT}/${s.id}/${p.poster}"` : ""} muted loop playsinline preload="auto"></video><span class="snd">Sonido: M o clic</span></div>`
        : `<div class="frames">${(p.imgs ?? []).map((x) => `<div class="drift">${img(x, s)}</div>`).join("")}</div>`}`, name);
    const w = s.workflow;
    add(`${s.first} · Workflow`, (w.how ? "content how" : "content") + fit, w.how
      ? `${lockup}
      <div class="steps"><p class="kick rise">04 · Workflow</p><h3 class="t rise" style="--d:1">${w.title}</h3>
        <ol class="howlist" data-motion="steps-in-order">${w.how.map(([b, d], k) => `<li class="rise" style="--d:${2 + k * 0.6}"><i>0${k + 1}</i><div><b>${b}</b>${d ? `<span>${d}</span>` : ""}</div></li>`).join("")}</ol></div>
      <div class="media sweep">${w.media ? img(w.media, s) : ""}</div>`
      : `${lockup}${tag}
      <p class="kick rise">04 · Workflow</p><h3 class="t rise" style="--d:1">${w.title}</h3>
      <ol class="flow" data-motion="steps-in-order">${(w.steps ?? []).map(([l, x], k, a) => `<li style="--i:${k}"><div class="pic">${img(x, s)}</div><b><i>0${k + 1}</i>${l}</b>${k < a.length - 1 ? '<span class="arrow"></span>' : ""}</li>`).join("")}</ol>`, name);
    const h = s.herramientas;
    add(`${s.first} · Herramientas`, `content tools-s${fit}${h.tools.length ? "" : " open-q"}`, `${lockup}
      <div class="left"><p class="kick rise">05 · Herramientas</p>${h.tools.length
        ? `<h3 class="t rise" style="--d:1">${h.title}</h3>${h.sub ? `<p class="s rise" style="--d:2">${h.sub}</p>` : ""}
        <ul class="tools${h.tools.length > 2 ? " many" : ""}">${h.tools.map(([b, d], k) => `<li class="rise" style="--d:${2 + k}"><b>${b}</b><span>${d}</span></li>`).join("")}</ul>`
        : `<h3 class="q rise" style="--d:1" data-motion="question-in">${h.title.replace(/\?$/, '<em>?</em>')}</h3>`}</div>
      <div class="slab sweep drift">${img(h.slab, s)}</div>`, name);
    add(`${s.first} · En construcción`, `content${fit}`, `${lockup}${tag}
      <p class="kick rise">06 · En construcción</p><h3 class="t rise" style="--d:1">${s.construccion.title}</h3>
      <p class="s rise" style="--d:2">${s.construccion.sub}</p>${s.construccion.url ? `<p class="url rise" style="--d:3"><em>→</em> ${s.construccion.url}</p>` : ""}
      <div class="four">${s.construccion.imgs.map((x, k) => `<span style="--i:${k}">${img(x, s)}</span>`).join("")}</div>`, name);
    add(`${s.first} · Sígueme`, "poster follow", `
      ${ART}${lockup}${place}
      ${person(s, "")}
      <p class="kick rise">Sigue a</p>
      <h2 class="fname">${nameLines(s)}</h2>
      <a class="fqr" href="${instagram(s)}" target="_blank" rel="noopener" data-interaction="scan-to-follow" aria-label="Instagram de ${s.first}: ${s.ig}"><img src="${qr(s)}" alt=""></a>
      <div class="fig rise" style="--d:3"><b>${s.ig}</b><span>Escanea y síguele<br>en Instagram</span></div>
      ${count(i)}`, name);
  });

  // Close
  add("09 Diciembre · Join the Build", "thanks", `${bands}
    <p class="day rise">09</p>
    <p class="month rise" style="--d:1">Diciembre</p>
    <p class="date rise" style="--d:2">December 9 · 2026</p>
    <p class="venue rise" style="--d:3">Rooftop La Rock<small>El Poblado · Medellín</small></p>
    <div class="joinrow rise" style="--d:4"><span class="join">Join the Build</span></div>
    <p class="rsvp rise" style="--d:5">RSVP → <b>visiblebuilders.io</b></p>`);
  add("Portada (cierre)", "cover", cover());
  return slides;
}
