/* Hazır mıyız? görevleri · Ders kitaplarındaki (MEB, Maarif Modeli 1. kitap) “Hazır mıyız?” bölümlerinin yokladığı ön bilgiler esas alınarak
   özgün sayılar ve durumlarla hazırlanmıştır; kitap metni kopyalanmamıştır. */
const BAR=(t,L,ymax,step,yl)=>{const w=60,h=200,ox=44,oy=230;let s=`<svg viewBox="0 0 ${ox+L.length*w+20} 280" width="${ox+L.length*w+20}"><text x="${(ox+L.length*w)/2+10}" y="18" text-anchor="middle" font-weight="800" font-size="15" fill="#27234a">${t}</text>`;
 for(let v=0;v<=ymax;v+=step){const y=oy-v/ymax*h;s+=`<line x1="${ox}" y1="${y}" x2="${ox+L.length*w}" y2="${y}" stroke="#e3e0f3"/><text x="${ox-6}" y="${y+4}" text-anchor="end" font-size="12" fill="#6b6890">${v}</text>`}
 L.forEach(([a,v],i)=>{const x=ox+i*w+10,hh=v/ymax*h;s+=`<rect x="${x}" y="${oy-hh}" width="${w-20}" height="${hh}" rx="4" fill="${["#9d84ea","#4f9fe0","#e86aa8","#f2b84b","#1f9d63","#7c5cd6"][i%6]}"/><text x="${x+(w-20)/2}" y="${oy+16}" text-anchor="middle" font-size="12" font-weight="700" fill="#27234a">${a}</text>`});
 return s+`<text x="10" y="${oy-h-8}" font-size="11" fill="#6b6890">${yl||""}</text></svg>`};
/* Türk süsleme sanatından esinlenen özgün motif: sekizgen, kare, sekiz köşeli yıldız ve üçgenler */
const MOTIF=(()=>{let s=`<svg viewBox="0 0 300 300" width="300"><rect width="300" height="300" fill="#1e3a5f" rx="14"/>`;
 const oct=(cx,cy,r,f)=>{let p=[];for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;p.push((cx+r*Math.cos(a)).toFixed(1)+","+(cy+r*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(" ")}" fill="${f}" stroke="#f2b84b" stroke-width="3"/>`};
 const star=(cx,cy,r,f)=>`<rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" fill="${f}" stroke="#fff" stroke-width="2"/><rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" fill="${f}" stroke="#fff" stroke-width="2" transform="rotate(45 ${cx} ${cy})"/>`;
 s+=oct(150,150,112,"#2f6fa8")+star(150,150,52,"#e86aa8")+`<rect x="128" y="128" width="44" height="44" fill="#f2b84b"/>`;
 [[40,40],[260,40],[40,260],[260,260]].forEach(([x,y])=>{s+=`<polygon points="${x},${y-24} ${x+22},${y+14} ${x-22},${y+14}" fill="#9cc3f2" stroke="#fff" stroke-width="2"/>`});
 return s+"</svg>"})();
/* tahta ve cetvel yerleştirme görselleri (6. sınıf ölçme hatası) */
const PLANK=(segs,lbl)=>{const u=3.2,ox=26;let s=`<svg viewBox="0 0 330 100"><text x="6" y="18" font-weight="800" font-size="17" fill="#27234a">${lbl}</text><rect x="${ox}" y="46" width="${90*u}" height="42" rx="4" fill="#c99a62" stroke="#8a6436"/>`;
 segs.forEach(x0=>{const X=ox+x0*u;s+=`<rect x="${X}" y="26" width="${30*u}" height="20" fill="#fbcfe0" stroke="#e86aa8" opacity=".95"/>`;for(let i=0;i<=30;i++){const xx=X+i*u;s+=`<line x1="${xx}" y1="46" x2="${xx}" y2="${i%10===0?34:i%5===0?38:41}" stroke="#a23b6d"/>`;if(i%10===0)s+=`<text x="${xx}" y="33" font-size="9" text-anchor="middle" fill="#a23b6d" font-weight="700">${i}</text>`}});
 return s+"</svg>"};
const NET=(cells,lbl)=>{const u=28;const W=Math.max(...cells.map(c=>c[0]))+1,H=Math.max(...cells.map(c=>c[1]))+1;return `<svg viewBox="-6 -24 ${W*u+12} ${H*u+30}" width="${W*u+12}"><text x="0" y="-8" font-size="15" font-weight="800" fill="#27234a">${lbl}</text>${cells.map(([x,y])=>`<rect x="${x*u}" y="${y*u}" width="${u}" height="${u}" fill="#f3f0fd" stroke="#7c5cd6" stroke-width="2"/>`).join("")}</svg>`};
const PARAL=(()=>{const u=22,ky=20,my=20+5*u;let s=`<svg viewBox="0 0 580 175" width="580"><line x1="10" y1="${ky}" x2="550" y2="${ky}" stroke="#27234a" stroke-width="2"/><line x1="10" y1="${my}" x2="550" y2="${my}" stroke="#27234a" stroke-width="2"/><text x="0" y="${ky-4}" font-size="13" font-weight="800">k</text><text x="0" y="${my-4}" font-size="13" font-weight="800">m</text><text x="535" y="${(ky+my)/2}" font-size="13" font-weight="800" fill="#6b6890">5 cm</text><line x1="528" y1="${ky}" x2="528" y2="${my}" stroke="#6b6890" stroke-dasharray="4 3"/>`;
 s+=`<polygon points="30,${my} ${30+6*u},${my} ${30+2*u},${ky}" fill="rgba(79,159,224,.35)" stroke="#4f9fe0" stroke-width="2"/><text x="${30+3*u}" y="${my+18}" text-anchor="middle" font-size="13" font-weight="800">6 cm</text><text x="${30+3*u}" y="${my-30}" text-anchor="middle" font-size="16" font-weight="800">A</text>`;
 s+=`<polygon points="${190},${my} ${190+7*u},${my} ${190+9*u},${ky} ${190+2*u},${ky}" fill="rgba(232,106,168,.3)" stroke="#e86aa8" stroke-width="2"/><text x="${190+3.5*u}" y="${my+18}" text-anchor="middle" font-size="13" font-weight="800">7 cm</text><text x="${190+5*u}" y="${my-30}" text-anchor="middle" font-size="16" font-weight="800">B</text>`;
 s+=`<rect x="${400}" y="${ky}" width="${5.5*u}" height="${5*u}" fill="rgba(242,184,75,.35)" stroke="#d49a1f" stroke-width="2"/><text x="${400+2.75*u}" y="${my+18}" text-anchor="middle" font-size="13" font-weight="800">5,5 cm</text><text x="${400+2.75*u}" y="${my-30}" text-anchor="middle" font-size="16" font-weight="800">C</text>`;
 return s+"</svg>"})();
const YOL=(()=>{let s=`<svg viewBox="0 0 520 90" width="520"><line x1="20" y1="45" x2="500" y2="45" stroke="#27234a" stroke-width="3"/>`;for(let i=0;i<=4;i++){const x=20+i*110;s+=`<line x1="${x}" y1="35" x2="${x}" y2="55" stroke="#27234a" stroke-width="2"/><text x="${x}" y="75" text-anchor="middle" font-size="13" font-weight="800">${i*100} km</text>`}
 return s+`<path d="M20 30 Q75 5 130 30" fill="none" stroke="#e86aa8" stroke-width="3"/><text x="75" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="#e86aa8">5 litre</text><line x1="${20+3.2*110}" y1="28" x2="${20+3.2*110}" y2="62" stroke="#7c5cd6" stroke-width="4"/><text x="${20+3.2*110}" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="#7c5cd6">320 km</text></svg>`})();
const HZ={
"5-1":{tema:"Geometrik Şekiller",sayfa:"5. sınıf ders kitabı (1. kitap), 1. tema “Hazır mıyız?” s. 14",dk:6,
 gorev:"Geometri Gezegeni'ne Yolculuk",hikaye:"Pi'nin roketi Geometri Gezegeni'ne gidiyor! Yakıt için cetvelle ölçme, açıları tanıma ve şekilleri bulma görevlerini tamamla.",
 kitapNot:"kitaptaki şekillerin kenarlarını cetvelle ölçün, kapı ve masa köşesiyle açıları karşılaştırın, mimari eserlerdeki şekilleri birlikte konuşun.",
 ist:[
 {tip:"ruler",beceri:"Cetvelle milimetre ölçme",baslik:"Ölçüm Atölyesi",pi:"Roketin parçalarını cetvelle ölçmeliyiz. Cetvelin <b>0</b> çizgisinden başlayan parçaların uzunluğunu <b>milimetre</b> olarak yaz.",
  soru:"Her parçanın uzunluğu kaç mm?",items:[{mm:43,ad:"Mor parça",lab:"A",col:"#9d84ea"},{mm:67,ad:"Mavi parça",lab:"B",col:"#4f9fe0"}],
  hatirla:"Cetvelde iki uzun çizgi arası 1 cm, en küçük aralık 1 mm'dir. 1 cm = 10 mm. Örneğin 4 cm'yi 3 küçük çizgi geçiyorsa uzunluk 43 mm'dir."},
 {tip:"angle",beceri:"Açıları dar, dik, geniş diye ayırma",baslik:"Açı Dedektifi",pi:"Kapı, raf ve kol açıları gibi bu açılar da gizemli! Gerekirse <b>dik açı kartını</b> (bir kitabın köşesi) açının üstüne koy ve karşılaştır.",
  soru:"Her açı dar mı, dik mi, geniş mi?",items:[{d:125,ctx:"Aralık kapı"},{d:90,ctx:"Raf köşesi"},{d:40,ctx:"Makas"}],
  hatirla:"Kitap köşesi dik açıdır (90°). Açı kitap köşesinden <b>küçükse dar</b>, tam üstüne oturuyorsa <b>dik</b>, köşeden <b>büyükse geniş</b> açıdır."},
 {tip:"mc",beceri:"Süslemelerde geometrik şekilleri tanıma",baslik:"Motif Avı",pi:"Bu motif, Türk mimarisindeki süslemelerden esinlendi. Hangi şekilleri görüyorsun?",svg:MOTIF,
  soru:"Motifte hangi şekiller var?",c:["Kare","Sekizgen","Üçgen","Sekiz köşeli yıldız","Daire"],a:[0,1,2,3],
  hatirla:"Kenar sayısına bak: 3 kenar üçgen, 4 eşit kenar ve dik açılar kare, 8 kenar sekizgendir. İki karenin biri 45° döndürülüp üst üste konunca sekiz köşeli yıldız oluşur. Motifte eğri çizgi yoksa daire de yoktur.",
  ek:"Mimar Sinan döneminde ustalar bu tür desenleri pergel ve cetvelle çizer, sonra taşa ya da ahşaba işlerdi."},
 {tip:"geo",beceri:"Noktalarla kapalı şekil oluşturma",baslik:"Yıldız Haritası",pi:"Yıldızları birleştirip takımyıldız çizelim! Köşeleri sen seç.",
  gorev:[{q:"3 kenarlı kapalı bir şekil (üçgen) çiz.",n:3},{q:"Bütün açıları dik olan 4 kenarlı bir şekil (kare ya da dikdörtgen) çiz.",n:4,dik:true}],
  hatirla:"Kapalı şekilde başladığın noktaya geri dönersin. Köşe sayısı kenar sayısına eşittir. Dikdörtgen ve karenin dört açısı da dik açıdır."},
 {tip:"mc",beceri:"Geometrik çizim araçları",baslik:"Araç Çantası",pi:"Mimarlar bu motifleri çizerken çantalarına neler koymuş olabilir?",soru:"Hangileri geometrik çizim aracıdır?",c:["Pergel","Cetvel","Gönye","Açıölçer","Termometre"],a:[0,1,2,3],
  hatirla:"Pergel çember çizer, cetvel düz çizgi çizer ve uzunluk ölçer, gönye dik açı oluşturur, açıölçer açıyı ölçer. Termometre sıcaklık ölçer."}
 ]},
"5-2":{tema:"Sayılar ve Nicelikler (1)",sayfa:"5. sınıf ders kitabı (1. kitap), 2. tema “Hazır mıyız?” s. 94 ve s. 110",dk:7,
 gorev:"Sayı Galaksisi Şifresi",hikaye:"Uzay istasyonunun kapısı sayı şifresiyle açılıyor. Sayıları okuyup yaz, basamakları bul, zihinden hızlı işlem yap ve kapıyı aç!",
 kitapNot:"kitaptaki sayıların okunuşlarını yazın, zihinden işlem ve tahmin sorularını sınıfça yarışarak çözün.",
 ist:[
 {tip:"mc",beceri:"Doğal sayıları okuma",baslik:"Sayı Telsizi",pi:"Telsizden bir sayı geliyor: <b>60 408</b>. Doğru okunuşu seç!",soru:"60 408 sayısının okunuşu hangisi?",
  c:["Altmış bin dört yüz sekiz","Altı bin dört yüz sekiz","Altmış bin kırk sekiz","Altı yüz dört bin sekiz"],a:0,
  hatirla:"Sayıyı sağdan üçerli bölüklere ayır: 60 | 408. Önce binler bölüğünü (altmış bin), sonra birler bölüğünü (dört yüz sekiz) oku. Sıfır olan basamak okunmaz."},
 {tip:"num",beceri:"Okunuşu verilen sayıyı rakamla yazma",baslik:"Şifre Yazıcı",pi:"Kapının şifre ekranına sayıları rakamla yaz.",
  items:[{l:"Otuz beş bin yetmiş:",a:["35070","35 070"]},{l:"Sekiz yüz iki bin altı yüz:",a:["802600","802 600"]}],
  hatirla:"Önce bin kelimesinden önceki kısmı (binler bölüğü) yaz, sonra kalan üç basamağı yaz. Boş kalan basamaklara 0 koy: otuz beş bin yetmiş → 35 | 070."},
 {tip:"dig",beceri:"Bölük ve basamak adları",baslik:"Bölük Kapısı",pi:"Bu sayıda <b>binler bölüğündeki</b> bütün rakamlara dokun.",sayi:"726315",soru:"726 315 sayısında binler bölüğündeki rakamları seç.",a:[0,1,2],
  hatirla:"Sağdan ilk üç basamak <b>birler bölüğü</b> (birler, onlar, yüzler), sonraki üç basamak <b>binler bölüğü</b>dür (binler, on binler, yüz binler)."},
 {tip:"num",beceri:"Zihinden toplama, çıkarma, çarpma, bölme",baslik:"Hızlı Hesap Turu",pi:"Roket motoru ısınıyor! Bu işlemleri kâğıt kullanmadan, zihninden yap.",
  items:[{l:"47 + 29 =",a:"76"},{l:"91 − 36 =",a:"55"},{l:"35 × 10 =",a:"350"},{l:"600 ÷ 100 =",a:"6"},{l:"80 ÷ 20 =",a:"4"}],
  hatirla:"29 eklemek için 30 ekleyip 1 çıkarabilirsin. 10 ile çarparken sayının sağına bir sıfır eklenir; 100'e bölerken sondaki iki sıfır atılır."},
 {tip:"mc",beceri:"İşlem sonucunu tahmin etme",baslik:"Tahmin Radarı",pi:"Hesaplamadan önce tahmin et: <b>398 + 207</b> yaklaşık kaçtır?",soru:"En yakın tahmin hangisi?",c:["Yaklaşık 600","Yaklaşık 500","Yaklaşık 700","Yaklaşık 800"],a:0,
  hatirla:"Sayıları en yakın yüzlüğe yuvarla: 398 ≈ 400, 207 ≈ 200. 400 + 200 = 600. Gerçek sonuç 605, tahmine çok yakın."},
 {tip:"num",beceri:"Doğal sayılarla problem çözme",baslik:"Yakıt Deposu",pi:"Roketin deposunda 2 480 litre yakıt var. Kalkışta 1 150 litre, yolda 875 litre kullanıldı. Depoda kaç litre kaldı?",
  items:[{l:"Kalan yakıt:",a:["455"],b:"litre"}],hatirla:"Önce kullanılanları topla: 1 150 + 875 = 2 025. Sonra depodakinden çıkar: 2 480 − 2 025 = 455."}
 ]},
"5-3":{tema:"Geometrik Nicelikler",sayfa:"5. sınıf ders kitabı (1. kitap), 3. tema “Hazır mıyız?” s. 140",dk:6,
 gorev:"Ölçü Birimleri Uzay Üssü",hikaye:"Uzay üssünü inşa ediyoruz. Doğru ölçü birimini seç, birimleri dönüştür ve zemini birim karelerle kapla!",
 kitapNot:"kitaptaki tahmin et–ölç tablosunu kendi sıranız ve kitabınızla doldurun, kare kâğıtlarla defterinizin yüzünü kaplayın.",
 ist:[
 {tip:"sort",beceri:"Uygun uzunluk ölçü birimini seçme",baslik:"Birim Rafları",pi:"Her ölçüm için en uygun birimi seç. Karta, sonra rafa dokun.",soru:"Hangisi hangi birimle ölçülür?",
  bins:["mm","cm","m","km"],items:[{t:"Silginin kalınlığı",b:0},{t:"Kalemin boyu",b:1},{t:"Defterin kenarı",b:1},{t:"Sınıfın uzunluğu",b:2},{t:"Okul bahçesinin kenarı",b:2},{t:"İki şehir arası yol",b:3},{t:"Karıncanın boyu",b:0}],
  hatirla:"Çok küçük uzunluklar mm, avucuna sığan nesneler cm, oda ve bahçe gibi büyük uzunluklar m, şehirler arası gibi çok uzun mesafeler km ile ölçülür. Temel birim metredir."},
 {tip:"num",beceri:"Uzunluk birimlerini dönüştürme",baslik:"Dönüştürücü",pi:"Üssün planındaki sayılar karışmış. Boşlukları doldur.",
  items:[{l:"1 m =",a:"100",b:"cm"},{l:"1 cm =",a:"10",b:"mm"},{l:"1 m =",a:"1000",b:"mm"},{l:"4 m =",a:"400",b:"cm"}],
  hatirla:"1 m = 100 cm, 1 cm = 10 mm. Bu yüzden 1 m = 100 × 10 = 1 000 mm."},
 {tip:"mc",beceri:"Uzunluk tahmini",baslik:"Göz Kararı",pi:"Elini aç ve başparmağınla serçe parmağın arasına bak (karış). Bir 5. sınıf öğrencisinin karışı yaklaşık ne kadardır?",soru:"En uygun tahmin hangisi?",
  c:["Yaklaşık 16 cm","Yaklaşık 16 mm","Yaklaşık 16 m","Yaklaşık 1 km"],a:0,hatirla:"Tahmin ederken bildiğin bir uzunlukla karşılaştır: 30 cm'lik cetvelin yarısı yaklaşık 15 cm'dir. Karış da buna yakındır."},
 {tip:"ruler",beceri:"Cetvelle ölçüp birim yazma",baslik:"Malzeme Kontrolü",pi:"Üs için kesilen bant parçasını ölç. Uzunluğu mm olarak yaz.",soru:"Bant kaç mm?",items:[{mm:58,ad:"Bant",lab:"",col:"#1f9d63"}],
  hatirla:"0'dan başlayan parçanın bittiği yere bak: 5 cm'yi 8 küçük çizgi geçiyor → 5 cm 8 mm = 58 mm."},
 {tip:"tiles",beceri:"Yüzeyi birim karelerle kaplama",baslik:"Zemin Döşeme",pi:"Üssün zeminini eş kare fayanslarla, <b>boşluk bırakmadan ve üst üste koymadan</b> kapla. Her kareye dokunarak fayans koy.",soru:"Zemini tamamen kapla, sonra kaç kare kullandığını yaz.",w:6,h:3,
  hatirla:"Bir yüzeyi boşluk ve taşma olmadan kaplayan birim karelerin sayısı o yüzeyin alanını verir. 6 sütun ve 3 satır varsa 6 × 3 = 18 kare gerekir."}
 ]},
"6-1":{tema:"Sayılar ve Nicelikler (1)",sayfa:"6. sınıf ders kitabı (1. kitap), 1. tema “Hazır mıyız?” s. 14",dk:6,
 gorev:"Çarpan Yıldız Sistemi",hikaye:"Çarpan Yıldız Sistemi'nde gezegenler sayı örüntüleriyle dizilmiş. Çarpanları ve katları bulan pilotlar geçebilir!",
 kitapNot:"kitaptaki çarpma tablolarını doldurun ve örüntüleri 10. adıma kadar devam ettirin.",
 ist:[
 {tip:"sort",beceri:"Çarpan ve çarpımı ayırt etme",baslik:"Etiket Makinesi",pi:"<b>8 × 9 = 72</b> ve <b>15 × 4 = 60</b> işlemlerindeki sayıları doğru etikete yerleştir.",soru:"Hangisi çarpan, hangisi çarpım?",
  bins:["Çarpan","Çarpım"],items:[{t:"8",b:0},{t:"9",b:0},{t:"72",b:1},{t:"15",b:0},{t:"4",b:0},{t:"60",b:1}],
  hatirla:"Çarpılan sayıların her biri <b>çarpan</b>, işlemin sonucu <b>çarpım</b>dır. 72 = 8 × 9 olduğu için 8 ve 9, 72'nin çarpanlarıdır."},
 {tip:"seq",beceri:"Sayı örüntüsünü sürdürme (katlar)",baslik:"Gezegen Dizisi",pi:"Gezegenler eşit aralıklarla dizilmiş. Sıradaki dört gezegenin numarasını yaz.",soru:"Örüntüleri devam ettir.",
  items:[{bas:[6,12,18,24],n:4},{bas:[9,18,27,36],n:4}],hatirla:"Her adımda aynı sayı ekleniyor: 6, 12, 18… dizisinde her adım 6 artar. Bu sayılar 6'nın katlarıdır: 6×1, 6×2, 6×3…"},
 {tip:"mc",beceri:"Örüntü ile kat ilişkisi",baslik:"Kural Bulucu",pi:"6, 12, 18, 24, … örüntüsündeki sayıların hepsi 6 ile nasıl bir ilişkide?",soru:"Hangisi doğru?",c:["Hepsi 6'nın katıdır","Hepsi 6'nın çarpanıdır","Hepsi tek sayıdır","Hepsi 6'dan küçüktür"],a:0,
  hatirla:"Bir sayıyı 1, 2, 3, … ile çarparak elde edilen sayılar o sayının <b>katları</b>dır. 6, 12'nin bir çarpanı; 12 ise 6'nın bir katıdır."},
 {tip:"pair",beceri:"Bir sayıyı iki çarpanın çarpımı olarak yazma",baslik:"Arsa Planlayıcı",pi:"Alanı <b>24 m²</b> olan dikdörtgen arsalar çizeceğiz. Kenar uzunlukları doğal sayı olsun. Farklı kenar çiftleri bul!",soru:"Çarpımı 24 olan sayı çiftlerini yaz.",hedef:24,gerek:3,
  hatirla:"Dikdörtgenin alanı = kısa kenar × uzun kenar. 24'ü veren çiftler: 1×24, 2×12, 3×8, 4×6. Bu sayıların hepsi 24'ün çarpanlarıdır."}
 ]},
"6-2":{tema:"Veriden Olasılığa",sayfa:"6. sınıf ders kitabı (1. kitap), 2. tema “Hazır mıyız?” s. 62",dk:5,
 gorev:"Şans Bulutsusu",hikaye:"Şans Bulutsusu'nda bazı olaylar kesin, bazıları imkânsız, bazıları ise şansa bağlı. Olasılık pusulasını kullanmayı hatırlayalım!",
 kitapNot:"kitaptaki olayların olasılığını sınıfça tahmin edip olasılık spektrumunda işaretleyin, tahminlerinizin nedenlerini tartışın.",
 ist:[
 {tip:"sort",beceri:"Olayları imkânsız–kesin arasında yerleştirme",baslik:"Olasılık Pusulası",pi:"Her olayın olma olasılığını düşün ve doğru bölgeye yerleştir.",soru:"Olaylar olasılık spektrumunda nereye düşer?",
  bins:["İmkânsız (0)","Eşit şans (½)","Kesin (1)"],items:[{t:"Bir zar atıldığında 7 gelmesi",b:0},{t:"Yazı-tura atıldığında yazı gelmesi",b:1},{t:"Pazartesiden sonra salı gelmesi",b:2},{t:"Bir doğal sayının hem tek hem çift olması",b:0},{t:"1'den 10'a kadar numaralı kartlardan çift sayı çekilmesi",b:1},{t:"Sadece kırmızı top olan torbadan kırmızı top çekilmesi",b:2}],
  hatirla:"Hiç gerçekleşemeyen olayın olasılığı 0 (imkânsız), mutlaka gerçekleşen olayın olasılığı 1 (kesin)dir. İki sonucun şansı eşitse olasılık ½'dir."},
 {tip:"slider",beceri:"Olasılığı 0 ile 1 arasında tahmin etme",baslik:"Torba Deneyi",pi:"Torbada <b>3 kırmızı</b> ve <b>1 mavi</b> top var. Bakmadan bir top çekiyorsun. Kırmızı gelme olasılığını çizgide göster.",
  svg:`<svg viewBox="0 0 220 90" width="220"><path d="M30 20 Q110 0 190 20 L175 85 L45 85 Z" fill="#f3f0fd" stroke="#9d84ea" stroke-width="3"/>${[[70,55,"#ef4444"],[100,62,"#ef4444"],[130,55,"#ef4444"],[160,62,"#3b82f6"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="13" fill="${c}"/>`).join("")}</svg>`,
  soru:"Sürgüyü uygun yere getir.",a:.75,tol:.13,hatirla:"4 topun 3'ü kırmızı. Kırmızı gelme şansı mavi gelme şansından fazla: ½'den büyük ama 1'den küçük. Yaklaşık 4'te 3, yani 0,75."},
 {tip:"mc",beceri:"Daha olası olanı karşılaştırma",baslik:"Hangisi Daha Olası?",pi:"Çarkıfelek 8 eş parçaya bölünmüş: 5 parça sarı, 2 parça yeşil, 1 parça mor.",
  svg:(()=>{let s='<svg viewBox="0 0 200 200" width="200">';const C=["#f2b84b","#f2b84b","#f2b84b","#f2b84b","#f2b84b","#1f9d63","#1f9d63","#7c5cd6"];C.forEach((c,i)=>{const a1=i*Math.PI/4,a2=(i+1)*Math.PI/4;s+=`<path d="M100 100 L${100+90*Math.cos(a1)} ${100+90*Math.sin(a1)} A90 90 0 0 1 ${100+90*Math.cos(a2)} ${100+90*Math.sin(a2)} Z" fill="${c}" stroke="#fff" stroke-width="3"/>`});return s+'<polygon points="100,2 92,18 108,18" fill="#27234a"/></svg>'})(),
  soru:"Çark çevrildiğinde hangi renkte durma olasılığı en yüksektir?",c:["Sarı","Yeşil","Mor","Hepsi eşit"],a:0,hatirla:"Hangi renk daha çok parçaya sahipse o rengin gelme olasılığı daha yüksektir. Sarı 8 parçanın 5'ini kaplıyor."},
 {tip:"mc",beceri:"Tahmini gerekçelendirme",baslik:"Gerekçe Ver",pi:"Ela: “Zarı 5 kez attım, hiç 6 gelmedi. Bir sonraki atışta 6 gelmesi kesin!” diyor.",soru:"Ela haklı mı?",
  c:["Hayır, her atışta 6 gelme şansı aynıdır","Evet, sıra artık 6'dadır","Evet, 6 gelme olasılığı 1 olmuştur","Hayır, 6 gelmesi artık imkânsızdır"],a:0,
  hatirla:"Zar önceki atışları hatırlamaz. Her atışta 1'den 6'ya kadar her sayının gelme şansı eşittir; hiçbir sonuç kesin değildir."}
 ]},
"6-3":{tema:"Sayılar ve Nicelikler (2)",sayfa:"6. sınıf ders kitabı (1. kitap), 3. tema “Hazır mıyız?” s. 86–88",dk:7,
 gorev:"Ondalık Nebulası",hikaye:"Ondalık Nebulası'nda her şey parçalara bölünmüş! Modelleri oku, kesirlerle işlem yap ve doğru ölçümü bul.",
 kitapNot:"kitaptaki modelleri ve problemleri çözün; tahta parçasının ölçüm görsellerini sınıfça tartışın.",
 ist:[
 {tip:"grid",mod:"oku",v:37,beceri:"Modelden ondalık gösterim yazma",baslik:"Model Okuyucu",pi:"100 eş kareden oluşan bütünün boyalı kısmını ondalık gösterimle yaz.",soru:"Boyalı kısım bütünün ne kadarı?",a:["0,37"],
  hatirla:"Bütün 100 eş parçaya bölünmüşse her parça 0,01'dir (yüzde bir). 37 parça boyalı → 37 yüzde bir = 0,37."},
 {tip:"grid",mod:"boya",v:60,beceri:"Ondalık gösterimi modelle gösterme",baslik:"Boya Robotu",pi:"Şimdi sıra sende: modelde <b>0,6</b>'yı boya. İpucu: ▲ bir sütunu (onda bir) birden boyar.",soru:"0,6'yı modelde göster.",
  hatirla:"0,6 = 6 onda bir = 60 yüzde bir. 10 sütundan 6 sütunu boyamak yeterli."},
 {tip:"mc",beceri:"Bölme sonucunun 1'den büyük ya da küçük olması",baslik:"Süt Paylaşımı",pi:"4 ineğin günlük toplam sütü <b>6 litre</b>. Her inekten eşit süt alınıyor.",soru:"Bir inekten günde kaç litre süt alınır?",c:["1,5 litre","2,4 litre","0,6 litre","24 litre"],a:0,
  hatirla:"6 ÷ 4 = {6/4} = 1 {2/4} = 1,5. Bölünen bölenden büyükse sonuç 1'den büyüktür; küçükse sonuç 1'den küçük olur (ör. 3 ÷ 4 = 0,75)."},
 {tip:"mc",beceri:"Paydaları eşit kesirlerde toplama",baslik:"Pizza Gemisi",pi:"Pizzanın {2/8}'ini Ali, {3/8}'ini Zeynep yedi.",soru:"İkisi birlikte pizzanın ne kadarını yedi?",c:["{5/8}","{5/16}","{6/8}","{1/8}"],a:0,
  hatirla:"Paydaları eşit kesirler toplanırken paylar toplanır, payda aynı kalır: {2/8} + {3/8} = {5/8}. Parçaların büyüklüğü değişmez."},
 {tip:"num",beceri:"Bir çokluğun kesir kadarını bulma",baslik:"Kargo Ambarı",pi:"Ambardaki 120 kolinin {3/8}'i mavi, geri kalanı yeşil.",items:[{l:"Mavi koli sayısı:",a:"45"},{l:"Yeşil koli sayısı:",a:"75"}],
  hatirla:"Önce 1 parçayı bul: 120 ÷ 8 = 15. 3 parça → 3 × 15 = 45 mavi. Kalan: 120 − 45 = 75 yeşil."},
 {tip:"mc",pics:true,beceri:"Cetvelle doğru ölçme",baslik:"Ölçüm Hakemi",pi:"Uzay mühendisleri 90 cm'lik bir tahtayı 30 cm'lik cetvellerle ölçtü. Cetvellerin yerleşimine dikkat et!",soru:"Hangi ölçüm doğru yapılmış?",
  c:[PLANK([0,30,60],"A"),PLANK([0,24,52],"B"),PLANK([0,33,63],"C"),PLANK([-4,26,56],"D")],a:0,
  hatirla:"Doğru ölçüm için cetvel 0'dan başlar, cetveller arasında boşluk kalmaz ve üst üste binmez. B'de cetveller üst üste binmiş, C'de aralarında boşluk var, D'de cetvelin 0 çizgisi tahtanın ucuna denk getirilmemiş, cetvel tahtanın dışından başlıyor."}
 ]},
"6-4":{tema:"İstatistiksel Araştırma Süreci",sayfa:"6. sınıf ders kitabı (1. kitap), 4. tema “Hazır mıyız?” s. 164",dk:6,
 gorev:"Veri Kâşifleri Üssü",hikaye:"Okul gezisi için veri toplayacağız! Araştırma sorusu kur, veri türlerini ayır ve grafiği yorumla.",
 kitapNot:"kitaptaki okul gezisi araştırma sorusunu sınıfça belirleyin ve grafiği yorumlayarak tartışın.",
 ist:[
 {tip:"mc",beceri:"Veriyle cevaplanabilen araştırma sorusu",baslik:"Soru Seçici",pi:"Gezi için sınıfın görüşünü öğrenmek istiyoruz. Hangisi veri toplayarak cevaplanabilecek bir araştırma sorusudur?",soru:"En uygun araştırma sorusu hangisi?",
  c:["Sınıfımızdaki öğrenciler geziye en çok hangi yere gitmek istiyor?","Müze güzel midir?","Geziye ne zaman gideceğiz?","Benim en sevdiğim yer neresi?"],a:0,
  hatirla:"İyi bir araştırma sorusu birden çok kişiden veri toplanarak cevaplanır ve cevapları kişiden kişiye değişir. Tek kişinin görüşü ya da tek bir cevabı olan soru araştırma sorusu değildir."},
 {tip:"sort",beceri:"Kategorik ve nicel veriyi ayırma",baslik:"Veri Kutuları",pi:"Toplanan verileri doğru kutuya koy.",soru:"Veri kategorik mi, nicel mi?",bins:["Kategorik veri","Nicel veri"],
  items:[{t:"En sevilen gezi yeri",b:0},{t:"Kardeş sayısı",b:1},{t:"Göz rengi",b:0},{t:"Okula geliş süresi (dakika)",b:1},{t:"Ulaşım aracı",b:0},{t:"Bir haftada okunan kitap sayısı",b:1}],
  hatirla:"<b>Kategorik veri</b> bir grubu, türü ya da adı bildirir (renk, yer, araç). <b>Nicel veri</b> sayma ya da ölçme ile elde edilen sayılardır (kaç tane, kaç dakika)."},
 {tip:"mc",beceri:"Veri toplama aracı ve görselleştirme",baslik:"Araç Seçimi",pi:"Sınıftaki 28 öğrenciye “Geziye nereye gidelim?” diye soracağız ve sonucu göstereceğiz.",soru:"Hangisi en uygun yoldur?",
  c:["Anketle veri toplayıp sütun grafiğinde göstermek","Tek bir öğrenciye sorup tabloya yazmak","Termometreyle ölçüp çizgi grafiği çizmek","Hiç veri toplamadan karar vermek"],a:0,
  hatirla:"Çok kişinin görüşü anket ile toplanır. Kategorik veriler (gezi yerleri) sıklık tablosu ve sütun grafiği ile karşılaştırılabilir şekilde gösterilir."},
 {tip:"mc",beceri:"Sütun grafiğini okuma ve yorumlama",baslik:"Grafik Teleskobu",pi:"Öğrencilere gitmek istedikleri yer soruldu. Grafiği incele.",svg:BAR("Gitmek İstenen Gezi Yerleri",[["Müze",9],["Planetaryum",12],["Hayvanat B.",5],["Kale",2]],14,2,"Öğrenci sayısı"),
  soru:"Grafiğe göre hangisi doğrudur?",c:["Planetaryumu seçen öğrenci sayısı, kaleyi seçenlerden 10 fazladır","En az öğrenci müzeyi seçmiştir","Ankete 20 öğrenci katılmıştır","Hayvanat bahçesini seçenler müzeyi seçenlerden fazladır"],a:0,
  hatirla:"Sütunun boyu, o kategoriyi seçen kişi sayısını gösterir. Planetaryum 12, kale 2 → fark 10. Toplam katılımcı: 9 + 12 + 5 + 2 = 28."}
 ]},
"7-1":{tema:"Sayılar ve Nicelikler (1)",sayfa:"7. sınıf ders kitabı (1. kitap), 1. tema “Neler biliyoruz?” s. 14",dk:7,
 gorev:"Galaksi Gezisi Bütçesi",hikaye:"Pi ve ailesi 320 km uzaktaki Uzay Müzesi'ne gidecek. Otomobil mi, otobüs mü daha ekonomik? Kesir, ondalık ve yüzde bilgilerini kullanarak hesapla!",
 kitapNot:"kitaptaki “Seyahat Ederken Tasarruf Et!” etkinliğini sınıfça çözün; otomobil ve tren maliyetlerini karşılaştırın.",
 ist:[
 {tip:"num",beceri:"Sayı doğrusunda orantılı düşünme",baslik:"Yakıt Hesabı",pi:"Otomobil her <b>100 km</b>'de <b>5 litre</b> yakıt harcıyor. Sayı doğrusundan yararlan.",svg:YOL,
  items:[{l:"320 km'de harcanan yakıt:",a:"16",b:"litre"}],hatirla:"Her 100 km için 5 litre: 300 km → 15 litre. Kalan 20 km, 100 km'nin beşte biridir → 1 litre. Toplam 16 litre."},
 {tip:"num",beceri:"Ondalık gösterimlerle çarpma ve toplama",baslik:"Pompa Başında",pi:"Benzinin litresi <b>52,50 TL</b>, otoyol ücreti <b>180 TL</b>. 16 litre benzin alınacak.",
  items:[{l:"Benzine ödenen:",a:["840","840,00","840,0"],b:"TL"},{l:"Otomobille toplam yol maliyeti:",a:["1020","1020,00","1 020"],b:"TL"}],
  hatirla:"16 × 52,50: önce virgülü yokmuş gibi 16 × 5250 = 84 000, sonra 2 ondalık basamak say → 840,00. Otoyolu ekle: 840 + 180 = 1 020 TL."},
 {tip:"num",beceri:"Bir bütünün kesir kadarını bulma",baslik:"Mola Noktası",pi:"Aile yolun önce {3/8}'ini, moladan sonra {1/8}'ini gitti. 320 km'lik yolun kaç km'si kaldı?",
  items:[{l:"Gidilen yol:",a:"160",b:"km"},{l:"Kalan yol:",a:"160",b:"km"}],hatirla:"{3/8} + {1/8} = {4/8} = {1/2}. Yolun yarısı gidildi: 320 ÷ 2 = 160 km. Kalan da {4/8}, yani 160 km."},
 {tip:"num",beceri:"Yüzde ile indirim hesaplama",baslik:"Bilet Gişesi",pi:"Otobüs bileti kişi başı <b>400 TL</b>. Öğrencilere <b>%25</b>, öğretmenlere <b>%10</b> indirim var. Pi (öğrenci), annesi (öğretmen) ve babası bilet alıyor.",
  items:[{l:"Pi'nin bileti:",a:"300",b:"TL"},{l:"Annesinin bileti:",a:"360",b:"TL"},{l:"Üç biletin toplamı:",a:"1060",b:"TL"}],
  hatirla:"%25 = {25/100} = {1/4}. 400'ün {1/4}'ü 100 → 400 − 100 = 300. %10 = {1/10}: 400'ün onda biri 40 → 360. Toplam: 300 + 360 + 400 = 1 060 TL."},
 {tip:"mc",beceri:"Sonuçları karşılaştırıp karar verme",baslik:"Karar Anı",pi:"Otomobil: 1 020 TL, otobüs: 1 060 TL.",soru:"Gidiş için hangisi daha ekonomiktir, fark ne kadardır?",
  c:["Otomobil, 40 TL daha ucuz","Otobüs, 40 TL daha ucuz","İkisi eşit","Otomobil, 140 TL daha ucuz"],a:0,hatirla:"Küçük maliyet daha ekonomiktir: 1 060 − 1 020 = 40 TL. Karar verirken yolculuk süresi, konfor gibi başka etkenler de düşünülebilir."}
 ]},
"7-2":{tema:"Geometrik Nicelikler (1)",sayfa:"7. sınıf ders kitabı (1. kitap), 2. tema “Neler biliyoruz?” s. 118",dk:6,
 gorev:"Kutu Fabrikası Uydusu",hikaye:"Uydudaki kutu fabrikası çalışmaya başlıyor! Alan birimlerini dönüştür, şekillerin alanlarını bul ve doğru açınımları seç.",
 kitapNot:"kitaptaki alan birimleri şemasını, paralel doğrular arasındaki şekilleri ve küp açınımlarını sınıfça inceleyin; açınımları kesip katlayarak deneyin.",
 ist:[
 {tip:"mc",beceri:"Alan ölçme birimlerini dönüştürme",baslik:"Birim Labirenti",pi:"Başlangıç değeri: <b>0,06 km²</b>. Buna eşit olan bütün ölçüleri seç.",soru:"0,06 km² hangilerine eşittir?",
  c:["60 000 m²","600 m²","6 000 000 dm²","600 000 000 cm²","6 000 dm²"],a:[0,2,3],
  hatirla:"Alan birimleri yüzer yüzer büyür: 1 km² = 1 000 000 m², 1 m² = 100 dm² = 10 000 cm². 0,06 km² = 60 000 m² = 6 000 000 dm² = 600 000 000 cm²."},
 {tip:"num",beceri:"Üçgen, paralelkenar ve dikdörtgenin alanı",baslik:"Panel Ölçümü",pi:"k ve m doğruları paraleldir ve aralarındaki uzaklık <b>5 cm</b>. Şekillerin alanlarını bul.",svg:PARAL,
  items:[{l:"A üçgeni:",a:"15",b:"cm²"},{l:"B paralelkenarı:",a:"35",b:"cm²"},{l:"C dikdörtgeni:",a:["27,5","27,50"],b:"cm²"}],
  hatirla:"Paralel doğrular arasındaki bütün şekillerin yüksekliği aynıdır: 5 cm. Üçgen: taban × yükseklik ÷ 2 = 6 × 5 ÷ 2 = 15. Paralelkenar: taban × yükseklik = 7 × 5 = 35. Dikdörtgen: 5,5 × 5 = 27,5."},
 {tip:"mc",pics:"kucuk",beceri:"Küpün açınımını tanıma",baslik:"Kutu Kalıpları",pi:"Bu kalıplardan hangileri katlandığında bir <b>küp</b> oluşturur?",soru:"Küp açınımı olanları seç.",
  c:[NET([[1,0],[0,1],[1,1],[2,1],[1,2],[1,3]],"A"),NET([[0,0],[1,0],[2,0],[1,1],[1,2],[1,3]],"B"),NET([[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],"C"),NET([[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],"D"),NET([[0,0],[1,0],[2,0],[3,0],[4,0],[1,1]],"E")],a:[0,1,2],
  hatirla:"Küp açınımında 6 kare olur; katlandığında yüzler üst üste binmemeli. 2 × 3'lük dikdörtgen (D) katlanınca bazı yüzler çakışır. Bir sırada 4'ten fazla kare (E) olursa da küp kapanmaz.",
  ek:"Küpün 11 farklı açınımı vardır. Kâğıttan kesip katlayarak deneyebilirsin!"},
 {tip:"mc",beceri:"Dikdörtgenin alanı ve çevresi ilişkisi",baslik:"Etiket Kesimi",pi:"Kutunun üst yüzü 8 cm × 6 cm'lik bir dikdörtgen.",soru:"Üst yüzün alanı ve çevresi nedir?",c:["Alan 48 cm², çevre 28 cm","Alan 28 cm², çevre 48 cm","Alan 48 cm², çevre 14 cm","Alan 14 cm², çevre 28 cm"],a:0,
  hatirla:"Alan = kısa kenar × uzun kenar = 6 × 8 = 48 cm² (kare birim). Çevre = 2 × (6 + 8) = 28 cm (uzunluk birimi)."}
 ]},
"7-3":{tema:"İstatistiksel Araştırma Süreci",sayfa:"7. sınıf ders kitabı (1. kitap), 3. tema “Neler biliyoruz?” s. 160",dk:6,
 gorev:"Veri Gözlemevi",hikaye:"Gözlemevi ekibi 7. sınıfların okuma alışkanlığını inceliyor. Araştırma sorusunu kur, veriyi özetle ve en uygun temsilciyi seç!",
 kitapNot:"kitaptaki okunan sayfa sayıları tablosunu inceleyip Nehir, Beril ve Mert'in yorumlarını sınıfça tartışın.",
 ist:[
 {tip:"mc",beceri:"Araştırma sorusu oluşturma",baslik:"Soru Teleskobu",pi:"Bir sınıftaki öğrencilerin bir haftada okudukları sayfa sayıları toplandı.",soru:"Bu veriye uygun araştırma sorusu hangisi?",
  c:["7/B sınıfındaki öğrenciler bir haftada kaçar sayfa kitap okuyor?","Kitap okumak faydalı mıdır?","En sevdiğim kitap hangisi?","Okul kütüphanesi kaçta açılıyor?"],a:0,
  hatirla:"Araştırma sorusu, toplanan veriyle cevaplanabilmeli ve cevabı kişiden kişiye değişmelidir (değişkenlik). “Faydalı mı?” gibi görüş soruları veriyle ölçülmez."},
 {tip:"num",beceri:"Aritmetik ortalama, ortanca, tepe değer",baslik:"Özet Makinesi",pi:"5 öğrencinin bir günde okuduğu sayfa sayıları: <b>12, 20, 20, 25, 33</b>",
  items:[{l:"Aritmetik ortalama:",a:"22"},{l:"Ortanca:",a:"20"},{l:"Tepe değer:",a:"20"}],
  hatirla:"Aritmetik ortalama: toplam ÷ veri sayısı = 110 ÷ 5 = 22. Ortanca: veriler sıralanınca tam ortadaki değer (3. veri) = 20. Tepe değer: en çok tekrar eden değer = 20."},
 {tip:"mc",beceri:"Uç değerin merkeze etkisi",baslik:"Uç Değer Alarmı",pi:"7 öğrencinin okuduğu sayfa sayıları: <b>18, 20, 21, 22, 24, 25, 150</b>. Bir öğrenci çok fazla okumuş!",soru:"Bu veri setinin merkezini en iyi hangisi temsil eder?",
  c:["Ortanca (22), çünkü uç değerden etkilenmez","Aritmetik ortalama (40), çünkü bütün verileri kullanır","En büyük değer (150)","Tepe değer, çünkü her zaman en doğrusudur"],a:0,
  hatirla:"Uç değer (150) aritmetik ortalamayı büyütür: toplam 280 ÷ 7 = 40, ama öğrencilerin çoğu 18–25 arasında okumuş. Ortanca uç değerden etkilenmez. Bu veri setinde tekrar eden değer olmadığı için tepe değer yoktur."},
 {tip:"mc",beceri:"Nicel veriyi görselleştirme aracı seçme",baslik:"Grafik Seçimi",pi:"26 öğrencinin okuduğu sayfa sayıları (88, 95, 118, 132, … 438 gibi) sınıflandırılıp gösterilecek.",soru:"Bu çok sayıdaki nicel veriyi incelemek için hangisi daha uygundur?",
  c:["Kök-yaprak gösterimi ya da gruplandırılmış sıklık tablosu","Daire grafiği","Resim grafiği","Hiç görselleştirmeden yorumlamak"],a:0,
  hatirla:"Çok sayıda nicel veri; sıralanıp gruplandırıldığında (kök-yaprak gösterimi, aralıklı sıklık tablosu, sütun grafiği) dağılımı kolay görülür. Daire grafiği bütünün parçalarını gösteren kategorik veriler için uygundur."}
 ]},
"7-4":{tema:"Dönüşüm",sayfa:"7. sınıf ders kitabı (1. kitap), 4. tema “Neler biliyoruz?” s. 202",dk:5,
 gorev:"Ayna Gezegeni",hikaye:"Ayna Gezegeni'nde her şeyin bir yansıması var! Şekillerin simetri doğrusuna göre simetriğini çizerek gezegenin kapısını aç.",
 kitapNot:"kitaptaki şekillerin simetrilerini kareli ve noktalı kâğıtta çizin; aynayla kontrol edin.",
 ist:[
 {tip:"sym",beceri:"Dikey doğruya göre simetri çizme",baslik:"Dikey Ayna",pi:"Simetrik şekil, simetri doğrusuna göre <b>ters yüz olur</b> ve her köşe doğruya <b>eşit uzaklıkta</b> kalır.",
  gorev:[{eksen:"dikey",a:5,v:[[1,1],[3,1],[4,4],[2,5]]},{eksen:"dikey",a:6,v:[[7,2],[10,1],[9,5]]}],
  hatirla:"Dikey doğruya göre simetride noktalar aynı satırda kalır; doğruya uzaklık korunur. Doğrunun 4 kare solundaki köşe, simetrikte 4 kare sağına gelir."},
 {tip:"sym",beceri:"Yatay doğruya göre simetri çizme",baslik:"Yatay Ayna",pi:"Şimdi ayna yatay! Bu kez noktalar aynı sütunda kalır, doğrunun altına yansır.",
  gorev:[{eksen:"yatay",a:4,v:[[3,1],[7,1],[8,3],[2,3]]}],
  hatirla:"Yatay doğruya göre simetride her köşe aynı sütunda kalır. Doğrunun 3 kare üstündeki köşe, simetrikte 3 kare altına gelir."},
 {tip:"mc",beceri:"Simetriğin özelliklerini açıklama",baslik:"Ayna Kuralları",pi:"Bir şekli simetri doğrusuna göre yansıttık.",soru:"Hangisi her zaman doğrudur?",
  c:["Şekil ile simetriği eştir; karşılıklı noktalar doğruya eşit uzaklıktadır","Simetrik şekil her zaman daha büyük olur","Simetrik şekil doğrunun aynı tarafında kalır","Simetride şeklin kenar sayısı değişir"],a:0,
  hatirla:"Yansımada şeklin boyutu ve biçimi değişmez (eş şekiller oluşur), yalnızca yönü ters döner. Karşılıklı noktaları birleştiren doğru parçası simetri doğrusuna diktir ve onu ortalar."}
 ]},
/* 8. sınıf · Cebirsel İfadeler ve Özdeşlikler: ön bilgi ölçümü. uret() her açılışta yeni sayılarla aynı becerileri yoklar. */
"8-3c":{ad:"Keşif Görevi",tema:"Cebirsel İfadeler ve Özdeşlikler",dk:12,sonra:["Dikdörtgenlerle Cebir","cebir-dikdortgen.html"],
 gorev:"Cebir Gezegeni'ne Keşif",hikaye:"Pi'nin roketi Cebir Gezegeni'ne iniyor! Konuya başlamadan önce terimleri, dört işlemi, dağılma özelliğini, dikdörtgen ve kareyi yoklayalım.",
 uret(){
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),E=(...k)=>{const S=k.length===3?["x²","x",""]:["x",""];let o="";k.forEach((v,i)=>{if(!v)return;const m=Math.abs(v),y=(S[i]&&m===1?"":m)+S[i];o+=o?(v<0?" − ":" + ")+y:(v<0?"−":"")+y});return o};
  const DIK=(w,h,lw,lh,f,bol)=>{const x=70,y=30;return `<svg viewBox="0 0 ${x+w+20} ${y+h+14}" width="${x+w+20}" font-weight="800" fill="#27234a"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="#3b2f7d" stroke-width="2.5"/>${bol?`<line x1="${x+bol}" y1="${y}" x2="${x+bol}" y2="${y+h}" stroke="#3b2f7d" stroke-width="2" stroke-dasharray="6 4"/>`:""}${bol?`<text x="${x+bol/2}" y="${y-9}" text-anchor="middle" font-size="19">${lw[0]}</text><text x="${x+bol+(w-bol)/2}" y="${y-9}" text-anchor="middle" font-size="19">${lw[1]}</text>`:`<text x="${x+w/2}" y="${y-9}" text-anchor="middle" font-size="19">${lw}</text>`}<text x="${x-10}" y="${y+h/2+6}" text-anchor="end" font-size="19">${lh}</text></svg>`};
  const fk=(a,b,...y)=>{let v;do v=r(a,b);while(y.includes(v));return v},a=r(3,6),b=fk(2,6,a),c=fk(4,9,a,b),
   t1=[r(2,4),r(3,6),r(1,3),r(1,2)],t2=[r(4,6),r(1,3),r(4,7)],
   c1=[r(4,6),r(3,5),r(1,3),r(1,2)],c2=[r(4,6),r(5,7),r(1,3),r(1,4)],
   k=r(3,5),m=fk(2,6,k),d1=[r(2,3),r(1,3),r(1,3)],d2=[r(2,3),r(1,3)],
   p=[2,r(2,4)],q=[2,r(3,4)],bl=r(2,4),bk=[r(1,3),r(2,4)],bb=r(2,4),u=r(7,12),v=r(3,6),ka=r(5,9),kb=r(2,4)*2+1;
  const h1=r(3,6),h2=r(2,4),h3=r(4,7),h4=r(3,6);
  return [
 {tip:"kat",beceri:"Terim ve katsayı",baslik:"İfadenin Parçaları",pi:`Cebirsel ifade: <b>${a}x − ${b}y + ${c}</b>. Düğmelerle sayıları ayarla.`,
  items:[{l:"Terim sayısı:",t:[""],a:[3],tz:[[[2],"Sabit terim de bir terimdir."]]},{l:"x’in katsayısı:",t:[""],a:[a]},{l:"y’nin katsayısı:",t:[""],a:[-b],tz:[[[b],"Terimin önündeki işaret katsayıya aittir."]]},{l:"Sabit terim:",t:[""],a:[c]}],
  hatirla:`Terimler, toplama ve çıkarma işaretlerinin ayırdığı parçalardır: ${a}x, −${b}y ve ${c}. Harfin önündeki sayı, işaretiyle birlikte katsayıdır.`},
 {tip:"sort",beceri:"Benzer terimleri tanıma",baslik:"Benzerler Kampı",pi:"Yalnız <b>benzer terimler</b> toplanıp çıkarılabilir. Her terimi kampına yerleştir.",soru:"Terimleri benzerleriyle bir araya getir.",bins:["x² terimleri","x terimleri","Sabit terimler"],
  items:[{t:"3x²",b:0},{t:"−x²",b:0},{t:"5x",b:1},{t:"−x",b:1},{t:"8",b:2},{t:"−4",b:2}],
  hatirla:"Harfi ve harfin kuvveti aynı olan terimler benzerdir. x ile x² benzer değildir; biri uzunluk, diğeri kare alanı gibi düşünülebilir."},
 {tip:"kat",beceri:"Cebirsel ifadelerde toplama",baslik:"Toplama İstasyonu",pi:"Benzer terimleri kendi aralarında topla. Katsayıları <b>−</b> ve <b>+</b> ile ayarla.",
  items:[{l:`(${E(t1[0],t1[1])}) + (${E(t1[2],-t1[3])}) =`,t:["x",""],a:[t1[0]+t1[2],t1[1]-t1[3]],tz:[[[t1[0]+t1[2],t1[1]+t1[3]],"İkinci parantezdeki sayının işareti eksi."]]},
   {l:`${E(t2[0],t2[1])} + x − ${t2[2]} =`,t:["x",""],a:[t2[0]+1,t2[1]-t2[2]],tz:[[[t2[0],t2[1]-t2[2]],"Yalnız duran x’in katsayısı 1’dir."]]}],
  hatirla:"x’li terimlerin katsayıları toplanır, sayılar kendi arasında toplanır. Örnek: (2x + 3) + (x − 1) = 3x + 2."},
 {tip:"kat",beceri:"Cebirsel ifadelerde çıkarma",baslik:"Çıkarma Geçidi",pi:"Parantezin önünde <b>eksi</b> var. İçerideki işaretlere ne olur?",
  items:[{l:`(${E(c1[0],c1[1])}) − (${E(c1[2],-c1[3])}) =`,t:["x",""],a:[c1[0]-c1[2],c1[1]+c1[3]],tz:[[[c1[0]-c1[2],c1[1]-c1[3]],"Yalnız ilk terim çıkarılmış. Eksi, parantezdeki bütün terimlerin işaretini değiştirir."]]},
   {l:`(${E(c2[0],c2[1])}) − (${E(c2[2],c2[3])}) =`,t:["x",""],a:[c2[0]-c2[2],c2[1]-c2[3]],tz:[[[c2[0]-c2[2],c2[1]+c2[3]],"İkinci terim de çıkarılmalı."]]}],
  hatirla:"Çıkarılan parantezdeki her terimin işareti değişir: (5x + 4) − (2x − 1) = 5x + 4 − 2x + 1 = 3x + 5."},
 {tip:"mc",beceri:"Dağılma özelliğini alanla görme",baslik:"İki Odalı Alan",pi:"Dikdörtgen iki bölmeye ayrılmış. Bütün alanı düşün.",svg:DIK(260,100,["x",m],k,"#e9e3fb",165),
  soru:"Büyük dikdörtgenin alanını hangi ifadeler gösterir?",c:[`${k} · (x + ${m})`,`${k}x + ${k*m}`,`${k}x + ${m}`,`x + ${k*m}`],a:[0,1],
  hatirla:`Soldaki bölmenin alanı ${k} · x, sağdakinin ${k} · ${m}. Toplam: ${k} · (x + ${m}) = ${k}x + ${k*m}. Dışarıdaki sayı içerideki her terimle çarpılır.`},
 {tip:"kat",beceri:"Çarpmanın dağılma özelliği",baslik:"Dağıtım Merkezi",pi:"Dışarıdaki sayıyı parantezdeki <b>her terimle</b> çarp.",
  items:[{l:`${d1[0]} · (${E(d1[1],d1[2])}) =`,t:["x",""],a:[d1[0]*d1[1],d1[0]*d1[2]],tz:[[[d1[0]*d1[1],d1[2]],"İkinci terim de çarpılmalı."]]},
   {l:`−${d2[0]} · (x − ${d2[1]}) =`,t:["x",""],a:[-d2[0],d2[0]*d2[1]],tz:[[[-d2[0],-d2[0]*d2[1]],"Eksi ile eksinin çarpımı artıdır."],[[-d2[0],-d2[1]],"İkinci terim de çarpılmalı."]]}],
  hatirla:"a · (b + c) = a · b + a · c. Örnek: −2 · (x − 3) = −2x + 6."},
 {tip:"kat",beceri:"Cebirsel ifadelerde çarpma",baslik:"Çarpım Kulesi",pi:"Önce katsayıları, sonra harfleri çarp. Sonuç x’li mi, x²’li mi?",
  items:[{l:`${p[0]} · ${p[1]}x =`,t:["x²","x"],a:[0,p[0]*p[1]],tz:[[[p[0]*p[1],0],"Burada yalnız bir tane x var, x² oluşmaz."]]},
   {l:`${q[0]}x · ${q[1]}x =`,t:["x²","x"],a:[q[0]*q[1],0],tz:[[[0,q[0]*q[1]],"x · x = x² olur."],[[q[0]+q[1],0],"Katsayılar toplanmaz, çarpılır."],[[0,q[0]+q[1]],"Bu bir toplama değil; katsayılar çarpılır ve x · x = x² olur."]]}],
  hatirla:"x · x = x². Örnek: 3x · 5x = 15x², ama 3 · 5x = 15x."},
 {tip:"kat",beceri:"Cebirsel ifadelerde bölme",baslik:"Eşit Paylaşım",pi:"Bölmeyi çarpmayla kontrol edebilirsin.",
  items:[{l:`${bl*3}x : ${bl} =`,t:["x²","x"],a:[0,3]},
   {l:`(${E(bb*bk[0],bb*bk[1])}) : ${bb} =`,t:["x",""],a:[bk[0],bk[1]],tz:[[[bk[0],bb*bk[1]],"İkinci terim de bölünmeli."]]},
   {l:"6x² : 2x =",t:["x²","x"],a:[0,3],tz:[[[3,0],"x² : x = x olur. Kontrol: 2x · 3x = 6x²."]]}],
  hatirla:"Toplamı bölerken her terim bölünür: (8x + 12) : 4 = 2x + 3. Sonucu bölenle çarpınca baştaki ifade çıkmalı."},
 {tip:"num",beceri:"Dikdörtgenin çevresi ve alanı",baslik:"Dikdörtgen Üssü",pi:"Çevre, kenarların toplamıdır. Alan, içini kaplayan birimkarelerin sayısıdır.",svg:DIK(u*22,v*22,u+" cm",v+" cm","#dff3e4"),soru:"",
  items:[{l:"Çevre =",a:2*(u+v),b:"cm"},{l:"Alan =",a:u*v,b:"cm²"}],
  hatirla:`Çevre = 2 · (uzun kenar + kısa kenar), alan = uzun kenar · kısa kenar. Burada 2 · (${u} + ${v}) = ${2*(u+v)} cm ve ${u} · ${v} = ${u*v} cm².`},
 {tip:"num",beceri:"Karenin çevresi ve alanı",baslik:"Kare Meydanı",pi:"Karenin bütün kenarları eşittir. Son soruda tersten düşün.",svg:DIK(120,120,ka+" cm",ka+" cm","#fde9b8"),soru:"",
  items:[{l:"Bu karenin çevresi =",a:4*ka,b:"cm"},{l:"Bu karenin alanı =",a:ka*ka,b:"cm²"},{l:`Çevresi ${4*kb} cm olan başka bir karenin alanı =`,a:kb*kb,b:"cm²"}],
  hatirla:`Karenin çevresi 4 · kenar, alanı kenar · kenar. Çevresi ${4*kb} cm ise bir kenarı ${4*kb} : 4 = ${kb} cm, alanı ${kb} · ${kb} = ${kb*kb} cm².`},
 {tip:"sort",beceri:"Yaygın hataları fark etme",baslik:"Hata Avı",pi:"Bazı eşitliklerde hata var! Kararsız kalırsan x yerine 3 yazıp iki tarafı karşılaştır.",soru:"Eşitlikleri ayır: x’in her değeri için doğru mu?",bins:["Doğru","Hatalı"],
  items:[{t:`${h1}x + 2 = ${h1+2}x`,b:1},{t:`${h3}x − x = ${h3-1}x`,b:0},{t:`${h2} · (x + 5) = ${h2}x + 5`,b:1},{t:"x + x + x = 3x",b:0},{t:"x · x = 2x",b:1},{t:`${h4} − (x − 2) = ${h4+2} − x`,b:0}],
  hatirla:`Benzer olmayan terimler toplanmaz (${h1}x + 2 böyle kalır), dağılmada her terim çarpılır (${h2}x + ${h2*5}), x · x = x² olur.`}
  ]}}
};
