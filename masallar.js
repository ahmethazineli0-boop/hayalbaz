// Hayalbaz: 4 masal x 7 gece. t başlık, y yer, k sorun türü, a açılış, s sorun, c çözüm ve ertesi geceye kanca
const MASAL = [
  { ad: 'Ay’ın Kayıp Gölgesi', gece: [
    { t: 'Köprü Uyanınca', y: 'kopru', k: 'su', a: 'Ay bu gece gölgesiz doğdu. Köyün köpeği iki kez havladı, sonra o da şaşırıp sustu.', s: 'İz köprünün altına iniyordu. Ama köprü uykuda, dere ise ters akıyordu.', c: 'Köprü bir gözünü açtı: “Gölge mi? Ormana gitti. Ağaçların yukarıdan aşağı büyüdüğü ormana.”' },
    { t: 'Tersine Orman', y: 'orman', k: 'yuksek', a: 'Bu ormanda ağaçlar göğe kök salar, meyveler yere değil buluta düşer.', s: 'Gölgenin bir parçası en alçak dala takılmıştı. En alçak dal, tabii, en yüksekteydi.', c: 'Parça avuç içi kadardı ve sıcaktı. Üstünde çay lekesi vardı. Demek yol, dağdan geçiyordu.' },
    { t: 'Çaydanlık Dağı', y: 'caydanlik', k: 'karanlik', a: 'Dağ her akşam kaynar, buharı komşu vadide “sis” diye anlatılır.', s: 'Dağın içine açılan kapak aralıktı. İçerisi zifiri karanlıktı ve biri orada horluyordu.', c: 'Horlayan, demliğin dibindeki eski bir yankıydı. Uyanınca tek kelime söyledi: “Pazar.”' },
    { t: 'Harfler Pazarı', y: 'harfler', k: 'kalabalik', a: 'Pazarda sebze yerine harf satılır. Ğ bu hafta ucuzdur, çünkü kimse onunla başlayamaz.', s: 'Satıcılar bir ağızdan bağırıyordu. Gölgeyi soran sesimiz kalabalıkta un ufak oldu.', c: 'Bir çırak fısıldadı: “Gölgeyi bir saatçiye sattılar. Karşılığında yarım dakika aldılar.”' },
    { t: 'Yarım Dakika', y: 'saat', k: 'kapi', a: 'Saat kulesinde her gün bir dakika eksik çalar. Kasaba o dakikada ne olduğunu hiç bilmez.', s: 'Kapıda kol yoktu, yalnız bir soru yazılıydı: “Dün neredeydin, yarın?”', c: 'Kapı açıldı. Eksik dakikanın içinde ayak izleri vardı ve hepsi denize iniyordu.' },
    { t: 'Merdivenli Deniz', y: 'merdiven', k: 'su', a: 'Bu denize dalınmaz, inilir. Her basamak bir öncekinden biraz daha tuzludur.', s: 'Kırkıncı basamakta merdiven bitti. Gölge hemen aşağıda, su da tam aradaydı.', c: 'Gölge kaçmadı. “Ben kaybolmadım ki” dedi. “Biraz yalnız yürümek istedim. Beni eve götürür müsünüz?”' },
    { t: 'Ay’a Dönüş', y: 'ay', k: 'yuksek', a: 'Ay o gece alçaktan geçti. Belli ki pencereden bakar gibi yapıp yolu gözlüyordu.', s: 'Gölge hafifti ama gök yüksekti. Son bir kaldırış gerekiyordu.', c: 'Gölge yerine oturdu, köpek bir kez havladı ve bu sefer haklıydı. İlk masal bitti. Yarın gece rüzgâr, kendi adını soracak.' },
  ] },
  { ad: 'Rüzgârın Unuttuğu Ad', gece: [
    { t: 'Boş Değirmen', y: 'degirmen', k: 'karanlik', a: 'Sabaha karşı kapı çalındı. Kapıda kimse yoktu ama perdeler epey telaşlıydı.', s: '“Adımı unuttum” dedi rüzgâr. “En son değirmende söylemiştim.” Değirmenin içi kör karanlıktı.', c: 'Un çuvallarının arasında bir harf bulundu: P. Rüzgâr onu okuyamadı ama tüyleri diken diken oldu.' },
    { t: 'Üçüncü Raf', y: 'kitaplik', k: 'yuksek', a: 'Bu kütüphanede kitaplar gece uçar, sabah yanlış rafa konar. Kimse de şikâyetçi değildir.', s: 'Adlar kitabı en üst rafta tünemişti ve inmeye hiç niyeti yoktu.', c: 'Kitap açıldı. Rüzgârın sayfası yırtılmış, yerine kum dökülmüştü.' },
    { t: 'Cam Çöl', y: 'col', k: 'su', a: 'Çölde kum o kadar beklemiş ki cama dönmüş. Adım atınca kadeh gibi çınlıyor.', s: 'Sayfa bir serabın ortasında duruyordu. Serap olduğunu bilen su, yine de ıslatıyordu.', c: 'Sayfada iki harf daha vardı: O ve Y. Çöl arkamızdan çınladı, bu galiba bir hoşça kaldı.' },
    { t: 'Bağıran Tezgâh', y: 'harfler', k: 'kalabalik', a: 'Pazarda söylenti hızlı yayılır: Rüzgâr adını arıyormuş. Herkes elindeki adı satmaya koştu.', s: '“Taze ad! Az kullanılmış ad!” Rüzgâr hepsini denedi, hiçbiri omuzlarına oturmadı.', c: 'Yaşlı bir satıcı başını salladı: “Ad satılmaz evladım. Biri seni özleyince söylenir.”' },
    { t: 'Geçmeyen Köprü', y: 'kopru', k: 'kapi', a: 'Köprü bizi hatırladı ama geçirmedi. “Önce bir bilmece” dedi, “geleneğim bu.”', s: '“Herkes hisseder, kimse görmez. Gelince kapı çarpar, gidince mektup bekler.”', c: 'Rüzgâr cevabı biliyordu. Cevap kendisiydi. Köprü bir harf verdi: R. Rüzgâr ilk kez hafifçe güldü.' },
    { t: 'Kaynayan Sis', y: 'caydanlik', k: 'karanlik', a: 'Çaydanlık Dağı o gece taştı. Vadideki herkes evine çay kokusunu takip ederek döndü.', s: 'Siste el görünmüyordu. Ama biri, çok uzaktan, bir ad sesleniyordu.', c: 'Ses yaklaştı: “Poyraz! Üşüdün mü?” Seslenen, onu her kış bekleyen eski bir uçurtmaydı.' },
    { t: 'Poyraz', y: 'degirmen', k: 'yuksek', a: 'Değirmen dört kanadını da açtı. Uçurtma ipinin ucunu gökyüzüne uzattı.', s: 'Adını bulan rüzgâr çok hafiflemişti. Uçurtmayı yukarıda tutacak bir omuz lazımdı.', c: 'Uçurtma yükseldi, değirmen döndü, ekmek oldu. Masal da burada pişti. Yarın gece kütüphanede bir kitap ağlayacak.' },
  ] },
  { ad: 'Sonu Olmayan Kitap', gece: [
    { t: 'Ağlayan Cilt', y: 'kitaplik', k: 'kalabalik', a: 'Kütüphanenin dibinden bir hıçkırık geldi. Raflar “biz değiliz” dedi, aynı anda.', s: 'Bir kitap ağlıyor, bütün diğerleri ona akıl veriyordu. Akıldan geçilmiyordu.', c: 'Sessizlik olunca kitap konuştu: “Son sayfam gitti. Beni okuyan herkes cümlenin ortasında kalıyor.”' },
    { t: 'Eksik Dakikanın Dükkânı', y: 'saat', k: 'kapi', a: 'Son sayfaların çoğu saatçide bulunur. İnsanlar sonları nedense hep oraya bırakır.', s: 'Dükkân kapalıydı. Tabelada “Az önce döneceğim” yazıyordu.', c: 'Saatçi az önce döndü. Sayfayı hatırladı: “Kendine bacak çizdi, kalktı, ormana yürüdü.”' },
    { t: 'Kökler Gökte', y: 'orman', k: 'karanlik', a: 'Tersine Orman’da gece aşağıdan başlar. Önce ayakların kararır, sonra dizlerin.', s: 'Karanlık boyumuzu geçti. Bir yerlerde kâğıt hışırdıyordu.', c: 'Hışırdayan sayfa değil, sayfanın izini süren bir noktaydı. “Ben cümlenin sonuyum” dedi, “beni de alın.”' },
    { t: 'Seksen Beşinci Basamak', y: 'merdiven', k: 'yuksek', a: 'Deniz bu gece çekilmiş, merdiveni ortada kalmıştı. Midyeler basamaklarda oturmuş sohbet ediyordu.', s: 'Fenerin tepesinde küçük beyaz bir şey sallanıyordu. Merdiven oraya kadar çıkmıyordu.', c: 'Beyaz şey sayfanın bıraktığı nottu: “Bitmekten korkuyorum. Çöle gidiyorum, orada her şey uzun sürüyor.”' },
    { t: 'Uzun Süren Yer', y: 'col', k: 'su', a: 'Çölde bir öğleden sonra üç gün sürer. Gölgeler bile oturup dinlenir.', s: 'Sayfa bir vahanın karşı kıyısındaydı. Mürekkebi akmasın diye suya yaklaşamıyordu.', c: 'Nokta, sayfanın yanına oturdu. “Bitmek kötü değil” dedi. “Ben bittiğim yerde hep yeni bir harf büyür.”' },
    { t: 'Dönüş Kervanı', y: 'kopru', k: 'kalabalik', a: 'Haber duyulmuştu. Köprünün başında yarım kalmış bir sürü şey sıraya girmişti.', s: 'Yarım şarkılar, yarım mektuplar, yarım bir kazak. Hepsi “önce ben” diyordu.', c: 'Sayfa hepsine sırayla yer açtı. Kitap uzaktan görününce koşmaya başladı, yazıları biraz dağıldı.' },
    { t: 'Son Cümle', y: 'kitaplik', k: 'kapi', a: 'Kitap, sayfasını görünce kapağını ardına kadar açtı.', s: 'Ama son cümle silinmişti. Kitap bize baktı: “Siz ne dersiniz, nasıl bitsin?”', c: 'Son cümle şöyle oldu: “Ertesi gün yine kalktılar.” Nokta yerine oturdu. Yarın gece ise dağdan bir davet gelecek.' },
  ] },
  { ad: 'Kış Uykusundaki Güneş', gece: [
    { t: 'Dağdan Davet', y: 'caydanlik', k: 'kalabalik', a: 'Davetiye buharla yazılmıştı, okurken dağıldı: “Güneş misafirimiz. Uyuyor. Uyandıramıyoruz.”', s: 'Dağın salonu doluydu. Herkes güneşi uyandırmak için ayrı bir şarkı söylüyordu.', c: 'Şarkılar durunca güneş uykusunda mırıldandı: “Yorganım nerede?” Yorgan denizdeydi.' },
    { t: 'Tuzlu Yorgan', y: 'merdiven', k: 'su', a: 'Güneş her akşam denize bu yüzden iner: yorganı oradadır.', s: 'Yorgan dalgaların altında katlı duruyordu. Ucunu tutan deniz pek vermek istemiyordu.', c: 'Deniz yorganı verdi ama bir düğmesini sakladı. “Geri getirin diye” dedi. Düğmesiz yorgan ısıtmıyordu.' },
    { t: 'Düğme Pazarlığı', y: 'harfler', k: 'kapi', a: 'Pazarda O harfi aradık. Uzaktan bakınca düğmeye en çok o benzer.', s: 'Satıcı para istemedi, bilmece istedi: “Yolun ortasındayım, sonun da. Başlangıçta ise hiç yokum.”', c: 'Cevap zaten aradığımız harfti: O. Satıcı onu hediye etti. Yorgan iliklendi. Yine de içi boştu, biraz rüzgâr lazımdı.' },
    { t: 'Bir Tutam Poyraz', y: 'degirmen', k: 'yuksek', a: 'Değirmende eski bir dost bekliyordu. Poyraz artık adını her kapıya söyleyerek giriyordu.', s: 'Yorgana dolacak en yumuşak esinti, değirmenin en tepesinde dönüyordu.', c: 'Yorgan kabardı, bir bulut kadar oldu. Poyraz kulağımıza eğildi: “Güneş rüyasında yolunu kaybetmiş.”' },
    { t: 'Rüyanın İçi', y: 'orman', k: 'karanlik', a: 'Bir rüyaya girmek kolaydır, eğilip kapıdan geçersin. Çıkışı sormayı unutma.', s: 'Güneşin rüyası karanlıktı. Kendi ışığını hiç görmemiş, bu yüzden orada olduğunu bilmiyordu.', c: 'Ona bir ayna yerine kendi adımızı söyledik. Rüyanın ucunda küçük, turuncu bir saat çaldı.' },
    { t: 'Kurulan Saat', y: 'saat', k: 'kapi', a: 'Kasabanın eksik dakikası bu gece ilk kez yerindeydi. İçinde sabah vardı.', s: 'Sabahı salacak kapı içeriden kilitliydi. Kilidi tutan, güneşin kendi esnemesiydi.', c: 'Esneme bulaşıcıdır, önce biz esnedik. Kilit gevşedi. Son bir şey kaldı: güneşi göğe çıkarmak.' },
    { t: 'İlk Sabah', y: 'col', k: 'yuksek', a: 'Cam Çöl ışığı en iyi yansıtan yerdir. Güneşi oraya taşıdık, hâlâ yarı uykuluydu.', s: 'Ağırdı, sıcaktı ve biraz nazlanıyordu. Hep birlikte itmek gerekti.', c: 'Güneş doğdu ve ilk işi yorganını denize götürmek oldu. Dört masal tamam. Yarın gece Ay yine gölgesiz doğabilir, bu sefer yolu biliyorsun.' },
  ] },
];

// Figür başına, sorun türüne göre iki söz. Cümle figür adından sonra gelir.
const SOZ = {
  leylek: {
    su: ['gagasını suya daldırdı, akıntıya “alıcı bulunamadı” damgası vurdu.', 'bacaklarına baktı, suya baktı. “Bana diz boyu” dedi ve karşıya geçti.'],
    yuksek: ['iki kanat çırptı. Yukarıdan aşağıya bir kartpostal düştü: “Manzara güzel, geliniz.”', 'en tepeye kondu. Zaten orada her yıl yuvası vardı.'],
    karanlik: ['çantasından gecikmiş bir yaz mektubu çıkardı. Zarfı açınca içeriye temmuz doldu.', 'karanlığa adres sordu. Karanlık şaşırdı, kimse ona bir şey sormazdı.'],
    kapi: ['kapının altından bir mektup attı. Kapı meraktan kendini araladı.', '“İadeli taahhütlü, imza lazım” dedi. Kapı imzaladı, bir daha da kapanamadı.'],
    kalabalik: ['herkese birer pul yapıştırdı. Gürültünün yarısı başka şehre gitti.', 'gagasını tak tak vurdu. Bu, leylekçede “sırayla” demekti.'],
  },
  kaplumbaga: {
    su: ['suya girdi ve ada oldu. Üstünden geçtik, kulesinde ışık yandı.', '“Acele etmeyin” dedi suya. Su utandı, yavaşladı.'],
    yuksek: ['kulesine bir kat daha çıktı. Üç gün önce başlamıştı, tam yetişti.', 'adım adım tırmandı. Tepeye vardığında tepe biraz alçalmıştı.'],
    karanlik: ['kulesinin penceresini yaktı. Karanlık orayı ev sandı ve sustu.', 'karanlığı bekleyerek geçti. Bu konuda çok deneyimliydi.'],
    kapi: ['kapının önüne oturdu ve beklemeye başladı. İlk kapı pes etti.', '“Benim evim yanımda” dedi. Kapı kıskandı, açıldı.'],
    kalabalik: ['ortadan yavaşça yürüdü. Kalabalık iki yana açılıp ona çay ikram etti.', 'kabuğuna çekildi, içeriden kapıyı örttü. Gürültü dışarıda kaldı.'],
  },
  baykus: {
    su: ['kanadından bir sayfa kopardı, kayık katladı. Üstünde hâlâ dipnot vardı.', 'denizler bahsini açtı ve suyun okuma yazması olmadığını tespit etti. Çizerek anlattı.'],
    yuksek: ['kitapları üst üste dizdi. En üste şiir koydu, çünkü en hafifi oydu.', 'yükseklik maddesini okudu: “Bakınız: cesaret.” Baktı ve uçtu.'],
    karanlik: ['gözlerini iyice açtı. Karanlık, bu kadar dikkatli okunmaya alışık değildi.', 'satır aralarını takip etti. Beyaz olan yerler yol çıktı.'],
    kapi: ['soruyu iki kez okudu. “Cevap sorunun içinde” dedi, haklıydı.', 'kapıya kısa bir masal anlattı. Kapı sonunu duymak için ardına kadar açıldı.'],
    kalabalik: ['tek kaşını kaldırıp “şşş” dedi. Yüz yıllık kütüphaneci mirası, anında etkili.', 'yüksek sesle bir ansiklopedi okudu. M harfinde herkes uyumuştu.'],
  },
  balina: {
    su: ['suyu görünce akraba bulmuş gibi sevindi. Bizi sırtındaki koruda karşıya taşıdı.', 'suyu bir yudumda aldı, sonra ağaçlarını suladı. Yol kuruydu.'],
    yuksek: ['karnını buluta dayadı ve yavaşça yükseldi. Bahçesinden yapraklar döküldü.', '“Gökyüzü de derin bir yer” dedi ve yukarı doğru daldı.'],
    karanlik: ['derin denizden bildiği şarkıyı söyledi. Yankısı duvarların yerini tek tek gösterdi.', 'sırtındaki ateş böceklerini uyandırdı. Koru, avize gibi yandı.'],
    kapi: ['kapıdan sığmadı. Kapı nezaketen büyüdü.', 'kapıya şarkı söyledi. Menteşeler ikinci sesten katıldı.'],
    kalabalik: ['tepelerinden geçti, gölgesi hepsini serinletti. Sesler kısıldı.', 'uzun, kalın bir nota tuttu. Kalabalık koroya dönüştü, bu daha iyiydi.'],
  },
  tilki: {
    su: ['suyun saatini kurcaladı. Dere bir dakikalığına durdu, biz o dakikadan geçtik.', 'gelgiti iki saat ileri aldı. Kimse fark etmedi, balıklar hariç.'],
    yuksek: ['bir saat yayını gerdi, üstüne bastı. “Bir, iki...” demeden havadaydı.', 'dişlilerden merdiven kurdu. Her basamak kibarca tıkırdadı.'],
    karanlik: ['karanlığı sabaha kurdu. Alarm çaldı, bir köşe aydınlandı.', 'kuyruğunu fosforlu kadrana sürttü. Artık yolu kuyruğu gösteriyordu.'],
    kapi: ['kilidi dinledi. “Çeyrek geçe açılıyor” dedi, sonra çeyrek geçirdi.', 'anahtarını çıkardı. Hiçbir kilide uymazdı ama kapılar bunu bilmezdi.'],
    kalabalik: ['cebinden bir dakikalık sessizlik çıkardı. İdareli kullandı.', 'herkese farklı saat söyledi. Hepsi bir yere geç kaldığını sanıp gitti.'],
  },
  fil: {
    su: ['hortumuyla suyu çekti, demledi, dağıttı. Dereden geriye bardak izleri kaldı.', 'suya “bir çay koyalım” dedi. Su kaynadı, buhar olup kenara çekildi.'],
    yuksek: ['hortumunu uzattı. “Tutunun, ama elim sıcak olabilir” dedi.', 'buharını altına topladı ve ağır ağır havalandı. Fizik itiraz etti, çay ikram edildi.'],
    karanlik: ['közünü üfledi. Karanlığın içinde küçük, turuncu bir mutfak açıldı.', 'demin kokusunu saldı. Yolunu kaybeden herkes, karanlık dahil, oraya geldi.'],
    kapi: ['kapıya bir bardak bıraktı. Tavşankanıydı. Kapı dayanamadı.', '“Misafiriz” dedi. Bu ülkede bundan güçlü bir parola yoktur.'],
    kalabalik: ['herkese çay koydu. Elinde sıcak bardak olan kimse bağıramaz.', 'kapağını çınlattı. Bunu duyan herkes, sebepsizce, sofraya oturdu.'],
  },
  nar: {
    su: ['tanelerini suya tek tek attı. Her biri bir taş oldu, üstünden sekerek geçtik.', 'bıyığını ıslatmadan geçmeye yemin etti. Bıyık kuru, gerisi sırılsıklam.'],
    yuksek: ['kendini yuvarladı, zıpladı, yine yuvarladı. Dördüncüde “planım buydu” dedi.', 'tacını düzeltti ve yukarıya tepeden baktı. Yukarısı biraz ezildi.'],
    karanlik: ['kahkaha attı. Her “ha” bir tane gibi parladı ve yere saçıldı.', 'bıyığını burdu. Karanlık çekindi, köşeye geçti.'],
    kapi: ['kapıya bir fıkra anlattı. Kapı gülmekten yerinden çıktı.', '“Bir tane açarsam bin çıkar” dedi. Kapı hesap yapmaya dalınca içeri girdik.'],
    kalabalik: ['kalabalıktan daha çok kişiydi, içinde bin nar tanesi vardı. Oylamayı kazandı.', 'göbek attı. Bağıranların ağzı açık kaldı, ama ses çıkmadı.'],
  },
  kirpi: {
    su: ['şemsiyesini ters çevirdi, içine bindi. “Bunun için de tasarlandı” dedi.', 'yağmurluk giydi, çizme giydi, simit taktı. Su bu hazırlığa saygı duydu.'],
    yuksek: ['şemsiyesini açtı, bir esinti bekledi. Zarif biçimde yukarı düştü.', 'dikenlerini duvara geçirdi ve tırmandı. Arkasında askılık gibi bir yol kaldı.'],
    karanlik: ['yedek fenerinin yedeğini çıkardı. Listesinde üçüncü sıradaydı.', 'şemsiyesinin altını yaktı. Küçük, taşınabilir bir gece müzesi oldu.'],
    kapi: ['en ince dikenini kilide soktu. “Özür dilerim” dedi kilide, içtenlikle.', 'yedi maddelik planını okudu. Kapı üçüncü maddede ikna oldu.'],
    kalabalik: ['dikenlerini nazikçe kabarttı. Herkes birdenbire kişisel alanı keşfetti.', 'şemsiyesini açıp kapadı, açıp kapadı. Kalabalık ona yağmur sanıp dağıldı.'],
  },
};
const UZAK = {
  leylek: 'uzak bir köye mektup götürüyor, rüzgârla selam yollamış', kaplumbaga: 'yolda, geliyor, telaş etmeyelim diye haber salmış', baykus: 'bir romanın tam ortasında kalmış, bölmeye kıyamadık', balina: 'komşu bulutta yüzüyor, bahçesini sulatıyor',
  tilki: 'eski bir saati ikna etmeye çalışıyor', fil: 'mutfakta, demini bekliyor', nar: 'aynada bıyığını tarıyor', kirpi: 'bavulunu üçüncü kez kontrol ediyor',
};
const HEDIYE = ['Cebinde bir avuç yol tozuyla', 'Yakasında kurumuş bir papatyayla', 'Heybesinde yarım bir türküyle', 'Elinde yabancı bir istasyonun biletiyle', 'Kulağında deniz sesiyle', 'Cebinde hiçbir kapıya uymayan bir düğmeyle', 'Omzunda uyuyan bir serçeyle'];
const ONERI = [
  { ad: 'Kitap oku', mini: 'Tek sayfa', an: 'Yatağa girince', f: 'baykus' },
  { ad: 'Su iç', mini: 'Bir yudum', an: 'Uyanınca', f: 'balina' },
  { ad: 'Yürüyüşe çık', mini: 'Kapının önüne in', an: 'Yemekten sonra', f: 'kaplumbaga' },
  { ad: 'Odayı topla', mini: 'Tek eşya kaldır', an: 'Çayı koyunca', f: 'fil' },
  { ad: 'Birine yaz', mini: 'Tek cümle', an: 'Otobüse binince', f: 'leylek' },
  { ad: 'Erken yat', mini: 'Telefonu şarja tak', an: 'Dişlerini fırçalayınca', f: 'tilki' },
  { ad: 'Esne', mini: 'Bir kez uzan', an: 'Masadan kalkınca', f: 'nar' },
  { ad: 'Yarını planla', mini: 'Tek iş yaz', an: 'Bilgisayarı kapatınca', f: 'kirpi' },
];
