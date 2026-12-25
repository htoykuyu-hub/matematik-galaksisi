/* Matematik Galaksisi Pi · çizim tahtasının altına üç boyutlu sahne koyar.
   z = 0 düzlemi ekrandaki çizimle birebir çakışır: açılar ve uzunluklar bozulmaz, nesneler bu düzlemde durur. */
window.S3=(()=>{
if(!window.THREE)return null;const T=THREE,W=640;let R,kv,sah,cam,grp,sn=null,gz;
try{R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"})}catch(e){return null}
if(!R.getContext())return null;
R.setPixelRatio(1);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.outputEncoding=T.sRGBEncoding;kv=R.domElement;kv.className="s3";kv.setAttribute("aria-hidden","true");
const st=document.createElement("style");st.textContent=".s3k{position:relative}.s3k>.s3{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:14px;pointer-events:none}.s3k>svg{position:relative;z-index:1}.s3k.var>svg{background:none!important}";document.head.appendChild(st);
sah=new T.Scene();cam=new T.PerspectiveCamera();cam.matrixAutoUpdate=false;grp=new T.Group();sah.add(grp);
const hem=new T.HemisphereLight(0xffffff,0xcfc8ea,.6),gun=new T.DirectionalLight(0xfff4e2,.55);gun.position.set(120,60,620);gun.target.position.set(320,-212,0);gun.castShadow=true;gun.shadow.mapSize.set(1024,1024);Object.assign(gun.shadow.camera,{left:-460,right:460,top:400,bottom:-400,near:50,far:1400});gun.shadow.radius=3;gun.shadow.bias=-.0006;gun.shadow.normalBias=.8;sah.add(hem,gun,gun.target);
/* ---------- önbellekli malzeme ve biçimler ---------- */
const MB={},GB={},mlz=(r,o={})=>{const k=r+JSON.stringify(o);return MB[k]||(MB[k]=new T.MeshStandardMaterial({color:new T.Color(r).convertSRGBToLinear(),roughness:o.p||.62,metalness:o.m||0,transparent:!!o.s,opacity:o.s||1,map:o.d?DK[o.d]():null,side:o.c?T.DoubleSide:T.FrontSide}))};
const gm=(k,f)=>GB[k]||(GB[k]=Object.assign(f(),{sakli:true}));
const tuval=(w,h,f,x,y)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;if(x)t.repeat.set(x,y);t.anisotropy=4;return t};
let tohum=7;const rs=()=>(tohum=(tohum*16807)%2147483647)/2147483647,DS={},dk=(k,f)=>()=>DS[k]||(DS[k]=f());
const DK={
 cim:dk("cim",()=>tuval(256,256,(c,w,h)=>{c.fillStyle="#a9d68c";c.fillRect(0,0,w,h);for(let i=0;i<2600;i++){c.strokeStyle=["#8fc573","#bfe3a4","#9ccf80","#7fb765"][i%4];c.globalAlpha=.55;c.beginPath();const x=rs()*w,y=rs()*h;c.moveTo(x,y);c.lineTo(x+rs()*4-2,y-3-rs()*5);c.stroke()}},7,7)),
 ahsap:dk("ahsap",()=>tuval(256,64,(c,w,h)=>{c.fillStyle="#fff";c.fillRect(0,0,w,h);for(let i=0;i<46;i++){c.strokeStyle=i%3?"#d8b48c":"#b98a5a";c.globalAlpha=.16+rs()*.25;c.lineWidth=.6+rs()*1.6;c.beginPath();let y=rs()*h;c.moveTo(0,y);for(let x=0;x<=w;x+=32)c.lineTo(x,y+=rs()*3-1.5);c.stroke()}})),
 halat:dk("halat",()=>tuval(32,32,(c,w,h)=>{c.fillStyle="#fff";c.fillRect(0,0,w,h);c.strokeStyle="#0006";c.lineWidth=5;for(let i=-32;i<64;i+=16){c.beginPath();c.moveTo(i,h);c.lineTo(i+32,0);c.stroke()}})),
 dokuma:dk("dokuma",()=>tuval(32,32,(c,w,h)=>{c.fillStyle="#fff";c.fillRect(0,0,w,h);c.fillStyle="#0002";for(let y=0;y<h;y+=4)for(let x=(y/4%2)*4;x<w;x+=8)c.fillRect(x,y,4,2)},.06,.06)),
 kum:dk("kum",()=>tuval(256,256,(c,w,h)=>{c.fillStyle="#f3e3c0";c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){c.fillStyle=["#e6d2a6","#fbf0d6","#dcc595"][i%3];c.globalAlpha=.6;c.fillRect(rs()*w,rs()*h,1.6,1.6)}},6,6))};
const v=(x,y,z=0)=>new T.Vector3(x,-y,z),ekm=(g,m,p=grp)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const Y=new T.Vector3(0,1,0);
function cubukM(a,b,r,m,p,r2){const d=b.clone().sub(a),L=d.length()||.01,o=ekm(r2===undefined?gm("sil"+(r>4?16:10),()=>new T.CylinderGeometry(1,1,1,r>4?16:10)):new T.CylinderGeometry(r2,r,1,16),m,p);o.scale.set(r2===undefined?r:1,L,r2===undefined?r:1);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(Y,d.normalize());return o}
const kureM=(p,r,m,g)=>{const o=ekm(gm("kure",()=>new T.SphereGeometry(1,24,18)),m,g);o.position.copy(p);Array.isArray(r)?o.scale.set(...r):o.scale.setScalar(r);return o};
const kutuM=(w,h,d,m,g,p)=>{const o=ekm(gm("kutu",()=>new T.BoxGeometry(1,1,1)),m,g);o.scale.set(w,h,d);if(p)o.position.set(...p);return o};
const sekil=V=>{const s=new T.Shape();V.forEach((p,i)=>i?s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));s.closePath();return s};
const grup=(x,y,a=0,s=1)=>{const g=new T.Group();g.position.set(x,-y,0);g.rotation.z=-a*Math.PI/180;g.scale.setScalar(s);grp.add(g);return g};
/* ---------- nesneler: liste öğesi {t:"ad", ...} ---------- */
const N={
 masa(o){const g=ekm(gm("duz",()=>new T.PlaneGeometry(2600,2200)),mlz(o.renk||"#efeafb",{d:o.doku,p:.95}));g.position.set(320,-212,o.z??-14);g.castShadow=false},
 cim(){N.masa({renk:"#ffffff",doku:"cim",z:0});tohum=11;const m=mlz("#79b35c",{p:.9,c:1});for(let i=0;i<46;i++){const x=20+rs()*600,y=16+rs()*400,o=ekm(gm("ot",()=>new T.ConeGeometry(1.7,11,4)),m);o.rotation.x=Math.PI/2;o.position.set(x,-y,5);const q=ekm(GB.ot,m);q.rotation.set(Math.PI/2,.35,0);q.position.set(x+3.4,-y,4)}
  const c=["#ffd54f","#ffffff","#f39ac0"];for(let i=0;i<9;i++)kureM(v(30+rs()*580,24+rs()*380,3.5),3.1,mlz(c[i%3]))},
 plaka(o){const h=o.h||10,b=Math.min(1.6,h/4),g=new T.ExtrudeGeometry(sekil(o.V),{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:8}),q=ekm(g,mlz(o.renk||"#ddd2fa",{d:o.doku,p:o.p||.6,m:o.m}));q.position.z=(o.z||0)-h+b},
 cubuk(o){cubukM(v(...o.a,o.za??o.z??0),v(...o.b,o.zb??o.z??0),o.r||4,mlz(o.renk||"#5b46b8",{p:o.p||.45,m:o.m||0,d:o.doku}));if(o.uc!==0){kureM(v(...o.a,o.za??o.z??0),o.r||4,mlz(o.renk||"#5b46b8",{p:o.p||.45,m:o.m||0}));kureM(v(...o.b,o.zb??o.z??0),o.r||4,mlz(o.renk||"#5b46b8",{p:o.p||.45,m:o.m||0}))}},
 ok(o){const a=v(...o.a,o.z||0),b=v(...o.b,o.z||0);cubukM(a,b,o.r,mlz(o.renk,{p:.4}),grp,.01)},
 kure(o){kureM(v(...o.p,o.z||0),o.r||8,mlz(o.renk||"#5b46b8",{p:o.pz||.35,m:o.m||.05}))},
 disk(o){const q=ekm(gm("disk",()=>new T.CylinderGeometry(1,1,1,28)),mlz(o.renk||"#fff",{p:o.pz||.4,m:o.m||0}));q.rotation.x=Math.PI/2;q.scale.set(o.r,o.h||6,o.r);q.position.set(o.p[0],-o.p[1],(o.z||0)-(o.h||6)/2)},
 /* çivili tahtadaki çivi */
 civi(o){const h=o.h||16,m=mlz(o.renk||"#c9ccd6",{m:.5,p:.35});cubukM(v(...o.p,-6),v(...o.p,h),4.6,m);const q=kureM(v(...o.p,h),[8,8,4],m);return q},
 vida(o){N.disk({p:o.p,r:o.r||11,h:8,z:9,renk:"#c3c7d3",m:.2,pz:.45});const m=mlz("#6f7485",{m:.4});const q=kutuM(o.r?o.r*1.2:13,2.6,1.6,m);q.position.set(o.p[0],-o.p[1],9.4);q.rotation.z=.6},
 direk(o){const h=o.h||44,m=mlz("#a8713d",{d:"ahsap",p:.8});cubukM(v(...o.p,-2),v(...o.p,h),6.4,m,grp,5.6);const t=ekm(gm("kon",()=>new T.ConeGeometry(6.6,8,16)),mlz("#7a4b1e",{p:.8}));t.rotation.x=Math.PI/2;t.position.set(o.p[0],-o.p[1],h+4)},
 citp(o){const m=mlz("#d9a871",{d:"ahsap",p:.8});[15,32].forEach(z=>{const a=v(...o.a,z),b=v(...o.b,z),d=b.clone().sub(a),q=kutuM(d.length(),3.4,8,m);q.position.copy(a).add(b).multiplyScalar(.5);q.rotation.z=Math.atan2(d.y,d.x)})},
 egricit(o){const P=o.P.map(p=>v(...p,0)),c=new T.CatmullRomCurve3(P,!!o.kap,"catmullrom",.5);[15,32].forEach(z=>{const q=ekm(new T.TubeGeometry(c,90,3.2,8,!!o.kap),mlz("#d9a871",{p:.8}));q.position.z=z});const n=o.n||14;for(let i=0;i<n+(o.kap?0:1);i++){const p=c.getPoint(i/n);N.direk({p:[p.x,-p.y]})}},
 koyun(o){const g=grup(o.p[0],o.p[1],o.a||0,o.s||1),y=mlz("#fffaf0",{p:.95}),k=mlz("#3d3947",{p:.7}),b=mlz("#ffffff",{p:.3}),K=(x,yy,z,r,m)=>kureM(new T.Vector3(x,yy,z),r,m,g);
  [[-11,-7],[-11,7],[10,-7],[10,7]].forEach(([x,q])=>cubukM(new T.Vector3(x,q,0),new T.Vector3(x,q,14),2.6,k,g));K(0,0,24,[19,13,13],y);
  for(let i=0;i<26;i++){const t=i*2.39996,u=1-(i+.5)/26*2,r=Math.sqrt(1-u*u);K(Math.cos(t)*r*17,Math.sin(t)*r*11.5,24+u*11.5,6.4,y)}
  K(24,0,31,[9,7,8.4],k);K(17.5,0,38,[7,6.4,5],y);K(20,-9.5,34,[2.4,5.6,2.4],k);K(20,9.5,34,[2.4,5.6,2.4],k);[-3.6,3.6].forEach(q=>{K(29.4,q,35,2.5,b);K(31.4,q,35.2,1.2,k)});K(-20,0,27,[4.6,3.6,3.6],y)},
 robot(o){const g=grup(o.p[0],o.p[1],o.a||0,o.s||1),b=mlz("#7fb0f2",{p:.35,m:.15}),k=mlz("#2f3a63",{p:.5}),s=mlz("#ffb340",{p:.35}),w=mlz("#ffffff",{p:.25});
  [-13,13].forEach(q=>{const t=kutuM(30,8,13,k,g,[0,q,7]);[-10,0,10].forEach(x=>{const d=ekm(gm("tek",()=>new T.CylinderGeometry(4.6,4.6,9,14)),mlz("#8d94ad",{m:.4,p:.4}),g);d.position.set(x,q,6)})});
  kutuM(25,21,24,b,g,[0,0,25]);kutuM(3,13,9,w,g,[12.4,0,27]);cubukM(new T.Vector3(0,0,36),new T.Vector3(0,0,42),4,k,g);kutuM(20,24,18,b,g,[1,0,50]);kutuM(2,19,11,k,g,[11,0,51]);[-5,5].forEach(q=>kureM(new T.Vector3(12.2,q,52),2.9,mlz("#9ff3ff",{p:.2}),g));
  cubukM(new T.Vector3(0,0,58),new T.Vector3(0,0,68),1.2,k,g);kureM(new T.Vector3(0,0,70),3.4,s,g);[-15,15].forEach(q=>{cubukM(new T.Vector3(0,q*.8,31),new T.Vector3(8,q*1.12,22),2.7,k,g);kureM(new T.Vector3(9,q*1.14,21),3.8,s,g)})},
 kazik(o){const m=mlz("#b98149",{d:"ahsap",p:.8}),h=o.h||30;cubukM(v(...o.p,-4),v(...o.p,h),8.5,m,grp,7.6);N.disk({p:o.p,r:7.6,h:1.4,z:h+.8,renk:"#e8c490"});const q=ekm(gm("halka",()=>new T.TorusGeometry(9.4,2.5,10,26)),mlz(o.renk,{d:"halat",p:.8}));q.position.set(o.p[0],-o.p[1],o.hz||8)},
 tas(o){const q=kureM(v(...o.p,5),[15,12.5,9],mlz(o.renk||"#b9b4c4",{p:.9}));q.rotation.z=o.a||0},
 ip(o){const z=o.z??6,a=v(...o.a,z),b=v(...o.b,o.zb??z),L=a.distanceTo(b),d=DK.halat().clone();d.needsUpdate=true;d.repeat.set(1,Math.max(1,L/11));const m=new T.MeshStandardMaterial({color:new T.Color(o.renk).convertSRGBToLinear(),map:d,roughness:.85});m.gecici=d;cubukM(a,b,o.r||4.2,m)},
 /* z = 0 yüzü çokgenle çakışan ev */
 ev(o){const h=o.h||130;N.plaka({V:o.V,h,renk:o.renk||"#fbeed6",p:.8});const[a,b,c,d,e]=o.V,cati=mlz("#d8604a",{p:.7,c:1}),px=(a[0]+b[0])/2,py=(a[1]+c[1])/2+4;N.disk({p:[px,py],r:17,h:3,z:1.6,renk:"#a8713d"});N.disk({p:[px,py],r:13,h:3,z:2.4,renk:"#a7dcf7",pz:.15});[[26,2.4],[2.4,26]].forEach(q=>kutuM(q[0],q[1],1.4,mlz("#a8713d"),grp,[px,-py,3]));[[c,d],[d,e]].forEach(([p,q])=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],s=n[1]>0?-1:1,k=kutuM(l+12,7,h+16,cati);k.position.set((p[0]+q[0])/2+n[0]*s*4.5,-(p[1]+q[1])/2-n[1]*s*4.5,-h/2-4);k.rotation.z=Math.atan2(-dy,dx)})},
 /* ---- ayakta duran sahneler: ön yüz z = 0 düzleminde ---- */
 duvar(o){const g=ekm(gm("duz",()=>new T.PlaneGeometry(2600,2200)),mlz(o.renk||"#e9e6fa",{p:1}));g.position.set(320,-212,o.z??-90);g.castShadow=false;if(o.golge===0)g.receiveShadow=false},
 yerd(o){const g=ekm(gm("duz1",()=>new T.PlaneGeometry(1,1)),mlz(o.renk||"#dcd6f3",{d:o.doku,p:.95}));g.rotation.x=-Math.PI/2;g.scale.set(2400,700,1);g.position.set(320,-o.y,(o.z??-90)+350);g.castShadow=false},
 kutu(o){kutuM(o.w,o.h,o.d||20,mlz(o.renk,{d:o.doku,p:o.p||.6,m:o.m||0}),grp,[o.x+o.w/2,-(o.y+o.h/2),(o.z||0)-(o.d||20)/2])},
 /* nx × ny × nz birim küpten oluşan, çizgili blok; sol alt köşe (x, y) */
 blok(o){const{nx,ny,nz,s}=o,e=o.renk,ym=(a,b)=>{const k="iz"+e+a+"x"+b;if(!MB[k]){const c=a*b>40?24:40,t=tuval(a*c,b*c,(g,w,h)=>{g.fillStyle="#fff";g.fillRect(0,0,w,h);g.strokeStyle="#0000004d";g.lineWidth=c/9;for(let i=0;i<=a;i++){g.beginPath();g.moveTo(i*c,0);g.lineTo(i*c,h);g.stroke()}for(let i=0;i<=b;i++){g.beginPath();g.moveTo(0,i*c);g.lineTo(w,i*c);g.stroke()}});MB[k]=new T.MeshStandardMaterial({color:new T.Color(e).convertSRGBToLinear(),map:t,roughness:.6})}return MB[k]},q=ekm(gm("kutu",()=>new T.BoxGeometry(1,1,1)),[ym(nz,ny),ym(nz,ny),ym(nx,nz),ym(nx,nz),ym(nx,ny),ym(nx,ny)]);q.scale.set(nx*s,ny*s,nz*s);q.position.set(o.x+nx*s/2,-(o.y-ny*s/2),(o.z||0)-nz*s/2)},
 boncuk(o){const q=ekm(gm("bon",()=>new T.TorusGeometry(.62,.4,14,28)),mlz(o.renk,{p:.28,m:.05}));q.rotation.x=Math.PI/2;q.scale.set(o.r,o.r,o.r*(o.k||.95));q.position.set(o.p[0],-o.p[1],o.z||0)},
 tekerlek(o){[0,-(o.d||52)].forEach(z=>{const q=ekm(gm("tk",()=>new T.CylinderGeometry(1,1,1,26)),mlz("#3a3f55",{p:.6}));q.rotation.x=Math.PI/2;q.scale.set(o.r,8,o.r);q.position.set(o.p[0],-o.p[1],z+2);const w=ekm(GB.tk,mlz("#d7dbe8",{p:.4,m:.2}));w.rotation.x=Math.PI/2;w.scale.set(o.r*.45,10,o.r*.45);w.position.copy(q.position)})},
 vagon(o){const{x,y,w}=o;N.kutu({x,y,w,h:44,d:56,renk:o.renk,p:.45});N.kutu({x:x-3,y:y-5,w:w+6,h:7,d:62,z:3,renk:"#fff4d6"});N.kutu({x:x+4,y:y+44,w:w-8,h:7,d:44,z:-6,renk:"#4b5168"});[x+22,x+w-22].forEach(a=>N.tekerlek({p:[a,y+56],r:13}))},
 lokomotif(o){const{x,y}=o,m=mlz("#e9554d",{p:.4}),q=ekm(gm("sil16",()=>new T.CylinderGeometry(1,1,1,16)),m);q.rotation.z=Math.PI/2;q.scale.set(19,44,19);q.position.set(x+26,-(y+14),-28);kureM(new T.Vector3(x+4,-(y+14),-28),[7,19,19],mlz("#ffcf4a",{p:.35}));N.kutu({x:x+38,y:y-38,w:28,h:82,d:54,renk:"#e9554d",p:.4});N.kutu({x:x+34,y:y-44,w:36,h:7,d:62,z:3,renk:"#3a3f55"});N.kutu({x:x+44,y:y-28,w:16,h:20,d:4,z:2,renk:"#bfe9ff",p:.15});N.kutu({x:x+2,y:y+34,w:64,h:12,d:50,z:-2,renk:"#3a3f55"});cubukM(new T.Vector3(x+18,-(y-2),-28),new T.Vector3(x+18,-(y-30),-28),6,mlz("#3a3f55"),grp,8.5);[x+14,x+48].forEach(a=>N.tekerlek({p:[a,y+56],r:13}));(o.duman||[]).forEach(([a,b,r])=>kureM(new T.Vector3(x+18+a,-(y-38-b),-28),r,mlz("#ffffff",{p:1})))},
 gezegen(o){const r=o.r,k=o.renk,k2=o.renk2||k,a="gz"+k+k2;if(!MB[a]){tohum=31;const t=tuval(128,64,(c,w,h)=>{c.fillStyle="#fff";c.fillStyle=k;c.fillRect(0,0,w,h);for(let i=0;i<(o.leke||9);i++){c.fillStyle=k2;c.globalAlpha=.45+rs()*.4;o.serit?c.fillRect(0,rs()*h,w,2+rs()*6):(c.beginPath(),c.ellipse(rs()*w,8+rs()*(h-16),4+rs()*13,3+rs()*6,rs()*3,0,7),c.fill())}});MB[a]=new T.MeshStandardMaterial({map:t,roughness:.75})}const q=ekm(gm("kure",()=>new T.SphereGeometry(1,24,18)),MB[a]);q.scale.setScalar(r);q.rotation.set(.35,.6,.2);q.position.set(o.p[0],-o.p[1],0)},
 gunes(o){const m=MB.gunes||(MB.gunes=new T.MeshBasicMaterial({color:0xffc83d}));const q=ekm(gm("kure",()=>new T.SphereGeometry(1,24,18)),m);q.castShadow=false;q.scale.setScalar(o.r);q.position.set(o.p[0],-o.p[1],0)},
 pergel(o){const a=v(...o.a,0),b=v(...o.b,0),m=a.clone().add(b).multiplyScalar(.5),L=o.L||150,y=Math.sqrt(Math.max(900,L*L-a.distanceToSquared(b)/4)),t=m.clone();t.z=y;const c=mlz("#c9ccd6",{m:.6,p:.3});cubukM(a,a.clone().lerp(t,.16),.6,c,grp,3);cubukM(a.clone().lerp(t,.16),t,4.4,c);cubukM(b.clone().lerp(t,.2),t,4.4,c);cubukM(b,b.clone().lerp(t,.08),.5,mlz("#3b3b45"),grp,3);cubukM(b.clone().lerp(t,.08),b.clone().lerp(t,.36),4.6,mlz(o.renk||"#e2a53a",{p:.5}));kureM(t,9,c);cubukM(t,t.clone().add(new T.Vector3(0,0,20)),3.4,c)}
};
/* ---------- çizim ---------- */
function bak(k,h){const[dx,dy]=k.kam||[0,430],D=k.D||900,cx=320+dx,cy=h/2+dy,n=60,f=3000,s=n/D;cam.projectionMatrix.makePerspective((0-cx)*s,(W-cx)*s,cy*s,(cy-h)*s,n,f);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.matrix.makeTranslation(cx,-cy,D);cam.matrixWorld.copy(cam.matrix);cam.matrixWorldInverse.copy(cam.matrix).invert()}
function sil(){grp.traverse(o=>{if(o.geometry&&!o.geometry.sakli)o.geometry.dispose();if(o.material&&o.material.gecici){o.material.gecici.dispose();o.material.dispose()}});grp.clear()}
function boya(){if(!sn||!sn.svg.isConnected)return;const r=sn.svg.getBoundingClientRect();if(!r.width)return;const w=Math.round(r.width*Math.min(2,devicePixelRatio||1)),h=Math.round(w*sn.h/W);if(kv.width!==w||kv.height!==h)R.setSize(w,h,false);R.render(sah,cam)}
/* svg'nin arkasına sahneyi kurar; L nesne listesi, k {kam:[sağ, aşağı], D} */
function ciz(svg,L,k={}){const h=svg.viewBox.baseVal.height||424;let q=svg.parentNode;if(!q.classList.contains("s3k")){const d=document.createElement("div");d.className="s3k";q.insertBefore(d,svg);d.appendChild(svg);q=d}if(kv.parentNode!==q){q.insertBefore(kv,svg);if(gz)gz.disconnect();if(window.ResizeObserver){gz=new ResizeObserver(()=>boya());gz.observe(svg)}}q.classList.add("var");kv.style.display="";sn={svg,h};bak(k,h);sil();L.forEach(o=>N[o.t]&&N[o.t](o));boya()}
const kapat=svg=>{if(svg&&svg.parentNode)svg.parentNode.classList.remove("var");kv.style.display="none";sn=null};
kv.addEventListener("webglcontextrestored",boya);
return{ciz,kapat,N,mlz,gm,ekm,v,cubukM,kureM,kutuM,grup,sekil,boya,T,grp}})();
