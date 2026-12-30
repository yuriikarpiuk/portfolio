const $ = s => document.querySelector(s);
const big = (p, n) => `img/${p.id}-${n}.webp`;
const small = (p, n) => `img/${p.id}-${n}-s.webp`;
const PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>';
// YouTube refuses to embed in pages opened straight from disk, so those open on YouTube instead.
const canEmbed = location.protocol.startsWith("http");
const ytUrl = id => `https://www.youtube.com/watch?v=${id}`;

/* ---------- First screen: shelf ---------- */
const featured = PROJECTS.filter(p => p.featured);
const art = $("#stageArt"), copy = $("#stageCopy"), shelf = $("#shelf");

const wall = [...PROJECTS, ...PROJECTS].slice(0, 20).map(p => `<img src="${small(p, 0)}" alt="">`).join("");
art.innerHTML = `<div class="layer wall on"><div>${wall}</div></div>` +
  featured.map(p => `<div class="layer" data-src="${big(p, p.stage)}"></div>`).join("");

shelf.innerHTML =
  `<button role="tab" class="tile me" aria-controls="stageCopy" style="--accent:#ffc45c"><span class="mono" aria-hidden="true">YK</span><span class="cap">About me</span></button>` +
  featured.map(p => `<button role="tab" class="tile" aria-controls="stageCopy" style="--accent:${p.accent}"><img src="${small(p, 0)}" alt=""><span class="cap">${p.short}</span></button>`).join("");

const tiles = [...shelf.children], layers = [...art.children];

function select(i, focus) {
  const p = featured[i - 1];
  tiles.forEach((t, n) => { t.setAttribute("aria-selected", n === i); t.tabIndex = n === i ? 0 : -1; });
  layers.forEach((l, n) => {
    if (n === i && l.dataset.src) { l.style.backgroundImage = `url("${l.dataset.src}")`; delete l.dataset.src; }
    l.classList.toggle("on", n === i);
  });
  copy.style.setProperty("--accent", p ? p.accent : "#ffc45c");
  copy.innerHTML = p
    ? `<h2 class="title">${p.title}</h2><p class="sub">${p.line}</p>
       <p class="facts"><span>${p.genres.join(", ")}</span><span>${p.platforms}</span>${p.metric ? `<span>${p.metric}</span>` : ""}</p>
       <div class="acts"><button class="btn" data-open="${p.id}" data-play="1">${PLAY}Watch video</button><button class="btn ghost" data-open="${p.id}">What I did</button></div>`
    : `<h1 class="title">Yurii Karpiuk</h1><p class="sub">Product engineer with 10+ years in games, full-stack and AI. I take products from idea to release.</p>
       <p class="facts"><span>${PROJECTS.length} projects below</span><span>Mobile, VR, AR</span></p>
       <div class="acts"><a class="btn" href="#work">See all projects</a><a class="btn ghost" href="#contact">Contact me</a></div>`;
  copy.classList.remove("in"); void copy.offsetWidth; copy.classList.add("in");
  if (focus) tiles[i].focus({ preventScroll: true });
  const t = tiles[i];
  shelf.scrollTo({ left: t.offsetLeft - (shelf.clientWidth - t.offsetWidth) / 2, behavior: "smooth" });
}
tiles.forEach((t, i) => t.addEventListener("click", () => select(i)));
shelf.addEventListener("keydown", e => {
  const now = tiles.indexOf(document.activeElement), last = tiles.length - 1;
  const to = { ArrowRight: now === last ? 0 : now + 1, ArrowLeft: now === 0 ? last : now - 1, Home: 0, End: last }[e.key];
  if (to !== undefined) { e.preventDefault(); select(to, true); }
});
select(0);

/* ---------- Grid ---------- */
const grid = $("#grid"), filters = $("#filters"), genreBar = $("#genres");
const picked = { type: "All", genre: "All" };
const matches = (p, type, genre) => (type === "All" || p.type === type) && (genre === "All" || p.genres.includes(genre));
const types = ["All", ...new Set(PROJECTS.map(p => p.type))];
const genres = ["All", ...new Set(PROJECTS.flatMap(p => p.genres))];
filters.innerHTML = types.map(t => `<button data-value="${t}">${t === "All" ? "All platforms" : t} <span></span></button>`).join("");
genreBar.innerHTML = genres.map(g => `<button data-value="${g}">${g === "All" ? "All genres" : g} <span></span></button>`).join("");

// Each button counts what it would show together with the other filter; empty combinations are disabled.
function refresh(bar, key) {
  [...bar.children].forEach(b => {
    const want = { ...picked, [key]: b.dataset.value };
    const n = PROJECTS.filter(p => matches(p, want.type, want.genre)).length;
    b.querySelector("span").textContent = n;
    b.disabled = n === 0;
    b.setAttribute("aria-pressed", picked[key] === b.dataset.value);
  });
}
function draw() {
  refresh(filters, "type"); refresh(genreBar, "genre");
  grid.classList.toggle("all", picked.type === "All" && picked.genre === "All");
  grid.innerHTML = PROJECTS.filter(p => matches(p, picked.type, picked.genre)).map(p => `
    <button class="card" data-open="${p.id}" style="--accent:${p.accent}">
      <span class="pic"><img src="${small(p, 0)}" srcset="${small(p, 0)} 720w, ${big(p, 0)} 1280w" sizes="(max-width: 640px) 100vw, 50vw" alt="" loading="lazy"><span class="ticks" aria-hidden="true"></span></span>
      <span class="card-title">${p.title}</span>
      <span class="tags">${p.genres.map(g => `<span>${g}</span>`).join("")}</span>
      <span class="card-meta">${[p.platforms, p.metric].filter(Boolean).join(" · ")}</span>
    </button>`).join("");
}
draw();
[[filters, "type"], [genreBar, "genre"]].forEach(([bar, key]) => bar.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  picked[key] = b.dataset.value;
  draw();
}));

// Move the mouse across a card to flip through its landscape screenshots.
const scrubShots = p => {
  const portrait = ["jiglive", "video-solitaire"].includes(p.id);
  return portrait ? [0] : [...Array(p.shots).keys()];
};
grid.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse") return;
  const pic = e.target.closest(".pic"); if (!pic) return;
  const p = find(pic.parentElement.dataset.open), shots = scrubShots(p);
  if (shots.length < 2) return;
  const r = pic.getBoundingClientRect();
  const n = Math.max(0, Math.min(shots.length - 1, Math.floor((e.clientX - r.left) / r.width * shots.length)));
  if (pic.dataset.n === String(n)) return;
  pic.dataset.n = n;
  const img = pic.querySelector("img");
  img.removeAttribute("srcset"); img.src = big(p, shots[n]);
  pic.querySelector(".ticks").innerHTML = shots.map((_, k) => `<i${k === n ? ' class="on"' : ""}></i>`).join("");
});
grid.addEventListener("pointerout", e => {
  const pic = e.target.closest(".pic");
  if (!pic || pic.contains(e.relatedTarget) || pic.dataset.n === undefined) return;
  pic.querySelector("img").src = big(find(pic.parentElement.dataset.open), 0);
  pic.querySelector(".ticks").innerHTML = ""; delete pic.dataset.n;
});

/* ---------- Project window ---------- */
const dlg = $("#dlg"), screen = $("#screen"), strip = $("#strip"), info = $("#info");
const find = id => PROJECTS.find(p => p.id === id);
let current, media, at;

function open(id, play) {
  current = find(id); if (!current) return;
  const p = current;
  media = [
    ...p.videos.map(v => ({ ...v, video: true, thumb: v.yt ? `https://i.ytimg.com/vi/${v.yt}/mqdefault.jpg` : small(p, v.poster), poster: v.yt ? `https://i.ytimg.com/vi/${v.yt}/maxresdefault.jpg` : big(p, v.poster) })),
    ...[...Array(p.shots).keys()].map(n => ({ src: big(p, n), thumb: small(p, n), label: `Screenshot ${n + 1}` }))
  ];
  dlg.style.setProperty("--accent", p.accent);
  strip.innerHTML = media.map((m, i) => `<button data-i="${i}" aria-label="${m.label}" title="${m.label}"><img src="${m.thumb}" alt="">${m.video ? PLAY : ""}</button>`).join("");
  const n = PROJECTS.indexOf(p), next = PROJECTS[(n + 1) % PROJECTS.length];
  const videoLinks = p.videos.filter(v => v.yt).map(v => [p.videos.length > 1 ? `YouTube: ${v.label}` : "YouTube", ytUrl(v.yt)]);
  info.innerHTML = `
    <h2 id="dTitle">${p.title}</h2>
    <p class="d-line">${p.line}</p>
    <p class="tags">${p.genres.map(g => `<span>${g}</span>`).join("")}</p>
    <p class="d-meta">${[p.platforms, p.metric].filter(Boolean).join("<br>")}</p>
    ${p.points.length ? `<h3>What I did</h3><ul>${p.points.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}
    <div class="d-links">${[...p.links, ...videoLinks].map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("")}</div>
    <button class="next" data-open="${next.id}">Next: ${next.short}</button>`;
  info.scrollTop = 0; dlg.scrollTop = 0; strip.scrollLeft = 0;
  show(0, play);
  if (!dlg.open) dlg.showModal();
  document.documentElement.classList.add("locked");
  history.replaceState(null, "", "#" + p.id);
}

function show(i, play) {
  at = i; const m = media[i];
  [...strip.children].forEach((b, n) => b.setAttribute("aria-current", n === i));
  strip.children[i].scrollIntoView({ block: "nearest", inline: "nearest" });
  if (!m.video) {
    screen.innerHTML = `<div class="blur" style="background-image:url('${m.thumb}')"></div><img src="${m.src}" alt="${current.title}, ${m.label.toLowerCase()}">`;
  } else if (m.file) {
    screen.innerHTML = `<video src="${m.file}" poster="${m.poster}" controls playsinline preload="metadata"></video>`;
    if (play) screen.firstChild.play().catch(() => {});
  } else if (play && canEmbed) {
    screen.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${m.yt}?autoplay=1&rel=0" title="${current.title}: ${m.label}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  } else {
    const inner = `<img src="${m.poster}" alt=""><span class="btn">${PLAY}${m.label}</span>`;
    screen.innerHTML = canEmbed
      ? `<button class="poster" data-play>${inner}</button>`
      : `<a class="poster" href="${ytUrl(m.yt)}" target="_blank" rel="noopener">${inner}</a>`;
  }
}
screen.addEventListener("click", e => { if (e.target.closest("[data-play]")) show(at, true); });
strip.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i, true); });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open, !!b.dataset.play);
});
dlg.addEventListener("keydown", e => {
  if (e.target.closest("video, iframe")) return;
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (d) { e.preventDefault(); show((at + d + media.length) % media.length); }
});
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("#close").addEventListener("click", () => dlg.close());
dlg.addEventListener("close", () => {
  screen.innerHTML = "";
  document.documentElement.classList.remove("locked");
  history.replaceState(null, "", location.pathname + location.search);
});

// Direct links such as index.html#you-are-ghost open that project.
const fromHash = () => { const id = location.hash.slice(1); if (find(id)) open(id); };
addEventListener("hashchange", fromHash);
fromHash();
