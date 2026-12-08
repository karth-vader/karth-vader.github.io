/* Image rails (scrolling strips with click-to-enlarge). Files that do not exist yet are skipped,
   so adding a file to the folder is all it takes to show it. */
var RAILS={
  employment:{dir:"portfolio/employment/",files:["page-1.jpg","page-2.jpg","page-3.jpg","page-4.jpg","page-5.jpg","page-6.jpg","page-7.jpg"],alt:"Employment and anxiety study draft, page "},
  pamphlet:{dir:"portfolio/street-medicine/",files:["page-01.jpg","page-02.jpg","page-03.jpg","page-04.jpg","page-05.jpg","page-06.jpg","page-07.jpg","page-08.jpg","page-09.jpg","page-10.jpg","page-11.jpg","page-12.jpg","page-13.jpg","page-14.jpg","page-15.jpg","page-16.jpg","page-17.jpg","page-18.jpg","page-19.jpg","page-20.jpg","page-21.jpg","page-22.jpg","page-23.jpg","page-24.jpg","page-25.jpg","page-26.jpg","page-27.jpg","page-28.jpg","page-29.jpg"],alt:"University District Resource Guide, page "},
  ignited:{dir:"portfolio/ignited/",files:["page-01.jpg","page-02.jpg","page-03.jpg","page-04.jpg"],alt:"Ignited Education 2025 program schedule, "},
  radio:{dir:"portfolio/radio-script/",files:["page-01.jpg","page-02.jpg","page-03.jpg","page-04.jpg"],alt:"Radio script outline, page "},
  posters:{dir:"portfolio/posters/",files:["poster-01.jpg","poster-02.jpg","poster-03.jpg","poster-04.jpg","poster-05.jpg","poster-06.jpg","poster-07.jpg","poster-08.jpg","poster-09.jpg","poster-10.jpg","poster-11.jpg","poster-12.jpg","poster-13.jpg"],alt:"Decatur Career Center poster "}
};
(function(){
  var AR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M';
  var L=document.createElement("div");L.className="lb";L.hidden=true;L.setAttribute("role","dialog");L.setAttribute("aria-label","Image viewer");
  L.innerHTML='<button class="x" type="button" aria-label="Close">&times;</button><button class="nav prev" type="button" aria-label="Previous">'+AR+'15 5l-7 7 7 7"/></svg></button><img alt=""><button class="nav next" type="button" aria-label="Next">'+AR+'9 5l7 7-7 7"/></svg></button><div class="n"></div>';
  document.body.appendChild(L);
  var li=L.querySelector("img"),ln=L.querySelector(".n"),cur=[],ci=0;
  function show(k){ci=(k+cur.length)%cur.length;li.src=cur[ci].src;li.alt=cur[ci].alt;ln.textContent=(ci+1)+" of "+cur.length;}
  function open(list,k){cur=list;L.hidden=false;show(k);L.querySelector(".x").focus();}
  function close(){L.hidden=true;li.removeAttribute("src");}
  L.querySelector(".x").onclick=close;L.querySelector(".prev").onclick=function(){show(ci-1);};L.querySelector(".next").onclick=function(){show(ci+1);};
  L.addEventListener("click",function(e){if(e.target===L)close();});
  document.addEventListener("keydown",function(e){if(L.hidden)return;if(e.key==="Escape")close();else if(e.key==="ArrowLeft")show(ci-1);else if(e.key==="ArrowRight")show(ci+1);});
  /* initRails(scope) wires up any rails inside scope; pages that render content later call it again. */
  window.initRails=function(scope){(scope||document).querySelectorAll(".rail[data-rail]:not([data-on])").forEach(function(root){
    root.setAttribute("data-on","1");
    var cfg=RAILS[root.getAttribute("data-rail")];if(!cfg)return;
    var found=[],pending=cfg.files.length;
    cfg.files.forEach(function(f,k){
      fetch(cfg.dir+f,{method:"HEAD"}).then(function(r){if(r.ok)found[k]={src:cfg.dir+f,thumb:cfg.dir+"t/"+f,alt:cfg.alt+parseInt(f.match(/\d+/)[0],10)};done();}).catch(done);
    });
    function done(){if(--pending)return;var list=found.filter(Boolean);if(list.length)build(list);}
    function build(list){
      root.innerHTML='<button class="nav prev" type="button" aria-label="Scroll back">'+AR+'15 5l-7 7 7 7"/></svg></button><div class="track" tabindex="0"></div><button class="nav next" type="button" aria-label="Scroll forward">'+AR+'9 5l7 7-7 7"/></svg></button><div class="cap"></div>';
      root.querySelector(".cap").textContent=root.getAttribute("data-cap")||"";
      var tr=root.querySelector(".track"),pv=root.querySelector(".prev"),nx=root.querySelector(".next");
      list.forEach(function(p,k){var b=document.createElement("button");b.type="button";b.className="slide";b.setAttribute("aria-label","Enlarge: "+p.alt);b.innerHTML='<img loading="lazy">';b.firstChild.src=p.thumb;b.firstChild.alt=p.alt;b.onclick=function(){open(list,k);};tr.appendChild(b);});
      function step(){var s=tr.querySelector(".slide");return s?s.offsetWidth+12:200;}
      function upd(){pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4;}
      pv.onclick=function(){tr.scrollBy({left:-step()*2});};nx.onclick=function(){tr.scrollBy({left:step()*2});};
      tr.addEventListener("scroll",upd,{passive:true});window.addEventListener("resize",upd);
      root.hidden=false;upd();
      var fb=root.parentNode.querySelector('[data-fallback="'+root.getAttribute("data-rail")+'"]');if(fb)fb.hidden=true;
    }
  });};
  initRails(document);
})();
