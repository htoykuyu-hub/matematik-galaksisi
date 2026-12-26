/* Matematik Galaksisi Pi · bütün ana bölümlerde aynı menü. Ana sayfa ve alt sayfalar bu dosyayı kullanır. */
window.MENU=(function(){
 var oku=function(k){try{return localStorage.getItem(k)}catch(e){return null}},yaz=function(k,v){try{localStorage.setItem(k,v)}catch(e){}};
 var sinif=function(){var g=oku("mg-sinif");return /^[5-8]$/.test(g||"")?g:null};
 var sec=function(g){yaz("mg-sinif",g);yaz("mg-calis-g",g)};
 var hoca=function(){return oku("mat-rol")==="ogretmen"};
 /* anahtar, simge, ad, adres(sınıf, kök) */
 var L=[["ana","🏠","Ana sayfa",function(g,k){return k+"#ana"}],
  ["konular","📚","Konular",function(g,k){return k+(g?"#sinif-"+g:"#konular")}],
  ["calis","🪐","Kendi Başıma Çalış",function(g,k){return k+"etkinlikler/calis.html"+(g?"?g="+g:"")}],
  ["oyunlar","🎮","Oyun ve Uygulama",function(g,k){return k+"#oyunlar"}],
  ["yazili","✍️","Yazılıya Hazırlık",function(g,k){return k+"#yazili"}],
  ["ogretmen","🔑","Öğretmen",function(g,k){return k+"#ogretmen"+(g?"-"+g:"")}]];
 var html=function(cur,kok){var g=sinif();return L.filter(function(x){return x[0]!=="ogretmen"||hoca()}).map(function(x){return '<a data-menu href="'+x[3](g,kok)+'"'+(cur===x[0]?' aria-current="page"':"")+'><i aria-hidden="true">'+x[1]+"</i><span>"+x[2]+"</span></a>"}).join("")};
 var css=".nav{display:flex;gap:4px;margin-left:auto}.nav a{flex:none;text-decoration:none;font:700 15px/1.2 Nunito,system-ui,sans-serif;padding:8px 13px;border-radius:999px;color:#c9c6ea;min-height:44px;display:flex;gap:6px;align-items:center}.nav a i{font-style:normal;font-size:17px}.nav a:hover{color:#fff;background:rgba(255,255,255,.08)}.nav a[aria-current=page]{color:#1b1446;background:linear-gradient(135deg,#c4b5fd,#93c5fd)}"+
 "@media(max-width:1480px){.nav a{font-size:14px;padding:8px 10px}.nav a i{display:none}}"+
 "@media(max-width:1180px){.nav{width:100%;margin:0;gap:2px;padding:2px 0 6px}.nav a{flex:1 1 0;min-width:0;flex-direction:column;justify-content:flex-start;gap:2px;padding:6px 2px;border-radius:12px;font-size:clamp(11.5px,1.5vw,14px);line-height:1.15;text-align:center;min-height:56px}.nav a i{display:block;font-size:20px;line-height:1.1}}"+
 ".ustm{background:#141036;color:#fff}.ustm>div{max-width:1320px;margin:0 auto;padding:4px 20px;display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px}.ustm>div>a{color:#fff;text-decoration:none;font:800 18px/1.2 'Baloo 2',Nunito,sans-serif}@media(max-width:1180px){.ustm>div{padding:6px 8px 0}.ustm>div>a{padding-left:8px}}@media(max-width:380px){.nav a{font-size:10.5px}}@media print{.ustm{display:none!important}}";
 var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 var s=document.currentScript,b=s&&s.dataset.bolum;
 if(b&&window.top===window){var d=document.createElement("div");d.className="ustm";var kur=function(){d.innerHTML='<div><a data-menu href="../#ana">Matematik Galaksisi Pi</a><nav class="nav" aria-label="Bölümler">'+html(b,"../")+"</nav></div>"};
  var g=(s.dataset.sinif||new URLSearchParams(location.search).get("g")||"");if(/^[5-8]$/.test(g))sec(g);kur();document.body.insertBefore(d,document.body.firstChild);window.addEventListener("mg-sinif",kur)}
 return{html:html,sinif:sinif,sec:sec}
})();
