/* Çalışma kâğıdı düzeni: a) b) c) maddelerini ayırır, her maddenin altına tek satır yazma yeri koyar,
   kısa maddelere yanına boşluk koyar, cevapları maddelerin altına yerleştirir, sayı dizilerini aralıklı yazar. */
(function(){
var css="@media(max-width:640px){.qb table{font-size:.74em!important}.qb table th,.qb table td{padding:.3em .2em!important}}table.tsp{margin:.3em 0!important}.qb{overflow-x:auto}@media print{.qb{overflow:visible}}.kp{margin:.55em 0 0;line-height:1.6}.kp .kl{color:#7c5cd6;margin-right:.25em}"+
".kd .dots{border-bottom:1.5px dotted #8a93a3;height:1.9em;margin:0 0 .2em 1.6em}"+
".ib{display:inline-block;min-width:10em;border-bottom:1.5px dotted #8a93a3;margin-left:.5em;height:1.1em;vertical-align:baseline}"+
".pa{display:none;margin:.25em 0 .3em 1.6em;background:#e8f7ee;border-left:4px solid #16a34a;border-radius:6px;padding:.2em .6em;font-size:.93em}"+
".show .kd-split .pa{display:block}.show .kd-split>.ans{display:none}"+
".show .kd .dots,.show .kd .ib,.show .kd-lines{display:none}"+
".vd{display:inline-block;min-width:1.6em;text-align:center;padding:0 .3em;margin:.12em .18em;border:1px solid #cbd5e1;border-radius:5px;background:#f8fafc;font-variant-numeric:tabular-nums}"+
".lst+br{display:none}.lst{margin:.35em 0 .2em}.lst>div{padding:.15em 0}.lst2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 16px}.ib.sm{min-width:4.5em}sup.u{font-size:.68em;line-height:0;vertical-align:.55em}table.t td:empty,table td:empty{height:2.3em;min-width:3.2em}"+
".opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin:14px 0}.opts>div{display:flex;align-items:center;gap:12px}"+
"@media print{.kd .pa{display:none!important}.pkey .kd-split .pa{display:block!important}.pkey .kd-split>.ans{display:none!important}.pkey .kd .dots,.pkey .kd .ib,.pkey .kd-lines{display:none!important}.vd{border-color:#999;background:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var LBL="a-zçğış";
var SPL=new RegExp("(?:<br>\\s*|<span class=\"adim-ara\"></span>\\s*|(?<=</div>|</table>|</figure>|</svg>|</p>)\\s*)(?=["+LBL+"]\\)\\s)");
var PL=new RegExp("^\\s*(["+LBL+"])\\)\\s*");
var ACT=/\?|n[ıiuü]z(?![a-zçğıöşü])/i;
var NUM="−?-?\\d+(?:,\\d+)?";
var LIST=new RegExp("(?:"+NUM+"(?:, |; | - )){4,}"+NUM,"g");
var SUPM={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"−","⁺":"+","ⁿ":"n","ˣ":"x","ʸ":"y"};
function sups(s){return s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ]+/g,function(m){return '<sup class="u">'+m.split("").map(function(c){return SUPM[c]}).join("")+"</sup>"})}
var MK=/(?:^|\s|&nbsp;)((?:\d{1,2}|[A-ZÇĞİÖŞÜ])\))\s/g;
function lists(seg,match){
  var ms=[],m;MK.lastIndex=0;while((m=MK.exec(seg)))ms.push({i:m.index+m[0].indexOf(m[1]),l:m[1]});
  if(ms.length<2)return null;
  /* yalnız 1) 2) 3)… ya da A) B) C)… sırası madde sayılır; (x + 2) gibi parantezler sayılmaz */
  for(var z=0;z<ms.length;z++){var u=seg.slice(0,ms[z].i);if((u.match(/\(/g)||[]).length>(u.replace(/(^|\s)(?:\d{1,2}|[A-ZÇĞİÖŞÜ])\)/g,"$1").match(/\)/g)||[]).length)return null;if(/^\d/.test(ms[z].l)&&parseInt(ms[z].l,10)!==parseInt(ms[0].l,10)+z)return null}
  var head=seg.slice(0,ms[0].i),items=[];
  for(var k=0;k<ms.length;k++){items.push(seg.slice(ms[k].i,k+1<ms.length?ms[k+1].i:seg.length).replace(/(&nbsp;|\s)+$/,""))}
  var num=/^\d/.test(ms[0].l),short=items.every(function(x){return x.replace(/&nbsp;/g," ").length<28});
  return head+'<div class="lst'+(short?" lst2":"")+'">'+items.map(function(x){return "<div>"+sups(x)+(match&&num?'<span class="ib sm"></span>':"")+"</div>"}).join("")+"</div>";
}
function chips(h,match){
  return h.split(/(<svg[\s\S]*?<\/svg>|<[^>]+>)/).map(function(s){
    if(!s||s.charAt(0)==="<")return s;var L2=lists(s,match);if(L2)return L2;
    return sups(s).replace(LIST,function(m){return m.split(/, |; | - /).map(function(x){return '<span class="vd">'+x+"</span>"}).join("")});
  }).join("");
}
function txt(h){var d=document.createElement("div");d.innerHTML=h;return d.textContent.trim()}
function wide(q){
  q.querySelectorAll("table").forEach(function(t){
    if(t.dataset.sp||t.querySelector("[colspan],[rowspan]"))return;t.dataset.sp=1;
    var R=[].slice.call(t.rows);if(!R.length||R.length>4)return;
    var n=R[0].cells.length;if(n<7||R.some(function(r){return r.cells.length!==n}))return;
    var d=n-1,parts=Math.ceil(d/5),k=Math.ceil(d/parts),html="";
    for(var s=1;s<n;s+=k){
      var c=t.cloneNode(false);c.removeAttribute("data-sp");c.dataset.sp=1;c.classList.add("tsp");
      R.forEach(function(r){var nr=r.cloneNode(false);nr.appendChild(r.cells[0].cloneNode(true));
        for(var j=s;j<Math.min(n,s+k);j++)nr.appendChild(r.cells[j].cloneNode(true));c.appendChild(nr)});
      t.parentNode.insertBefore(c,t);
    }
    t.parentNode.removeChild(t);
  });
}
function fix(q){
  if(q.dataset.kd)return;q.dataset.kd=1;
  var qb=q.querySelector(".qb");if(!qb)return;
  var box=(qb.children.length===1&&qb.firstElementChild.tagName==="DIV"&&!qb.firstElementChild.className)?qb.firstElementChild:qb;
  var h=box.innerHTML;
  if(/grid2/.test(h)&&!/<br>\s*(?:<\/?[^>]+>)*a\) /.test(h)&&!/adim-ara"><\/span>\s*a\) /.test(h)){box.innerHTML=chips(h);wide(q);return}
  var match=/eşleştir/i.test(txt(h));if(match)h=h.replace(/(\s*<div class="dots"><\/div>)+\s*$/,"");
  var trail=(h.match(/(\s*<div class="dots"><\/div>)+\s*$/)||[""])[0];
  var core=h.slice(0,h.length-trail.length);
  var seg=core.split(SPL);
  if(seg.length<2&&!PL.test(seg[0])){box.innerHTML=chips(h,match);wide(q);return}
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
    var ks=/class="ks"/.test(body),bs=/class="bs"/.test(body),stt=/class="st"/.test(body);
    var shortItem=!bs&&!stt&&(ks||t.length<75&&!ACT.test(t)&&!/<table|<svg|<figure/.test(body));
    out+='<div class="kp"><b class="kl">'+L+')</b>'+chips(body)+(shortItem?'<span class="ib"></span>':"")+"</div>"+((shortItem||bs||/<table|class="grid[234]/.test(body))?"":'<div class="dots"></div>')+(map[L]!==undefined?'<div class="pa"><b>Cevap:</b> '+map[L]+"</div>":"");
  });
  ok=labels.length>0&&labels.every(function(L){return map[L]!==undefined});
  box.innerHTML=out;q.classList.add("kd");if(ok)q.classList.add("kd-split");wide(q);
}
window.KAGIT_FIX=fix;
function scan(){document.querySelectorAll(".q").forEach(fix)}
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
})();
