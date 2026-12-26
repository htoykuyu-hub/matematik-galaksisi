/* Matematik Galaksisi Pi · kâğıt dizgisi: soruları bölmeden A4 sayfalara iki sütun hâlinde yerleştirir,
   en az sayfayı bulur, artan boşluğu yazma satırlarına dağıtır. Ekranda görünen ile çıktı aynıdır. */
(function(){
"use strict";
var css=`
@font-face{font-family:Nun;font-weight:400 700;src:url(lib/yazi/nunito-latin-600-normal.woff2) format("woff2")}
@font-face{font-family:Nun;font-weight:400 700;src:url(lib/yazi/nunito-latin-ext-600-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+1E00-1E9F,U+20A0-20C0}
@font-face{font-family:Nun;font-weight:800 900;src:url(lib/yazi/nunito-latin-800-normal.woff2) format("woff2")}
@font-face{font-family:Nun;font-weight:800 900;src:url(lib/yazi/nunito-latin-ext-800-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+1E00-1E9F,U+20A0-20C0}
@font-face{font-family:Bal;font-weight:700 900;src:url(lib/yazi/baloo-2-latin-800-normal.woff2) format("woff2")}
@font-face{font-family:Bal;font-weight:700 900;src:url(lib/yazi/baloo-2-latin-ext-800-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+1E00-1E9F,U+20A0-20C0}
.dz{display:grid;gap:22px;justify-items:center}
.dz-s{width:210mm;height:297mm;background:#fff;color:#1f1c3a;position:relative;padding:9mm 9mm 8mm;overflow:hidden;box-shadow:0 8px 30px rgba(60,50,120,.18);border-radius:4px;font-family:Nun,Nunito,sans-serif;font-weight:500;zoom:var(--dz,1)}
.dz-ol{position:absolute;left:-9999px;top:0;visibility:hidden;font-family:Nun,Nunito,sans-serif;font-weight:500;color:#1f1c3a}
.dz-b{display:flex;align-items:flex-end;gap:5mm;border-bottom:.7mm solid #6d4fd0;padding-bottom:2mm;margin-bottom:3mm}
.dz-b .o{flex:none;width:11mm;height:11mm}
.dz-b h2{font:800 14.5pt/1.1 Bal,sans-serif;margin:0;color:#4b33a8}
.dz-b p{margin:.6mm 0 0;font-size:8pt;line-height:1.25;color:#5b577a}
.dz-b .ad{margin-left:auto;font-size:8.6pt;line-height:2.05;white-space:nowrap;color:#3b3860;text-align:right}
.dz-b.k{padding-bottom:1mm;margin-bottom:2.5mm;font-size:8pt;font-weight:800;color:#4b33a8;justify-content:space-between;border-bottom-width:.4mm}
.dz-d{display:inline-flex;gap:1mm;vertical-align:middle;margin-right:1.5mm}.dz-d i{width:2.4mm;height:2.4mm;border-radius:50%;border:.35mm solid #6d4fd0}.dz-d i.on{background:#6d4fd0}
.dz-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:7mm;position:relative}
.dz-g.t{grid-template-columns:1fr}
.dz-g:not(.t)::before{content:"";position:absolute;left:50%;top:0;bottom:0;border-left:.25mm dashed #c9c3e6}
.dz-a{position:absolute;left:9mm;right:9mm;bottom:4.2mm;display:flex;justify-content:space-between;font-size:7.4pt;color:#77739a}
.dz .q,.dz-ol .q{position:relative;border:0;border-radius:0;padding:0;margin:0 0 3.6mm;cursor:auto;font-size:1em;line-height:1.36;box-shadow:none;display:flow-root}
.dz .q .n,.dz-ol .q .n{display:inline-block;min-width:1.75em;text-align:center;background:#6d4fd0;color:#fff;border-radius:.45em .45em .45em 0;font:800 1em/1.6 Bal,sans-serif;margin-right:.45em;padding:0 .3em}
.dz .q h3,.dz-ol .q h3{display:inline;font:800 1.06em/1.3 Bal,sans-serif;color:#4b33a8;margin:0}
.dz .qb,.dz-ol .qb{margin-top:.25em;overflow:visible!important}
.dz .fig,.dz-ol .fig{display:flex;justify-content:center;flex-wrap:wrap;gap:3mm;margin:1.4mm 0}
.dz svg,.dz-ol svg{max-width:100%;height:auto}
.dz figure,.dz-ol figure{margin:0;text-align:center;font-size:.9em}
.dz table,.dz-ol table{border-collapse:collapse;width:100%;font-size:.93em;margin:1.2mm 0}
.dz table th,.dz table td,.dz-ol table th,.dz-ol table td{border:.25mm solid #aaa4cc;padding:.22em .35em;text-align:center;height:1.75em;min-width:0}
.dz table th,.dz-ol table th{background:#efeafc;font-weight:800}
.dz table.uz td,.dz-ol table.uz td,.dz table.uz th,.dz-ol table.uz th{height:1.25em;padding:0 .3em;line-height:1.2}
.dz table.tb,.dz-ol table.tb{font-size:.78em}
.dz .kp,.dz-ol .kp{margin:.32em 0 0;line-height:1.36;padding-left:1.35em;text-indent:-1.35em}.dz .kp>*,.dz-ol .kp>*{text-indent:0}
.dz .kp .kl,.dz-ol .kp .kl{color:#6d4fd0;font-weight:800;display:inline-block;width:1.35em;margin:0}
.dz .dots,.dz-ol .dots,.dz .kd .dots,.dz-ol .kd .dots{height:var(--dh,1.55em);border-bottom:.3mm dotted #7d7a99;margin:0 0 .25em 1.35em}
.dz b,.dz-ol b{font-weight:800}
.dz .ib.tam,.dz-ol .ib.tam{display:block;margin:0 0 .15em;height:1.45em}
.dz .ib,.dz-ol .ib{min-width:6.5em;border-bottom:.3mm dotted #7d7a99;text-indent:0}
.dz .pa,.dz .ans,.dz-ol .pa,.dz-ol .ans{display:none;font-size:.95em;line-height:1.3;color:#0b6b3c;background:none;border:0;border-left:.7mm solid #2ea36a;border-radius:0;margin:.15em 0 .25em 1.35em;padding:0 0 0 .6em}
.dz .ans,.dz-ol .ans{margin-left:0}
.dz .cv .pa,.dz-ol .cv .pa,.dz .cv:not(.kd-split) .ans,.dz-ol .cv:not(.kd-split) .ans{display:block}
.dz .cv .dots,.dz .cv .ib,.dz-ol .cv .dots,.dz-ol .cv .ib,.dz .cv .kd-lines,.dz-ol .cv .kd-lines{display:none!important}
.dz .cv table td:empty,.dz-ol .cv table td:empty{height:1.5em}
.dz .opts,.dz-ol .opts{display:grid;grid-template-columns:repeat(2,1fr);gap:3.5mm 4mm;margin:2mm 0}
.dz .opts div,.dz-ol .opts div{border:0;padding:0}
.dz .grid2,.dz-ol .grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.4mm 3mm;margin:1mm 0 0}.dz .grid1,.dz-ol .grid1{margin:1mm 0 0}
.dz .grid3,.dz .grid4,.dz-ol .grid3,.dz-ol .grid4{display:grid;grid-template-columns:repeat(auto-fit,minmax(38mm,1fr));gap:1mm 3mm;margin:1mm 0}
.dz .adim-ara,.dz-ol .adim-ara{height:.3em!important}
.dz .go,.dz-ol .go{display:none}
.dz-akis{max-width:760px;margin:0 auto;display:grid;gap:16px}
.dz-akis .q{background:#fff;border:1px solid var(--line,#e3e0f3);border-radius:16px;padding:16px;font-size:1rem;line-height:1.6}
.dz-akis .q .n{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:10px 10px 10px 2px;background:#6d4fd0;color:#fff;font-weight:800;margin-right:8px}
.dz-akis .q h3{display:inline;font:800 1.1em Bal,"Baloo 2",sans-serif;color:#4b33a8}
.dz-akis .fig{display:flex;justify-content:center;margin:12px 0}.dz-akis .fig svg{width:auto;min-width:min(100%,260px);max-width:100%;height:auto}
.dz-akis table{border-collapse:collapse;width:100%;margin:10px 0}.dz-akis th,.dz-akis td{border:1.5px solid #cbc5e6;padding:.4em;text-align:center}.dz-akis th{background:#f1ecfb}
.dz-akis .kp{margin-top:14px}.dz-akis .ans{display:none}
.rt{white-space:nowrap}.rt>span{border-top:1.6px solid currentColor;padding:0 .12em;margin-left:1px}
.fr{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.08;margin:0 .1em;font-weight:700;font-size:.92em;text-indent:0}.fr>span:first-child{border-bottom:1.4px solid currentColor;padding:0 .18em}.fr>span:last-child{padding:0 .18em}
.ov{text-decoration:overline}
.dz.sik .q,.dz-ol.sik .q{margin-bottom:2mm;line-height:1.3}.dz.sik .kp,.dz-ol.sik .kp{margin-top:.18em;line-height:1.3}.dz.sik .fig,.dz-ol.sik .fig{margin:.7mm 0}.dz.sik .qb,.dz-ol.sik .qb{margin-top:.1em}
@media print{@page{size:A4;margin:0}
 html,body{background:#fff!important;margin:0!important;padding:0!important}
 body.dz-var>*:not(.dz-tut){display:none!important}
 .dz-tut{padding:0!important;margin:0!important;max-width:none!important;border:0!important;background:none!important;box-shadow:none!important}
 .dz-tut>*:not(.dz-tut):not(.dz){display:none!important}
 .dz{display:block!important;margin:0!important}.dz-s{zoom:1!important;box-shadow:none;border-radius:0;break-after:page;break-inside:avoid;margin:0;height:296.6mm}.dz-s:last-child{break-after:auto}
 .dz-alet{display:none!important}.dz .q.sec{outline:0!important}
 .dz .cv.kd-split .pa,.dz .cv:not(.kd-split) .ans{display:block!important}.dz .cv.kd-split>.ans,.dz .q:not(.cv) .ans,.dz .q:not(.cv) .pa{display:none!important}
 *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var MM=96/25.4;
var ORB='<svg class="o" viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#6d4fd0"/><ellipse cx="20" cy="20" rx="19" ry="6.5" fill="none" stroke="#f2b84b" stroke-width="2.4" transform="rotate(-24 20 20)"/><text x="20" y="25.5" text-anchor="middle" font-family="Nun,serif" font-weight="800" font-size="16" fill="#fff">π</text></svg>';
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function dup(q){if(/…$/.test(q.t))return true;var t=q.t.replace(/…$/,"").trim(),b=q.b.replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();return t.length>8&&b.indexOf(t)===0}
function soru(o,i,cv){
  var q=o.q,e=document.createElement("div");e.className="q"+(cv?" cv":"");e.dataset.i=i;
  e.innerHTML='<span class="n">'+(i+1)+"</span><h3>"+(dup(q)?"":q.t)+'</h3><div class="qb">'+q.b+'</div><div class="ans"><b>Cevap:</b> '+q.a+"</div>";
  window.KAGIT_FIX(e);
  e.querySelectorAll(".adim-ara+.adim-ara").forEach(function(x){x.remove()});
  e.querySelectorAll("table").forEach(function(t){if(t.rows.length>12)t.classList.add("uz")});
  var ds=e.querySelectorAll(".dots");
  if(o.bos===-1)ds.forEach(function(d){d.remove()});
  else if(o.bos>0)ds.forEach(function(d){for(var k=0;k<o.bos;k++)d.parentNode.insertBefore(d.cloneNode(false),d.nextSibling)});
  if(o.sek&&o.sek!==1)e.querySelectorAll("svg").forEach(function(s){var w=parseFloat(s.getAttribute("width"))||(s.viewBox.baseVal&&s.viewBox.baseVal.width)||200;s.setAttribute("width",Math.round(w*o.sek));s.removeAttribute("height");s.style.width="";});
  return e}
function bas(D,ilk){
  if(!ilk)return'<div class="dz-b k"><span>'+esc(D.baslik)+"</span><span>"+esc(D.sag||"")+"</span></div>";
  var dz=D.duzey?'<span class="dz-d">'+[1,2,3].map(function(n){return"<i"+(n<=D.duzey?' class="on"':"")+"></i>"}).join("")+"</span>":"";
  return'<div class="dz-b">'+ORB+"<div><h2>"+esc(D.baslik)+"</h2><p>"+dz+esc(D.alt||"")+'</p></div><div class="ad">'+(D.cevap?"<b>CEVAP ANAHTARI</b>":"Ad Soyad: ..................................<br>Sınıf / No: ............... / ...............")+"</div></div>"}
function boy(e){return e.getBoundingClientRect().height}
/* D: {baslik,alt,sag,duzey,sorular:[{q,bos,sek,kir}],cevap,sutun,punto,yay} */
function diz(kok,D){
  var S=D.sutun===1?1:2,W=(192-(S===2?7:0))/S*MM,ol=document.createElement("div");ol.className="dz-ol dz-x";document.body.appendChild(ol);
  ol.innerHTML='<div style="width:'+192*MM+'px">'+bas(D,true)+"</div>";var h1=boy(ol.firstChild)+3*MM;
  ol.innerHTML='<div style="width:'+192*MM+'px">'+bas(D,false)+"</div>";var h2=boy(ol.firstChild)+2.5*MM;
  var TOP=(297-9-8-3.5)*MM,ara=3.6*MM;
  ol.style.width=(W-1.5)+"px";ol.innerHTML="";
  var E=D.sorular.map(function(o,i){var e=soru(o,i,D.cevap);ol.appendChild(e);return e});
  function dene(pt,sik){
    ara=(sik?2:3.6)*MM;ol.classList.toggle("sik",!!sik);
    ol.style.fontSize=pt+"pt";
    var ib=[].slice.call(ol.querySelectorAll(".kp>.ib"));ib.forEach(function(x){x.classList.remove("tam")});
    var tam=ib.filter(function(x){return x.offsetWidth&&x.getBoundingClientRect().left-x.parentNode.getBoundingClientRect().left<pt*3});tam.forEach(function(x){x.classList.add("tam")});
    var H=E.map(function(e){return boy(e)}),P=[],i=0;
    while(i<E.length){
      var cap=TOP-(P.length?h2:h1),cols=[],yer=i;
      for(var c=0;c<S&&yer<E.length;c++){var L=[],t=0;
        while(yer<E.length&&(!L.length||(t+ara+H[yer]<=cap&&!D.sorular[yer].kir))){t+=(L.length?ara:0)+H[yer];L.push(yer);yer++}
        cols.push(L)}
      P.push({c:cols,cap:cap});i=yer}
    /* son sayfayı dengele */
    var l=P[P.length-1];
    if(S===2&&l&&!l.c.some(function(L){return L.some(function(k){return D.sorular[k].kir})})){
      var A=[].concat.apply([],l.c),bk=1,bm=1e9;
      for(var k=1;k<=A.length;k++){var f=function(R){return R.reduce(function(s,x){return s+H[x]+ara},-ara)},m=Math.max(f(A.slice(0,k)),k<A.length?f(A.slice(k)):0);if(m<bm-1){bm=m;bk=k}}
      if(bm<=l.cap||A.length<2)l.c=[A.slice(0,bk),A.slice(bk)]}
    return{P:P,H:H,pt:pt,sik:!!sik,tas:P.some(function(p){return p.c.some(function(L){return L.reduce(function(s,x){return s+H[x]+ara},-ara)>p.cap+2})})}}
  var R=null;
  if(D.punto)R=dene(D.punto);
  else[[10.8],[10.4],[10],[10,1],[9.6],[9.6,1],[9.2],[9.2,1]].forEach(function(p){var r=dene(p[0],p[1]);if(!R||r.P.length<R.P.length||(R.tas&&!r.tas))R=r});
  if(D.punto&&!D.gevsek){var r2=dene(D.punto,1);if(r2.P.length<R.P.length)R=r2}
  R=dene(R.pt,R.sik);
  kok.className="dz"+(R.sik?" sik":"");kok.innerHTML="";kok.style.setProperty("--pt",R.pt+"pt");
  R.P.forEach(function(p,n){
    var s=document.createElement("div");s.className="dz-s";
    s.innerHTML=bas(D,!n)+'<div class="dz-g'+(S===1?" t":"")+'" style="font-size:'+R.pt+"pt;height:"+p.cap+'px"></div><div class="dz-a"><span>Matematik Galaksisi Pi</span><span>'+(n+1)+" / "+R.P.length+"</span></div>";
    var g=s.querySelector(".dz-g");
    for(var c=0;c<S;c++){var d=document.createElement("div"),L=p.c[c]||[],top=0;
      L.forEach(function(x){top+=R.H[x]+ara;d.appendChild(E[x])});
      if(!D.cevap&&D.yay!==false){var ln=d.querySelectorAll(".dots").length,kal=p.cap-top+ara-4;
        if(ln&&kal>4){var ek=Math.min(kal/ln,8*MM);d.style.setProperty("--dh","calc(1.55em + "+ek.toFixed(1)+"px)");kal-=ek*ln}
        if(kal>8&&L.length>1){var g2=Math.min(kal/(L.length-1),14*MM);d.style.setProperty("--ga",g2.toFixed(1)+"px");L.slice(0,-1).forEach(function(x){E[x].style.marginBottom="calc("+(R.sik?2:3.6)+"mm + "+g2.toFixed(1)+"px)"})}}
      g.appendChild(d)}
    kok.appendChild(s)});
  ol.remove();olcek(kok);
  return{sayfa:R.P.length,punto:R.pt,tas:R.tas}}
function olcek(kok){var w=kok.parentNode.clientWidth;kok.style.setProperty("--dz",Math.min(1.05,Math.max(.3,w/(210*MM))).toFixed(4))}
function akis(kok,D){kok.className="dz-akis";kok.innerHTML="";D.sorular.forEach(function(o,i){var e=soru(o,i,false);kok.appendChild(e)})}
addEventListener("resize",function(){document.querySelectorAll(".dz").forEach(olcek)});
var hazir=Promise.all(["500 12px Nun","800 12px Nun","800 12px Bal"].map(function(f){return document.fonts.load(f,"aığş²").catch(function(){})}));
function kimlik(q){var s=q.k+"|"+q.t+"|"+q.b,h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)}
window.DIZGI={diz:diz,akis:akis,hazir:hazir,kimlik:kimlik,esc:esc,olcek:olcek};
})();
