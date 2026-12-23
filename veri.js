// Koru Elitpark daire verisi. Fiyat bilerek yazılmadı; fiyat WhatsApp üzerinden verilir.
// Fiyat listesinde boş olan daireler ("satista":false) kendiliğinden "Satıldı" görünür (kullanıcı, 23.12.2026).
// Bundan sonra satılanları buraya ekleyin. Örnek: ["B1-3","D-10"]
window.SATILAN=["D-6","B1-1"];
// Kaporası alınanlar: satışta görünmez, "Kaporası alındı" yazar.
window.KAPORA=["B1-4"];
// Salonla oturma odası birleşik (true) ya da ayrı oda (false). Kullanıcı bildirdikçe eklenir; listede olmayan blokta bilgi yazılmaz.
window.SALON={"A2":true,"B1":true,"B2":true,"C1":true,"C2":true,"B1-1":false,"B1-2":false,"B1-3":false,"B1-5":false,"B1-6":null,"B2-1":false,"B2-2":false,"B2-3":false,"B2-4":false,"B2-5":false,"B2-6":false,"C2-1":false,"C2-2":false,"C2-3":false,"C2-4":false,"C2-5":false,"C2-6":false,"C1-1":false,"C1-2":false,"C1-3":false,"C1-5":false};
window.WHATSAPP="905393002407";
// Codex filmi hazır olunca: "video/koru-film.mp4"
window.FILM="video/koru-film.mp4";
// Dönen film kutuları: video/<d>-k.mp4 sessiz döngü, video/<d>.mp4 sesli tam film, video/<d>.jpg kapak
window.FILMLER=[{d:"v0",tam:"video/koru-film.mp4",ad:"Koru Elitpark filmi"},{d:"v2",ad:"Site ve örnek daire"},{d:"v1",ad:"Koru'yu birlikte gezelim"},{d:"v6",ad:"Altın örtü kalkıyor",not:"Helikopter ve örtü sahnesi temsilidir."},{d:"v3",ad:"Koru'da yaşam",not:"Bu film temsili sahneler içerir."},{d:"v4",ad:"Örnek dairede akşam"}];
// Codex'in temsili renkli planları (sayfa numarası): hazır olanlar yazılır, örnek [3,4,5,6,7,8,9]
// 4 çıkarıldı: temsili çizimde 3 numaralı oda salona açık görünüyor, 3+1 plana uymuyor. Düzelince geri eklenir.
window.TEMSILI=[3,5,6,7,8,9];
// Gerçek fotoğraflar: her seçki yalnızca adındaki daireye ya da alana aittir (img/foto/<ad>/<no>.webp)
window.FOTO={"Hava":[["C2 blok ve şehir",["c2"]],["Siteye yoldan bakış",["on"]],["Avlu, arkada orman",["avlu"]],["Güvenlikli giriş",["kapi"]],["Çatılar ve şehir",["cati"]],["Dumlupınar Bulvarı",["cadde"]],["Çocuk parkı",["park"]],["Site ve şehir",["tepe"]]],
"B1-4":[["Antre",["5841","5843","5845"]],["Salon",["5067","5063","5066","5071"]],["Yemek alanı",["5074","5075"]],["Mutfak",["5087","5083","5085","5851"]],["Ana balkon",["5092","5090","5088"]],["Çocuk odası",["5097","5100"]],["Banyo",["5106","5107","5110"]],["Misafir tuvaleti",["5103"]],["Yatak odası",["5114","5116","5122"]],["Giyinme alanı",["5826","5827"]],["Ebeveyn banyosu",["5828","5112"]],["Yatak odası balkonu",["5119","5117"]],["Çamaşır dolabı",["5855"]]],
"B1-9":[["Şehir manzarası",["7638","5966","5964","7637"]],["Salon",["7632","7633","7634"]],["Yemek alanı",["7636"]],["Mutfak",["7642","7644","7643"]],["Ana balkon",["7641","7640"]],["Antre",["7646","7647"]],["Oda",["7651"]],["İkinci oda",["7655"]],["Banyo",["7652","7654"]],["Misafir tuvaleti",["7648"]],["Yatak odası",["7656","7657"]],["Giyinme alanı",["7659"]],["Ebeveyn banyosu",["7660"]],["Yatak odası balkonu",["7658"]],["Çamaşır dolabı",["7649","7650"]]],
"A2-5":[["Salon",["7238","7237","7239"]],["Yemek alanı",["7240"]],["Mutfak",["7229","7227","7231"]],["Ana balkon",["7236","7235"]],["Orman manzaralı balkon",["7252","7251"]],["Antre",["7241","7225"]],["Oda",["7244"]],["İkinci oda",["7247"]],["Yatak odası",["7249","7253"]],["Banyo",["7248"]],["Misafir tuvaleti",["7243"]],["Ebeveyn banyosu",["7258"]],["Giyinme alanı",["7255"]],["Çamaşır dolabı",["7245"]]],
"A2-6":[["Salon",["7271","7272","7273"]],["Yemek alanı",["7274"]],["Mutfak",["7260","7259","7263"]],["Ana balkon",["7267","7269"]],["Site içine bakan balkon",["7284","7283"]],["Antre",["7270"]],["Oda",["7278"]],["İkinci oda",["7279"]],["Yatak odası",["7281","7285"]],["Banyo",["7280"]],["Misafir tuvaleti",["7275"]],["Ebeveyn banyosu",["7286"]],["Giyinme alanı",["7289"]],["Çamaşır dolabı",["7276"]]],
"Havuz":[["Kapalı havuz",["5978","5977","6008"]],["Dinlenme alanı",["5979"]],["Soyunma odası",["5983","5982"]],["Duşlar",["5986"]],["Su dolu hâli, temsili",["temsili"],"Temsili 3D görselleştirme · su ve flamingo dijital olarak eklendi"]],
"Site":[["Çocuk parkı",["0386","0385","1019"]],["Bahçe",["0387","1018"]],["Kafeterya",["0389","0390","0391"]],["Gece",["6009"]]]};
window.ORNEK={"B1-4":"3+1 örnek daire"};
// Kullanıcının teyit ettiği balkon yönleri
// A2: tek numara orman, çift numara site içi (fotoğraf 7252 ve 7283)
window.BALKON={A1:"şehir yönünde",A2:"D blok yönünde",B1:"şehir yönünde",B2:"site girişi yönünde",C1:"site girişi yönünde",C2:"hemen bitişikteki Kent Ormanı yönünde"};
window.DAIRE={"A1-1":{"kat":1,"satista":false,"tip":"3+1"},
"A1-2":{"kat":1,"satista":false,"tip":"3+1"},
"A1-3":{"kat":2,"satista":false,"tip":"3+1"},
"A1-4":{"kat":2,"satista":false,"tip":"3+1"},
"A1-5":{"kat":3,"satista":false,"tip":"3+1"},
"A1-6":{"kat":3,"satista":false,"tip":"3+1"},
"A1-7":{"kat":4,"satista":false,"tip":"3+1"},
"A1-8":{"kat":4,"satista":false,"tip":"3+1"},
"A1-9":{"kat":5,"satista":false,"tip":"3+1"},
"A1-10":{"kat":5,"satista":false,"tip":"3+1"},
"A2-1":{"kat":1,"satista":false,"tip":"3+1"},
"A2-2":{"kat":1,"satista":false,"tip":"3+1"},
"A2-3":{"kat":2,"satista":true,"net":150.11,"brut":164.73,"depo":22.97,"genelBrut":231.99,"tip":"3+1"},
"A2-4":{"kat":2,"satista":true,"net":150.11,"brut":164.73,"depo":23.19,"genelBrut":232.26,"tip":"3+1"},
"A2-5":{"kat":3,"satista":true,"net":150.11,"brut":164.73,"depo":24.5,"genelBrut":233.88,"tip":"3+1"},
"A2-6":{"kat":3,"satista":true,"net":150.11,"brut":164.73,"depo":21.18,"genelBrut":229.78,"tip":"3+1"},
"A2-7":{"kat":4,"satista":true,"net":150.11,"brut":164.73,"depo":20.29,"genelBrut":228.68,"tip":"3+1"},
"A2-8":{"kat":4,"satista":true,"net":150.11,"brut":164.73,"depo":20.27,"genelBrut":228.66,"tip":"3+1"},
"A2-9":{"kat":5,"satista":true,"net":150.11,"brut":164.73,"depo":21.2,"genelBrut":229.8,"tip":"3+1"},
"A2-10":{"kat":5,"satista":true,"net":150.11,"brut":164.73,"depo":24.5,"genelBrut":233.88,"tip":"3+1"},
"B1-1":{"kat":1,"satista":true,"net":144.19,"brut":158.27,"depo":13.68,"genelBrut":232.3,"tip":"3+1"},
"B1-2":{"kat":1,"satista":false,"tip":"3+1"},
"B1-3":{"kat":2,"satista":true,"net":165.0,"brut":180.07,"depo":13.01,"genelBrut":260.85,"tip":"4+1"},
"B1-4":{"kat":2,"satista":true,"net":169.2,"brut":184.77,"depo":14.98,"genelBrut":269.87,"tip":"3+1"},
"B1-5":{"kat":3,"satista":true,"net":165.0,"brut":180.07,"depo":11.22,"genelBrut":258.43,"tip":"4+1"},
"B1-6":{"kat":3,"satista":false,"tip":"3+1"},
"B1-7":{"kat":4,"satista":true,"net":165.0,"brut":180.07,"depo":11.84,"genelBrut":259.27,"tip":"3+1"},
"B1-8":{"kat":4,"satista":false,"tip":"3+1"},
"B1-9":{"kat":5,"satista":true,"net":165.0,"brut":180.07,"depo":11.18,"genelBrut":258.37,"tip":"3+1"},
"B1-10":{"kat":5,"satista":false,"tip":"3+1"},
"B2-1":{"kat":1,"satista":true,"net":148.87,"brut":162.89,"depo":null,"genelBrut":220.06,"tip":"3+1"},
"B2-2":{"kat":1,"satista":true,"net":148.87,"brut":162.89,"depo":null,"genelBrut":220.06,"tip":"3+1"},
"B2-3":{"kat":2,"satista":true,"net":169.2,"brut":184.77,"depo":null,"genelBrut":249.62,"tip":"4+1"},
"B2-4":{"kat":2,"satista":true,"net":169.2,"brut":184.77,"depo":null,"genelBrut":249.62,"tip":"4+1"},
"B2-5":{"kat":3,"satista":true,"net":169.2,"brut":184.77,"depo":null,"genelBrut":249.62,"tip":"4+1"},
"B2-6":{"kat":3,"satista":true,"net":169.2,"brut":184.77,"depo":null,"genelBrut":249.62,"tip":"4+1"},
"B2-7":{"kat":4,"satista":false,"tip":"3+1"},
"B2-8":{"kat":4,"satista":true,"net":169.2,"brut":184.77,"depo":null,"genelBrut":249.62,"tip":"3+1"},
"B2-9":{"kat":5,"satista":true,"net":169.2,"brut":184.77,"depo":null,"genelBrut":249.62,"tip":"3+1"},
"B2-10":{"kat":5,"satista":true,"net":169.2,"brut":184.77,"depo":null,"genelBrut":249.62,"tip":"3+1"},
"C1-1":{"kat":1,"satista":true,"net":144.61,"brut":158.27,"depo":24.73,"genelBrut":224.17,"tip":"3+1"},
"C1-2":{"kat":1,"satista":true,"net":153.71,"brut":167.83,"depo":20.55,"genelBrut":230.76,"tip":"3+1"},
"C1-3":{"kat":2,"satista":true,"net":165.0,"brut":180.07,"depo":25.32,"genelBrut":251.6,"tip":"4+1"},
"C1-4":{"kat":2,"satista":true,"net":169.14,"brut":189.57,"depo":27.43,"genelBrut":265.82,"tip":"3+1"},
"C1-5":{"kat":3,"satista":true,"net":165.0,"brut":180.07,"depo":27.95,"genelBrut":254.82,"tip":"4+1"},
"C1-6":{"kat":3,"satista":true,"net":169.14,"brut":189.57,"depo":25.37,"genelBrut":263.3,"tip":"3+1"},
"C1-7":{"kat":4,"satista":true,"net":165.0,"brut":180.07,"depo":24.2,"genelBrut":250.23,"tip":"3+1"},
"C1-8":{"kat":4,"satista":true,"net":169.14,"brut":189.57,"depo":24.2,"genelBrut":261.86,"tip":"3+1"},
"C1-9":{"kat":5,"satista":true,"net":165.0,"brut":180.07,"depo":25.37,"genelBrut":251.66,"tip":"3+1"},
"C1-10":{"kat":5,"satista":true,"net":169.14,"brut":189.57,"depo":28.38,"genelBrut":266.98,"tip":"3+1"},
"C2-1":{"kat":1,"satista":true,"net":144.61,"brut":158.27,"depo":24.73,"genelBrut":224.17,"tip":"3+1"},
"C2-2":{"kat":1,"satista":true,"net":153.71,"brut":167.83,"depo":20.55,"genelBrut":230.76,"tip":"3+1"},
"C2-3":{"kat":2,"satista":true,"net":165.0,"brut":180.07,"depo":25.32,"genelBrut":251.6,"tip":"4+1"},
"C2-4":{"kat":2,"satista":true,"net":169.14,"brut":189.57,"depo":27.43,"genelBrut":265.82,"tip":"4+1"},
"C2-5":{"kat":3,"satista":true,"net":165.0,"brut":180.07,"depo":27.95,"genelBrut":254.82,"tip":"4+1"},
"C2-6":{"kat":3,"satista":true,"net":169.14,"brut":189.57,"depo":25.37,"genelBrut":263.3,"tip":"4+1"},
"C2-7":{"kat":4,"satista":true,"net":165.0,"brut":180.07,"depo":24.2,"genelBrut":250.23,"tip":"3+1"},
"C2-8":{"kat":4,"satista":false,"tip":"3+1"},
"C2-9":{"kat":5,"satista":true,"net":165.0,"brut":180.07,"depo":25.37,"genelBrut":251.66,"tip":"3+1"},
"C2-10":{"kat":5,"satista":true,"net":169.14,"brut":189.57,"depo":28.38,"genelBrut":266.98,"tip":"3+1"},
"D-1":{"kat":1,"satista":false},
"D-2":{"kat":1,"satista":true,"net":112.39,"brut":124.53,"depo":22.28,"genelBrut":179.84,"tip":"3+1"},
"D-3":{"kat":2,"satista":false},
"D-4":{"kat":2,"satista":true,"net":123.31,"brut":133.56,"depo":18.7,"genelBrut":186.51,"tip":"3+1"},
"D-5":{"kat":3,"satista":false},
"D-6":{"kat":3,"satista":true,"net":123.31,"brut":133.56,"depo":25.94,"genelBrut":195.38,"tip":"3+1"},
"D-7":{"kat":4,"satista":false},
"D-8":{"kat":4,"satista":false,"tip":"3+1"},
"D-9":{"kat":5,"satista":false},
"D-10":{"kat":5,"satista":true,"net":238.32,"brut":258.77,"depo":21.04,"genelBrut":342.76,"tip":"Dubleks","katNet":[123.83,114.49],"katBrut":[133.56,125.21]}};

// Fotoğrafı olan boş dairelerin gerçek donanımı (tezgâh, tezgâh arası, ocak rengi, mutfak duvar paneli)
window.IC={"A2-5":{bos:true,tezgah:"#6f6f6f",arka:"#858583",ocak:"#f0f0ec",panel:false},"A2-6":{bos:true,tezgah:"#d6d1c7",arka:"#999589",ocak:"#f0f0ec",panel:false},"B1-9":{bos:true,tezgah:"#8f8d88",arka:"#8f8d88",ocak:"#f0f0ec"}};

// Kaynak: kullanıcının 23.12.2026'da ilettiği ilan açıklaması. Bütün daireler için geçerli.
window.DONANIM=[["Mutfak",["Siemens ankastre set: ocak, fırın, mikrodalga ve bulaşık makinesi","Teka granit evye ve davlumbaz","Grado Quartz çizilmez tezgâh","Kiler dolabı ve kahve köşesi"]],["Banyo ve giyinme",["VitrA asma klozet ve lavabo","Ebeveyn banyosu","LED aydınlatmalı, dolaplı giyinme odası"]],["Isıtma ve cam",["Balkonlar dâhil yerden ısıtma","ECA Proteus Premix 28 kW kombi","Şişecam üçlü Sinerji ısıcam","Isı kesicili sürme balkon kapıları"]],["Balkonlar",["Büyük balkonda motorlu, kumandalı giyotin cam","Küçük balkonda katlanır cam"]],["Duvar, tavan ve ışık",["Çelik sıva duvar ve asma tavan","Duvar kâğıdı uygulaması","LED ve spot aydınlatma","Salonda sıva altı alüminyum aydınlatma"]],["Kapı ve akıllı ev",["Portal masif NG seramik daire kapısı","Multitek akıllı ev: kapıda alarm, doğal gaz sensörü, çevre kameralarını izleme","Doğal gaz, su ve elektriğe uzaktan müdahale"]]];

window.TUR = { G: [0, 7], KARE: 169 };
