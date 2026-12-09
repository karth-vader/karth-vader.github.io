/* CV Alchemy. Reads E and P from entries.js and ALCHEMY from alchemy-data.js. */
{
const A = ALCHEMY, EL = A.elements;
const ENTRIES = (typeof E !== "undefined" ? E : []).concat(typeof P !== "undefined" ? P : []);
const $ = s => document.querySelector(s);
const stage = $("#stage"), tray = $("#tray"), res = $("#result"), msg = $("#msg"), list = $("#list");
const C = A.center, KEY = "cvAlchemy.found.v2";
const pair = (a, b) => [a, b].sort().join("+");
const RECIPE = {}, FROM = {}, PARTS = [], SUBS = {}, PARENT = {};
A.recipes.forEach(([a, b, r]) => {
 [a, b, r].forEach(x => { if (!EL[x]) console.warn("CV Alchemy: unknown tile", x); });
 RECIPE[pair(a, b)] = r; FROM[r] = [a, b];
 if (a === C || b === C) PARTS.push({tool: a === C ? b : a, id: r});
});
A.recipes.forEach(([a, b, r]) => {
 const p = PARTS.find(x => x.id === a || x.id === b);
 if (p){ (SUBS[p.id] = SUBS[p.id] || []).push({tool: p.id === a ? b : a, id: r}); PARENT[r] = p.id; }
});
if (A.order) PARTS.sort((x, y) => A.order.indexOf(x.id) - A.order.indexOf(y.id));
const TOTAL = A.recipes.length;
const LOOK = {}; ENTRIES.forEach(x => LOOK[x.id] = x);
const NUM = {}; Object.keys(EL).forEach((k, i) => NUM[k] = i + 1);

let found = new Set(), sel = null, cur = null;
try { (JSON.parse(localStorage.getItem(KEY)) || []).forEach(id => { if (EL[id]) found.add(id); }); } catch(e){}
function save(){ try { localStorage.setItem(KEY, JSON.stringify([...found])); } catch(e){} }
function url(p){ return /^https?:/.test(p) ? p : A.site + p; }
function nm(id){ return EL[id].name; }
function sym(id){ return EL[id].sym || nm(id).slice(0, 2); }
const small = () => matchMedia("(max-width: 640px)").matches;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function mkTile(id, cls){
 const b = document.createElement("button");
 b.type = "button"; b.className = "tile k-" + id + (cls === "part" ? " t-" + (EL[id].tint || "n") : "") + (cls ? " " + cls : ""); b.dataset.id = id;
 b.innerHTML = '<span class="z">' + NUM[id] + '</span><span class="sy">' + sym(id) + '</span><span class="nm">' + nm(id) + '</span><span class="v"></span>';
 b.setAttribute("aria-label", nm(id));
 return b;
}

/* ---------- the workspace: CV in the middle, found parts on one orbit ---------- */
const NS = "http://www.w3.org/2000/svg", orbit = document.createElementNS(NS, "svg");
orbit.setAttribute("class", "orbit"); orbit.setAttribute("aria-hidden", "true"); stage.prepend(orbit);
const center = mkTile(C, "center"); stage.appendChild(center);
const nodes = {};
PARTS.forEach(p => {
 const s = document.createElement("button");
 s.type = "button"; s.className = "slot t-" + (EL[p.id].tint || "n"); s.dataset.slot = p.id;
 s.textContent = "+ " + sym(p.tool);
 s.setAttribute("aria-label", nm(p.id) + ", not made yet. Combine " + nm(C) + " with " + nm(p.tool) + ".");
 stage.appendChild(s); nodes[p.id] = {slot: s, tile: null, tool: p.tool};
});

function partTile(id, fresh){
 const n = nodes[id], made = !n.tile;
 if (made){ n.tile = mkTile(id, "part"); stage.appendChild(n.tile); }
 const subs = SUBS[id] || [], got = subs.filter(s => found.has(s.id)).length;
 n.tile.querySelector(".v").innerHTML = subs.map((s, i) => '<i class="' + (i < got ? "f" : "") + '"></i>').join("");
 const note = subs.length ? got + " of " + subs.length + " found inside" : "";
 n.tile.title = note;
 n.tile.setAttribute("aria-label", nm(id) + (note ? ", " + note : ""));
 n.slot.hidden = true;
 layout();
 /* a new part leaves the CV and settles into its place */
 if (made && fresh && !calm() && n.tile.animate){
  const dx = center.offsetLeft - n.tile.offsetLeft, dy = center.offsetTop - n.tile.offsetTop;
  n.tile.animate([{translate: dx + "px " + dy + "px", scale: .4, opacity: 0}, {translate: "0 0", scale: 1, opacity: 1}], {duration: 520, easing: "cubic-bezier(.16,1,.3,1)"});
 }
}
function layout(){
 const W = stage.clientWidth, H = stage.clientHeight, half = small() ? 34 : 38;
 if (!W) return;
 const cx = W / 2, cy = H / 2;
 const rx = Math.max(80, Math.min(W / 2 - half - 8, 300));
 const ry = Math.max(80, Math.min(H / 2 - half - 12, 220));
 center.style.left = cx + "px"; center.style.top = cy + "px";
 orbit.setAttribute("viewBox", "0 0 " + W + " " + H);
 let bonds = "";
 PARTS.forEach((p, i) => {
  const a = -Math.PI / 2 + i * 2 * Math.PI / PARTS.length, n = nodes[p.id];
  const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
  [n.slot, n.tile].forEach(el => { if (el){ el.style.left = x + "px"; el.style.top = y + "px"; } });
  if (n.tile) bonds += '<line class="t-' + (EL[p.id].tint || "n") + '" x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '"/>';
 });
 orbit.innerHTML = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/>' + bonds;
}
/* light up the places where this element makes something new */
function aim(tool){
 stage.classList.toggle("aim", !!tool);
 const fresh = id => { const r = tool && RECIPE[pair(tool, id)]; return !!r && !found.has(r); };
 stage.querySelectorAll(".tile").forEach(t => t.classList.toggle("can", fresh(t.dataset.id)));
 PARTS.forEach(p => nodes[p.id].slot.classList.toggle("can", p.tool === tool && !found.has(p.id)));
}
new ResizeObserver(layout).observe(stage);

A.tools.forEach(id => { const t = mkTile(id); t.setAttribute("aria-pressed", "false"); tray.appendChild(t); });

/* ---------- every part, always open to read; the game only marks what you made ---------- */
function row(a, b, r, deep){
 return '<li class="t-' + (EL[r].tint || "n") + " " + (deep ? "deep" : "part") + (found.has(r) ? " got" : "") + (r === cur ? " on" : "") + '"><button type="button" data-open="' + r + '"' + (r === cur ? ' aria-current="true"' : "") + '><span class="dot" title="' + (found.has(r) ? "You made this one" : "") + '"></span><span class="tx"><span class="r">' + nm(r) + '</span><span class="p">' + nm(a) + " + " + nm(b) + "</span></span></button></li>";
}
function renderList(){
 list.innerHTML = PARTS.map(p => row(C, p.tool, p.id) + (SUBS[p.id] || []).map(s => row(p.id, s.tool, s.id, true)).join("")).join("");
 const n = [...found].filter(x => FROM[x]).length;
 $("#count").textContent = n + " of " + TOTAL + " made";
 const cs = $("#tocCur"); if (cs && cur) cs.textContent = nm(cur);
}
list.addEventListener("click", e => {
 const o = e.target.closest("[data-open]"); if (!o) return;
 const toc = $("#toc"); if (toc && small()) toc.open = false;
 show(o.dataset.open, false, true);
});
function cue(tool, target){
 [tray.querySelector('[data-id="' + tool + '"]'), target === C ? center : nodes[target] && nodes[target].tile].forEach(el => {
  if (!el) return; el.classList.remove("cue"); void el.offsetWidth; el.classList.add("cue");
 });
}

/* ---------- what a find reveals: the portfolio write-ups, as on portfolio.html ---------- */
const SCX = typeof SC !== "undefined" ? SC : {}, EOWX = typeof EOW !== "undefined" ? EOW : {};
const TIT = typeof TITLES !== "undefined" ? TITLES : {}, PUB = typeof PUBS !== "undefined" ? PUBS : {};
function pubCard(ref){
 const u = PUB[ref]; if (!u) return "";
 return '<div class="pubc"><div class="pt">' + (u.u ? '<a href="' + u.u + '">' + u.t + "</a>" : u.t) + '</div><div class="po">' + u.o + '</div>' + (u.ci ? '<p class="cite">' + u.ci + '</p>' : "") + '<a class="pl2" href="' + url("index.html#/publications") + '">See on Publications page</a></div>';
}
function block(ref){
 const e = LOOK[ref], x = A.items[ref];
 if (e){
  let h = '<article class="eow" id="' + e.id + '"><div class="meta">' + (e.d || "2026") + "</div><div><h3>" + (TIT[e.id] || e.t) + "</h3>" + (TIT[e.id] ? '<div class="role">' + e.t + "</div>" : "") + (e.o || e.k ? '<p class="org">' + (e.o || e.k) + "</p>" : "");
  if (e.pf && EOWX[e.pf]) h += '<div class="sc" id="' + e.pf + '">' + EOWX[e.pf].html + "</div>";
  else if (SCX[e.id]){ const w = SCX[e.id]; h += '<div class="sc"><h4>' + w.t + "</h4><p>" + w.p.join("</p><p>") + "</p>" + (w.a || "") + "</div>"; }
  else h += '<p class="soon" style="margin-top:12px">Write-up coming soon.</p>';
  if (e.ref) h += pubCard(e.ref);
  if (e.g) h += '<p class="more"><a href="' + e.g + '">Code on GitHub</a></p>';
  return h + "</div></article>";
 }
 if (x && PUB[ref]) return '<article class="eow" id="' + ref + '"><div class="meta">' + PUB[ref].st + "</div><div>" + pubCard(ref) + "</div></article>";
 if (x){
  if (ref === "act-employment-anxiety" || ref === "pub-employment"){
   const w = SCX["act-employment-anxiety"];
   if (w) return '<article class="eow" id="act-employment-anxiety"><div class="meta">2026</div><div><h3>Cross-Sectional Study of Employment and Anxiety</h3><p class="org">UW School of Public Health. Seattle, WA</p><div class="sc"><h4>' + w.t + "</h4><p>" + w.p.join("</p><p>") + "</p>" + (w.a || "") + "</div>" + pubCard("pub-employment") + "</div></article>";
  }
  return '<article class="eow" id="' + ref + '"><div class="meta">' + (x.d || "") + "</div><div><h3>" + x.t + "</h3>" + (x.o ? '<p class="org">' + x.o + "</p>" : "") + (x.b || []).map(t => "<p>" + t + "</p>").join("") + (x.href ? '<p class="more"><a href="' + url(x.href) + '">' + (x.hl || "Open") + "</a></p>" : "") + "</div></article>";
 }
 console.warn("CV Alchemy: nothing found for", ref); return "";
}
function fixLinks(root){
 root.querySelectorAll("a[href]").forEach(a => { const h = a.getAttribute("href"); if (h && !/^(https?:|mailto:|#)/.test(h)) a.setAttribute("href", url(h)); });
 root.querySelectorAll("img[src]").forEach(i => { const h = i.getAttribute("src"); if (h && !/^(https?:|data:)/.test(h)) i.setAttribute("src", url(h)); });
}
function show(id, isNew, scroll){
 const el = EL[id], f = FROM[id];
 let h = "<h2>" + nm(id) + '</h2><div class="chips">' + (f ? '<span class="chip c">' + sym(f[0]) + " + " + sym(f[1]) + " → " + sym(id) + "</span>" : "") + (PARENT[id] ? '<span class="chip">Inside ' + nm(PARENT[id]) + "</span>" : "") + (isNew ? '<span class="chip new">You just made this</span>' : "") + "</div>";
 h += '<p class="intro">' + el.blurb + "</p>";
 if (id === C && found.has(A.finale.result)) h += '<p class="intro">' + EL[A.finale.result].blurb + "</p>";
 const seen = new Set();
 (el.show || []).forEach(r => { const k = r === "pub-employment" ? "act-employment-anxiety" : r; if (seen.has(k)) return; seen.add(k); if (LOOK[r] && LOOK[r].ref) seen.add(LOOK[r].ref); h += block(r); });
 const links = [];
 if (el.link) links.push('<a href="' + url(el.link[1]) + '">' + el.link[0] + "</a>");
 if (id === C && found.has(A.finale.result)) links.push('<a href="' + url("") + '">' + EL[A.finale.result].link[0] + "</a>");
 if (links.length) h += '<p class="more">' + links.join(" &middot; ") + "</p>";
 const subs = SUBS[id] || (id === C ? PARTS : null);
 if (subs && subs.length) h += '<p class="more">' + (id === C ? "Parts: " : "Inside this part: ") + subs.map(s => '<button type="button" data-open="' + s.id + '">' + nm(s.id) + "</button>").join("") + "</p>";
 if (PARENT[id]) h += '<p class="more"><button type="button" data-open="' + PARENT[id] + '">Back to ' + nm(PARENT[id]) + "</button></p>";
 cur = id; res.innerHTML = h; res.hidden = false; res.className = "res t-" + (EL[id].tint || "n"); fixLinks(res); if (window.initRails) initRails(res); renderList();
 if (scroll) res.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start"});
}
res.addEventListener("click", e => {
 const o = e.target.closest("[data-open]"); if (o) show(o.dataset.open, false, true);
});

/* ---------- combining ---------- */
const readBtn = $("#readBtn");
function say(t, read){
 msg.textContent = t;
 readBtn.hidden = !read;
 if (read){ readBtn.textContent = "Read " + nm(read); readBtn.dataset.read = read; }
}
const scrollHow = () => calm() ? "auto" : "smooth";
readBtn.addEventListener("click", () => show(readBtn.dataset.read, false, true));
function shake(el){ if (!el) return; el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
function clearSel(){ if (sel){ sel.classList.remove("sel"); sel.setAttribute("aria-pressed", "false"); } sel = null; aim(null); }
document.addEventListener("keydown", e => { if (e.key === "Escape") clearSel(); });

function combine(tool, target, el){
 const r = RECIPE[pair(tool, target)];
 if (!r){
  const opts = target === C ? [] : (SUBS[target] || []).filter(s => !found.has(s.id)).map(s => nm(s.tool));
  say("Nothing comes of " + nm(target) + " and " + nm(tool) + "." + (opts.length ? " Try " + opts.join(" or ") + "." : ""));
  shake(el); return;
 }
 const isNew = !found.has(r);
 if (isNew){ found.add(r); save(); }
 if (nodes[r]) partTile(r, isNew);
 if (PARENT[r]) partTile(PARENT[r]);
 let read = r;
 let m = sym(target) + " + " + sym(tool) + " → " + sym(r) + ". " + (isNew ? "You found " + nm(r) + "." : "You already have " + nm(r) + ".");
 const fin = A.finale;
 if (isNew && !found.has(fin.result) && fin.after.every(x => found.has(x))){ found.add(fin.result); save(); m = "That is every part of my CV."; read = C; }
 say(m, read); renderList(); show(r, isNew, false);
}

/* an empty cell stands for "this element on the CV" */
function place(tool, el){
 const slot = el.dataset.slot;
 if (!slot) return combine(tool, el.dataset.id, el);
 if (nodes[slot].tool === tool) return combine(tool, C, el);
 say("That cell needs " + nm(nodes[slot].tool) + ".");
 shake(el);
}
function tap(el){
 const id = el.dataset.id;
 if (tray.contains(el)){
  if (sel === el){ clearSel(); return; }
  clearSel(); sel = el; el.classList.add("sel"); el.setAttribute("aria-pressed", "true"); aim(id);
  say(stage.querySelector(".can") ? nm(id) + " chosen. Tap a highlighted cell." : nm(id) + " has nothing new to make yet. Try another element.");
  return;
 }
 if (sel){ const t = sel.dataset.id; clearSel(); return place(t, el); }
 if (el.dataset.slot) return say(nm(el.dataset.slot) + " is made from " + nm(C) + " and " + nm(nodes[el.dataset.slot].tool) + ".");
 show(id, false, true);
}

/* ---------- dragging elements from the tray ---------- */
let drag = null, skipClick = false;
tray.addEventListener("pointerdown", e => {
 const el = e.target.closest(".tile"); if (!el || e.button > 0) return;
 const r = el.getBoundingClientRect();
 drag = {el, id: el.dataset.id, x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, on: false, ghost: null, over: null};
});
function targetAt(x, y){
 const h = document.elementFromPoint(x, y), t = h && h.closest(".tile, .slot");
 return t && stage.contains(t) ? t : null;
}
document.addEventListener("pointermove", e => {
 if (!drag) return;
 if (!drag.on){
  if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
  drag.on = true; clearSel(); aim(drag.id);
  drag.ghost = mkTile(drag.id, "ghost"); drag.ghost.style.width = drag.el.offsetWidth + "px"; drag.ghost.style.height = drag.el.offsetHeight + "px";
  document.body.appendChild(drag.ghost); drag.el.classList.add("lift");
 }
 e.preventDefault();
 drag.ghost.style.left = (e.clientX - drag.dx) + "px"; drag.ghost.style.top = (e.clientY - drag.dy) + "px";
 const t = targetAt(e.clientX, e.clientY);
 if (drag.over !== t){ if (drag.over) drag.over.classList.remove("over"); drag.over = t; if (t) t.classList.add("over"); }
}, {passive: false});
function endDrag(e, cancel){
 if (!drag) return;
 const d = drag; drag = null;
 if (!d.on) return;
 skipClick = true; setTimeout(() => skipClick = false, 0);
 d.ghost.remove(); d.el.classList.remove("lift"); if (d.over) d.over.classList.remove("over"); aim(null);
 if (cancel) return;
 const t = targetAt(e.clientX, e.clientY);
 if (t) place(d.id, t); else say("Drop it on the CV, or on anything in orbit.");
}
document.addEventListener("pointerup", e => endDrag(e, false));
document.addEventListener("pointercancel", e => endDrag(e, true));
document.addEventListener("click", e => {
 if (skipClick) return;
 const el = e.target.closest(".tile, .slot");
 if (el && (tray.contains(el) || stage.contains(el))) tap(el);
 else if (e.target === stage) clearSel();
});

$("#resetBtn").addEventListener("click", () => {
 found.clear(); save(); clearSel();
 PARTS.forEach(p => { const n = nodes[p.id]; if (n.tile){ n.tile.remove(); n.tile = null; } n.slot.hidden = false; });
 layout();
 renderList(); say("Drop any element onto the CV to start.");
});

PARTS.forEach(p => { if (found.has(p.id)) partTile(p.id); });
say(found.size ? "Your finds from last time are still here." : "Drop any element onto the CV to start.");

/* ---------- the optional game panel ---------- */
const play = $("#playBtn"), ws = $("#ws"), PK = "cvAlchemy.play";
function setPlay(on, store){
 ws.hidden = !on; play.setAttribute("aria-expanded", on); play.querySelector(".pl-t").textContent = on ? "Minimize" : "Show the game";
 if (on) layout();
 if (store) try { localStorage.setItem(PK, on ? "1" : ""); } catch(e){}
}
play.addEventListener("click", () => { const on = ws.hidden; setPlay(on, true); if (on) ws.scrollIntoView({behavior: scrollHow(), block: "start"}); });
/* open unless this visitor minimized it ("" is what minimizing stores) */
let po = true; try { po = localStorage.getItem(PK) !== ""; } catch(e){}
setPlay(po, false);

/* ---------- links from elsewhere on the site: #act-..., #eow-..., #g-... ---------- */
const GROUP = {"g-computation":"computation","g-research":"research","g-clinical":"clinical","g-outreach":"teaching","g-leadership":"leading","g-projects":"projects","g-publications":"pubs"};
function owner(ref){
 const all = Object.keys(EL).filter(k => FROM[k] && (EL[k].show || []).includes(ref));
 return all.find(k => PARENT[k]) || all[0];
}
function fromHash(scroll){
 const h = decodeURIComponent(location.hash.slice(1)); if (!h) return false;
 if (EL[h] && (FROM[h] || h === C)){ show(h, false, scroll); return true; }
 if (GROUP[h]){ show(GROUP[h], false, scroll); return true; }
 let ref = h;
 if (/^eow-/.test(h)){ const e = ENTRIES.find(x => x.pf === h); if (e) ref = e.id; }
 const k = owner(ref); if (!k) return false;
 show(k, false, false);
 const t = document.getElementById(ref); if (t) setTimeout(() => t.scrollIntoView({block: "start"}), 60);
 return true;
}
addEventListener("hashchange", () => fromHash(true));
const toc = $("#toc"); if (toc) toc.open = !small();
/* a link to one part still lands on its write-up, below the open game */
if (!fromHash(false)) show(PARTS[0].id, false, false);
else res.scrollIntoView({block: "start"});
renderList(); layout();
}
