/* Çalışma kâğıtlarında a) b) c) adımlarının arasına boşluk koyar */
(function(){
  var ST=/^\s*[a-hçğ]\)\s/, MID=/(\S)\s+([b-hçğ]\)\s)/, SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,BUTTON:1,svg:1,SVG:1};
  var st=document.createElement("style");st.textContent=".adim-ara{display:block;height:.8em}@media print{.adim-ara{height:.6em}}";document.head.appendChild(st);
  function sp(){var s=document.createElement("span");s.className="adim-ara";return s}
  function isSp(n){return n&&n.nodeType===1&&n.classList&&n.classList.contains("adim-ara")}
  function prevReal(n){var p=n.previousSibling;while(p&&p.nodeType===3&&!p.data.trim())p=p.previousSibling;return p}
  function fix(root){
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(t){for(var e=t.parentNode;e&&e!==root.parentNode;e=e.parentNode){if(SKIP[e.nodeName]||(e.isContentEditable))return 2}return 1}}),L=[],t;
    while(t=w.nextNode())L.push(t);
    L.forEach(function(t){
      /* metin ortasındaki " b) " → ayır (cevap anahtarları) */
      var m,guard=0;
      while((m=MID.exec(t.data))&&guard++<20){var i=m.index+m[1].length;var rest=t.splitText(i);rest.data=rest.data.replace(/^\s+/,"");t.parentNode.insertBefore(sp(),rest);t=rest}
      /* satır başındaki adım */
      if(ST.test(t.data)){var p=prevReal(t);if(!p||isSp(p))return;
        if(p.nodeName==="BR"){p.parentNode.replaceChild(sp(),p)}
        else if(p.nodeType===1||(p.nodeType===3&&p.data.trim()))t.parentNode.insertBefore(sp(),t)}
    });
  }
  var busy=false,tm=null;
  function run(){if(busy)return;busy=true;try{fix(document.body)}catch(e){}busy=false}
  function later(){clearTimeout(tm);tm=setTimeout(run,60)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
  new MutationObserver(function(){if(!busy)later()}).observe(document.documentElement,{childList:true,subtree:true});
})();
