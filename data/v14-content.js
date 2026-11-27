'use strict';

const TF = [
 {d:'easy',c:'Astronomi',t:'Venüs, Güneş Sistemi’ndeki en sıcak gezegendir.',v:true,x:'Yoğun karbondioksit atmosferi güçlü sera etkisi oluşturur.'},
 {d:'medium',c:'Bilim',t:'Ses, boşlukta yayılabilir.',v:false,x:'Sesin yayılması için hava, su veya katı gibi bir ortam gerekir.'},
 {d:'medium',c:'Coğrafya',t:'Nil Nehri, Afrika kıtasındadır.',v:true,x:'Nil, Afrika’nın kuzeydoğusundan Akdeniz’e ulaşır.'},
 {d:'easy',c:'Edebiyat',t:'Orhan Pamuk, Nobel Edebiyat Ödülü kazanmıştır.',v:true,x:'Orhan Pamuk 2006 yılında Nobel Edebiyat Ödülü aldı.'},
 {d:'hard',c:'Biyoloji',t:'Ahtapotların üç kalbi vardır.',v:true,x:'İki kalp solungaçlara, biri vücudun geri kalanına kan pompalar.'},
 {d:'medium',c:'Teknoloji',t:'İkili sayı sisteminde yalnızca 0 ve 1 rakamları kullanılır.',v:true,x:'İkili sistem, bilgisayarların temel sayı gösterimidir.'},
 {d:'easy',c:'Coğrafya',t:'Japonya bir ada ülkesidir.',v:true,x:'Japonya, Doğu Asya’da bir takımadadır.'},
 {d:'hard',c:'Fizik',t:'Bir ışık yılı zaman değil, uzaklık birimidir.',v:true,x:'Işığın bir yılda aldığı mesafeyi ifade eder.'},
 {d:'medium',c:'Tarih',t:'Magna Carta 1215 yılında imzalanmıştır.',v:true,x:'İngiltere Kralı John, belgeyi 1215 yılında kabul etti.'},
 {d:'easy',c:'Bilim',t:'Bitkiler fotosentez sırasında oksijen açığa çıkarabilir.',v:true,x:'Oksijen, fotosentezin ışığa bağlı tepkimelerinde suyun ayrışmasıyla açığa çıkar.'},
 {d:'medium',c:'Sanat',t:'Mona Lisa tablosu Leonardo da Vinci’ye aittir.',v:true,x:'Eser, Leonardo da Vinci tarafından yapılmıştır.'},
 {d:'hard',c:'Astronomi',t:'Satürn’ün yoğunluğu sudan düşüktür.',v:true,x:'Ortalama yoğunluğu yaklaşık 0,69 g/cm³’tür.'}
];

const QUIZ = [
 {d:'easy',c:'Bilim',t:'Periyodik tabloda “O” hangi elementin simgesidir?',o:['Oksijen','Altın','Osmiyum','Oganesson'],v:0,x:'O, oksijenin kimyasal simgesidir.'},
 {d:'medium',c:'Coğrafya',t:'Fiyort kıyıları en çok hangi ülkeyle özdeşleşir?',o:['Norveç','Mısır','Meksika','Hindistan'],v:0,x:'Norveç kıyıları buzul vadilerinin deniz altında kalmasıyla oluşan fiyortlarıyla ünlüdür.'},
 {d:'easy',c:'Edebiyat',t:'“Küçük Prens” kitabının yazarı kimdir?',o:['Antoine de Saint-Exupéry','Jules Verne','Victor Hugo','Albert Camus'],v:0,x:'Küçük Prens, Antoine de Saint-Exupéry tarafından yazılmıştır.'},
 {d:'medium',c:'Tarih',t:'Berlin Duvarı hangi yıl yıkılmaya başladı?',o:['1989','1979','1991','1961'],v:0,x:'Berlin Duvarı’nın açılması 9 Kasım 1989’da gerçekleşti.'},
 {d:'easy',c:'Sinema',t:'“Spirited Away” filminin yönetmeni kimdir?',o:['Hayao Miyazaki','Akira Kurosawa','Makoto Shinkai','Isao Takahata'],v:0,x:'Film, Studio Ghibli yapımıdır ve Hayao Miyazaki tarafından yönetilmiştir.'},
 {d:'medium',c:'Müzik',t:'“The Dark Side of the Moon” albümünü hangi grup yayımladı?',o:['Pink Floyd','The Rolling Stones','Queen','Radiohead'],v:0,x:'Pink Floyd albümü 1973 yılında yayımladı.'},
 {d:'hard',c:'Bilim',t:'İnsan hücresinde protein sentezinin gerçekleştiği yapı hangisidir?',o:['Ribozom','Lizozom','Sentrozom','Peroksizom'],v:0,x:'Ribozomlar mRNA bilgisini kullanarak protein üretir.'},
 {d:'easy',c:'Coğrafya',t:'Kanada’nın başkenti hangisidir?',o:['Ottawa','Toronto','Vancouver','Montreal'],v:0,x:'Kanada’nın başkenti Ottawa’dır.'},
 {d:'medium',c:'Spor',t:'Teniste “love” terimi hangi skoru ifade eder?',o:['Sıfır','On beş','Beraberlik','Maç sayısı'],v:0,x:'Tenis skorlamasında love, sıfır puan anlamına gelir.'},
 {d:'hard',c:'Edebiyat',t:'“Suç ve Ceza” romanının yazarı kimdir?',o:['Fyodor Dostoyevski','Lev Tolstoy','Anton Çehov','Nikolay Gogol'],v:0,x:'Roman, Fyodor Dostoyevski tarafından yazılmıştır.'},
 {d:'easy',c:'Teknoloji',t:'Web sayfalarının yapısını tanımlamak için en yaygın kullanılan işaretleme dili hangisidir?',o:['HTML','SQL','Python','Bash'],v:0,x:'HTML, web içeriğinin yapısını tanımlayan işaretleme dilidir.'},
 {d:'medium',c:'Astronomi',t:'Güneş’e en yakın gezegen hangisidir?',o:['Merkür','Venüs','Dünya','Mars'],v:0,x:'Merkür, Güneş’e en yakın gezegendir.'},
 {d:'hard',c:'Sanat',t:'“Guernica” tablosunu kim yaptı?',o:['Pablo Picasso','Salvador Dalí','Claude Monet','Vincent van Gogh'],v:0,x:'Picasso, Guernica’yı 1937’de yaptı.'},
 {d:'medium',c:'Genel Kültür',t:'Dünya Sağlık Örgütünün İngilizce kısaltması hangisidir?',o:['WHO','WTO','UNESCO','UNICEF'],v:0,x:'WHO, World Health Organization kısaltmasıdır.'},
 {d:'easy',c:'Hayvanlar',t:'Dünyanın en büyük yaşayan hayvanı hangisidir?',o:['Mavi balina','Afrika fili','Zürafa','Büyük beyaz köpek balığı'],v:0,x:'Mavi balina, bilinen en büyük yaşayan hayvandır.'}
];

const LIAR = [
 {d:'easy',c:'Genel Kültür',t:'Hangisi yanlıştır?',o:['Ottawa Kanada’nın başkentidir','Merkür Güneş’e en yakın gezegendir','Mavi balina bir memelidir','Everest Afrika’nın en yüksek dağıdır'],v:3,x:'Everest, Asya’daki Himalayalar’da bulunur.'},
 {d:'medium',c:'Bilim',t:'Hangisi yanlıştır?',o:['Oksijenin simgesi O’dur','Altının simgesi Au’dur','Gümüşün simgesi Ag’dir','Demirin simgesi Ir’dir'],v:3,x:'Demirin simgesi Fe, iridyumun simgesi Ir’dir.'},
 {d:'hard',c:'Coğrafya',t:'Hangisi yanlıştır?',o:['Sahra Afrika’dadır','And Dağları Güney Amerika’dadır','Alpler Avrupa’dadır','Atlas Dağları Okyanusya’dadır'],v:3,x:'Atlas Dağları Kuzeybatı Afrika’dadır.'},
 {d:'medium',c:'Edebiyat',t:'Hangisi yanlıştır?',o:['Küçük Prens’in yazarı Saint-Exupéry’dir','Suç ve Ceza Dostoyevski’nindir','Guernica Picasso’nun eseridir','Mona Lisa Claude Monet’nindir'],v:3,x:'Mona Lisa Leonardo da Vinci’nin eseridir.'},
 {d:'easy',c:'Astronomi',t:'Hangisi yanlıştır?',o:['Jüpiter en büyük gezegendir','Venüs en sıcak gezegendir','Bir ışık yılı uzaklık birimidir','Güneş bir gezegendir'],v:3,x:'Güneş bir yıldızdır.'}
];

const EMOJI = [
 {d:'easy',c:'Film',t:'🧸🤠🚀🧒🎲🌟',a:['Oyuncak Hikâyesi','Toy Story'],x:'Toy Story'},
 {d:'medium',c:'Film',t:'🧊👸❄️⛄🎶🏰',a:['Karlar Ülkesi','Frozen'],x:'Frozen'},
 {d:'medium',c:'Dizi',t:'🏝️✈️🧳🔢🧑‍🤝‍🧑🌊',a:['Lost'],x:'Lost'},
 {d:'hard',c:'Film',t:'🕰️🚂🧒🧳🌌🪄',a:['Hugo'],x:'Hugo'},
 {d:'easy',c:'Şarkı',t:'🌞☀️🕶️🏖️🎶💃',a:['Yaz Günü'],x:'Yaz temalı şarkı'},
 {d:'medium',c:'Film',t:'🐀👨‍🍳🍲🇫🇷🍽️✨',a:['Ratatuy','Ratatouille'],x:'Ratatouille'},
 {d:'hard',c:'Dizi',t:'🧪🧟‍♂️🏫🧑‍🏫📚🌙',a:['All of Us Are Dead'],x:'All of Us Are Dead'},
 {d:'easy',c:'Film',t:'🐼🥋🏯🍜👊🎋',a:['Kung Fu Panda'],x:'Kung Fu Panda'},
 {d:'medium',c:'Oyun',t:'🧱🟩🟥🟦⬛🎮',a:['Tetris'],x:'Tetris'},
 {d:'hard',c:'Film',t:'🧑‍🚀🌕🇺🇸📡🚀🌑',a:['First Man'],x:'First Man'}
];

module.exports = { TF, QUIZ, LIAR, EMOJI };
