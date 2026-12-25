/* 1. dönem 2. ortak yazılı, 5–8. sınıflar: senaryo dağılımı, kitap sayfaları ve çalışma bağlantıları (tek kaynak) */
(function(){
/* SY → k: konu sayfaları · a: ayrıntı · n: konu sonu soruları · o: tema (ünite) sonu ölçme ve değerlendirme · CAL → Kendi Başıma Çalış [tema, konu] */
var V={
5:{KS:["5.3.5","5.3.6","5.3.7","5.1.1","5.1.2","5.4.1","5.4.2"],
KZ:{"5.3.5":"Çokgenleri ardışık kesişen doğrularla yorumlama","5.3.6":"Çokgenlerin özellikleri","5.3.7":"İki çember ile üçgen inşası","5.1.1":"Çok basamaklı sayıları okuma, yazma ve çözümleme","5.1.2":"Doğal sayılarla problem çözme","5.4.1":"Çevresi verilen dikdörtgenin kenarları","5.4.2":"Birim karelerle dikdörtgenin alanı"},
DAG:{s1:[0,0,2,2,2,1,1],s2:[0,1,2,2,2,1,0],s3:[1,0,1,2,2,1,0],s4:[0,1,1,2,2,0,0],s5:[1,1,1,1,2,0,0]},
SY:{
"5.3.5":{k:"57–61",a:"",n:"",o:"87: 3. soru · 90: 7. soru"},
"5.3.6":{k:"62–76",a:"Temel elemanlar 62–65 · Düzgün çokgenler 66–68 · Köşegen 69–71 · Üçgenler 72–76",n:"",o:"91: son soru"},
"5.3.7":{k:"77–85",a:"",n:"",o:""},
"5.1.1":{k:"97–107",a:"",n:"İzleme testi <b>108–109</b>",o:"135: 1. soru"},
"5.1.2":{k:"110–134",a:"Performans görevi 124–125",n:"",o:"135–137: 2, 3 ve 4. sorular"},
"5.4.1":{k:"142–144",a:"",n:"",o:""},
"5.4.2":{k:"145–149",a:"",n:"",o:"164: 1. soru · 165: 4. soru · 166: 5. soru"}},
CAL:{"5.3.5":[[1,5]],"5.3.6":[[1,6]],"5.3.7":[[1,7]],"5.1.1":[[2,1]],"5.1.2":[[2,2]],"5.4.1":[[3,1]],"5.4.2":[[3,2]]}},
6:{KS:["6.6.1","6.1.5","6.1.6","6.1.7","6.1.8","6.5.1"],
KZ:{"6.6.1":"Deneysel olasılık","6.1.5":"Ondalık gösterimlerin basamak değerleri","6.1.6":"Kesir ile bölme ilişkisi","6.1.7":"Kesir, ondalık ve yüzde problemleri","6.1.8":"Uzunluk ölçme birimleri","6.5.1":"Kategorik ve nicel (kesikli) veriyle karar verme"},
DAG:{s1:[0,1,1,2,1,2],s2:[0,0,1,2,2,2],s3:[0,1,1,2,1,1],s4:[1,0,1,2,2,1],s5:[0,2,1,2,1,0]},
SY:{
"6.6.1":{k:"64–75",a:"Performans görevi 78–79",n:"İzleme testi <b>76–77</b>",o:"80–83: bütün sorular"},
"6.1.5":{k:"90–95",a:"",n:"İzleme testi <b>96</b>",o:"159: 1. soru"},
"6.1.6":{k:"97–106",a:"",n:"",o:"160: 3. soru"},
"6.1.7":{k:"107–149",a:"Kesirler 107–128 · Ondalık gösterimler 129–143 · Yüzdeler 144–149 · Performans görevi 150–151",n:"",o:"159: 1. soru · 161: 5. soru"},
"6.1.8":{k:"154–158",a:"Performans görevi 152–153",n:"",o:"160: 2 ve 3. sorular · 161: 4. soru"},
"6.5.1":{k:"166–199",a:"Performans görevi 200",n:"",o:"216: 1. soru · 218: 3 ve 4. sorular"}},
CAL:{"6.6.1":[[2,1]],"6.1.5":[[3,1]],"6.1.6":[[3,2]],"6.1.7":[[3,3]],"6.1.8":[[3,4]],"6.5.1":[[4,1],[4,2],[4,3],[4,4]]}},
7:{KS:["7.1.4","7.4.1","7.4.2","7.4.3","7.4.4","7.4.5","7.4.6","7.6.1","7.6.2"],
KZ:{"7.1.4":"Rasyonel sayılarla problem çözme","7.4.1":"Yapıların görünümleri","7.4.2":"Prizmanın yüzey alanı","7.4.3":"Eş nesnelerle hacim","7.4.4":"Hacim bağıntısı","7.4.5":"Hacim ölçme birimleri","7.4.6":"Yüzey alanı ve hacim problemleri","7.6.1":"Veriyle çalışma ve karar verme","7.6.2":"İstatistiksel yorumları tartışma"},
DAG:{s1:[0,1,1,0,1,1,2,2,1],s2:[1,0,2,0,1,1,2,2,0],s3:[0,0,2,0,1,1,1,2,0],s4:[1,1,0,1,0,1,2,1,0],s5:[2,0,0,1,1,1,2,0,0]},
/* k: konu sayfaları · n: Neler öğrendik · o: tema sonu ölçme ve değerlendirme */
SY:{
"7.1.4":{k:"62–111",a:"Tam sayılarla işlemler 62–81 · Rasyonel sayılarla işlemler 82–107 · Çok adımlı işlemler 108–111",n:"Neler öğrendik <b>112–113</b>",o:"114–116: 3, 4, 5, 7, 8 ve 9. sorular"},
"7.4.1":{k:"119–122",a:"",n:"Neler öğrendik <b>123–124</b>",o:"157: 1. soru"},
"7.4.2":{k:"125–131",a:"",n:"Neler öğrendik <b>132–133</b>",o:"157: 3 ve 4. sorular"},
"7.4.3":{k:"134–136",a:"",n:"Neler öğrendik <b>137</b>",o:"158: 5 ve 6. sorular"},
"7.4.4":{k:"138–142",a:"",n:"Neler öğrendik <b>143</b>",o:"158: 7. soru"},
"7.4.5":{k:"144–149",a:"Performans görevi 150",n:"Neler öğrendik <b>151</b>",o:"157: 2. soru"},
"7.4.6":{k:"152–155",a:"",n:"Neler öğrendik <b>156</b>",o:"157–158: 3, 4 ve 7. sorular"},
"7.6.1":{k:"161–187",a:"Veri türleri 161–164 · Araştırma sorusu, evren ve örneklem 165–168 · Veri toplama 169–170 · Görselleştirme 171–172 · Yorumlama ve karar 173–187 · Performans görevi 189",n:"Neler öğrendik <b>188</b>",o:"197–200: 1, 2, 3, 4, 5 ve 7. sorular"},
"7.6.2":{k:"190–193",a:"Performans görevi 194",n:"Neler öğrendik <b>195–196</b>",o:"199: 6. soru"}},
/* Kendi Başıma Çalış konuları: [tema, konu] */
CAL:{"7.1.4":[[1,4]],"7.4.1":[[2,1]],"7.4.2":[[2,2]],"7.4.3":[[2,3]],"7.4.4":[[2,4]],"7.4.5":[[2,5]],"7.4.6":[[2,6]],"7.6.1":[[3,1],[3,2],[3,3],[3,4],[3,5]],"7.6.2":[[3,6],[3,7]]}},
8:{KS:["1.3.2","1.3.4","1.3.5","1.3.6","1.3.7","1.3.8","4.1.1","4.1.2","5.1.1","5.1.2","5.1.3","5.1.5","2.1.1"],
KZ:{"1.3.2":"Tam kare olmayan sayının karekökünün yeri","1.3.4":"Kareköklü ifadelerde çarpma ve bölme","1.3.5":"Kareköklü ifadelerde toplama ve çıkarma","1.3.6":"Doğal sayı yapan çarpan","1.3.7":"Ondalık ifadelerin karekökleri","1.3.8":"Gerçek sayılar","4.1.1":"Çizgi ve sütun grafiklerini yorumlama","4.1.2":"Sütun, daire, çizgi grafikleri ve dönüşümler","5.1.1":"Olası durumlar","5.1.2":"Daha fazla, eşit, daha az olasılıklı olaylar","5.1.3":"Eşit şanslı olaylarda 1/n","5.1.5":"Basit olayın olasılığı","2.1.1":"Basit cebirsel ifadeler"},
DAG:{s1:[0,1,1,0,1,0,1,2,1,1,0,2,1],s2:[0,1,1,1,0,1,0,2,0,0,1,2,0],s3:[1,1,1,0,1,0,0,2,1,0,1,0,0],s4:[0,1,1,1,1,0,1,1,1,1,1,0,0],s5:[0,2,1,1,1,0,0,2,1,1,0,0,0],s6:[0,1,2,0,0,0,1,1,1,1,0,0,0]},
SY:{
"1.3.2":{k:"56–58",a:"",n:"",o:"95: C1, 3 ve 4. sorular"},
"1.3.4":{k:"62–65",a:"Hazırlık: a√b biçimi 59–61",n:"",o:"96: 6. soru"},
"1.3.5":{k:"66–70",a:"",n:"",o:"96: 10. soru · 97: 15 ve 17. sorular"},
"1.3.6":{k:"71–73",a:"",n:"",o:"95: 5. soru · 96: 8. soru"},
"1.3.7":{k:"74–76",a:"",n:"",o:"96: 11 ve 13. sorular"},
"1.3.8":{k:"77–80",a:"",n:"",o:"95: A (b, c, ç, d, e) ve B (b) · 96: 9. soru"},
"4.1.1":{k:"82–86",a:"",n:"Alıştırmalar <b>91–92</b>",o:"97: 18. soru · 98: 19. soru · 99: 21 ve 22. sorular"},
"4.1.2":{k:"83 ve 87–90",a:"",n:"Alıştırmalar <b>93–94</b>",o:"98: 20. soru"},
"5.1.1":{k:"102–103",a:"",n:"Alıştırmalar <b>104–105</b>",o:"132: B (a ve b)"},
"5.1.2":{k:"104–105",a:"",n:"",o:"133: 3. soru"},
"5.1.3":{k:"106–107",a:"",n:"",o:"133: 5. soru"},
"5.1.5":{k:"108–112",a:"",n:"",o:"133: 4. soru · 134: 8. soru"},
"2.1.1":{k:"113–116",a:"",n:"",o:"132: A (ç ve e)"}},
CAL:{"1.3.2":[[2,2]],"1.3.4":[[2,4]],"1.3.5":[[2,5]],"1.3.6":[[2,6]],"1.3.7":[[2,7]],"1.3.8":[[2,8]],"4.1.1":[[2,9]],"4.1.2":[[2,10]],"5.1.1":[[3,1]],"5.1.2":[[3,2]],"5.1.3":[[3,3]],"5.1.5":[[3,5]],"2.1.1":[[3,6]]}}};
function kur(g,D){var on=g==8?"M.8.":"MAT.",son=g==8?"Ünite sonu soruları":"Tema sonu soruları",T=Object.assign({},D,{g:g,on:on,
sayfa:function(k,kisa){var s=T.SY[k];return "<b>"+s.k+"</b>"+(s.a&&!kisa?"<br><small>"+s.a+"</small>":"")+(s.n?"<br>"+s.n:"")+(s.o?"<br>"+son+" "+s.o.replace(/(^|· )([\d–]+):/g,"$1<b>$2</b>:"):"")},
link:function(k){var c=T.CAL[k][0];return "calis.html?g="+g+"#"+g+"-"+c[0]+"-"+c[1]+"-1"},
/* senaryo tablosu: telefonda bütün sütunlar ekrana sığar */
tablo:function(){var S=Object.keys(T.DAG);return '<div class="sent"><table class="t"><tr><th>Öğrenme çıktısı</th>'+S.map(function(s){return '<th><a href="#'+s+'"><span class="uz">Senaryo </span><span class="ks">S</span>'+s[1]+"</a></th>"}).join("")+"</tr>"+
 T.KS.map(function(k,i){return '<tr><td class="l"><b>'+on+k+"</b> "+T.KZ[k]+"</td>"+S.map(function(s){return "<td>"+(T.DAG[s][i]||"–")+"</td>"}).join("")+"</tr>"}).join("")+
 "<tr><th>Toplam soru</th>"+S.map(function(s){return "<th>"+T.DAG[s].reduce(function(a,b){return a+b})+"</th>"}).join("")+"</tr></table></div>"},
/* bir senaryonun çalışma planı */
plan:function(s){return '<details class="splan noprint"><summary>Bu senaryoda ne var, kitapta nereden çalışmalıyım?</summary><table class="t"><tr><th>Konu</th><th>Soru</th><th>Kitap sayfaları</th></tr>'+
 T.KS.map(function(k,i){var n=T.DAG[s][i];return n?'<tr><td class="l"><b>'+on+k+"</b> "+T.KZ[k]+'<br><a href="'+T.link(k)+'">Bu konuyu çalış</a></td><td>'+n+'</td><td class="l">'+T.sayfa(k,1)+"</td></tr>":""}).join("")+"</table></details>"}});return T}
window.SENS={};Object.keys(V).forEach(function(g){SENS[g]=kur(g,V[g])});window.SEN7=SENS[7]})();
/* değişen soruların eski kalem çizimi ve puanı yeni soruyla karışmasın */
window.YENILE=function(ad,L){try{if(localStorage.getItem(ad)==="2")return[];L.forEach(function(k){localStorage.removeItem("kalem:"+location.pathname.split("/").pop()+"-2:"+k)});localStorage.setItem(ad,"2");return L}catch(e){return[]}};
(function(){var c=document.createElement("style");c.textContent=".sent .ks{display:none}.sent table.t{width:100%}.splan{border:2px solid #d9cdfa;border-radius:12px;background:#faf8ff;margin:10px 0 14px;padding:0 14px}.splan summary{font-weight:800;padding:12px 0;cursor:pointer;color:#5b3fc0}.splan table.t{background:#fff;margin:0 0 12px}.sent table.t td.l,.splan table.t td.l{text-align:left}.splan td{vertical-align:top}.splan a{color:#5b3fc0;font-weight:700;display:inline-block;padding:6px 0}@media screen and (max-width:640px){.qb table.t,.ans table.t{display:block;overflow-x:auto;width:max-content;max-width:100%}.qb svg,.ans svg{max-width:100%;height:auto}}@media(max-width:640px){.sent .uz{display:none}.sent .ks{display:inline}.sent table.t{table-layout:fixed;font-size:.88em}.sent td.l{overflow-wrap:break-word}.sent th:first-child,.sent td:first-child{width:46%}.sent table.t th,.sent table.t td{padding:.45em .25em}.sent th a{display:block;padding:.35em 0}.splan{padding:0 10px}.splan table.t{font-size:.86em}.splan table.t th,.splan table.t td{padding:.4em}}body.sinavda .splan{display:none}@media print{.splan{display:none!important}}";document.head.appendChild(c)})();
