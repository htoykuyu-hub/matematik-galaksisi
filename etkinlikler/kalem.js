/* Kalem: soruların üzerine parmak, kalem ya da fareyle yazma. Çizimler yalnızca bu tarayıcıda saklanır. */
(function(){
const PG=(location.pathname.split("/").pop()+(window.KALEM_V||""))||"sayfa";
const css=`.q{position:relative}
.kl-cv{position:absolute;left:0;top:0;z-index:4;pointer-events:none;border-radius:16px}
.q.kl-on .kl-cv{pointer-events:auto;touch-action:none;cursor:crosshair;outline:3px solid #f5b700;outline-offset:2px}
.kl-pad{display:none;height:260px;margin-top:10px;border:2px dashed #d9cdfa;border-radius:12px;background:repeating-linear-gradient(#fff 0 31px,#e7e2f7 31px 32px);position:relative}
.kl-pad::before{content:"✏️ Karalama alanı";position:absolute;right:10px;top:6px;font-size:.78em;color:#8b80b5;font-weight:800}
.q.kl-has .kl-pad,.q.kl-on .kl-pad{display:block}
.kl-bar{position:fixed;left:0;right:0;margin:0 auto;width:max-content;bottom:10px;z-index:50;display:none;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;background:#fff;border:2px solid #7c5cd6;border-radius:16px;padding:8px 10px;box-shadow:0 8px 28px rgba(40,20,90,.25);max-width:96vw}
.kl-bar.on{display:flex}.q.kl-on.kl-mv .kl-cv{pointer-events:none;outline-style:dashed}
@media(max-width:600px){.kl-bar{gap:4px;padding:6px}.kl-bar button{font-size:.8em;padding:.35em .5em}.kl-bar .c{width:28px;height:28px}}
.kl-bar button{font:800 .9em Nunito,system-ui,sans-serif;border:2px solid #d9dee7;background:#fff;border-radius:10px;padding:.4em .7em;cursor:pointer;color:#1d2433}
.kl-bar button[aria-pressed=true]{border-color:#7c5cd6;background:#f1ecfb}
.kl-bar .c{width:32px;height:32px;padding:0;border-radius:50%}
.kl-bar .ok{background:#7c5cd6;color:#fff;border-color:#7c5cd6}
.acts .kl-b{border-color:#f5b700!important;background:#fffbea!important}
@media print{.kl-cv,.kl-pad,.kl-bar,.kl-b{display:none!important}}`;
document.head.insertAdjacentHTML("beforeend","<style>"+css+"</style>");
const bar=document.createElement("div");bar.className="kl-bar";bar.innerHTML=
 `<button class="c" data-c="#1d2433" style="background:#1d2433" aria-label="Siyah"></button><button class="c" data-c="#2563eb" style="background:#2563eb" aria-label="Mavi"></button><button class="c" data-c="#dc2626" style="background:#dc2626" aria-label="Kırmızı"></button><button class="c" data-c="#16a34a" style="background:#16a34a" aria-label="Yeşil"></button>
 <button data-w="2.5">İnce</button><button data-w="5">Kalın</button><button data-er="1">🧽 Silgi</button><button data-mv="1">✋ Kaydır</button><button data-u="1">↩️ Geri al</button><button data-x="1">🗑️ Temizle</button><button class="ok" data-ok="1">✅ Bitti</button>`;
document.body.appendChild(bar);
let col="#1d2433",wid=2.5,er=false,act=null;
const KEY=q=>"kalem:"+PG+":"+q.dataset.key;
const load=q=>{try{return JSON.parse(localStorage.getItem(KEY(q))||"[]")}catch(e){return[]}};
const store=(q,s)=>{try{s.length?localStorage.setItem(KEY(q),JSON.stringify(s)):localStorage.removeItem(KEY(q))}catch(e){}};
function setup(q){
 if(q.querySelector(".kl-cv"))return;
 const acts=q.querySelector(".acts");if(!acts)return;
 const b=document.createElement("button");b.className="kl-b";b.type="button";b.textContent="✏️ Kalemle çöz";acts.prepend(b);
 const qb=q.querySelector(".qb");const pad=document.createElement("div");pad.className="kl-pad";qb.after(pad);
 const cv=document.createElement("canvas");cv.className="kl-cv";q.appendChild(cv);
 q._s=load(q);if(q._s.length)q.classList.add("kl-has");
 const fit=()=>{const r=window.devicePixelRatio||1,w=q.offsetWidth,h=q.offsetHeight;if(!w)return;cv.style.width=w+"px";cv.style.height=h+"px";cv.width=w*r;cv.height=h*r;draw(q)};
 q._fit=fit;new ResizeObserver(fit).observe(q);fit();
 let cur=null;
 const P=e=>{const r=cv.getBoundingClientRect(),w=q.offsetWidth;return[+((e.clientX-r.left)/w).toFixed(4),+((e.clientY-r.top)/w).toFixed(4)]};
 const erase=p=>{const w=q.offsetWidth,R=14/w,n=q._s.length;q._s=q._s.filter(s=>!s.p.some(([x,y])=>Math.hypot(x-p[0],y-p[1])<R));if(q._s.length!==n){draw(q);store(q,q._s)}};
 cv.addEventListener("pointerdown",e=>{if(act!==q)return;e.preventDefault();cv.setPointerCapture(e.pointerId);const p=P(e);if(er){erase(p);cur={er:1};return}cur={c:col,w:wid,p:[p]};q._s.push(cur);draw(q)});
 cv.addEventListener("pointermove",e=>{if(!cur||act!==q)return;e.preventDefault();const p=P(e);if(cur.er){erase(p);return}const l=cur.p[cur.p.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])*q.offsetWidth<1.2)return;cur.p.push(p);draw(q)});
 const up=()=>{if(cur&&!cur.er)store(q,q._s);cur=null};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
}
function draw(q){const cv=q.querySelector(".kl-cv");if(!cv)return;const x=cv.getContext("2d"),r=window.devicePixelRatio||1,w=q.offsetWidth;
 x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,cv.width,cv.height);x.lineCap="round";x.lineJoin="round";
 (q._s||[]).forEach(s=>{x.strokeStyle=s.c;x.lineWidth=s.w;x.beginPath();s.p.forEach(([a,b],i)=>{i?x.lineTo(a*w,b*w):x.moveTo(a*w,b*w)});if(s.p.length===1)x.lineTo(s.p[0][0]*w+.1,s.p[0][1]*w);x.stroke()})}
function sync(){bar.querySelectorAll("[data-c]").forEach(b=>b.setAttribute("aria-pressed",!er&&b.dataset.c===col));bar.querySelectorAll("[data-w]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.w===wid));bar.querySelector("[data-er]").setAttribute("aria-pressed",er);bar.querySelector("[data-mv]").setAttribute("aria-pressed",!!(act&&act.classList.contains("kl-mv")))}
function on(q){if(act)off();act=q;q.classList.add("kl-on","kl-has");q._fit();bar.classList.add("on");sync();q.querySelector(".kl-b").textContent="✏️ Kalem açık"}
function off(){if(!act)return;const q=act;q.classList.remove("kl-on","kl-mv");if(!q._s.length)q.classList.remove("kl-has");q.querySelector(".kl-b").textContent="✏️ Kalemle çöz";act=null;bar.classList.remove("on");setTimeout(()=>q._fit&&q._fit(),50)}
document.addEventListener("click",e=>{const b=e.target.closest(".kl-b");if(b){const q=b.closest(".q");act===q?off():on(q);return}
 const t=e.target.closest(".kl-bar button");if(!t||!act)return;
 if(t.dataset.c){col=t.dataset.c;er=false;act.classList.remove("kl-mv")}else if(t.dataset.w){wid=+t.dataset.w}else if(t.dataset.er){er=!er;act.classList.remove("kl-mv")}
 else if(t.dataset.mv){act.classList.toggle("kl-mv")}
 else if(t.dataset.u){act._s.pop();draw(act);store(act,act._s)}
 else if(t.dataset.x){if(confirm("Bu sorudaki bütün kalem çizimleri silinsin mi?")){act._s=[];draw(act);store(act,[])}}
 else if(t.dataset.ok){off();return}sync()});
const scan=()=>{if(act&&!document.body.contains(act)){act=null;bar.classList.remove("on")}document.querySelectorAll(".q[data-key]").forEach(setup)};
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
addEventListener("keydown",e=>{if(e.key==="Escape")off()});
})();
