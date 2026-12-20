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
 ]}
};
