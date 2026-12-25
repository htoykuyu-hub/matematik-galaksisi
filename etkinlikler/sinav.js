/* Sınav modu: 40 dakikalık süre, ipuçları gizli, sonunda madde madde puanlama. Kayıtlar yalnızca bu tarayıcıda durur. */
(function(){
var PG=location.pathname.split("/").pop(),AK="sinav-acik:"+PG,SK="sinav-son:"+PG,DK=40,zam=null;
function al(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function yaz(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var st=document.createElement("style");st.textContent=`
.shd{border:2px solid #2b2550;border-radius:10px;margin:0 0 14px;overflow:hidden}
.shd .b{padding:10px 14px;text-align:center;font:700 1.05em/1.35 "Baloo 2",sans-serif;border-bottom:1.5px solid #2b2550}.shd .b small{display:block;font:600 .8em Nunito,sans-serif;color:#5b6475}
.shd .k{display:grid;grid-template-columns:2.2fr 1fr 1fr 1fr}.shd .k span{padding:8px 12px;border-right:1.5px solid #2b2550;font-weight:700;font-size:.92em}.shd .k span:last-child{border:0}
.shd table{width:100%;border-collapse:collapse;font-size:.85em}.shd td,.shd th{border:1px solid #9a95b8;padding:3px 2px;text-align:center}.shd table{border-top:1.5px solid #2b2550}
.pp{color:#6a5bb5;font-weight:700;font-size:.86em;white-space:nowrap}.pa{margin:.35em 0;line-height:1.6}
.snv{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;border:2px solid #7c5cd6;background:#f6f2ff;border-radius:14px;padding:12px 16px;margin:0 0 14px}.snv p{margin:0;flex:1 1 260px}
.snv button,.snb button{font:800 1em Nunito,sans-serif;border:0;border-radius:10px;background:#5b3fc0;color:#fff;padding:.65em 1.1em;cursor:pointer}
.snb{position:sticky;top:0;z-index:30;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:#211a47;color:#fff;border-radius:0 0 14px 14px;padding:10px 14px;margin:0 0 14px}.snb b{font:800 1.5em "Baloo 2",sans-serif;font-variant-numeric:tabular-nums}.snb.az b{color:#ffb4a8}.snb span{flex:1}.snb button{background:#f5b700;color:#211a47}
.snv button.iki,.snb button.iki{background:#fff;color:#5b3fc0;border:2px solid #5b3fc0}
body.sinavda .acts>:not(.kl-b),body.sinavda .hint,body.sinavda .sol,body.sinavda .ans,body.sinavda .self,body.sinavda .kz,body.sinavda .kzq,body.sinavda .go,body.sinavda .prb,body.sinavda .seg,body.sinavda .tabs,body.sinavda .bar,body.sinavda .snv{display:none!important}
.mp{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:10px;padding:10px 12px;border-radius:10px;background:#fff8e1}.mp label{font-weight:700}.mp select{font:700 1em Nunito,sans-serif;padding:.3em .4em;border:1.5px solid #b89b3a;border-radius:8px;background:#fff;color:#1d2433}
.acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}.acts .go{margin:0}.acts .kl-b{font:800 .9em Nunito,sans-serif;border:2px solid;border-radius:999px;padding:.42em .9em;color:#1d2433;cursor:pointer}
@media(max-width:600px){.snb{gap:8px 10px}.snb span{display:none}.snb b{flex:1}.shd .k{grid-template-columns:1fr 1fr}.shd .k span{border-bottom:1px solid #9a95b8}.shd table{display:none}}
@media print{.snv,.snb,.mp{display:none!important}.shd table{display:table!important}.shd .k{grid-template-columns:2.2fr 1fr 1fr 1fr}.shd{margin-bottom:5px;border-radius:0}.shd .b{padding:3px}.shd .k span{padding:3px 8px;border-bottom:0}.pp{color:#333}}`;
document.head.appendChild(st);
function kap(){return document.querySelector(".shd[data-sid]")}
function sor(){return [].slice.call(document.querySelectorAll(".q[data-pt]"))}
function ss(n){return(n<10?"0":"")+n}
function bitir(sure){var s=kap();clearInterval(zam);yaz(AK,null);document.body.classList.remove("sinavda");var b=document.querySelector(".snb");if(b)b.remove();
  if(s){yaz(SK+":"+s.dataset.sid,{p:{},b:1});puanla(s.dataset.sid,sure);s.scrollIntoView({block:"start"})}}
function puanla(sid,sure){var K=al(SK+":"+sid);if(!K)return;var v=document.querySelector(".snv");
  sor().forEach(function(q,i){var a=q.querySelector(".ans");if(a){a.hidden=false;a.style.display="block"}if(q.querySelector(".mp"))return;
    var P=q.dataset.pt.split(","),d=document.createElement("div");d.className="mp";
    d.innerHTML="<span>Aldığın puan:</span>"+P.map(function(p,j){var o='<option value="">–</option>';for(var x=+p;x>=0;x--)o+="<option>"+x+"</option>";return "<label>"+(P.length>1?"abcçdefg"[j]+") ":"")+'<select data-i="'+i+"."+j+'">'+o+"</select> / "+p+"</label>"}).join("");
    (a||q).insertAdjacentElement(a?"afterend":"beforeend",d);
    d.querySelectorAll("select").forEach(function(s){var z=K.p[s.dataset.i];if(z!=null)s.value=z})});
  function yazdir(){var t=0,n=0,m=0,z={};sor().forEach(function(q,i){q.dataset.pt.split(",").forEach(function(p,j){m++;var x=K.p[i+"."+j];if(x!=null&&x!==""){n++;t+=+x;var k=q.dataset.kn;z[k]=z[k]||[0,0];z[k][0]+=+x;z[k][1]+=+p}})});
    var w=Object.keys(z).filter(function(k){return z[k][0]/z[k][1]<.6});
    v.innerHTML="<p><b>"+(sure?"Süre doldu. ":"")+(n<m?"Şimdi kendini puanla: ":"Sınav puanın: ")+t+" / 100</b><br>"+(n<m?"Cevap anahtarları açıldı. Her maddede aldığın puanı seç ("+n+" / "+m+" madde seçildi).":w.length?"Önce şunları tekrar et:</p><ul style=\"margin:0 0 10px\"><li>"+w.join("</li><li>")+"</li></ul><p>":"Harika! Bütün konularda iyi durumdasın.")+'</p><button class="iki" data-sn="sil">Sınavı baştan çöz</button>'}
  yazdir();document.querySelectorAll(".mp select").forEach(function(s){s.onchange=function(){K.p[s.dataset.i]=s.value;yaz(SK+":"+sid,K);yazdir()}})}
function calis(){var A=al(AK),s=kap();if(!A||!s||A.s!==s.dataset.sid)return;document.body.classList.add("sinavda");
  if(!document.querySelector(".snb")){var b=document.createElement("div");b.className="snb";b.innerHTML='<b role="timer"></b><span>Çözümünü kâğıda ya da kalemle ekrana yaz.</span><button data-sn="bit">Sınavı bitir</button>';s.parentNode.insertBefore(b,s)}
  clearInterval(zam);function tik(){var k=Math.round((A.e-Date.now())/1000),b=document.querySelector(".snb");if(!b){clearInterval(zam);return}if(k<=0){bitir(true);return}b.querySelector("b").textContent=ss(Math.floor(k/60))+":"+ss(k%60);b.classList.toggle("az",k<300)}zam=setInterval(tik,1000);tik()}
function kur(){var s=kap();if(!s){document.body.classList.remove("sinavda");return}if(document.querySelector(".snv"))return;
  var d=document.createElement("div");d.className="snv";d.innerHTML='<p><b>Gerçek sınav gibi çöz</b><br>Süre '+DK+' dakika. İpuçları ve cevaplar gizlenir; bitince kendini madde madde puanlarsın.</p><button data-sn="bas">Sınavı başlat</button>';s.parentNode.insertBefore(d,s);
  if(al(SK+":"+s.dataset.sid))puanla(s.dataset.sid);calis()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-sn]");if(!b)return;var s=kap(),x=b.dataset.sn;
  if(x==="bas"){yaz(AK,{s:s.dataset.sid,h:location.hash,e:Date.now()+DK*60000});calis();scrollTo(0,0)}
  else if(x==="bit"){if(b.dataset.on)bitir();else{b.dataset.on=1;b.textContent="Emin misin? Bitir";setTimeout(function(){b.textContent="Sınavı bitir";delete b.dataset.on},4000)}}
  else if(x==="sil"){yaz(SK+":"+s.dataset.sid,null);dispatchEvent(new Event("hashchange"))}});
new MutationObserver(kur).observe(document.querySelector("#main,#sheet"),{childList:true});
window.sinavAcik=function(){return al(AK)};kur()})();
