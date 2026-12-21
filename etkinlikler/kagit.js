/* Çalışma kâğıdı düzeni: a) b) c) maddelerini ayırır, her maddenin altına tek satır yazma yeri koyar,
   kısa maddelere yanına boşluk koyar, cevapları maddelerin altına yerleştirir, sayı dizilerini aralıklı yazar. */
(function(){
var css=".kp{margin:.55em 0 0;line-height:1.6}.kp .kl{color:#7c5cd6;margin-right:.25em}"+
".kd .dots{border-bottom:1.5px dotted #8a93a3;height:1.9em;margin:0 0 .2em 1.6em}"+
".ib{display:inline-block;min-width:10em;border-bottom:1.5px dotted #8a93a3;margin-left:.5em;height:1.1em;vertical-align:baseline}"+
".pa{display:none;margin:.25em 0 .3em 1.6em;background:#e8f7ee;border-left:4px solid #16a34a;border-radius:6px;padding:.2em .6em;font-size:.93em}"+
".show .kd-split .pa{display:block}.show .kd-split>.ans{display:none}"+
".show .kd .dots,.show .kd .ib,.show .kd-lines{display:none}"+
".vd{display:inline-block;min-width:1.6em;text-align:center;padding:0 .3em;margin:.12em .18em;border:1px solid #cbd5e1;border-radius:5px;background:#f8fafc;font-variant-numeric:tabular-nums}"+
"sup.u{font-size:.68em;line-height:0;vertical-align:.55em}table.t td:empty,table td:empty{height:2.3em;min-width:3.2em}"+
"@media print{.kd .pa{display:none!important}.pkey .kd-split .pa{display:block!important}.pkey .kd-split>.ans{display:none!important}.pkey .kd .dots,.pkey .kd .ib,.pkey .kd-lines{display:none!important}.vd{border-color:#999;background:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var LBL="a-zçğış";
var SPL=new RegExp("(?:<br>\\s*|<span class=\"adim-ara\"></span>\\s*|(?<=</div>|</table>|</figure>|</svg>|</p>)\\s*)(?=["+LBL+"]\\)\\s)");
var PL=new RegExp("^\\s*(["+LBL+"])\\)\\s*");
var ACT=/\?|n[ıiuü]z(?![a-zçğıöşü])/i;
var NUM="−?-?\\d+(?:,\\d+)?";
var LIST=new RegExp("(?:"+NUM+"(?:, |; | - )){4,}"+NUM,"g");
var SUPM={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"−","⁺":"+","ⁿ":"n","ˣ":"x"};
function sups(s){return s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣ]+/g,function(m){return '<sup class="u">'+m.split("").map(function(c){return SUPM[c]}).join("")+"</sup>"})}
function chips(h){
  return h.split(/(<[^>]+>)/).map(function(s){
    if(!s||s.charAt(0)==="<")return s;
    return sups(s).replace(LIST,function(m){return m.split(/, |; | - /).map(function(x){return '<span class="vd">'+x+"</span>"}).join("")});
  }).join("");
}
function txt(h){var d=document.createElement("div");d.innerHTML=h;return d.textContent.trim()}
function fix(q){
  if(q.dataset.kd)return;q.dataset.kd=1;
  var qb=q.querySelector(".qb");if(!qb)return;
  var box=(qb.children.length===1&&qb.firstElementChild.tagName==="DIV"&&!qb.firstElementChild.className)?qb.firstElementChild:qb;
  var h=box.innerHTML;
  if(/grid2/.test(h)){box.innerHTML=chips(h);return}
  var trail=(h.match(/(\s*<div class="dots"><\/div>)+\s*$/)||[""])[0];
  var core=h.slice(0,h.length-trail.length);
  var seg=core.split(SPL);
  if(seg.length<2&&!PL.test(seg[0])){box.innerHTML=chips(h);return}
  var lead=PL.test(seg[0])?"":seg.shift();
  var ans=q.querySelector(".ans"),map={},ok=false;
  if(ans){
    var ah=ans.innerHTML.replace(/^\s*<b>Cevap:<\/b>\s*/,"");
    var ap=ah.split(new RegExp("(?:^|\\s)(?=["+LBL+"]\\)\\s)"));
    ap.forEach(function(p){var m=p.match(PL);if(m)map[m[1]]=p.replace(PL,"")});
  }
  var out=chips(lead),labels=[];
  seg.forEach(function(p){
    var m=p.match(PL);if(!m){out+=chips(p);return}
    var L=m[1],body=p.replace(PL,""),t=txt(body);labels.push(L);
    var shortItem=t.length<75&&!ACT.test(t)&&!/<table|<svg|<figure/.test(body);
    out+='<div class="kp"><b class="kl">'+L+')</b>'+chips(body)+(shortItem?'<span class="ib"></span>':"")+"</div>"+((shortItem||/<table/.test(body))?"":'<div class="dots"></div>')+(map[L]!==undefined?'<div class="pa"><b>Cevap:</b> '+map[L]+"</div>":"");
  });
  ok=labels.length>0&&labels.every(function(L){return map[L]!==undefined});
  box.innerHTML=out;q.classList.add("kd");if(ok)q.classList.add("kd-split");
}
function scan(){document.querySelectorAll(".q").forEach(fix)}
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
})();
