/* Matematik Galaksisi Pi · "Ekrana sığdır": oyun ve uygulamaları akıllı tahtada kaydırmadan gösterir.
   Sayfanın tamamı ekrana sığacak kadar küçültülür (en az %55). Telefonlarda küçültme yapılmaz, sayfa kaydırılır. Düğmeyle açılıp kapatılır; tarayıcı tercihi hatırlar. */
(function(){
  var KEY="mat-sigdir",MIN=0.55,root=document.documentElement,btn,busy=false,last=0;
  function on(){try{return localStorage.getItem(KEY)!=="0"}catch(e){return true}}
  function set(v){try{localStorage.setItem(KEY,v?"1":"0")}catch(e){}}
  function phone(){var a=Math.min(screen.width||innerWidth,screen.height||innerHeight);return a<600||innerWidth<600}
  function fit(){
    if(busy)return;busy=true;
    root.style.zoom="";
    if(btn)btn.style.display=phone()?"none":"";
    if(on()&&!phone()){
      var H=innerHeight,W=innerWidth,hh=0,ww=0;
      var ok=function(z){root.style.zoom=z>=1?"":z;hh=Math.max(root.scrollHeight,document.body?document.body.scrollHeight:0);ww=Math.max(root.scrollWidth,document.body?document.body.scrollWidth:0);return hh*z<=H*1.008&&ww*z<=W+1};
      if(ok(1))last=1;else{
        var z=Math.max(MIN,Math.min(1,H/hh,W/ww));
        while(z<0.97&&ok(z+0.03))z+=0.03;
        z=Math.floor(z*100)/100;root.style.zoom=z;last=z;
      }
    }
    if(btn)btn.textContent=on()?"⤢ Sığdırma: açık":"⤢ Ekrana sığdır";
    if(btn)btn.title=on()?"Sayfa ekrana sığacak kadar küçültüldü. Normal boyuta dönmek için dokun.":"Sayfanın tamamını kaydırmadan görmek için dokun.";
    busy=false;
  }
  var t;function later(){clearTimeout(t);t=setTimeout(fit,250)}
  function init(){
    btn=document.createElement("button");
    btn.type="button";
    btn.style.cssText="position:fixed;right:10px;bottom:10px;z-index:2147483000;background:rgba(39,35,74,.82);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:6px 12px;font:700 12px system-ui,sans-serif;cursor:pointer;opacity:.8";
    btn.onclick=function(e){e.stopPropagation();set(!on());fit()};
    btn.addEventListener("keydown",function(e){e.stopPropagation()});
    document.body.appendChild(btn);
    fit();
    addEventListener("resize",later);
    addEventListener("load",later);
    try{new MutationObserver(function(m){for(var i=0;i<m.length;i++){if(m[i].target!==btn&&!btn.contains(m[i].target)){later();return}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden","style"]})}catch(e){}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
