/* Matematik Galaksisi Pi · öğretmen sayfalarının kapısı: ana sayfadaki öğretmen girişiyle aynı kod, tarayıcı hatırlar */
(function(){
"use strict";
var KOD="pi2026",H=document.documentElement;
function acik(){try{return localStorage.getItem("mat-ogretmen")==="1"}catch(e){return false}}
if(acik())return;
var st=document.createElement("style");
st.textContent="html.og-kapali,html.og-kapali body{overflow:hidden!important}html.og-kapali body>*:not(#og-kapi){visibility:hidden!important}#og-kapi{position:fixed;inset:0;z-index:2147483600;display:grid;place-items:center;padding:20px;background:#1e1844;color:#fff;font:500 17px/1.5 Nunito,system-ui,sans-serif}#og-kapi form{width:min(420px,100%);text-align:center}#og-kapi h2{font:800 1.6em/1.25 'Baloo 2',Nunito,system-ui,sans-serif;margin:0 0 8px;color:#fff}#og-kapi p{margin:0 0 18px}#og-kapi input{width:100%;box-sizing:border-box;font:700 1.1em/1.3 inherit;font-size:1.1em;padding:.7em .9em;border-radius:12px;border:2px solid #b7a8ec;text-align:center;color:#27234a;background:#fff}#og-kapi button,#og-kapi a{display:block;width:100%;box-sizing:border-box;margin-top:12px;padding:.75em 1em;border-radius:12px;font-weight:800;font-size:1em;font-family:inherit;text-decoration:none;cursor:pointer}#og-kapi button{border:0;background:#f2b84b;color:#27234a}#og-kapi a{border:2px solid rgba(255,255,255,.5);color:#fff}#og-kapi .e{min-height:1.5em;margin:10px 0 0;color:#ffd6a0;font-weight:700}@media print{html.og-kapali body{display:none!important}}";
(document.head||H).appendChild(st);H.classList.add("og-kapali");
function kur(){
 var d=document.createElement("div");d.id="og-kapi";
 d.innerHTML='<form><h2>Bu sayfa öğretmenler için</h2><p>Devam etmek için öğretmen kodunu yazın.</p><input type="password" aria-label="Öğretmen kodu" autocomplete="off"><button>Giriş</button><a href="'+(/\/etkinlikler\//.test(location.pathname)?"calis.html":"etkinlikler/calis.html")+'">Öğrenciyim: Kendi Başıma Çalış</a><p class="e" role="alert"></p></form>';
 document.body.appendChild(d);var i=d.querySelector("input");i.focus();
 d.querySelector("form").onsubmit=function(e){e.preventDefault();
  if(i.value.trim().toLowerCase()===KOD){try{localStorage.setItem("mat-ogretmen","1");localStorage.setItem("mat-rol","ogretmen")}catch(x){}d.remove();H.classList.remove("og-kapali");dispatchEvent(new Event("resize"))}
  else{d.querySelector(".e").textContent="Kod hatalı. Yeniden deneyin.";i.select()}}}
document.body?kur():document.addEventListener("DOMContentLoaded",kur);
})();
