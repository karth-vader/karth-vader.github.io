/* Portfolio page. Renders every part of the portfolio as one readable document.
   Content comes from entries.js (E, P), showcase.js (SC, PUBS, TITLES), eows.js (EOW)
   and alchemy-data.js (ALCHEMY: the parts, their order, blurbs and the threads inside each part).
   Old links keep working: #act-..., #eow-..., #g-..., and any part or thread key such as #atoms. */
(function(){
var A = ALCHEMY, EL = A.elements, C = A.center;
var ENTRIES = (typeof E !== "undefined" ? E : []).concat(typeof P !== "undefined" ? P : []);
var LOOK = {}; ENTRIES.forEach(function(x){ LOOK[x.id] = x; });
var SCX = typeof SC !== "undefined" ? SC : {}, EOWX = typeof EOW !== "undefined" ? EOW : {};
var TIT = typeof TITLES !== "undefined" ? TITLES : {}, PUB = typeof PUBS !== "undefined" ? PUBS : {};
var $ = function(s){ return document.querySelector(s); };

/* parts in site order, and the threads (deeper finds) inside each */
var PARTS = [], SUBS = {}, PARENT = {};
A.recipes.forEach(function(r){ if (r[0] === C || r[1] === C) PARTS.push(r[2]); });
A.recipes.forEach(function(r){
 var p = PARTS.indexOf(r[0]) > -1 ? r[0] : PARTS.indexOf(r[1]) > -1 ? r[1] : null;
 if (p && r[0] !== C && r[1] !== C){ (SUBS[p] = SUBS[p] || []).push(r[2]); PARENT[r[2]] = p; }
});
if (A.order) PARTS.sort(function(x, y){ return A.order.indexOf(x) - A.order.indexOf(y); });

function url(p){ return /^(https?:|mailto:)/.test(p) ? p : p.charAt(0) === "#" ? "index.html" + p : A.site + p; }
function tint(k){ return "t-" + (EL[k].tint || "n"); }
/* where an item lives on this page */
function home(ref){ return ref === "pub-employment" ? "act-employment-anxiety" : ref; }
function label(ref){
 var e = LOOK[ref]; if (e) return TIT[e.id] || e.t;
if (ref === "pub-employment" || ref === "act-employment-anxiety") return TIT["act-employment-anxiety"] || "Employment and anxiety study";
 var x = A.items[ref]; return x ? x.t : ref;
}

/* a write-up: heading and first paragraph show, images stay visible, the rest folds */
function writeup(html, id){
 var box = document.createElement("div"); box.innerHTML = html;
 var kids = [].slice.call(box.children), head = [], rails = [], rest = [], firstP = false;
 kids.forEach(function(n){
  if (n.tagName === "H4" && !head.length) head.push(n);
  else if (n.tagName === "P" && !firstP){ head.push(n); firstP = true; }
  else if (n.classList.contains("rail")) rails.push(n);
  else rest.push(n);
 });
 var h = '<div class="wu"' + (id ? ' id="' + id + '"' : "") + ">" + head.map(function(n){ return n.outerHTML; }).join("") + rails.map(function(n){ return n.outerHTML; }).join("");
 if (rest.length) h += '<details class="rest"><summary>Read the full write-up</summary>' + rest.map(function(n){ return n.outerHTML; }).join("") + "</details>";
 return h + "</div>";
}
function pubCard(ref){
 var u = PUB[ref]; if (!u) return "";
 return '<div class="pubc"><div class="pt">' + (u.u ? '<a href="' + u.u + '">' + u.t + "</a>" : u.t) + '</div><div class="po">' + u.o + "</div></div>";
}
function entry(ref){
 var e = LOOK[ref], x = A.items[ref], h;
 if (ref === "pub-employment"){
  var w = SCX["act-employment-anxiety"]; if (!w) return "";
  return '<article class="eow" id="act-employment-anxiety"><div class="meta">2026</div><div class="bd"><h3>' + label(ref) + '</h3><p class="org">Cross-sectional study. UW School of Public Health. Seattle, WA</p>' +
   writeup("<h4>" + w.t + "</h4><p>" + w.p.join("</p><p>") + "</p>" + (w.a || "")) + pubCard("pub-employment") + "</div></article>";
 }
 if (e){
  h = '<article class="eow" id="' + e.id + '"><div class="meta">' + (e.d || "Independent project") + '</div><div class="bd"><h3>' + (TIT[e.id] || e.t) + "</h3>" +
   (TIT[e.id] ? '<p class="role">' + e.t + "</p>" : "") + (e.o || e.k ? '<p class="org">' + (e.o || e.k) + "</p>" : "");
  if (e.pf && EOWX[e.pf]) h += writeup(EOWX[e.pf].html, e.pf);
  else if (SCX[e.id]){ var s = SCX[e.id]; h += writeup("<h4>" + s.t + "</h4><p>" + s.p.join("</p><p>") + "</p>" + (s.a || "")); }
  else if (e.b && e.b.length) h += '<ul class="cvb">' + e.b.map(function(t){ return "<li>" + t + "</li>"; }).join("") + "</ul>";
  if (e.ref) h += pubCard(e.ref);
  if (e.g) h += '<p class="more"><a href="' + e.g + '">Code on GitHub</a></p>';
  return h + "</div></article>";
 }
 if (x && PUB[ref]){
  var u = PUB[ref];
  return '<article class="eow pub" id="' + ref + '"><div class="meta">' + u.st + '</div><div class="bd"><h3>' + (u.u ? '<a href="' + u.u + '">' + u.t + "</a>" : u.t) + '</h3><p class="org">' + u.o + "</p>" +
   (u.u ? '<p class="more"><a href="' + u.u + '">' + (x.hl || "Read the paper") + "</a></p>" : "") + "</div></article>";
 }
 if (x){
  return '<article class="eow" id="' + ref + '"><div class="meta">' + (x.d || "") + '</div><div class="bd"><h3>' + x.t + "</h3>" + (x.o ? '<p class="org">' + x.o + "</p>" : "") +
   (x.b || []).map(function(t){ return "<p>" + t + "</p>"; }).join("") + (x.href ? '<p class="more"><a href="' + url(x.href) + '">' + (x.hl || "Open") + "</a></p>" : "") + "</div></article>";
 }
 return "";
}
function thread(k){
 var el = EL[k], seen = {};
 var links = (el.show || []).map(home).filter(function(r){ if (seen[r]) return false; seen[r] = 1; return true; })
  .map(function(r){ return '<a href="#' + r + '">' + label(r) + "</a>"; });
 return '<li id="' + k + '" class="' + tint(k) + '"><span class="tn">' + el.name + '</span> <span class="tb">' + el.blurb + '</span> <span class="tl">' + links.join('<span class="sep">, </span>') + "</span></li>";
}
function part(k, i){
 var el = EL[k], subs = SUBS[k] || [], n = (el.show || []).length;
 var h = '<section class="part ' + tint(k) + '" id="' + k + '" aria-labelledby="h-' + k + '"><header class="ph"><h2 id="h-' + k + '"><span class="sw" aria-hidden="true"></span>' + el.name + "</h2>" +
  '<p class="blurb">' + el.blurb + "</p>" +
  (el.link ? '<p class="cross"><a href="' + url(el.link[1]) + '">' + el.link[0].replace(" on my site", "") + " on the home page</a></p>" : "") + "</header>";
 if (subs.length) h += '<ul class="threads" aria-label="Threads in ' + el.name.replace(/"/g, "") + '">' + subs.map(thread).join("") + "</ul>";
 var seen = {};
 (el.show || []).forEach(function(r){ var key = home(r); if (seen[key]) return; seen[key] = 1; if (LOOK[r] && LOOK[r].ref) seen[LOOK[r].ref] = 1; h += entry(r); });
 var nx = PARTS[i + 1];
 h += '<p class="nextpart">' + (nx ? 'Next: <a href="#' + nx + '">' + EL[nx].name + "</a>" : 'That is everything. The full record is in my <a href="Karthikeya_Kusuma_CV.pdf">CV (PDF)</a>.') + "</p>";
 return h + "</section>";
}

/* render */
$("#parts").innerHTML = PARTS.map(part).join("");
$("#idx").innerHTML = PARTS.map(function(k){
 var subs = SUBS[k] || [];
 return '<li class="' + tint(k) + '"><a href="#' + k + '" data-k="' + k + '"><span class="sw" aria-hidden="true"></span>' + EL[k].name + "</a>" +
  (subs.length ? "<ol>" + subs.map(function(s){ return '<li><a href="#' + s + '" data-k="' + s + '">' + EL[s].name + "</a></li>"; }).join("") + "</ol>" : "") + "</li>";
}).join("");
if (window.initRails) initRails($("#parts"));

/* where you are, in the contents */
var links = {}; [].forEach.call(document.querySelectorAll("#idx > li > a"), function(a){ links[a.dataset.k] = a; });
var cur = null;
function mark(k){
 if (k === cur) return; cur = k;
 Object.keys(links).forEach(function(x){ var on = x === k; links[x].parentNode.classList.toggle("on", on); if (on) links[x].setAttribute("aria-current", "location"); else links[x].removeAttribute("aria-current"); });
 var c = $("#idxCur"); if (c) c.textContent = k ? EL[k].name : "";
}
function spy(){
 var y = 140, best = null;
 PARTS.forEach(function(k){ var s = document.getElementById(k); if (s && s.getBoundingClientRect().top <= y) best = k; });
 mark(best || PARTS[0]);
}
addEventListener("scroll", spy, {passive: true}); spy();

/* close the contents on phones after a jump */
var toc = $("#toc"), small = function(){ return matchMedia("(max-width: 900px)").matches; };
if (toc){ toc.open = !small(); $("#idx").addEventListener("click", function(e){ if (e.target.closest("a") && small()) toc.open = false; }); }

/* old and new links: #act-..., #eow-..., #g-..., part and thread keys */
var GROUP = {"g-computation":"computation","g-research":"research","g-clinical":"clinical","g-outreach":"teaching","g-teaching":"teaching","g-leadership":"leading","g-projects":"projects","g-publications":"pubs","g-education":"school"};
function go(smooth){
 var h = decodeURIComponent(location.hash.slice(1)); if (!h) return;
 var id = GROUP[h] || (h === "pub-employment" ? "act-employment-anxiety" : h);
 if (h === C){ scrollTo(0, 0); return; }
 if (h === "whole" || h === "game") id = "play";
 var t = document.getElementById(id);
 if (!t){ /* an entry id that lives inside a thread's list only */ var o = Object.keys(EL).filter(function(k){ return (EL[k].show || []).indexOf(h) > -1; })[0]; t = o && document.getElementById(o); }
 if (!t) return;
 for (var d = t.parentNode; d; d = d.parentNode) if (d.tagName === "DETAILS") d.open = true;
 t.scrollIntoView({behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto", block: "start"});
 t.classList.remove("hit"); void t.offsetWidth; t.classList.add("hit");
}
addEventListener("hashchange", function(){ go(true); });
if (location.hash) requestAnimationFrame(function(){ go(false); });

window.PORTFOLIO = {parts: PARTS, subs: SUBS, parent: PARENT};
})();
