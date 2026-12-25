/* 7. sınıf 1. dönem 2. ortak yazılı: senaryo dağılımı, kitap sayfaları ve çalışma bağlantıları (tek kaynak) */
window.SEN7={
KS:["7.1.4","7.4.1","7.4.2","7.4.3","7.4.4","7.4.5","7.4.6","7.6.1","7.6.2"],
KZ:{"7.1.4":"Rasyonel sayılarla problem çözme","7.4.1":"Yapıların görünümleri","7.4.2":"Prizmanın yüzey alanı","7.4.3":"Eş nesnelerle hacim","7.4.4":"Hacim bağıntısı","7.4.5":"Hacim ölçme birimleri","7.4.6":"Yüzey alanı ve hacim problemleri","7.6.1":"Veriyle çalışma ve karar verme","7.6.2":"İstatistiksel yorumları tartışma"},
DAG:{s1:[0,1,1,0,1,1,2,2,1],s2:[1,0,2,0,1,1,2,2,0],s3:[0,0,2,0,1,1,1,2,0],s4:[1,1,0,1,0,1,2,1,0],s5:[2,0,0,1,1,1,2,0,0]},
/* k: konu sayfaları · n: Neler öğrendik · o: tema sonu ölçme ve değerlendirme */
SY:{
"7.1.4":{k:"62–111",a:"Tam sayılarla işlemler 62–81 · Rasyonel sayılarla işlemler 82–107 · Çok adımlı işlemler 108–111",n:"112–113",o:"114–116: 3, 4, 5, 7, 8 ve 9. sorular"},
"7.4.1":{k:"119–122",a:"",n:"123–124",o:"157: 1. soru"},
"7.4.2":{k:"125–131",a:"",n:"132–133",o:"157: 3 ve 4. sorular"},
"7.4.3":{k:"134–136",a:"",n:"137",o:"158: 5 ve 6. sorular"},
"7.4.4":{k:"138–142",a:"",n:"143",o:"158: 7. soru"},
"7.4.5":{k:"144–149",a:"Performans görevi 150",n:"151",o:"157: 2. soru"},
"7.4.6":{k:"152–155",a:"",n:"156",o:"157–158: 3, 4 ve 7. sorular"},
"7.6.1":{k:"161–187",a:"Veri türleri 161–164 · Araştırma sorusu, evren ve örneklem 165–168 · Veri toplama 169–170 · Görselleştirme 171–172 · Yorumlama ve karar 173–187 · Performans görevi 189",n:"188",o:"197–200: 1, 2, 3, 4, 5 ve 7. sorular"},
"7.6.2":{k:"190–193",a:"Performans görevi 194",n:"195–196",o:"199: 6. soru"}},
/* Kendi Başıma Çalış konuları: [tema, konu] */
CAL:{"7.1.4":[[1,4]],"7.4.1":[[2,1]],"7.4.2":[[2,2]],"7.4.3":[[2,3]],"7.4.4":[[2,4]],"7.4.5":[[2,5]],"7.4.6":[[2,6]],"7.6.1":[[3,1],[3,2],[3,3],[3,4],[3,5]],"7.6.2":[[3,6],[3,7]]},
sayfa:function(k,kisa){var s=this.SY[k];return "<b>"+s.k+"</b>"+(s.a&&!kisa?"<br><small>"+s.a+"</small>":"")+"<br>Neler öğrendik <b>"+s.n+"</b><br>Tema sonu soruları <b>"+s.o.replace(":","</b>:")},
link:function(k){var c=this.CAL[k][0];return "calis.html?g=7#7-"+c[0]+"-"+c[1]+"-1"},
/* senaryo tablosu: telefonda beş sütun da ekrana sığar */
tablo:function(){var T=this,S=Object.keys(T.DAG);return '<div class="sent"><table class="t"><tr><th>Öğrenme çıktısı</th>'+S.map(function(s){return '<th><a href="#'+s+'"><span class="uz">Senaryo </span><span class="ks">S</span>'+s[1]+"</a></th>"}).join("")+"</tr>"+
 T.KS.map(function(k,i){return '<tr><td class="l"><b>MAT.'+k+"</b> "+T.KZ[k]+"</td>"+S.map(function(s){return "<td>"+(T.DAG[s][i]||"–")+"</td>"}).join("")+"</tr>"}).join("")+
 "<tr><th>Toplam soru</th>"+S.map(function(s){return "<th>"+T.DAG[s].reduce(function(a,b){return a+b})+"</th>"}).join("")+"</tr></table></div>"},
/* bir senaryonun çalışma planı */
plan:function(s){var T=this;return '<details class="splan noprint"><summary>Bu senaryoda ne var, kitapta nereden çalışmalıyım?</summary><table class="t"><tr><th>Konu</th><th>Soru</th><th>Kitap sayfaları</th></tr>'+
 T.KS.map(function(k,i){var n=T.DAG[s][i];return n?'<tr><td class="l"><b>MAT.'+k+"</b> "+T.KZ[k]+'<br><a href="'+T.link(k)+'">Bu konuyu çalış</a></td><td>'+n+'</td><td class="l">'+T.sayfa(k,1)+"</td></tr>":""}).join("")+"</table></details>"}};
(function(){var c=document.createElement("style");c.textContent=".sent .ks{display:none}.sent table.t{width:100%}.splan{border:2px solid #d9cdfa;border-radius:12px;background:#faf8ff;margin:10px 0 14px;padding:0 14px}.splan summary{font-weight:800;padding:12px 0;cursor:pointer;color:#5b3fc0}.splan table.t{background:#fff;margin:0 0 12px}.splan td{vertical-align:top}.splan a{color:#5b3fc0;font-weight:700;display:inline-block;padding:6px 0}@media(max-width:640px){.sent .uz{display:none}.sent .ks{display:inline}.sent table.t{table-layout:fixed;font-size:.88em}.sent th:first-child,.sent td:first-child{width:46%}.sent table.t th,.sent table.t td{padding:.45em .25em}.sent th a{display:block;padding:.35em 0}.splan{padding:0 10px}.splan table.t{font-size:.86em}.splan table.t th,.splan table.t td{padding:.4em}}body.sinavda .splan{display:none}@media print{.splan{display:none!important}}";document.head.appendChild(c)})();
