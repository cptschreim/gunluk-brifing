// Günlük Brifing Dashboard - Kavram Kartları ve İngilizce Haber Kelime Sözlüğü
window.BRIEFING_STATIC = {
  categories: [
    { id: "all", label: "📋 Tüm Brifing", minutes: 30, isModule: false },
    { id: "gundem", label: "🗞️ Gündem", minutes: 5, isModule: true },
    { id: "bilim", label: "🧬 Bilim", minutes: 5, isModule: true },
    { id: "tr_siyaset", label: "🇹🇷 Türkiye Siyaseti", minutes: 5, isModule: true },
    { id: "dunya_siyaset", label: "🌍 Dünya Siyaseti", minutes: 5, isModule: true },
    { id: "finans", label: "📈 Finans", minutes: 4, isModule: true },
    { id: "tarih_kultur", label: "🏛️ Tarih & Kültür", minutes: 4, isModule: true },
    { id: "quiz", label: "🎯 Günlük Test", minutes: 3, isModule: true },
    { id: "futbol", label: "⚽ Futbol", minutes: 3, isModule: true },
    { id: "ingilizce", label: "🇬🇧 İngilizce Pratiği", minutes: 4, isModule: true },
    { id: "saved", label: "🔖 Kayıtlar & Notlar", minutes: 0, isModule: false },
    { id: "vocab", label: "📒 Kelime & Kavram Defteri", minutes: 0, isModule: false },
    { id: "sistem", label: "⚙️ Sistem Durumu", minutes: 0, isModule: false }
  ],

  contextRules: [
    {
      keywords: ["petrol", "doğalgaz", "doğal gaz", "enerji", "opec", "hürmüz", "boru hattı", "brent", "akaryakıt", "benzin", "elektrik", "oil", "gas", "energy"],
      conceptTitle: "Enerji Fiyatları ve Günlük Hayat",
      whyImportant: "Petrol ve doğal gaz pahalandığında kamyonların yakıtı, fabrikaların elektriği ve marketteki her ürünün taşıma masrafı artar; bu da zamanla mutfak ve fatura fiyatlarına yansır.",
      background: "Dünyadaki petrolün büyük kısmı dar deniz geçitlerinden taşınır. Oralarda yaşanan gerginlik, daha ortada gerçek bir kesinti olmadan bile fiyatları yukarı çekebilir.",
      crossConnection: "🔗 Finans & Tarih Bağlantısı: 1973 ve 1979 yıllarında Orta Doğu'daki petrol krizleri tüm dünyada hayatı hızla pahalandırmış ve ekonomileri yavaşlatmıştı. Bu yüzden bugün enerji haberi geldiğinde merkez bankaları ve borsalar hemen tepki verir."
    },
    {
      keywords: ["bist", "borsa", "hisse", "endeks", "bilanço", "temettü", "rekor", "geriledi", "yükseldi", "düştü", "satış", "alım", "kâr"],
      conceptTitle: "Borsada Yükseliş ve Düşüş Nasıl Okunur?",
      whyImportant: "Borsa endeksi (BIST 100), büyük şirketlerin toplam değerinin yükselip yükselmediğini gösterir. Şirketler iyi kâr açıkladığında veya faizler indiğinde hisseler genelde değer kazanır.",
      background: "Faiz çok yüksekken insanlar parasını garantili banka faizine koyabildiği için borsaya giren para azalabilir. Faiz düştüğünde ya da şirket satışları arttığında ise yatırımcılar yeniden hisse senetlerine yönelir.",
      crossConnection: "🔗 Siyaset & Ekonomi Bağlantısı: Belirsizlik, savaş haberi veya ani kural değişikliği olduğunda yatırımcı güvenli gördüğü altına ve nakde geçer; istikrar ve öngörülebilirlik olduğunda borsada alımlar güçlenir."
    },
    {
      keywords: ["enflasyon", "tüfe", "faiz", "tcmb", "merkez bankası", "fed", "ecb", "dolar", "euro", "kur", "altın", "bütçe", "cari açık", "kredi", "inflation", "rate"],
      conceptTitle: "Faiz, Enflasyon ve Döviz İlişkisi",
      whyImportant: "Faiz kararları hem kredi taksitlerini hem de banka mevduatının kazancını değiştirir; dolar ve altın fiyatları ise telefonlardan gıdaya kadar birçok ürünün etiketini etkiler.",
      background: "Fiyatlar hızla artarken (enflasyon yükselirken) merkez bankaları piyasayı yavaşlatmak ve paranın değerini korumak için faizi yükseltir. Alınan faiz fiyat artışından düşük kalırsa paranın alım gücü erir.",
      crossConnection: "🔗 Dünya Siyaseti & Tarih Bağlantısı: ABD Merkez Bankası (Fed) faizi yüksek tuttuğunda dolar dünyada güçlenir ve Türkiye gibi ülkelere giren yabancı para azalır. Bu düzen 1944'ten beri doların dünya ticaretindeki merkezî rolünden kaynaklanır."
    },
    {
      keywords: ["tbmm", "meclis", "kanun", "yasa", "anayasa", "kabine", "bakan", "cumhurbaşkanı", "chp", "ak parti", "mhp", "dem", "iyi parti", "seçim", "belediye", "muhalefet", "parti"],
      conceptTitle: "Meclis Kararları ve Günlük Etki",
      whyImportant: "Meclisten çıkan yeni vergi, maaş, emeklilik veya düzenleme kararları doğrudan vatandaşın cebini ve iş dünyasının kurallarını belirler.",
      background: "Bir yasa teklifi önce ilgili meclis komisyonunda tartışılır, ardından TBMM Genel Kurulu'nda oylanır ve Resmî Gazete'de yayımlanarak yürürlüğe girer.",
      crossConnection: "🔗 Tarih & Ekonomi Bağlantısı: Türkiye'de meclis ve anayasa geleneği 1876'dan ve 1920'de Ankara'da açılan ilk TBMM'den gelir. Kuralların açık ve öngörülebilir olması, yatırımcıların ülkeye güven duymasını sağlar."
    },
    {
      keywords: ["nato", "bm", "birleşmiş milletler", "avrupa birliği", "ab ", "ukrayna", "rusya", "gazze", "israil", "suriye", "iran", "çin", "tayvan", "abd", "trump", "putin", "diplomasi", "ateşkes", "yaptırım", "zirve"],
      conceptTitle: "Ülkeler Arası Denge ve Diplomasi",
      whyImportant: "Büyük ülkelerin anlaşmaları veya yaptırımları; akaryakıt fiyatlarını, gemi taşımacılığını, ihracatı ve Türkiye'nin sınır güvenliğini doğrudan etkiler.",
      background: "Devletler çıkarlarını korumak için hem NATO gibi askerî ittifaklar kurar hem de ticaret kısıtlamaları (yaptırım) ve görüşmeler yoluyla baskı oluşturur.",
      crossConnection: "🔗 Finans & Tarih Bağlantısı: Deniz yollarında veya sınır bölgelerinde gerginlik çıkınca sigorta ve nakliye masrafı artar, altın yükselir. Geçmişte İpek Yolu ve Soğuk Savaş'ta da ticaret yollarını kontrol eden ülkeler avantaj kazanmıştı."
    },
    {
      keywords: ["yapay zeka", "yapay zekâ", "kuantum", "uzay", "nasa", "teleskop", "mars", "ay ", "arkeoloji", "fosil", "evrim", "genetik", "dna", "hücre", "fizik", "iklim", "tıp", "kanser", "nöron", "bilim"],
      conceptTitle: "Bilimdeki Gelişmeler Ne Değiştirir?",
      whyImportant: "Bugün laboratuvarda bulunan bir yöntem veya yeni bir teknoloji, birkaç yıl içinde yeni ilaçlara, daha hızlı cihazlara ve yeni mesleklere dönüşür.",
      background: "Bilimsel haberleri okurken tek bir iddiaya değil, deneyin kaç kişi/örnek üzerinde yapıldığına ve başka bilim insanlarınca doğrulanıp doğrulanmadığına bakmak gerekir.",
      crossConnection: "🔗 Ekonomi & Tarih Bağlantısı: Geçmişte matbaa ve buhar makinesi dünyayı nasıl değiştirdiyse, bugün de yapay zekâ ve çip teknolojileri ülkelerin zenginliğini ve borsadaki en büyük şirketleri belirliyor."
    }
  ],

  defaultContextByCategory: {
    "Bilim": {
      conceptTitle: "Bilimi Günlük Dille Okumak",
      whyImportant: "Bilimsel keşifler zamanla sağlığımızı, kullandığımız enerjiyi ve günlük hayatımızı kolaylaştıran ürünlere dönüşür.",
      background: "Tek bir çarpıcı başlık yerine çalışmanın gerçek kanıtlarına ve resmî üniversite veya dergi kaynağına bakmak en doğru yaklaşımı verir.",
      crossConnection: "🔗 Ekonomi & Tarih Bağlantısı: Tarih boyunca pusula, elektrik ve bilgisayar gibi buluşları geliştiren toplumlar hem ticarette hem sanayide öne geçmiştir."
    },
    "Türkiye Siyaseti & Gündem": {
      conceptTitle: "İç Siyaset ve Günlük Hayat",
      whyImportant: "Siyasi kararlar ve açıklamalar; yasaları, kamu harcamalarını, vergileri ve halkın günlük gündemini doğrudan şekillendirir.",
      background: "Siyaset haberlerini okurken resmî kurumların açıkladığı kesin bilgiler ile parti yorumlarını veya henüz doğrulanmamış iddiaları birbirinden ayırmak gerekir.",
      crossConnection: "🔗 Ekonomi & Dış Politika Bağlantısı: İçerideki siyasi istikrar ve ekonomik kararlar, döviz kurundan yabancı yatırıma ve dış ilişkilerdeki pazarlık gücüne kadar her alanı etkiler."
    },
    "Dünya Siyaseti & Gündem": {
      conceptTitle: "Dünyadaki Olayların Bize Etkisi",
      whyImportant: "Uzak bir bölgedeki kriz veya ticaret anlaşması; enerji fiyatlarını, gıda tedarikini ve Türkiye'nin ihracatını etkileyerek bize kadar ulaşır.",
      background: "Ülkeler dış politikada genellikle kendi güvenliklerini, ticaret yollarını ve enerji ihtiyaçlarını korumaya göre hareket eder.",
      crossConnection: "🔗 Finans & Tarih Bağlantısı: Büyük devletler arasındaki rekabet hem tarihte (I. Dünya Savaşı öncesi ve Soğuk Savaş) hem bugün altın fiyatlarını, gümrük vergilerini ve piyasaları yönlendirir."
    },
    "Finans": {
      conceptTitle: "Piyasaları Basitçe Anlamak",
      whyImportant: "Ekonomi haberleri birikimlerimizin enflasyon karşısında eriyip erimediğini ve borsadaki şirketlerin gidişatını anlamamızı sağlar.",
      background: "Borsa, altın ve döviz yalnızca bugünkü habere göre değil, insanların önümüzdeki aylarda faiz ve enflasyonun ne olacağına dair beklentisine göre de hareket eder.",
      crossConnection: "🔗 Siyaset & Tarih Bağlantısı: Piyasalardaki ani yükseliş ve düşüşlerin arkasında çoğu zaman merkez bankası kararları ve dünyadaki siyasi gerilimler bulunur."
    }
  },

  financeConcepts: [
    {
      title: "Gerçek (Reel) Kazanç Nedir?",
      summary: "Paranız bir yılda %40 artmış olabilir; ancak aynı yılda market ve yaşam masrafları %45 zamlandıysa aslında alım gücünüz azalmıştır. Yatırımda önemli olan enflasyonun üzerinde kazanç sağlamaktır.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/r/realrateofreturn.asp"
    },
    {
      title: "Bileşik Getiri (Kartopu Etkisi)",
      summary: "Kazandığınız kârı harcamayıp ana paranın üzerine eklediğinizde, sonraki dönemlerde o kâr da sizin için yeniden kâr üretir. Uzun vadede birikimi büyüten en güçlü yöntem budur.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/c/compoundinterest.asp"
    },
    {
      title: "F/K Oranı (Şirket Pahalı mı Ucuz mu?)",
      summary: "Bir hissenin fiyatının, şirketin hisse başına yıllık kârına bölünmesiyle bulunur. Örneğin F/K 5 ise şirket bugünkü kârıyla kendi değerini kabaca 5 yılda çıkarıyor demektir.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/p/price-earningsratio.asp"
    },
    {
      title: "Nakit Olabilme Hızı (Likidite)",
      summary: "Bir varlığı değerinden büyük zarar etmeden ne kadar çabuk nakit paraya çevirebildiğinizdir. Bankadaki para ve büyük hisseler hemen satılabilir; ev veya arsa satışı ise zaman alır.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/l/liquidity.asp"
    },
    {
      title: "Sepet Yapmak (Riski Dağıtmak)",
      summary: "Tüm yumurtaları tek sepete koymamaktır. Birikimi aynı anda yükselmeyen farklı alanlara (hisse, altın, faiz/nakit gibi) bölerek bir taraf düşse bile diğer tarafla denge sağlamaktır.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/d/diversification.asp"
    },
    {
      title: "Enflasyon ve Alım Gücü",
      summary: "Çarşı pazardaki ürün ve hizmetlerin genel olarak sürekli pahalanmasıdır. Enflasyon yüksekken nakitte bekleyen paranın alım gücü zamanla azalır.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/i/inflation.asp"
    },
    {
      title: "Temettü (Kâr Payı Dağıtımı)",
      summary: "Kâr eden bazı borsa şirketleri yıl sonunda kazancının bir kısmını ortaklarına (hisse sahiplerine) nakit olarak öder. Düzenli temettü veren sağlam şirketler uzun vadede tercih edilir.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/d/dividendyield.asp"
    }
  ],

  stockTips: [
    {
      title: "1. Acil İhtiyaç Parasıyla Borsaya Girmeyin",
      summary: "Önümüzdeki 6–12 ay içinde kira, borç veya ev masrafı için gerekecek parayı hisseye yatırmak risklidir. Borsa geçici olarak düştüğünde zararına satmak zorunda kalabilirsiniz."
    },
    {
      title: "2. Tek Şirkete Değil, Farklı Sektörlere Bölün",
      summary: "Tüm paranızı tek bir hisseye bağlarsanız o şirkette çıkacak tek bir sorun tüm birikiminizi sarsar. Banka, gıda, sanayi veya enerji gibi farklı alanlara bölerek riski azaltın."
    },
    {
      title: "3. Sadece Fiyatı Düşük Diye Almayın; Kârına ve Borcuna Bakın",
      summary: "15 TL olan bir hisse pahalı, 400 TL olan bir hisse ucuz olabilir. Önemli olan fiyat etiketi değil; şirketin satışlarını artırıp kâr etmesi ve ağır borç altında olmamasıdır."
    },
    {
      title: "4. Sosyal Medya Söylentisiyle İşlem Yapmayın",
      summary: "'Yarın uçacak, kaçacak' denilen hisselerde küçük yatırımcı genellikle yüksek fiyattan alım yapar. Şirket haberlerini mutlaka resmî KAP açıklamalarından ve bilançolardan kontrol edin."
    },
    {
      title: "5. Tek Seferde Değil, Kademeli Alım Yapın",
      summary: "Borsaya ayırdığınız parayı tek günde yatırmak yerine 3–4 parçaya bölüp farklı zamanlarda almak, fiyat düştüğünde daha uygun seviyelerden ortalama düşürme şansı verir."
    },
    {
      title: "6. Düşüşlerde Panik Satışı Zararı Kesinleştirir",
      summary: "Sağlam şirketlerin hisseleri bile piyasa genelinde ara sıra %10–15 geri çekilebilir. Şirketin işlerinde kalıcı bir bozulma yoksa günlük dalgalanmalarla panik yapmamak gerekir."
    }
  ],

  marketSignals: [
    {
      label: "Faiz Artarsa / Düşerse",
      effect: "Faiz yükseldiğinde banka mevduatı risksiz ve cazip hâle gelir; bu yüzden borsaya giren para azalabilir. Faiz indirim sürecine girildiğinde ise şirketlerin kredi yükü hafifler ve borsaya ilgi artabilir."
    },
    {
      label: "Dolar Yükselirse Kim Etkilenir?",
      effect: "Yurt dışına ürün satan (ihracatçı) şirketlerin TL bazlı geliri artar. Buna karşılık ham maddesini veya enerjisini dolarla ithal eden şirketlerin maliyeti yükselir."
    },
    {
      label: "Altın Ne Zaman Yükselir veya Düşer?",
      effect: "Dünyada savaş/kriz korkusu arttığında veya ABD faiz indirimi beklenince yatırımcılar güvenli liman olarak altına yönelir. Gram altın hem dünya ons fiyatına hem de Türkiye'deki dolar kuruna bağlıdır."
    },
    {
      label: "BIST 100 ve Bilanço Etkisi",
      effect: "Bilanço dönemlerinde satışları ve net kârı beklentinin üzerinde gelen şirketlerin hisseleri genelde alım görür. Beklentinin altında kâr açıklayan hisselerde ise kısa süreli satış baskısı oluşabilir."
    }
  ],

  cultureConcepts: [
    {
      title: "Dunning-Kruger Etkisi (Psikoloji)",
      summary: "Bir alanda çok az bilgi sahibi olan kişilerin yetkinliklerini abartma, konuyu derinlemesine öğrendikçe ise eksiklerinin farkına varıp daha temkinli olma eğilimidir.",
      source: "Genel Kültür Kavram Kartı",
      url: "https://tr.wikipedia.org/wiki/Dunning-Kruger_etkisi"
    },
    {
      title: "Stoacılık (Felsefe)",
      summary: "Marcus Aurelius ve Epiktetos ile özdeşleşen bu öğretiye göre huzur, kontrol edemediğimiz dış olayları değil, kendi düşünce ve tepkilerimizi yönetmekle başlar.",
      source: "Genel Kültür Kavram Kartı",
      url: "https://tr.wikipedia.org/wiki/Stoac%C4%B1l%C4%B1k"
    },
    {
      title: "Occam'ın Usturası (Mantık & Bilim)",
      summary: "Aynı olguyu açıklayan birden fazla teori arasında, en az varsayıma dayanan en basit açıklamanın genellikle en doğrusu olduğunu savunan bilimsel ilkedir.",
      source: "Genel Kültür Kavram Kartı",
      url: "https://tr.wikipedia.org/wiki/Ockham%27%C4%B1n_usturas%C4%B1"
    },
    {
      title: "Altın Oran — 1,618 (Matematik & Sanat)",
      summary: "Fibonacci dizisindeki ardışık sayıların oranının yaklaştığı sabit değerdir. Doğadaki sarmallardan klasik mimari ve resim kompozisyonlarına kadar estetik dengeyle ilişkilendirilir.",
      source: "Genel Kültür Kavram Kartı",
      url: "https://tr.wikipedia.org/wiki/Alt%C4%B1n_oran"
    },
    {
      title: "Kızılötesi Astronomi ve Kırmızıya Kayma (Bilim)",
      summary: "Evren genişlediği için uzak galaksilerden gelen ışığın dalga boyu uzar. James Webb gibi teleskoplar bu sayede milyarlarca yıl önceki erken evreni kızılötesi dalgada gözlemler.",
      source: "Genel Kültür Kavram Kartı",
      url: "https://tr.wikipedia.org/wiki/K%C4%B1rm%C4%B1z%C4%B1ya_kayma"
    },
    {
      title: "Sokratik Yöntem (Felsefe & İletişim)",
      summary: "Karşıdakine doğrudan cevap vermek yerine art arda yöneltilen sorularla kendi çelişkilerini ve gerçeği keşfetmesini sağlayan tartışma ve öğrenme tekniğidir.",
      source: "Genel Kültür Kavram Kartı",
      url: "https://tr.wikipedia.org/wiki/Sokratik_y%C3%B6ntem"
    },
    {
      title: "Büyük İpek Yolu (Tarih & Coğrafya)",
      summary: "Çin'den Akdeniz'e uzanan ticaret ağı; yalnızca ipek ve baharat değil, kâğıt, pusula, matbaa bilgisi ve kültürel etkileşimleri de kıtalar arası taşımıştır.",
      source: "Genel Kültür Kavram Kartı",
      url: "https://tr.wikipedia.org/wiki/%C4%B0pek_Yolu"
    }
  ],

  historyDossiers: [
    {
      id: "hist-timur",
      category: "Türk & İslam Tarihi",
      era: "14. – 15. Yüzyıl",
      period: "1336 – 1405",
      geography: "Orta Asya (Özbekistan), İran, Kafkasya, Hindistan ve Anadolu",
      title: "Emir Timur ve Timur İmparatorluğu: Mühendislik, Zanaat ve Cihan Devleti",
      howItStarted: "Timur, 1336 yılında bugünkü Özbekistan topraklarındaki Şehrisebz yakınlarında, yerel bir bey olan Taragay'ın oğlu olarak doğdu. Gençliğinde girdiği bir çatışmada sağ bacağından ve elinden yaralandığı için rakipleri ona 'Aksak Timur' anlamına gelen Timurlenk dedi. Cengiz Han soyundan gelmediği için 'Han' yerine 'Emir' ve hanedan damadı anlamında 'Gürkan' unvanını kullandı; buna rağmen bozkır göçebeliğini düzenli bir imparatorluk yönetimine ve büyük bir şehir uygarlığına dönüştürdü.",
      turningPoint: "Timur önce kayınbiraderi Emir Hüseyin ile güç birliği yaptı, ardından 1370 yılında Belh'te kontrolü tamamen ele alıp Semerkant'ı başkent seçti. Fetihlerini yalnızca askerî güçle değil; yol, köprü, kuşatma mühendisliği, düzenli haberleşme ve ele geçirdiği şehirlerden başkent Semerkant'a taşıdığı bilginlerle kalıcı hâle getirdi.",
      fascinatingDetails: [
        "İndus Nehri Köprüsü ve Dağ Geçişleri (1398): Hindistan seferinde İndus Nehri'ni ordusuyla aşabilmek için mühendislerine yaklaşık iki gün içinde teknelerden oluşan dev bir duba köprü kurdurdu. Kafiristan'ın sarp dağlarında ve uçurumlarında ise askerleri, yükleri ve atları halatlar, makaralar ve kızak düzenekleriyle aşağı indirtti.",
        "Delhi'de Savaş Fillerine Karşı Ateşli Deve Taktiği (1398): Delhi Sultanlığı'nın zırhlı 120 savaş fili Timur'un bozkır süvarileri için yeni bir tehditti. Timur, develerin sırtına kuru ot ve odun yükletip ateşe vererek fillere doğru sürdürdü; alevlerden ürken filler dönüp kendi ordularını ezdi.",
        "İbn Haldun ile Şam Surlarında Görüşme (1401): Tarih ve toplum biliminin kurucularından İbn Haldun, Şam kuşatması sırasında halatlarla surlardan indirilip Timur'un otağına çıktı. Timur, Mağrip coğrafyasını ve İbn Haldun'un tarih teorisini günlerce merakla dinleyip ondan yazılı rapor istedi.",
        "Semerkant'ı Zanaat ve Bilim Merkezine Çevirmesi: Timur, girdiği Şam, Bağdat, İsfahan ve Delhi gibi şehirlerden en usta mimarları, taş oymacılarını, cam ustalarını ve hekimleri Semerkant'a gönderdi; böylece torunu Uluğ Bey dönemindeki ünlü Semerkant Rasathanesi ve 'Timurlu Rönesansı' doğdu."
      ],
      factCheckNote: "Sosyal medyada sıkça dolaşan 'Timur Delhi'de ilk teleferiği icat etti' sözü, Kafiristan dağlarında asker ve at indirmek için kurulan halat-makara düzeneklerine yapılan esprili bir benzetmenin yanlış anlaşılmasından kaynaklanır (Zafernâme kayıtlarında nehirler dubalı köprülerle, sarp dağlar halat-makara sistemleriyle aşılmıştır). Gerçek anlamda ilk havai halatlı insan taşıma çizimleri M.Ö. 250'de Çin'de, modern çelik halatlı teleferik sistemleri ise 19. yüzyılda (1834) ortaya çıkmıştır.",
      warsAndRivals: [
        "İran, Altın Orda (1391–1395), Delhi (1398) ve Memlük (1400–1401) Seferleri: Bölgesel güçleri sırayla aşarak Hindistan'dan Suriye'ye uzanan bir hat kurdu; Altın Orda'nın dağılması sonraki yüzyıllarda Rusya'nın yükselişini kolaylaştırdı.",
        "1402 Ankara Savaşı: Yıldırım Bayezid ile Çubuk Ovası'nda karşılaştı; bazı Anadolu birliklerinin saf değiştirmesiyle Timur galip geldi."
      ],
      howTableChanged: "Meydan savaşlarında yenilgi almayan Timur, 1405 yılında Çin seferine giderken Otrar'da hastalanarak vefat etti. Ardından Osmanlı 11 yıl süren Fetret Devri'ne girerken, Orta Asya'da torunu Uluğ Bey döneminde astronomide ve mimaride altın çağ yaşandı; bir başka torunu Babür Şah ise 1526'da Hindistan'da Babür İmparatorluğu'nu kurdu.",
      crossConnection: "Timur'un Şam ve Delhi'den usta mühendis ve bilginleri Semerkant'ta toplaması, bugün teknoloji merkezlerinin dünyanın dört bir yanından mühendis ve bilim insanı çekerek büyümesiyle aynı mantığa dayanır. Orta Asya koridorları ise hâlâ Avrasya ticaretinin kalbidir.",
      sourcesCited: "TDV İslâm Ansiklopedisi ('Timur', 'Uluğ Bey', 'İbn Haldun'); Şerefeddin Ali Yezdî (Zafernâme); İbn Haldun (et-Ta'rîf); Encyclopaedia Britannica; Wikipedia TR.",
      links: [
        { label: "TDV İA: Timur", url: "https://islamansiklopedisi.org.tr/timur" },
        { label: "TDV İA: Uluğ Bey", url: "https://islamansiklopedisi.org.tr/ulug-bey" },
        { label: "TDV İA: İbn Haldun", url: "https://islamansiklopedisi.org.tr/ibn-haldun" },
        { label: "Wikipedia: Zafernâme", url: "https://tr.wikipedia.org/wiki/Zafername" },
        { label: "Wikipedia: Timur", url: "https://tr.wikipedia.org/wiki/Timur" }
      ]
    },
    {
      id: "hist-fetih1453",
      category: "Türk & İslam Tarihi",
      era: "15. Yüzyıl (Orta Çağ → Yeni Çağ)",
      period: "6 Nisan – 29 Mayıs 1453",
      geography: "İstanbul, Boğazlar ve Marmara Havzası",
      title: "İstanbul'un Fethi (1453): Bilim, Mühendislik ve Rönesans Buluşması",
      howItStarted: "1453 yılına gelindiğinde Bizans İmparatorluğu yalnızca İstanbul sur içi ve birkaç adadan ibaret kalmıştı; ancak şehir konumu gereği Osmanlı topraklarını ortadan ikiye bölüyordu. 1451'de henüz 19 yaşında ikinci kez tahta çıkan Sultan II. Mehmed (Fatih), yalnızca bir kuşatma planı değil, dönemin en ileri metalürji, lojistik ve diplomasi hamlesini hazırladı.",
      turningPoint: "Bizans Haliç girişini dev bir zincirle kapatınca Osmanlı gemileri su yolundan ilerleyemedi. Fatih, 22 Nisan 1453 gecesi yaklaşık 70 gemiyi Dolmabahçe'den Kasımpaşa'ya yağlı kızaklar üzerinde karadan yürüterek Haliç'e indirdi; eş zamanlı olarak dev kuşatma toplarıyla kara surlarında gedikler açıldı.",
      fascinatingDetails: [
        "Şahi Toplarının Balistik Hesapları: Dev topların dökümünde Macar usta Urban'ın yanı sıra Osmanlı mühendisleri Saruca Sekban ve Mimar Muslihiddin çalıştı; kaynaklar II. Mehmed'in topun namlu kalınlığı, barut miktarı ve atış açısı hesaplarına bizzat katıldığını aktarır.",
        "Edirne'den İstanbul'a Dev Lojistik: Tonlarca ağırlıktaki Şahi toplarının çamura batmaması için yollar önceden düzeltildi, ahşap ve yağlı kızaklar üzerinde onlarca çift öküz ve yüzlerce işçiyle haftalar süren bir mühendislik nakliyesi yapıldı.",
        "Topkapı Kütüphanesi ve Çok Dilli Bilgin Padişah: Fatih; Arapça ve Farsçanın yanı sıra Yunanca ve Latince eserlerle ilgileniyor, kütüphanesinde Batlamyus'un dünya haritalarını ve Homeros'un İlyada destanını bulunduruyordu.",
        "İtalyan Rönesansı ile Kültür Köprüsü: Fetih sonrasında da Fatih, İtalyan hümanistleri ve Gentile Bellini gibi Rönesans ressamlarını İstanbul'a davet ederek Doğu ile Batı sanatı arasında doğrudan köprü kurdu."
      ],
      warsAndRivals: [
        "53 Günlük Kuşatma: II. Mehmed komutasındaki Osmanlı ordusu ve donanması, XI. Konstantinos ile Cenevizli Giovanni Giustiniani komutasındaki savunma güçlerini 29 Mayıs 1453 sabahı aşarak şehre girdi."
      ],
      howTableChanged: "Doğu Roma (Bizans) İmparatorluğu sona erdi, İstanbul Osmanlı başkenti oldu. Kalın taş surların toplarla yıkılabileceğinin görülmesi Avrupa'da derebeylik şatolarının askerî önemini bitirdi; Doğu ticaret yollarının Osmanlı denetimine geçmesi ise Avrupalı denizcilerin okyanuslara açılarak Coğrafi Keşifleri başlatmasında etkili oldu.",
      crossConnection: "Ticaret yollarının kontrolü değiştiğinde rakip ülkelerin yeni deniz rotaları araması bugünkü küresel ticaret ve enerji koridoru rekabetiyle birebir örtüşür; bilim-mühendislik yatırımı yapan güç her çağda oyunun kuralını değiştirir.",
      sourcesCited: "TDV İslâm Ansiklopedisi ('Mehmed II', Halil İnalcık); Encyclopaedia Britannica ('Mehmed II'); Wikipedia TR ('İstanbul'un Fethi', 'Şahi').",
      links: [
        { label: "TDV İA: II. Mehmed", url: "https://islamansiklopedisi.org.tr/mehmed-ii" },
        { label: "Wikipedia: İstanbul'un Fethi", url: "https://tr.wikipedia.org/wiki/%C4%B0stanbul%27un_Fethi" },
        { label: "Wikipedia: Şahi Topu", url: "https://tr.wikipedia.org/wiki/%C5%9Eahi" },
        { label: "Britannica: Mehmed II", url: "https://www.britannica.com/biography/Mehmed-II-Ottoman-sultan" }
      ]
    },
    {
      id: "hist-malazgirt",
      category: "Türk & İslam Tarihi",
      era: "11. Yüzyıl",
      period: "26 Ağustos 1071",
      geography: "Muş / Malazgirt Ovası ve Büyük Selçuklu Coğrafyası",
      title: "Malazgirt (1071) ve Selçuklu Uygarlığı: Kervansaraylar, Üniversiteler ve Takvim",
      howItStarted: "11. yüzyılda Büyük Selçuklu Devleti yalnızca askerî fetihlerle değil, kurduğu eğitim, ticaret ve bilim kurumlarıyla dönemin en düzenli devletlerinden birini inşa etti. Türkmen akınlarını durdurmak isteyen Bizans İmparatoru IV. Romen Diyojen büyük bir orduyla Doğu Anadolu'ya yürüyünce Sultan Alparslan kuzeye yöneldi.",
      turningPoint: "26 Ağustos 1071'de Alparslan'ın uyguladığı sahte geri çekilme (Hilal) taktiği ve Bizans ordusundaki Türk kökenli Uz ile Peçenek birliklerinin Selçuklu tarafına geçmesi, Anadolu'nun kapılarını Türklere kalıcı olarak açtı.",
      fascinatingDetails: [
        "Nizamiye Medreseleri (Burslu Üniversite Modeli): Sultan Alparslan ve veziri Nizamülmülk, Bağdat başta olmak üzere büyük şehirlerde devlet destekli Nizamiye Medreselerini kurdu; burada öğrencilere ücretsiz barınma ve aylık burs sağlanarak hukuk, matematik ve tıp okutuldu.",
        "Anadolu Yollarında Ücretsiz Kervansaraylar: Selçuklular ticaret yolları üzerine bir günlük yürüyüş mesafesiyle kervansaraylar (hanlar) yaptı. Hangi dinden veya milletten olursa olsun yolcular ve tüccarlar burada 3 gün ücretsiz konaklayıp yemek yiyebiliyor, malları devlet garantisi altına alınıyordu.",
        "Ömer Hayyam ve Celâlî Takvimi: Sultan Alparslan'ın oğlu Melikşah döneminde ünlü matematikçi ve şair Ömer Hayyam'ın hazırladığı Güneş esaslı Celâlî Takvimi, o yüzyıl için Avrupa'da kullanılan takvimlerden bile daha hassas yıl hesabı yapıyordu."
      ],
      warsAndRivals: [
        "Malazgirt Meydan Muharebesi (26 Ağustos 1071): Büyük Selçuklu Sultanı Alparslan, Bizans İmparatoru IV. Romen Diyojen'i yendi; esir düşen İmparator affedilip anlaşmayla serbest bırakıldı."
      ],
      howTableChanged: "Bizans'ın doğu savunması çöktü; Anadolu'da Danişmentliler, Saltuklular, Mengücekliler gibi beylikler ve Türkiye Selçuklu Devleti kuruldu. Ticaret hanları, camiler, darüşşifalar ve medreselerle Anadolu'nun şehir dokusu kalıcı olarak şekillendi.",
      crossConnection: "Anadolu kervansaraylarında yolcu güvenliğinin devlet tarafından sigortalanması, bugünkü uluslararası lojistik, gümrük sigortası ve güvenli ticaret koridoru fikrinin en erken örneklerindendir.",
      sourcesCited: "TDV İslâm Ansiklopedisi ('Nizâmülmülk', 'Alparslan'); Wikipedia TR ('Malazgirt Meydan Muharebesi', 'Nizamiye Medreseleri', 'Alp Arslan').",
      links: [
        { label: "TDV İA: Nizamülmülk", url: "https://islamansiklopedisi.org.tr/nizamulmulk" },
        { label: "Wikipedia: Nizamiye Medreseleri", url: "https://tr.wikipedia.org/wiki/Nizamiye_Medreseleri" },
        { label: "Wikipedia: Alp Arslan", url: "https://tr.wikipedia.org/wiki/Alp_Arslan" },
        { label: "Wikipedia: Malazgirt", url: "https://tr.wikipedia.org/wiki/Malazgirt_Meydan_Muharebesi" }
      ]
    },
    {
      id: "hist-fransiz-ihtilali",
      category: "Dünya Tarihi",
      era: "18. Yüzyıl (Yakın Çağ)",
      period: "1789 – 1799",
      geography: "Fransa ve Avrupa",
      title: "Fransız İhtilali (1789): Haklar, Metrik Ölçüler ve İlk Halk Müzesi",
      howItStarted: "1780'lerde Fransa'da din adamları ve soylular vergiden muaf tutulurken ağır vergi ve kıtlık yükü yalnızca halkın sırtındaydı. Kral XVI. Louis yeni vergi için meclisi toplamak zorunda kalınca halk temsilcileri eşit haklar ve anayasa talep etti.",
      turningPoint: "14 Temmuz 1789'da Paris halkının Bastille Kalesi'ni basması ve ardından 'İnsan ve Yurttaş Hakları Bildirisi'nin kabul edilmesiyle kralın mutlak yönetimi sona erdi; yurttaşlık, eşitlik ve ifade özgürlüğü yasalaştı.",
      fascinatingDetails: [
        "Metre ve Kilogramın Doğuşu (Metrik Sistem): İhtilalden önce Fransa'da her bölgenin kendi karış, kulaç ve ağırlık ölçüsü vardı ve bu durum ticareti zorlaştırıyordu. Devrim sırasında Fransız Bilimler Akademisi dünyanın çevresini esas alan ortak 'metre' ve 'kilogram' sistemini tanımlayarak bugün tüm dünyanın kullandığı standart ölçüleri başlattı.",
        "Saraydan Halka: Louvre Müzesi (1793): Önceden yalnızca kralın ve soyluların gezebildiği Louvre Sarayı'ndaki sanat koleksiyonları, 1793'te halka ücretsiz açılan dünyaca ünlü ilk büyük kamusal müzelerden birine dönüştürüldü.",
        "Kahvehane ve Gazete Kültürü: Paris'teki Palais-Royal gibi kahvehaneler ve matbaadan hızla çıkan günlük broşürler, sıradan insanların ilk kez ülke siyasetini tartışıp örgütlendiği merkezlere dönüştü."
      ],
      warsAndRivals: [
        "Avrupa Monarşileriyle Mücadele (1792–1799): Devrimin kendi ülkelerine sıçramasından çekinen Avusturya, Prusya ve İngiltere Fransa'ya karşı koalisyon kurdu; içerideki çalkantılar sonrası 1799'da Napolyon Bonapart yönetimi devraldı."
      ],
      howTableChanged: "Millet egemenliği, eşit yurttaşlık ve anayasal hukuk fikri tüm dünyaya yayıldı. Günümüz siyasetindeki 'sağ' ve 'sol' kavramları bile Fransız Meclisi'ndeki oturma düzeninden doğdu; ortak metrik ölçüler ise modern bilimin ve küresel ticaretin ortak diline dönüştü.",
      crossConnection: "Ortak ölçü standartlarının (metre, kilogram) ticaretteki hile ve karmaşayı bitirmesi gibi, bugün de uluslararası muhasebe ve kalite standartları küresel ticaretin güvenle işlemesini sağlar.",
      sourcesCited: "Encyclopaedia Britannica ('French Revolution', 'Metric System'); Wikipedia TR ('Fransız Devrimi', 'Metrik sistem', 'Louvre Müzesi').",
      links: [
        { label: "Wikipedia: Fransız Devrimi", url: "https://tr.wikipedia.org/wiki/Frans%C4%B1z_Devrimi" },
        { label: "Wikipedia: Metrik Sistem", url: "https://tr.wikipedia.org/wiki/Metrik_sistem" },
        { label: "Wikipedia: Louvre Müzesi", url: "https://tr.wikipedia.org/wiki/Louvre_M%C3%BCzesi" },
        { label: "Britannica: French Revolution", url: "https://www.britannica.com/event/French-Revolution" }
      ]
    },
    {
      id: "hist-kurtulus",
      category: "Türk & İslam Tarihi",
      era: "20. Yüzyıl (Cumhuriyet)",
      period: "1919 – 1923",
      geography: "Anadolu ve Trakya",
      title: "Türk Kurtuluş Savaşı ve Cumhuriyetin İlanı: Yokluktan Modern Devlete",
      howItStarted: "I. Dünya Savaşı sonrasında Anadolu'nun stratejik bölgeleri işgal edilip 15 Mayıs 1919'da İzmir'e Yunan kuvvetleri çıkınca, Mustafa Kemal Paşa 19 Mayıs 1919'da Samsun'a çıkarak dağınık direniş cemiyetlerini Erzurum ve Sivas Kongreleriyle tek çatı altında topladı.",
      turningPoint: "23 Nisan 1920'de Ankara'da Türkiye Büyük Millet Meclisi'nin açılmasıyla millî egemenlik ilkesi benimsendi ve düzenli ordu kurularak işgal güçleri Doğu, Güney ve Batı cephelerinden çıkarıldı.",
      fascinatingDetails: [
        "Cephenin Ortasında Eğitim Kongresi (Temmuz 1921): Eskişehir-Kütahya muharebelerinin en kritik günlerinde bile Mustafa Kemal Paşa, Ankara'da 250'den fazla kadın ve erkek öğretmeni Maarif Kongresi'nde toplayarak 'Cahillikle savaş, düşmanla savaştan az önemli değildir' diyerek yeni Türkiye'nin eğitim temelini attı.",
        "Telgrafçıların Gizli Direnişi ve Anadolu Kadınları: Telgraf memurları (ör. Manastırlı Hamdi Bey) işgal hareketlerini Ankara'ya anlık bildirdi; köylü kadınlar ise kağnılarla cepheye yağmur-kar altında cephane taşıdı, Halide Edip gibi isimler meydanlarda ve cephelerde görev aldı.",
        "Ankara'nın Gaz Lambalı Meclisi: İlk TBMM binasında elektrik yoktu; milletvekilleri kararları gaz lambaları ve kömür sobaları altında aldı, bütçe sıkışıklığı nedeniyle vekiller maaşlarından kesinti yaptı."
      ],
      warsAndRivals: [
        "Üç Cepheden Lozan'a: Doğu'da Gümrü (1920), Güney'de Ankara (1921), Batı'da Sakarya ve 26–30 Ağustos 1922 Büyük Taarruz ile Anadolu kurtarıldı; 24 Temmuz 1923 Lozan Antlaşması ile bağımsızlık tescillendi."
      ],
      howTableChanged: "29 Ekim 1923'te Cumhuriyet ilan edildi; yabancı devletlere tanınan ekonomik ayrıcalıklar (kapitülasyonlar) kaldırıldı, ortak alfabe, kadınlara seçme-seçilme hakkı ve sanayi hamleleriyle modern Türkiye Cumhuriyeti kuruldu.",
      crossConnection: "Savaşın ortasında bile eğitime ve gümrük/ekonomi bağımsızlığına öncelik verilmesi, bugün bir ülkenin kalıcı kalkınmasının neden hukuk, eğitim ve üretim bağımsızlığına dayandığını gösterir.",
      sourcesCited: "Türk Tarih Kurumu / Atatürk Araştırma Merkezi; TDV İslâm Ansiklopedisi ('Cumhuriyet'); Wikipedia TR ('Türk Kurtuluş Savaşı', 'Lozan Antlaşması').",
      links: [
        { label: "Wikipedia: Kurtuluş Savaşı", url: "https://tr.wikipedia.org/wiki/T%C3%BCrk_Kurtulu%C5%9F_Sava%C5%9F%C4%B1" },
        { label: "Wikipedia: Lozan Antlaşması", url: "https://tr.wikipedia.org/wiki/Lozan_Antla%C5%9Fmas%C4%B1" },
        { label: "Wikipedia: Mustafa Kemal Atatürk", url: "https://tr.wikipedia.org/wiki/Mustafa_Kemal_Atat%C3%BCrk" }
      ]
    },
    {
      id: "hist-soguksavas",
      category: "Yakın Çağ",
      era: "20. Yüzyıl",
      period: "1947 – 1991",
      geography: "Küresel (Avrupa, Kore, Küba, Vietnam, Uzay)",
      title: "Soğuk Savaş (1947–1991): Uzay Yarışı, İnternetin Doğuşu ve İki Kutup",
      howItStarted: "II. Dünya Savaşı sonrasında ABD ve Sovyetler Birliği arasında ideolojik ve küresel nüfuz rekabeti başladı. İki tarafın da nükleer silahlara sahip olması doğrudan sıcak savaşı caydırınca yarış diplomasi, teknoloji, uzay ve üçüncü ülkelerdeki vekâlet çatışmalarına kaydı.",
      turningPoint: "1957'de Sovyetlerin ilk yapay uydu Sputnik'i fırlatması Batı'da büyük şok yarattı; ABD bu şokun ardından NASA'yı kurdu ve bilimsel araştırmalara dev bütçeler ayırarak 1969'da Ay'a insan indirdi.",
      fascinatingDetails: [
        "İnternetin Atası ARPANET (1969): ABD Savunma Bakanlığı'nın nükleer bir saldırıda bile kopmayacak merkeziyetsiz bilgisayar ağı kurma isteği ARPANET'i doğurdu; bugün kullandığımız internet bu projeden gelişti.",
        "Navigasyon (GPS) ve Mikrodalga Teknolojisi: Askerî denizaltıların ve uçakların yerini santimetre hassasiyetle bulmak için yörüngeye fırlatılan GPS uyduları sonraki yıllarda sivil telefonlara ücretsiz açıldı; uydu/radar araştırmaları yarı iletken çipleri hızlandırdı.",
        "1948 Berlin Hava Köprüsü: Sovyetler Batı Berlin'in kara ve demir yollarını kapatınca Batılı uçaklar 11 ay boyunca neredeyse birkaç dakikada bir iniş yaparak 2 milyondan fazla insana havadan kömür, un ve ilaç taşıdı."
      ],
      warsAndRivals: [
        "Vekâlet Çatışmaları ve Krizler: Kore Savaşı (1950–1953), 1962 Küba Füze Krizi ve Vietnam Savaşı (1955–1975) dünyanın nükleer eşikten döndüğü dönüm noktaları oldu."
      ],
      howTableChanged: "Aşırı silahlanma ve ekonomik durgunluk Sovyetler Birliği'ni içeriden zayıflattı. 1989'da Berlin Duvarı yıkıldı, 1991'de SSCB 15 bağımsız devlete ayrıldı. Savunma için doğan internet ve uydu sistemleri ise küresel bilgi ekonomisini başlattı.",
      crossConnection: "Bugün ABD ile Çin arasındaki yarı iletken çip ve yapay zekâ yarışı, Soğuk Savaş dönemindeki Uzay Yarışı gibi hem devlet güvenliğini hem de borsadaki en büyük teknoloji şirketlerinin değerini belirliyor.",
      sourcesCited: "Encyclopaedia Britannica ('Cold War'); NASA History; Wikipedia TR ('Soğuk Savaş', 'ARPANET').",
      links: [
        { label: "Wikipedia: Soğuk Savaş", url: "https://tr.wikipedia.org/wiki/So%C4%9Fuk_Sava%C5%9F" },
        { label: "Wikipedia: ARPANET (İnternet Tarihi)", url: "https://tr.wikipedia.org/wiki/ARPANET" },
        { label: "Britannica: Cold War", url: "https://www.britannica.com/event/Cold-War" }
      ]
    },
    {
      id: "hist-cengiz",
      category: "Dünya Tarihi",
      era: "13. Yüzyıl",
      period: "1206 – 1227",
      geography: "Moğolistan Bozkırlarından Çin, Orta Asya ve Doğu Avrupa'ya",
      title: "Cengiz Han ve Moğol İmparatorluğu: Posta Ağı, Pasaport ve İpek Yolu",
      howItStarted: "Asıl adı Temücin (y. 1162) olan Cengiz Han, babası öldürüldükten sonra bozkırda zorlu bir hayatta kalma mücadelesi verdi. Soy yerine yeteneğe göre terfi sistemi kurup dağınık Moğol boylarını birleştirdi ve 1206 kurultayında 'Cengiz Han' ilan edildi.",
      turningPoint: "1218'de Harzemşahların Otrar valisinin Moğol ticaret kervanını ve elçilerini öldürmesiyle batıya büyük sefer başladı; ardından Çinli mühendislerden öğrenilen kuşatma makineleriyle dev surlu şehirler hızla aşıldı.",
      fascinatingDetails: [
        "Yam Posta Ağı (Orta Çağ'ın Ekspres İletişimi): Cengiz Han, imparatorluk boyunca belli kilometre aralıklarıyla at değiştirme istasyonları ('Yam') kurdurdu. Ulaklar gece gündüz taze atlarla yol alarak günümüzün en hızlı kurye ağı gibi binlerce kilometrelik mesafelere birkaç günde haber ulaştırıyordu.",
        "Paiza (Tarihin İlk Resmî Geçiş ve Dokunulmazlık Plakası): Seçkin elçilere ve tüccarlara altın veya gümüşten 'Paiza' adı verilen metal plakalar verilirdi. Bu plakayı gösterenler Yam istasyonlarından ücretsiz at, yemek ve konaklama alır, devlet koruması altında güvenle seyahat ederdi.",
        "Tüccarlara Sermaye Ortaklığı ve İnanç Özgürlüğü: Moğol yasaları tüccar kervanlarına zarar verenlere ağır cezalar getirdi; hanedan üyeleri tüccarlarla sermaye ortaklıkları ('ortak') kurdu ve farklı dinlerin din adamlarını vergiden muaf tuttu."
      ],
      warsAndRivals: [
        "Kuzey Çin (1211–1215), Harzemşahlar (1219–1221) ve Kalka Nehri (1223): Askerî harekâtlarla Çin'den Karadeniz kuzeyine kadar tek siyasi otorite kuruldu."
      ],
      howTableChanged: "Cengiz Han sınırları birbirine bitişik en büyük kara imparatorluğunu kurdu; ölümünden sonra devlet dört kola ayrıldı. Sağlanan yol güvenliği ('Pax Mongolica') sayesinde Marco Polo ve İbn Battuta gibi seyyahlar Çin'den Akdeniz'e kadar güvenle yolculuk edebildi.",
      crossConnection: "Yam posta istasyonları ve Paiza geçiş belgeleri, bugünkü uluslararası pasaport, vize ve küresel kargo/lojistik ağlarının Orta Çağ'daki öncülüdür.",
      sourcesCited: "TDV İslâm Ansiklopedisi ('Cengiz Han', 'Moğollar'); Encyclopaedia Britannica ('Genghis Khan'); Wikipedia TR ('Cengiz Han').",
      links: [
        { label: "TDV İA: Cengiz Han", url: "https://islamansiklopedisi.org.tr/cengiz-han" },
        { label: "Wikipedia: Cengiz Han", url: "https://tr.wikipedia.org/wiki/Cengiz_Han" },
        { label: "Wikipedia: İpek Yolu", url: "https://tr.wikipedia.org/wiki/%C4%B0pek_Yolu" }
      ]
    },
    {
      id: "hist-kanuni",
      category: "Türk & İslam Tarihi",
      era: "16. Yüzyıl (Klasik Çağ)",
      period: "1520 – 1566",
      geography: "Orta Avrupa, Akdeniz, Irak ve Kızıldeniz",
      title: "Kanuni Sultan Süleyman: Mimar Sinan, Su Kemerleri ve Klasik Zirve",
      howItStarted: "Yavuz Sultan Selim'in doğu sınırlarını güvenceye alıp dolu bir hazine bırakmasının ardından 1520'de 26 yaşındaki I. Süleyman tahta çıktı. Adalete dayalı kanun düzenlemeleri nedeniyle halk arasında 'Kanuni', Avrupa'da ise 'Muhteşem Süleyman' olarak tanındı.",
      turningPoint: "1526 Mohaç ve 1538 Preveze zaferleri Osmanlı'yı kara ve denizlerde zirveye taşırken, asıl kalıcı iz İstanbul'un altyapısında, mimarisinde, hukuk sisteminde ve edebiyatında bırakıldı.",
      fascinatingDetails: [
        "Kırkçeşme Su Sistemi ve Mağlova Kemeri (1554–1562): Başmimar Sinan, Kanuni'nin emriyle Belgrad Ormanı'ndan İstanbul'a su getirmek için toplam 33 su kemerinden oluşan devasa bir mühendislik ağı kurdu; aralarındaki Mağlova (Muallak) Kemeri dünya su mimarisinin başyapıtlarından sayılır.",
        "Matrakçı Nasuh'un Kuşbakışı Haritaları: Aynı zamanda matematikçi ve silahşör olan Matrakçı Nasuh, şehirleri ve menzilleri günümüz uydu haritalarına benzeyen kuşbakışı minyatürlerle çizerek dönem coğrafyasını belgeledi.",
        "Kahvehanelerin Doğuşu ve Şairler Sultanı Bâkî: 1550'lerde Halep ve Şam üzerinden İstanbul'a (Tahtakale) ilk kahvehaneler açıldı; Şair Bâkî, Mimar Sinan ve Ebussuud Efendi Osmanlı kültür hayatını zirveye taşıdı."
      ],
      warsAndRivals: [
        "Mohaç (1526), Preveze (1538) ve Irakeyn (1533–1535): Avrupa'da Habsburglara karşı Fransa ile ittifak kuruldu; Akdeniz deniz üstünlüğü Barbaros Hayreddin Paşa ile sağlandı."
      ],
      howTableChanged: "46 yıllık saltanatta Osmanlı hem dünya diplomasisinin baş aktörü oldu hem de Süleymaniye Külliyesi, su sistemleri ve hukuk kanunnameleriyle yüzyıllar boyunca ayakta kalacak bir şehir ve devlet mirası bıraktı.",
      crossConnection: "16. yüzyılda bir şehrin büyümesinin temiz su altyapısına (Kırkçeşme) bağlı olması gibi, bugün de metropollerin ve ekonomilerin sürdürülebilirliği enerji, su ve lojistik altyapısına bağlıdır.",
      sourcesCited: "TDV İslâm Ansiklopedisi ('Süleyman I', Feridun Emecen; 'Sinan'); Wikipedia TR ('I. Süleyman', 'Mağlova Kemeri', 'Matrakçı Nasuh', 'Bâkî').",
      links: [
        { label: "TDV İA: I. Süleyman", url: "https://islamansiklopedisi.org.tr/suleyman-i" },
        { label: "TDV İA: Mimar Sinan", url: "https://islamansiklopedisi.org.tr/sinan" },
        { label: "Wikipedia: Mağlova Kemeri", url: "https://tr.wikipedia.org/wiki/Ma%C4%9Flova_Kemeri" },
        { label: "Wikipedia: Matrakçı Nasuh", url: "https://tr.wikipedia.org/wiki/Matrak%C3%A7%C4%B1_Nasuh" },
        { label: "Wikipedia: Bâkî", url: "https://tr.wikipedia.org/wiki/B%C3%A2k%C3%AE" }
      ]
    },
    {
      id: "hist-selahaddin",
      category: "Türk & İslam Tarihi",
      era: "12. Yüzyıl (Haçlı Seferleri)",
      period: "1174 – 1193",
      geography: "Mısır, Suriye ve Kudüs",
      title: "Selahaddin Eyyubi: Hastaneler, Bilim Hamiliği ve Kudüs'ün Fethi",
      howItStarted: "1099'da Kudüs Haçlıların eline geçtikten sonra İslam dünyası kendi içinde parçalıydı. Mısır ve Suriye'yi tek yönetim altında birleştiren Selahaddin Eyyubi, hem askerî disiplini hem de eğitim, sağlık ve hoşgörü kurumlarıyla döneminin en saygı duyulan hükümdarlarından biri oldu.",
      turningPoint: "4 Temmuz 1187'de Hıttin Muharebesi'nde Haçlı ordusunu su kaynaklarından keserek zafer kazanan Selahaddin, Ekim 1187'de Kudüs'ü barışçı bir teslim şartıyla geri aldı; şehre girerken yağma ve katliama izin vermedi.",
      fascinatingDetails: [
        "Kahire'de Ücretsiz Bîmâristan (Hastane ve Tıp Okulu): Selahaddin, Kahire'de Bîmâristânü'n-Nâsırî hastanesini kurdurdu; burada zengin-yoksul ayrımı olmadan ücretsiz muayene, ilaç ve yemek veriliyor, aynı zamanda uygulamalı tıp dersleri işleniyordu.",
        "Saray Hekimi İbn Meymûn (Maimonides): Endülüs'ten Mısır'a göç eden ünlü Yahudi filozof ve hekim İbn Meymûn, Eyyubi sarayının ve devlet adamlarının hekimliğini yaparken zehirler, astım ve beslenme üzerine ünlü tıp kitapları yazdı.",
        "Aslan Yürekli Richard'a Kar ve Meyve Göndermesi: III. Haçlı Seferi sırasında rakibi İngiltere Kralı Richard sıtma nöbetine yakalanınca, Selahaddin ateşini düşürmek için dağlardan getirilen kar/buz, taze meyve ve hekim göndererek Doğu-Batı tarihine geçen bir insanlık örneği sergiledi."
      ],
      warsAndRivals: [
        "Hıttin (1187) ve III. Haçlı Seferi (1189–1192): Kudüs Eyyubilerde kaldı; 1192 Ramla Antlaşması'yla Hristiyan hacılara serbest ziyaret hakkı tanındı."
      ],
      howTableChanged: "88 yıl sonra Kudüs yeniden Müslüman yönetimine geçti; Eyyubi döneminde Mısır ve Suriye'de açılan medreseler ve hastaneler sonraki yüzyıllarda Memlük sağlık ve bilim geleneğinin temelini oluşturdu.",
      crossConnection: "İslam dünyasının en çalkantılı Haçlı dönemlerinde bile farklı inançtan hekimlerin (İbn Meymûn) desteklenip ücretsiz halk hastaneleri kurulması, bilimin siyasi gerilimlerin üzerinde tutulduğunda nasıl kalıcı eserler ürettiğini gösterir.",
      sourcesCited: "TDV İslâm Ansiklopedisi ('Selâhaddîn-i Eyyûbî'); Encyclopaedia Britannica ('Saladin'); Wikipedia TR ('Selahaddin Eyyubi', 'Bimaristan', 'İbn Meymûn').",
      links: [
        { label: "TDV İA: Selahaddin", url: "https://islamansiklopedisi.org.tr/selahaddin-i-eyyubi" },
        { label: "Wikipedia: Bimaristan", url: "https://tr.wikipedia.org/wiki/Bimaristan" },
        { label: "Wikipedia: İbn Meymûn", url: "https://tr.wikipedia.org/wiki/%C4%B0bn_Meym%C3%BBn" },
        { label: "Wikipedia: Selahaddin Eyyubi", url: "https://tr.wikipedia.org/wiki/Selahaddin_Eyyubi" }
      ]
    },
    {
      id: "hist-sanayi",
      category: "Dünya Tarihi",
      era: "18. – 19. Yüzyıl",
      period: "1760 – 1840",
      geography: "İngiltere'den Avrupa ve Kuzey Amerika'ya",
      title: "Sanayi Devrimi: Buhar Gücü, Standart Saat ve Günlük Yaşamın Değişimi",
      howItStarted: "18. yüzyılın ortasına kadar insanlar binlerce yıl boyunca tarım ve kas gücüyle üretim yaptı. İngiltere'de bol kömür-demir yatakları, deniz ticaretinden biriken sermaye ve buluş sahiplerini koruyan patent yasaları buluşunca üretim biçimi kökten değişti.",
      turningPoint: "James Watt'ın 1760'larda buhar makinesinin verimini katlamasıyla makineler yalnızca kömür madenlerinden su çekmekle kalmadı; dokuma fabrikalarını, lokomotifleri ve buharlı gemileri çalıştırmaya başladı.",
      fascinatingDetails: [
        "Trenler Yüzünden İcat Edilen Standart Saat Dilimleri: Sanayi Devrimi'nden önce her kasaba kendi yerel güneş saatini kullanırdı (ör. Londra ile Bristol arasında ~10 dakika fark vardı). Demiryolları açılınca trenlerin çarpışmasını önlemek için 1840'lardan itibaren ülke genelinde tek 'demiryolu saati' ve ardından küresel saat dilimleri doğdu.",
        "Gaz Lambalarıyla Gece Hayatının Başlaması: Şehir sokaklarının ve fabrikaların havagazı lambalarıyla aydınlatılması, insanlığın güneş battıktan sonraki üretim ve okuma saatlerini ilk kez köklü biçimde uzattı.",
        "Buharlı Matbaa ve İlk Demir Köprüler: Demir döküm teknikleri sayesinde tarihin ilk büyük dökme demir köprüsü (Iron Bridge, 1779) kuruldu; buharla çalışan matbaalar ise günlük gazeteleri herkesin alabileceği fiyata indirdi."
      ],
      warsAndRivals: [
        "İşçi Hakları ve Küresel Pazar Yarışı: Makineleşmeye karşı 1811–1816'da işçi eylemleri yaşandı; ardından sendikal haklar ve çocuk işçiliğini yasaklayan ilk iş kanunları doğdu."
      ],
      howTableChanged: "Tarihte ilk kez kişi başına düşen üretim sürekli yükselişe geçti; köylerden şehirlere büyük göç yaşandı, bugünkü işçi-işveren düzeni, toplu ulaşım ve hafta sonu tatili kavramları ortaya çıktı.",
      crossConnection: "Buhar ve demiryolu nasıl 'uzaklık' ve 'zaman' kavramını değiştirip dev yeni şirketler yarattıysa, bugün de yapay zekâ ve temiz enerji teknolojileri benzer bir dönüşüm yaratıyor.",
      sourcesCited: "Encyclopaedia Britannica ('Industrial Revolution'); Wikipedia TR ('Sanayi Devrimi', 'James Watt').",
      links: [
        { label: "Wikipedia: Sanayi Devrimi", url: "https://tr.wikipedia.org/wiki/Sanayi_Devrimi" },
        { label: "Wikipedia: James Watt", url: "https://tr.wikipedia.org/wiki/James_Watt" },
        { label: "Britannica: Industrial Revolution", url: "https://www.britannica.com/event/Industrial-Revolution" }
      ]
    },
    {
      id: "hist-ronesans",
      category: "Dünya Tarihi",
      era: "15. – 16. Yüzyıl",
      period: "1450 – 1600",
      geography: "İtalya (Floransa, Venedik, Roma) ve Batı Avrupa",
      title: "Rönesans ve Matbaa Devrimi: Cep Kitapları, Mühendislik ve Sanat",
      howItStarted: "Orta Çağ sonlarında Akdeniz ticaretiyle zenginleşen Floransa ve Venedik gibi şehirlerde varlıklı aileler sanatçıları ve bilginleri desteklemeye başladı. Bizans ve İslam dünyasından ulaşan eski bilim kitapları Avrupa'da yeni bir merak dalgası başlattı.",
      turningPoint: "Johannes Gutenberg'in 1450 civarında üzüm/zeytin presinden esinlenip dayanıklı metal harfler ve yağ bazlı mürekkeple matbaayı geliştirmesi bilgiyi saray ve manastır tekellerinden çıkarıp halka ulaştırdı.",
      fascinatingDetails: [
        "İlk Cep Kitapları ve İtalik Yazının Doğuşu: Venedikli matbaacı Aldus Manutius (y. 1501), ağır dev ciltler yerine cebe sığan küçük kitaplar bastı ve sayfadan yer kazanmak için bugünkü eğik ('italik') yazı stilini ve modern noktalama işaretlerini yaygınlaştırdı.",
        "Leonardo da Vinci'nin Anatomi ve Mühendislik Defterleri: Leonardo yalnızca ressam değil; insan kaslarını ve kalp kapakçıklarını inceleyen bir anatomist, ayrıca paraşüt, dalgıç kıyafeti ve mekanik dişliler çizen bir mühendisti.",
        "Kitap Fiyatlarının Çöküşü: Matbaadan önce tek bir el yazması kitap bir ev veya tarla değerindeyken, matbaayla birkaç on yıl içinde milyonlarca kitap basılarak okuryazarlık hızla yayıldı."
      ],
      warsAndRivals: [
        "Bilimsel Gözlem Mücadelesi: Galileo ve Kopernik gibi bilginler sadece eski metinlere bakmak yerine teleskopla gözlem ve deney yapılmasını savunarak dönemlerinin katı yasaklarıyla karşılaştı."
      ],
      howTableChanged: "Sanatta derinlik (perspektif) ve gerçekçi insan anatomisi zirveye çıktı; matbaa sayesinde bilimsel keşifler hızla paylaşıldı ve 17. yüzyıl Bilim Devrimi'nin yolu açıldı.",
      crossConnection: "Matbaa bilgiye ulaşma maliyetini nasıl sıfıra yaklaştırdıysa, bugün de dijital kütüphaneler ve açık yapay zekâ araçları bilgi üretimini ve eğitim erişimini aynı ölçüde dönüştürüyor.",
      sourcesCited: "Encyclopaedia Britannica ('Renaissance', 'Printing Press'); Wikipedia TR ('Rönesans', 'Johannes Gutenberg').",
      links: [
        { label: "Wikipedia: Rönesans", url: "https://tr.wikipedia.org/wiki/R%C3%B6nesans" },
        { label: "Wikipedia: Johannes Gutenberg", url: "https://tr.wikipedia.org/wiki/Johannes_Gutenberg" },
        { label: "Britannica: Renaissance", url: "https://www.britannica.com/event/Renaissance" }
      ]
    },
    {
      id: "hist-tanzimat",
      category: "Türk & İslam Tarihi",
      era: "19. Yüzyıl (Osmanlı Modernleşmesi)",
      period: "1839 – 1876",
      geography: "Osmanlı İmparatorluğu (İstanbul, Balkanlar, Anadolu)",
      title: "Tanzimat Dönemi (1839–1876): Telgraf, Gazeteler, Vapurlar ve Hukuk",
      howItStarted: "19. yüzyılda askerî ve ekonomik zorluklar karşısında Osmanlı yönetimi devleti çağın kurumlarıyla yenilemeye yöneldi. Amaç yalnızca orduyu güçlendirmek değil, hukuk, eğitim, haberleşme ve şehir yaşamını baştan kurmaktı.",
      turningPoint: "3 Kasım 1839'da Gülhane Parkı'nda okunan Tanzimat Fermanı ile padişah kendi yetkilerini ilk kez kanunla sınırladı; ardından 1876'da ilk Osmanlı anayasası (Kanun-i Esasi) ilan edildi.",
      fascinatingDetails: [
        "1855'te Osmanlı'ya Telgrafın Gelişi: Kırım Savaşı sırasında İstanbul-Edirne-Avrupa arasında ilk telgraf hatları çekildi; önceden atlı postayla haftalar süren haberler birkaç dakikada iletilmeye başlandı.",
        "İlk Özel Türkçe Gazete ve Boğaziçi Vapurları: 1860'ta Şinasi ve Agâh Efendi 'Tercüman-ı Ahvâl' gazetesini çıkardı; Şirket-i Hayriye ise Boğaziçi köylerini düzenli buharlı vapur seferleriyle birbirine bağlayarak bugünkü şehir içi deniz ulaşımını başlattı.",
        "İlk Kız Ortaokulları ve Modern Mahkemeler: Bu dönemde ilk kez kız çocukları için ortaokullar (kız rüştiyeleri), Darülmuallimîn (öğretmen okulu) ve modern ticaret mahkemeleri kuruldu."
      ],
      warsAndRivals: [
        "Anayasa ve Meclis Tartışmaları: Reformcu devlet adamları ile Genç Osmanlılar anayasal meşrutiyeti savunurken eski düzen yanlılarıyla mücadele etti; 1877–1878 Osmanlı-Rus Savaşı sonrası ilk meclis uzun süre kapatıldı."
      ],
      howTableChanged: "Modern bakanlıklar, posta-telgraf ağı, belediyecilik, basın hayatı ve ilk meclis tecrübesi bu dönemde ortaya çıktı; Cumhuriyet dönemi reformlarının yetişmiş insan kadrosu da bu okullardan yetişti.",
      crossConnection: "19. yüzyılda telgraf hatlarının ve Şirket-i Hayriye gibi ilk anonim şirketlerin kurulması, Osmanlı'da hem sermaye birikiminin hem modern şehir yaşamının başlangıcı oldu.",
      sourcesCited: "TDV İslâm Ansiklopedisi ('Tanzimat', Halil İnalcık); Wikipedia TR ('Tanzimat', 'Tercüman-ı Ahvâl').",
      links: [
        { label: "TDV İA: Tanzimat", url: "https://islamansiklopedisi.org.tr/tanzimat" },
        { label: "Wikipedia: Tanzimat", url: "https://tr.wikipedia.org/wiki/Tanzimat" },
        { label: "Wikipedia: Tercüman-ı Ahvâl", url: "https://tr.wikipedia.org/wiki/Terc%C3%BCman-%C4%B1_Ahv%C3%A2l" }
      ]
    },
    {
      id: "hist-ww1",
      category: "Yakın Çağ",
      era: "20. Yüzyıl",
      period: "1914 – 1918",
      geography: "Avrupa, Çanakkale, Kafkasya ve Orta Doğu",
      title: "I. Dünya Savaşı ve Çanakkale (1914–1918): Teknoloji, Tıp ve Yeni Dünya",
      howItStarted: "20. yüzyıl başında Avrupa iki rakip bloka bölünmüş, sömürge ve silahlanma yarışı doruğa çıkmıştı. 28 Haziran 1914'te Saraybosna'daki suikastın ardından ittifak antlaşmaları zincirleme devreye girdi ve Osmanlı Kasım 1914'te savaşa katıldı.",
      turningPoint: "1915'te İngiltere ve Fransa Boğaz'ı geçip İstanbul'u alarak Rusya'ya yardım göndermek istedi; ancak Çanakkale'de karada Mustafa Kemal ve Mehmetçiğin savunması, denizde ise stratejik mayın hattı geçit vermedi.",
      fascinatingDetails: [
        "Nusret Mayın Gemisinin Kader Değiştiren 26 Mayını: 8 Mart 1915 sabahı sis altında Erenköy Koyu'na kıyıya paralel döşenen 26 mayın, 18 Mart'taki dev İtilaf donanmasının manevra sırasında ağır zırhlılarını kaybetmesine yol açtı.",
        "Cephede Mobil Röntgen Araçları ('Küçük Curie'ler'): Nobel ödüllü bilim insanı Marie Curie, yaralı askerlerin vücudundaki şarapnelleri ameliyattan önce görmek için röntgen cihazlarını otomobillere yerleştirip bizzat cephe hastanelerine taşıdı.",
        "Telsiz, Uçak ve Denizaltının Yaygınlaşması: Tarihte ilk kez bu savaşta hava keşif uçakları, denizaltılar ve kablosuz telsiz haberleşmesi tüm cephelerin kaderini belirleyen ana araçlara dönüştü; kan nakli ve plastik cerrahi savaş tıbbıyla gelişti."
      ],
      warsAndRivals: [
        "Çanakkale Zaferi (1915) ve 1918 Sonucu: Osmanlı Çanakkale'de geçit vermedi; ancak ABD'nin savaşa girmesi ve genel yıpranma sonucu 1918'de İttifak bloku yenildi."
      ],
      howTableChanged: "Dört imparatorluk (Osmanlı, Alman, Avusturya-Macaristan, Rus Çarlığı) yıkıldı. Orta Doğu yeni manda sınırlarına bölündü; Anadolu'da ise işgale karşı Türk Kurtuluş Savaşı başladı.",
      crossConnection: "1918 sonrasında Orta Doğu petrol havzaları çevresinde cetvelle çizilen sınırlar, bugün bile küresel enerji güvenliğini ve bölge diplomasisini etkileyen ana kırılma noktalarıdır.",
      sourcesCited: "TDV İslâm Ansiklopedisi ('Çanakkale Muharebeleri'); Encyclopaedia Britannica ('World War I'); Wikipedia TR ('I. Dünya Savaşı', 'Nusret').",
      links: [
        { label: "TDV İA: Çanakkale", url: "https://islamansiklopedisi.org.tr/canakkale-muharebeleri" },
        { label: "Wikipedia: Nusret Mayın Gemisi", url: "https://tr.wikipedia.org/wiki/Nusret" },
        { label: "Wikipedia: I. Dünya Savaşı", url: "https://tr.wikipedia.org/wiki/I._D%C3%BCnya_Sava%C5%9F%C4%B1" }
      ]
    },
    {
      id: "hist-gobeklitepe",
      category: "Dünya Tarihi",
      era: "Tarih Öncesi (Neolitik Çağ)",
      period: "M.Ö. 9600 – 8200",
      geography: "Şanlıurfa / Güneydoğu Anadolu (Taş Tepeler)",
      title: "Göbeklitepe ve Taş Tepeler: 12 Bin Yıl Öncesinin Su Mühendisliği ve Sanatı",
      howItStarted: "Uzun yıllar boyunca insanların önce tarımı öğrenip köyler kurduğu, sonra büyük anıtlar ve tapınaklar yaptığı düşünülürdü. İnsanlık yüz binlerce yıl boyunca avcılık ve toplayıcılıkla küçük gruplar hâlinde yaşamıştı.",
      turningPoint: "Alman arkeolog Klaus Schmidt'in 1995'te Şanlıurfa Göbeklitepe'de başlattığı kazılar, çanak çömlekten bile yaklaşık bin yıl öncesine tarihlenen 10–12 tonluk T biçimli dikilitaşlı dairesel anıtları gün yüzüne çıkardı.",
      fascinatingDetails: [
        "Kaya Kanalları ve Sarnıçlarla Su Mühendisliği: Taş Tepeler kapsamındaki Karahantepe ve Göbeklitepe'de, eğimli ana kayaya oyulmuş yağmur suyu toplama kanalları ve büyük sarnıçlar bulundu. Bu keşif, insanların 12.000 yıl önce suyu yönlendirip depolayabildiğini kanıtladı.",
        "Karahantepe'de İnsan Yüzlü Dikilitaş: Göbeklitepe'deki sütunların kol-el kabartmaları nedeniyle insanı simgelediği düşünülüyordu; yakın dönem Karahantepe kazılarında T biçimli dikilitaş üzerinde net bir insan yüzü kabartması bulunarak bu tez doğrulandı.",
        "Siyez Buğdayının Genetik Merkezi: Şanlıurfa çevresindeki Karacadağ etekleri, insanlığın tarıma aldığı ilk yabani buğday türlerinin (siyez/einkorn) ana vatanı olarak kabul edilir."
      ],
      warsAndRivals: [
        "Ortak İş Bölümü Başarısı: Devlet veya şehirlerin olmadığı çağda, 10–12 tonluk taşları taş ocağından kesip taşımak ve işçileri doyurmak için yüzlerce insanın ortak bir amaç etrafında örgütlenmesi gerekti."
      ],
      howTableChanged: "Bu büyük toplanma merkezlerine gelen kalabalıkları doyurma ihtiyacı yabani tahılların evcilleştirilmesini hızlandırdı; Taş Tepeler keşifleri insanlığın yerleşik hayata geçiş hikâyesini Anadolu merkezli olarak yeniden yazdı.",
      crossConnection: "Tarımın başlamasıyla ortaya çıkan fazla ürünün depolanması ve takas edilmesi, insanlık tarihinde mülkiyet, ticaret ve ekonomi kavramlarının ilk doğuşunu temsil eder.",
      sourcesCited: "T.C. Kültür ve Turizm Bakanlığı (Taş Tepeler Projesi); UNESCO Dünya Mirası Listesi; German Archaeological Institute (DAI); Wikipedia TR ('Göbeklitepe', 'Karahan Tepe').",
      links: [
        { label: "Resmî Portal: Taş Tepeler", url: "https://tastepeler.org/" },
        { label: "Wikipedia: Göbeklitepe", url: "https://tr.wikipedia.org/wiki/G%C3%B6beklitepe" },
        { label: "Wikipedia: Karahantepe", url: "https://tr.wikipedia.org/wiki/Karahan_Tepe" },
        { label: "UNESCO: Göbekli Tepe", url: "https://whc.unesco.org/en/list/1572/" }
      ]
    }
  ],

  cultureQuizBank: [
    {
      id: "cq-1",
      category: "Bilim & Uzay",
      q: "Güneş sistemindeki gezegenler arasında kendi ekseni etrafında çoğunluğa ters yönde (saat yönünde) dönen ve bu yüzden Güneş'in batıdan doğduğu gezegen hangisidir?",
      options: ["Merkür", "Venüs", "Mars", "Jüpiter"],
      answer: 1,
      exp: "Venüs, retrograd (ters) dönüş hareketi nedeniyle diğer gezegenlerin çoğuna göre ters yönde döner; ayrıca bir Venüs günü bir Venüs yılından daha uzundur.",
      source: "NASA Solar System Exploration / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Ven%C3%BCs"
    },
    {
      id: "cq-2",
      category: "Coğrafya",
      q: "Yüzölçümü bakımından dünyanın en büyük gölü kabul edilen su kütlesi hangisidir?",
      options: ["Baykal Gölü", "Superior Gölü", "Hazar Denizi", "Victoria Gölü"],
      answer: 2,
      exp: "Okyanuslara doğrudan bağlantısı olmayan Hazar Denizi, yaklaşık 371.000 km² yüzölçümüyle dünyanın en büyük kapalı gölüdür.",
      source: "Encyclopaedia Britannica / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Hazar_Denizi"
    },
    {
      id: "cq-3",
      category: "Edebiyat",
      q: "Türk edebiyatında ilk psikolojik roman kabul edilen 'Eylül' (1901) eserinin yazarı kimdir?",
      options: ["Halit Ziya Uşaklıgil", "Mehmet Rauf", "Peyami Safa", "Yakup Kadri Karaosmanoğlu"],
      answer: 1,
      exp: "Servet-i Fünun döneminin önemli yazarı Mehmet Rauf, 1901'de yayımlanan 'Eylül' romanıyla Türk edebiyatında ilk psikolojik roman örneğini vermiştir.",
      source: "TDV İslam Ansiklopedisi / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Eyl%C3%BCl_(roman)"
    },
    {
      id: "cq-4",
      category: "Bilim & Teknoloji",
      q: "II. Dünya Savaşı sırasında Alman Enigma şifresinin kırılmasında öncü rol oynayan ve modern bilgisayar biliminin kurucularından sayılan matematikçi kimdir?",
      options: ["Alan Turing", "John von Neumann", "Claude Shannon", "Nikola Tesla"],
      answer: 0,
      exp: "Alan Turing, Bletchley Park'taki çalışmaları ve 'Turing Makinesi' kuramıyla modern bilgisayar biliminin ve yapay zekâ düşüncesinin temelini atmıştır.",
      source: "Encyclopaedia Britannica / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Alan_Turing"
    },
    {
      id: "cq-5",
      category: "Sanat",
      q: "'Yıldızlı Gece' (The Starry Night) tablosunu 1889 yılında hangi ressam yapmıştır?",
      options: ["Claude Monet", "Vincent van Gogh", "Paul Cézanne", "Pablo Picasso"],
      answer: 1,
      exp: "Vincent van Gogh, Fransa'nın Saint-Rémy-de-Provence kasabasındaki sanatoryumda kaldığı dönemde bu ünlü tabloyu yapmıştır.",
      source: "MoMA / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Y%C4%B1ld%C4%B1zl%C4%B1_Gece"
    },
    {
      id: "cq-6",
      category: "Tarih & Bilim",
      q: "15. yüzyılda Semerkant'ta dev bir rasathane kurarak yıldız kataloğu 'Zîc-i Uluğ Bey'i hazırlatan astronom hükümdar kimdir?",
      options: ["Ali Kuşçu", "Uluğ Bey", "Birûnî", "Ömer Hayyam"],
      answer: 1,
      exp: "Timur'un torunu ve Timurlu hükümdarı Uluğ Bey, Semerkant Rasathanesi'nde Ali Kuşçu gibi bilginlerle birlikte döneminin en hassas astronomik gözlemlerini yönetmiştir.",
      source: "TDV İslam Ansiklopedisi: Uluğ Bey",
      sourceUrl: "https://islamansiklopedisi.org.tr/ulug-bey"
    },
    {
      id: "cq-7",
      category: "Biyoloji",
      q: "İnsan vücudundaki en sert doku/madde hangisidir?",
      options: ["Uyluk kemiği", "Diş minesi", "Kıkırdak", "Kafatası kemiği"],
      answer: 1,
      exp: "Diş minesi %96 civarında inorganik mineral (hidroksiapatit) içerdiği için insan vücudundaki en sert dokudur.",
      source: "Wikipedia TR: Diş minesi",
      sourceUrl: "https://tr.wikipedia.org/wiki/Di%C5%9F_minesi"
    },
    {
      id: "cq-8",
      category: "Ekonomi",
      q: "Alfred Nobel'in 1895 tarihli vasiyetinde yer almayıp 1968'de İsveç Merkez Bankası (Sveriges Riksbank) tarafından eklenen Nobel Ödülü dalı hangisidir?",
      options: ["Barış", "Edebiyat", "Ekonomi", "Fizyoloji veya Tıp"],
      answer: 2,
      exp: "Alfred Nobel'in vasiyeti Fizik, Kimya, Tıp, Edebiyat ve Barış dallarını kapsıyordu; Ekonomi ödülü 1968'de Nobel anısına ihdas edildi.",
      source: "NobelPrize.org / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Nobel_%C3%96d%C3%BClleri"
    },
    {
      id: "cq-9",
      category: "Coğrafya",
      q: "Dünyanın en derin tatlı su gölü ve hacim olarak en büyük tatlı su rezervi hangisidir?",
      options: ["Tanganika Gölü", "Baykal Gölü", "Van Gölü", "Loch Ness"],
      answer: 1,
      exp: "Sibirya'daki Baykal Gölü yaklaşık 1.642 metre derinliğiyle dünyanın en derin gölüdür ve yeryüzündeki donmamış yüzey tatlı suyunun yaklaşık %20'sini barındırır.",
      source: "UNESCO / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Baykal_G%C3%B6l%C3%BC"
    },
    {
      id: "cq-10",
      category: "Müzik",
      q: "İçinde 'Neşeye Övgü' (Ode to Joy) bölümünün de yer aldığı 9. Senfoni'yi neredeyse tamamen işitme duyusunu kaybetmişken besteleyen besteci kimdir?",
      options: ["Wolfgang Amadeus Mozart", "Johann Sebastian Bach", "Ludwig van Beethoven", "Franz Schubert"],
      answer: 2,
      exp: "Beethoven, 1824'te Viyana'da ilk kez seslendirilen 9. Senfoni'yi ileri derecede sağırlık yaşadığı dönemde tamamlamıştır.",
      source: "Encyclopaedia Britannica / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/9._Senfoni_(Beethoven)"
    },
    {
      id: "cq-11",
      category: "Fizik",
      q: "Işığın boşluktaki hızı saniyede yaklaşık kaç kilometredir?",
      options: ["150.000 km/s", "300.000 km/s", "450.000 km/s", "600.000 km/s"],
      answer: 1,
      exp: "Işık boşlukta tam olarak 299.792,458 km/s hızla ilerler ve Güneş'ten Dünya'ya yaklaşık 8 dakika 20 saniyede ulaşır.",
      source: "NIST / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/I%C5%9F%C4%B1k_h%C4%B1z%C4%B1"
    },
    {
      id: "cq-12",
      category: "Mitoloji & Felsefe",
      q: "Yunan mitolojisinde ateşi tanrılardan alıp insanlığa verdiği için Kafkas Dağları'na zincirlenerek cezalandırılan Titan kimdir?",
      options: ["Prometheus", "Atlas", "Kronos", "Hermes"],
      answer: 0,
      exp: "Prometheus insanlara ateşi ve zanaat bilgisini ulaştırdığı için Zeus tarafından cezalandırılmıştır.",
      source: "Encyclopaedia Britannica / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Prometheus"
    },
    {
      id: "cq-13",
      category: "Tarih & Mimari",
      q: "Kanuni Sultan Süleyman döneminde Mimar Sinan'ın 'kalfalık eserim' dediği, 1557'de tamamlanan İstanbul eseri hangisidir?",
      options: ["Şehzade Camii", "Süleymaniye Camii", "Selimiye Camii", "Sultanahmet Camii"],
      answer: 1,
      exp: "Mimar Sinan Şehzade Camii'ni 'çıraklık', Süleymaniye Camii'ni 'kalfalık', Edirne'deki Selimiye Camii'ni ise 'ustalık' eseri olarak tanımlamıştır.",
      source: "TDV İslam Ansiklopedisi: Süleymaniye Camii",
      sourceUrl: "https://islamansiklopedisi.org.tr/suleymaniye-camii-ve-kulliyesi"
    },
    {
      id: "cq-14",
      category: "Kimya",
      q: "Modern periyodik tabloyu elementlerin atom kütlelerine ve kimyasal özelliklerine göre 1869'da düzenleyip henüz keşfedilmemiş elementlerin yerini boş bırakan bilim insanı kimdir?",
      options: ["Antoine Lavoisier", "Dmitri Mendeleyev", "Marie Curie", "John Dalton"],
      answer: 1,
      exp: "Rus kimyager Dmitri Mendeleyev, henüz keşfedilmemiş galyum ve germanyum gibi elementlerin özelliklerini bile tablodaki boşluklardan doğru tahmin etmiştir.",
      source: "Encyclopaedia Britannica / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Dmitri_Mendeleyev"
    },
    {
      id: "cq-15",
      category: "Coğrafya",
      q: "Türkiye'de hem Karadeniz'e hem de Marmara Denizi'ne kıyısı bulunan il çiftlerinden biri hangisidir?",
      options: ["Kocaeli ve İstanbul", "Bursa ve Yalova", "Sakarya ve Düzce", "Tekirdağ ve Edirne"],
      answer: 0,
      exp: "İstanbul ve Kocaeli hem Karadeniz'e hem de Marmara Denizi'ne kıyısı bulunan iki ilimizdir.",
      source: "Harita Genel Müdürlüğü / Wikipedia TR",
      sourceUrl: "https://tr.wikipedia.org/wiki/Kocaeli"
    },
    {
      id: "cq-16",
      category: "Matematik & Bilim Tarihi",
      q: "Kitâbü'l-Cebr ve'l-Mukâbele adlı eseriyle 'cebir' (algebra) biliminin kurucusu sayılan 9. yüzyıl bilginimiz kimdir?",
      options: ["İbn-i Sina", "Hârizmî", "Fârâbî", "İbn Haldun"],
      answer: 1,
      exp: "Muhammed bin Musa el-Hârizmî'nin 'el-Cebr' kelimesi 'algebra'ya, adının Latince okunuşu ise 'algoritma' kavramına kaynaklık etmiştir.",
      source: "TDV İslam Ansiklopedisi: Hârizmî",
      sourceUrl: "https://islamansiklopedisi.org.tr/harizmi-muhammed-b-musa"
    }
  ],

  // BBC / Reuters İngilizce haberlerinden otomatik kelime çıkarımı için sözlük
  englishNewsLexicon: {
    ban: { tr: "yasaklamak / yasak", example: "The government decided to ban the import of certain vehicles." },
    oust: { tr: "görevden almak, devirmek", example: "Lawmakers voted to oust the official following the inquiry." },
    ousted: { tr: "görevden alınmış, devrilmiş", example: "The ousted leader appealed the parliamentary decision." },
    politics: { tr: "siyaset, politika", example: "Domestic politics shifted rapidly ahead of the election." },
    president: { tr: "cumhurbaşkanı / başkan", example: "The president addressed parliament on economic reforms." },
    minister: { tr: "bakan", example: "The foreign minister met her counterparts in Brussels." },
    government: { tr: "hükümet", example: "The government announced a new energy subsidy package." },
    parliament: { tr: "parlamento, meclis", example: "Parliament approved the annual budget after a long debate." },
    election: { tr: "seçim", example: "Turnout in the national election exceeded seventy percent." },
    vote: { tr: "oy vermek / oylama", example: "Citizens will vote on the constitutional amendment next month." },
    trade: { tr: "ticaret", example: "Bilateral trade between the two countries grew steadily." },
    tariff: { tr: "gümrük vergisi, tarife", example: "New tariffs raised concerns among European manufacturers." },
    sanction: { tr: "yaptırım uygulamak / yaptırım", example: "International sanctions targeted the country's banking sector." },
    economy: { tr: "ekonomi", example: "A resilient economy requires stable monetary policy." },
    inflation: { tr: "enflasyon", example: "Central banks raise interest rates to curb inflation." },
    recession: { tr: "ekonomik durgunluk / resesyon", example: "Analysts warned of a mild recession next quarter." },
    market: { tr: "piyasa, pazar", example: "Global markets reacted calmly to the interest rate decision." },
    fear: { tr: "korku, endişe / endişe duymak", example: "Investors voiced fears over supply chain disruptions." },
    backfire: { tr: "ters tepmek", example: "Critics warned the strict measure could backfire politically." },
    amid: { tr: "ortasında, sırasında (baskı/kriz ortamında)", example: "Talks resumed amid growing international pressure." },
    despite: { tr: "-e rağmen", example: "Growth continued despite higher borrowing costs." },
    ceasefire: { tr: "ateşkes", example: "Mediators pushed for an immediate ceasefire agreement." },
    conflict: { tr: "çatışma, anlaşmazlık", example: "Diplomatic efforts aim to contain the regional conflict." },
    war: { tr: "savaş", example: "The war severely disrupted global grain shipments." },
    peace: { tr: "barış", example: "Delegations met in Geneva for renewed peace talks." },
    treaty: { tr: "antlaşma", example: "Both nations ratified the bilateral security treaty." },
    alliance: { tr: "ittifak", example: "Member states reaffirmed their commitment to the alliance." },
    ally: { tr: "müttefik", example: "The prime minister consulted key allies before the summit." },
    summit: { tr: "zirve (liderler toplantısı)", example: "Climate financing topped the agenda at the global summit." },
    diplomat: { tr: "diplomat", example: "Senior diplomats worked overnight to draft the resolution." },
    crisis: { tr: "kriz, bunalım", example: "Humanitarian agencies responded swiftly to the water crisis." },
    security: { tr: "güvenlik", example: "Maritime security in the strait remains a top priority." },
    border: { tr: "sınır", example: "Authorities tightened controls along the northern border." },
    military: { tr: "askerî / ordu", example: "The military conducted joint drills with partner forces." },
    defense: { tr: "savunma", example: "European nations increased defense spending this year." },
    defence: { tr: "savunma", example: "Defence officials reviewed the new air-shield plan." },
    threat: { tr: "tehdit", example: "Cyberattacks pose a growing threat to public infrastructure." },
    warning: { tr: "uyarı", example: "Economists issued a clear warning about rising public debt." },
    probe: { tr: "soruşturma / derinlemesine incelemek", example: "Regulators launched a formal probe into data privacy." },
    investigate: { tr: "soruşturmak, araştırmak", example: "Inspectors were sent to investigate the cause of the outage." },
    court: { tr: "mahkeme", example: "The supreme court upheld the lower tribunal's ruling." },
    ruling: { tr: "mahkeme kararı / iktidardaki", example: "The ruling reshaped how tech platforms handle user data." },
    approve: { tr: "onaylamak", example: "The committee voted to approve the infrastructure bill." },
    reject: { tr: "reddetmek", example: "Opposition lawmakers decided to reject the proposed tax." },
    veto: { tr: "veto etmek / veto", example: "The president threatened to veto the spending bill." },
    negotiate: { tr: "müzakere etmek, görüşmek", example: "Unions and employers began to negotiate a new wage deal." },
    deal: { tr: "anlaşma", example: "Both sides signed a long-term energy supply deal." },
    agreement: { tr: "mutabakat, anlaşma", example: "The agreement lowers customs duties on agricultural goods." },
    pledge: { tr: "taahhüt etmek / söz", example: "Donors made a fresh pledge to support disaster relief." },
    urge: { tr: "çağrıda bulunmak, teşvik etmek", example: "Experts urge governments to diversify energy sources." },
    condemn: { tr: "kınamak", example: "International leaders condemned the attack on civilians." },
    claim: { tr: "iddia etmek / talep", example: "Official reports could not immediately verify the claim." },
    accuse: { tr: "suçlamak", example: "Rival parties accused each other of delaying the reform." },
    protest: { tr: "protesto / itiraz etmek", example: "Thousands joined peaceful protests in the capital." },
    strike: { tr: "grev / saldırı", example: "Transport workers staged a one-day strike over pay." },
    energy: { tr: "enerji", example: "Solar capacity expanded rapidly in the energy mix." },
    oil: { tr: "petrol", example: "Crude oil prices stabilized after the supply announcement." },
    gas: { tr: "doğalgaz", example: "Liquefied natural gas imports reached a record high." },
    climate: { tr: "iklim", example: "Cities are investing heavily in climate adaptation." },
    policy: { tr: "politika, ilke/strateji", example: "Monetary policy aims to maintain price stability." },
    reform: { tr: "reform, iyileştirme", example: "Education reform remains a central debate in parliament." },
    growth: { tr: "büyüme", example: "Export demand supported steady economic growth." },
    surge: { tr: "ani yükseliş / hızla artmak", example: "Electricity demand saw a sharp surge during the heatwave." },
    plunge: { tr: "sert düşüş / çakılmak", example: "Shares plunged after the company cut its revenue outlook." },
    boost: { tr: "artırmak, desteklemek", example: "Lower borrowing rates could boost industrial investment." },
    curb: { tr: "dizginlemek, kısıtlamak", example: "New rules aim to curb speculative housing purchases." },
    halt: { tr: "durdurmak, ara vermek", example: "The factory had to halt production due to part shortages." },
    resume: { tr: "yeniden başlatmak / devam etmek", example: "Flights resumed after weather conditions improved." },
    expand: { tr: "genişlemek, büyütmek", example: "The company plans to expand operations into Central Asia." },
    shift: { tr: "değişim, kayma / yön değiştirmek", example: "There is a clear shift toward renewable power generation." },
    supply: { tr: "arz, tedarik", example: "Global chip supply tightened as AI demand accelerated." },
    demand: { tr: "talep", example: "Consumer demand remained resilient throughout the quarter." },
    debt: { tr: "borç", example: "Reducing external debt became a priority for the treasury." },
    aid: { tr: "yardım, destek", example: "Emergency medical aid arrived at the border crossing." },
    refugee: { tr: "mülteci", example: "Aid agencies requested additional funding for refugee camps." },
    humanitarian: { tr: "insani", example: "Safe corridors are essential for humanitarian deliveries." },
    global: { tr: "küresel", example: "Global cooperation is vital for maritime safety." },
    official: { tr: "yetkili / resmî", example: "A senior official briefed reporters after the meeting." },
    authority: { tr: "otorite, yetkili kurum", example: "The aviation authority cleared the aircraft for service." },
    agency: { tr: "ajans, kurum", example: "The space agency released new telescope imagery." },
    report: { tr: "rapor / bildirmek", example: "The annual report highlights progress in literacy." },
    risk: { tr: "risk, tehlike", example: "Diversifying suppliers lowers geopolitical risk." },
    impact: { tr: "etki", example: "Analysts assessed the economic impact of the drought." },
    strategy: { tr: "strateji", example: "The firm adopted a cautious long-term strategy." },
    target: { tr: "hedef / hedeflemek", example: "The central bank kept its inflation target unchanged." },
    pressure: { tr: "baskı", example: "Public pressure prompted an immediate policy review." },
    support: { tr: "destek / desteklemek", example: "Voters showed strong support for local infrastructure projects." },
    leader: { tr: "lider, önder", example: "Regional leaders gathered to discuss cross-border rail links." },
    coalition: { tr: "koalisyon", example: "Three parties formed a coalition government after elections." },
    opposition: { tr: "muhalefet", example: "The opposition called for greater fiscal transparency." },
    resign: { tr: "istifa etmek", example: "The chief executive decided to resign following the audit." },
    rival: { tr: "rakip", example: "Two rival proposals were debated on the senate floor." },
    territory: { tr: "toprak, bölge", example: "Negotiators discussed guarantees over disputed territory." },
    troops: { tr: "askerî birlikler", example: "Peacekeeping troops monitored the buffer zone." },
    foreign: { tr: "dış, yabancı", example: "Foreign direct investment rose by twelve percent." },
    domestic: { tr: "iç, yurt içi", example: "Domestic production covered most of the seasonal demand." },
    budget: { tr: "bütçe", example: "The municipal budget prioritized public transit upgrades." },
    tax: { tr: "vergi", example: "Lawmakers debated lowering income tax for small businesses." },
    export: { tr: "ihracat / ihraç etmek", example: "Agricultural exports reached a five-year high." },
    import: { tr: "ithalat / ithal etmek", example: "High import bills put pressure on the trade balance." },
    china: { tr: "Çin", example: "Trade talks with China focused on industrial standards." },
    chinese: { tr: "Çinli / Çin'e ait", example: "Chinese electric vehicle makers expanded in Europe." },
    european: { tr: "Avrupalı / Avrupa'ya ait", example: "European regulators finalized the new AI framework." },
    vehicle: { tr: "taşıt, araç", example: "Electric vehicle sales doubled over two years." },
    car: { tr: "otomobil, araba", example: "Car manufacturers invested heavily in battery plants." },
    tech: { tr: "teknoloji", example: "Tech firms face tighter rules on algorithmic transparency." },
    sector: { tr: "sektör", example: "The manufacturing sector posted modest gains in November." },
    world: { tr: "dünya", example: "World leaders signed a joint declaration on ocean protection." },
    nation: { tr: "ulus, ülke", example: "Every participating nation pledged to share scientific data." },
    country: { tr: "ülke", example: "The country modernized its railway network." },
    state: { tr: "devlet / eyalet / belirtmek", example: "State regulators inspected the power grid." },
    bill: { tr: "yasa tasarısı / fatura", example: "The senate passed the clean energy bill." },
    law: { tr: "kanun, yasa", example: "The new privacy law takes effect in January." },
    rule: { tr: "kural / yönetmek", example: "Updated banking rules require stronger capital buffers." },
    data: { tr: "veri", example: "Monthly inflation data surprised market economists." },
    rate: { tr: "oran, kur / faiz oranı", example: "Mortgage rates eased slightly after the policy update." },
    price: { tr: "fiyat", example: "Food prices moderated as harvests improved." },
    cost: { tr: "maliyet", example: "Shipping costs declined along major sea routes." },
    bank: { tr: "banka", example: "The central bank kept its benchmark rate steady." },
    fund: { tr: "fon / finanse etmek", example: "The sovereign fund invested in renewable infrastructure." },
    stock: { tr: "hisse senedi / stok", example: "Technology stocks led the morning rally." },
    investor: { tr: "yatırımcı", example: "Long-term investors focus on company fundamentals." },
    power: { tr: "güç / elektrik enerjisi", example: "Wind turbines supplied a third of national power." },
    nuclear: { tr: "nükleer", example: "Inspectors visited the nuclear research facility." },
    drone: { tr: "insansız hava aracı (İHA)", example: "Commercial drones are now used in precision farming." },
    missile: { tr: "füze", example: "Air defense systems intercepted the incoming missile." },
    cyber: { tr: "siber", example: "Banks upgraded their cyber resilience protocols." },
    health: { tr: "sağlık", example: "Public health campaigns boosted vaccination rates." },
    study: { tr: "araştırma, çalışma", example: "A new study links sleep quality to memory retention." },
    research: { tr: "araştırma", example: "University research teams collaborated on battery recycling." },
    science: { tr: "bilim", example: "Open science accelerates vaccine development." },
    space: { tr: "uzay / alan", example: "Private rockets lowered the cost of space launches." }
  }
};
