/* Matematik Galaksisi Pi · aynı sekmede gezinme ve geri dönüş */
(function(){
  var s=document.currentScript,ROOT=new URL("../",s.src).href;
  var site=ROOT.replace(/\/$/,"");
  function cameFromSite(){try{return document.referrer&&document.referrer.indexOf(site)===0&&history.length>1}catch(e){return false}}
  function isRoot(a){try{var u=new URL(a.getAttribute("href"),location.href);if(u.origin!==location.origin)return false;var p=(u.origin+u.pathname).replace(/index\.html$/,"");return p===ROOT}catch(e){return false}}
  function isSite(u){return u.origin===location.origin&&(u.origin+u.pathname).indexOf(ROOT)===0}
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.hasAttribute("data-menu")||e.ctrlKey||e.metaKey||e.shiftKey)return;
    var u;try{u=new URL(a.getAttribute("href"),location.href)}catch(x){return}
    if(a.target==="_blank"&&isSite(u)&&!/\.(docx?|xlsx?|zip|pptx?)$/i.test(u.pathname))a.removeAttribute("target");
    if(isRoot(a)&&cameFromSite()){e.preventDefault();history.back()}
  },true);
  function addBtn(){
    if(window.top!==window||document.getElementById("pi-geri"))return;
    var hasBack=[].some.call(document.querySelectorAll("a[href]"),isRoot);
    if(hasBack&&!cameFromSite())return;
    if(hasBack)return; /* sayfanın kendi geri bağlantısı yeterli, tıklanınca geçmişe döner */
    var b=document.createElement("button");b.id="pi-geri";b.type="button";b.textContent="← Geri";b.title="Geldiğin sayfaya dön";
    b.style.cssText="position:fixed;left:10px;bottom:10px;z-index:2147483000;font:700 14px/1 system-ui,sans-serif;padding:9px 13px;border-radius:999px;border:2px solid #fff;background:rgba(17,24,39,.85);color:#fff;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)";
    b.onclick=function(){if(cameFromSite())history.back();else location.href=ROOT};
    document.body.appendChild(b);
    var st=document.createElement("style");st.textContent="@media print{#pi-geri{display:none!important}}";document.head.appendChild(st);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(addBtn,300)});else setTimeout(addBtn,300);
})();
