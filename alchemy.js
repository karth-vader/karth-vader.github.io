/* CV Alchemy: the small optional game at the bottom of portfolio.html.
   Reads ALCHEMY from alchemy-data.js. Every find links to the part or thread it opens on the page.
   Tap an element, then tap the CV or a part. Dragging works too. */
(function(){
var A = ALCHEMY, EL = A.elements, C = A.center, KEY = "cvAlchemy.found.v2";
var $ = function(s){ return document.querySelector(s); };
var bench = $("#gbench"), tray = $("#gtray"), msg = $("#msg");
if (!bench) return;
var pair = function(a, b){ return [a, b].sort().join("+"); };
var RECIPE = {}, PARTS = [], SUBS = {};
A.recipes.forEach(function(r){ RECIPE[pair(r[0], r[1])] = r[2]; if (r[0] === C || r[1] === C) PARTS.push(r[2]); });
A.recipes.forEach(function(r){ var p = PARTS.indexOf(r[0]) > -1 ? r[0] : PARTS.indexOf(r[1]) > -1 ? r[1] : null; if (p && r[0] !== C && r[1] !== C) (SUBS[p] = SUBS[p] || []).push(r[2]); });
if (A.order) PARTS.sort(function(x, y){ return A.order.indexOf(x) - A.order.indexOf(y); });
var TOTAL = A.recipes.length, NUM = {}; Object.keys(EL).forEach(function(k, i){ NUM[k] = i + 1; });
var found = {}, sel = null;
try { (JSON.parse(localStorage.getItem(KEY)) || []).forEach(function(id){ if (EL[id]) found[id] = 1; }); } catch(e){}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(Object.keys(found))); } catch(e){} }
function sym(id){ return EL[id].sym || EL[id].name.slice(0, 2); }

function tile(id, cls){
 var b = document.createElement("button"); b.type = "button"; b.dataset.id = id;
 b.className = "tile " + (cls || "") + (cls === "part" ? " t-" + (EL[id].tint || "n") : "");
 b.innerHTML = '<span class="z">' + NUM[id] + '</span><span class="v"></span><span class="sy">' + sym(id) + '</span><span class="nm">' + EL[id].name + "</span>";
 return b;
}
var cv = tile(C, "center"); cv.setAttribute("aria-label", "CV, the starting point"); bench.appendChild(cv);
var slots = {};
PARTS.forEach(function(p){ var s = document.createElement("span"); s.className = "slot"; s.setAttribute("aria-hidden", "true"); bench.appendChild(s); slots[p] = s; });
A.tools.forEach(function(id){ var t = tile(id, "tool"); t.setAttribute("aria-label", "Element: " + EL[id].name); tray.appendChild(t); });

function draw(){
 PARTS.forEach(function(p){
  var s = slots[p];
  if (!found[p]){ if (s.firstChild){ s.innerHTML = ""; } s.classList.remove("full"); return; }
  var t = s.firstChild; if (!t){ t = tile(p, "part"); s.appendChild(t); s.classList.add("full"); }
  var subs = SUBS[p] || [], got = subs.filter(function(x){ return found[x]; }).length;
  t.querySelector(".v").textContent = subs.length ? got + "/" + subs.length : "";
  t.setAttribute("aria-label", "Part: " + EL[p].name + (subs.length ? ", " + got + " of " + subs.length + " threads found" : ""));
 });
 var n = Object.keys(found).filter(function(k){ return k !== A.finale.result; }).length;
 [].forEach.call(document.querySelectorAll(".gcount"), function(c){ c.textContent = n ? n + " of " + TOTAL + " found" : TOTAL + " to find"; });
 [].forEach.call(document.querySelectorAll("#idx a[data-k]"), function(a){ a.classList.toggle("got", !!found[a.dataset.k]); });
}
function say(h){ msg.innerHTML = h; }
function shake(el){ if (!el) return; el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
function clearSel(){ if (sel) sel.classList.remove("sel"); sel = null; }

function combine(tool, target, el){
 var r = RECIPE[pair(tool, target)];
 if (!r){
  var hint = target === C ? "" : (SUBS[target] || []).filter(function(s){ return !found[s]; }).length ? " Something else might work on " + EL[target].name + "." : " " + EL[target].name + " has nothing left inside.";
  say("Nothing comes of " + EL[target].name + " and " + EL[tool].name + "." + hint); shake(el); return;
 }
 var fresh = !found[r]; found[r] = 1;
 var m = sym(target) + " + " + sym(tool) + " = " + sym(r) + ". " + (fresh ? "You found " : "You already have ") + "<b>" + EL[r].name + '</b>. <a href="#' + r + '">Read it on the page</a>';
 var fin = A.finale;
 if (fresh && !found[fin.result] && fin.after.every(function(x){ return found[x]; })){ found[fin.result] = 1; m += ". That is every part of my CV. Thanks for playing."; }
 save(); draw(); say(m);
 if (fresh && slots[r] && slots[r].firstChild) slots[r].firstChild.classList.add("pop");
}
function tap(el){
 var id = el.dataset.id;
 if (tray.contains(el)){
  if (sel === el){ clearSel(); say(""); return; }
  clearSel(); sel = el; el.classList.add("sel"); say("Now tap the CV, or one of your parts."); return;
 }
 if (sel){ var t = sel.dataset.id; clearSel(); combine(t, id, el); return; }
 say("Pick an element below first, then tap here.");
}

/* dragging */
var drag = null, skip = false;
tray.addEventListener("pointerdown", function(e){
 var el = e.target.closest(".tile"); if (!el || e.button > 0) return;
 var r = el.getBoundingClientRect();
 drag = {el: el, id: el.dataset.id, x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, on: false, ghost: null, over: null};
});
function targetAt(x, y){ var h = document.elementFromPoint(x, y), t = h && h.closest(".tile"); return t && bench.contains(t) ? t : null; }
document.addEventListener("pointermove", function(e){
 if (!drag) return;
 if (!drag.on){
  if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
  drag.on = true; clearSel(); drag.ghost = tile(drag.id, "ghost");
  drag.ghost.style.width = drag.el.offsetWidth + "px"; drag.ghost.style.height = drag.el.offsetHeight + "px";
  document.body.appendChild(drag.ghost); drag.el.classList.add("lift");
 }
 e.preventDefault();
 drag.ghost.style.left = (e.clientX - drag.dx) + "px"; drag.ghost.style.top = (e.clientY - drag.dy) + "px";
 var t = targetAt(e.clientX, e.clientY);
 if (drag.over !== t){ if (drag.over) drag.over.classList.remove("over"); drag.over = t; if (t) t.classList.add("over"); }
}, {passive: false});
function endDrag(e, cancel){
 if (!drag) return; var d = drag; drag = null; if (!d.on) return;
 skip = true; setTimeout(function(){ skip = false; }, 0);
 d.ghost.remove(); d.el.classList.remove("lift"); if (d.over) d.over.classList.remove("over");
 if (cancel) return;
 var t = targetAt(e.clientX, e.clientY);
 if (t) combine(d.id, t.dataset.id, t); else say("Drop it on the CV, or on one of your parts.");
}
document.addEventListener("pointerup", function(e){ endDrag(e, false); });
document.addEventListener("pointercancel", function(e){ endDrag(e, true); });
document.addEventListener("click", function(e){
 if (skip) return; var el = e.target.closest(".tile");
 if (el && (tray.contains(el) || bench.contains(el))) tap(el);
});
document.addEventListener("keydown", function(e){ if (e.key === "Escape") clearSel(); });

/* start over, with one chance to back out */
var reset = $("#resetBtn"), armed = null;
reset.addEventListener("click", function(){
 if (!armed){ reset.textContent = "Clear all finds?"; armed = setTimeout(function(){ reset.textContent = "Start over"; armed = null; }, 4000); return; }
 clearTimeout(armed); armed = null; reset.textContent = "Start over";
 found = {}; save(); clearSel(); draw(); say("Cleared. Drop any element onto the CV to start.");
});

/* open and close */
var btn = $("#playBtn"), body = $("#gbody"), PK = "cvAlchemy.play";
function setOpen(on, store){
 body.hidden = !on; btn.setAttribute("aria-expanded", on); btn.textContent = on ? "Put the game away" : "Open the game";
 if (store) try { localStorage.setItem(PK, on ? "1" : ""); } catch(e){}
}
btn.addEventListener("click", function(){ setOpen(body.hidden, true); });
var was = false; try { was = !!localStorage.getItem(PK); } catch(e){}
setOpen(was || location.hash === "#whole" || location.hash === "#game", false);

draw();
say(Object.keys(found).length ? "Your finds from last time are still here." : "Tap an element, then tap the CV. Or drag it there.");
})();
