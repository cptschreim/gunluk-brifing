// Günlük Brifing Dashboard - Kavram Kartları ve İngilizce Haber Kelime Sözlüğü
window.BRIEFING_STATIC = {
  categories: [
    { id: "all", label: "📋 Tüm Brifing", minutes: 30, isModule: false },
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
      title: "Emir Timur ve Timur İmparatorluğu: Bozkırdan Cihan Hakimiyetine",
      howItStarted: "Timur, 1336 yılında bugünkü Özbekistan topraklarındaki Şehrisebz yakınlarında, yerel bir bey olan Taragay'ın oğlu olarak dünyaya geldi. O dönemde Orta Asya'daki büyük Moğol devleti iç kavgalar yüzünden parçalanmış durumdaydı. Gençliğinde girdiği bir çatışmada sağ bacağından ve elinden yaralandığı için rakipleri ona 'Aksak Timur' anlamına gelen Timurlenk adını verdi. Cengiz Han soyundan gelmediği için 'Han' unvanı yerine 'Emir' ve hanedan damadı anlamında 'Gürkan' unvanını kullandı.",
      turningPoint: "Timur önce kayınbiraderi Emir Hüseyin ile güç birliği yaparak bölgedeki rakip beyleri devre dışı bıraktı. Ardından 1370 yılında Belh şehrinde Emir Hüseyin'i de yenerek Maveraünnehir bölgesinin tek hakimi oldu, Semerkant'ı başkent seçti ve dağınık boylardan düzenli, çok güçlü bir ordu kurdu.",
      warsAndRivals: [
        "İran ve Harezm Seferleri (1379–1393): İran, Irak ve Azerbaycan bölgesindeki devletleri yenerek tüm İran coğrafyasını egemenliğine aldı.",
        "Altın Orda / Toktamış Savaşları (1391 & 1395): Tahta çıkmasına yardım ettiği Altın Orda hükümdarı Toktamış kendisine cephe alınca kuzeye yürüdü ve iki büyük savaşı da kazandı. Altın Orda'nın dağılması sonraki yıllarda Moskova Knezliği'nin (Rusya'nın) güçlenmesinin önünü açtı.",
        "Hindistan Seferi (1398): Kuzey Hindistan'daki Delhi Sultanlığı ordusunu mağlup edip Delhi şehrine girdi.",
        "Memlük Seferi (1400–1401): Suriye'de Halep ve Şam önlerinde dönemin güçlü Mısır-Suriye devleti Memlükleri yendi.",
        "Osmanlı ile Ankara Savaşı (1402): Anadolu beyliklerinin Timur'a sığınması ve iki hükümdar arasındaki sert mektuplaşmalar sonucu 28 Temmuz 1402'de Ankara Çubuk Ovası'nda Yıldırım Bayezid ile karşılaştı. Savaş sırasında bazı Anadolu askerlerinin saf değiştirmesiyle Timur kesin bir zafer kazandı ve Bayezid esir düştü."
      ],
      howTableChanged: "Girdiği büyük meydan savaşlarının hiçbirini kaybetmeyen Timur, 1405 yılında Çin seferine giderken yolda hastalanarak hayatını kaybetti. Ankara yenilgisinin ardından Osmanlı Devleti 11 yıl süren bir taht kavgası dönemine (Fetret Devri) girdi ve İstanbul'un fethi yaklaşık 50 yıl gecikti. Öte yandan Timur'un Semerkant'ta topladığı bilim insanları sayesinde torunu Uluğ Bey döneminde astronomi ve mimaride büyük bir parlama yaşandı; bir başka torunu Babür Şah ise Hindistan'da Babür İmparatorluğu'nu kurdu.",
      crossConnection: "Orta Asya ticaret koridorları (bugünkü Orta Koridor ve Kuşak-Yol projeleri) Timur döneminden bugüne Avrasya ticaretinin kalbi olmayı sürdürüyor. Altın Orda'nın yıkılışıyla Rusya'nın büyümesi de bugünkü Doğu Avrupa dengelerini anlamak için önemli bir arka plandır.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Timur', İsmail Aka); Encyclopaedia Britannica ('Timur'); Wikipedia TR ('Timur', 'Ankara Savaşı').",
      links: [
        { label: "TDV İslam Ansiklopedisi: Timur", url: "https://islamansiklopedisi.org.tr/timur" },
        { label: "Wikipedia: Timur", url: "https://tr.wikipedia.org/wiki/Timur" },
        { label: "Wikipedia: Ankara Savaşı (1402)", url: "https://tr.wikipedia.org/wiki/Ankara_Sava%C5%9F%C4%B1" }
      ]
    },
    {
      id: "hist-fetih1453",
      category: "Türk & İslam Tarihi",
      era: "15. Yüzyıl (Orta Çağ → Yeni Çağ)",
      period: "6 Nisan – 29 Mayıs 1453",
      geography: "İstanbul, Boğazlar ve Marmara Havzası",
      title: "İstanbul'un Fethi (1453): Fatih Sultan Mehmed ve Cihan Devleti",
      howItStarted: "1453 yılına gelindiğinde bin yıllık Bizans İmparatorluğu yalnızca İstanbul surlarının içi ve birkaç küçük adadan ibaret kalmıştı; ancak şehir konumu gereği Osmanlı'nın Anadolu ile Rumeli topraklarını birbirinden ayırıyordu. 1451'de henüz 19 yaşındayken ikinci kez tahta çıkan II. Mehmed, başkenti İstanbul'a taşımak amacıyla Boğaz'ın dar yerine Rumeli Hisarı'nı yaptırdı ve büyük kuşatma hazırlıklarını tamamladı.",
      turningPoint: "Bizans ordusu Haliç girişini kalın bir demir zincirle kapatarak Osmanlı gemilerinin içeri girmesini engellemişti. Bunun üzerine II. Mehmed, 22 Nisan 1453 gecesi yaklaşık 70 gemiyi Dolmabahçe kıyısından yağlı kızaklar üzerinde karadan yürüterek Kasımpaşa'dan Haliç'e indirdi; eş zamanlı olarak dev kuşatma toplarıyla güçlü kara surlarında gedikler açıldı.",
      warsAndRivals: [
        "Osmanlı Devleti (II. Mehmed) ve Bizans İmparatorluğu (XI. Konstantinos ile Cenevizli Giovanni Giustiniani komutasındaki savunma güçleri): 53 gün süren kuşatmanın ardından 29 Mayıs 1453 sabahı Osmanlı ordusu şehri fethetti."
      ],
      howTableChanged: "Bin yılı aşkın Doğu Roma (Bizans) İmparatorluğu tarih sahnesinden silindi, İstanbul Osmanlı'nın yeni başkenti oldu ve Osmanlı bir beylik-devletten cihan imparatorluğuna dönüştü. Dev topların kalın kale surlarını yıkabildiğinin görülmesi Avrupa'da derebeylik kalelerinin devrini kapattı. İpek ve Baharat ticaret yollarının Osmanlı denetimine girmesi üzerine Avrupalı denizciler yeni ticaret rotaları aramak için okyanuslara açıldı ve Coğrafi Keşifler başladı.",
      crossConnection: "Ticaret yolları tek bir gücün kontrolüne geçtiğinde rakip ülkelerin yeni deniz rotaları ve ticaret koridorları araması bugünkü küresel deniz taşımacılığı ve ticaret rekabetiyle birebir aynıdır; İstanbul Boğazı ise günümüzde hâlâ dünya deniz ticaretinin kilit noktalarından biridir.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Mehmed II', Halil İnalcık); Wikipedia TR ('İstanbul'un Fethi').",
      links: [
        { label: "TDV İslam Ansiklopedisi: II. Mehmed", url: "https://islamansiklopedisi.org.tr/mehmed-ii" },
        { label: "Wikipedia: İstanbul'un Fethi", url: "https://tr.wikipedia.org/wiki/%C4%B0stanbul%27un_Fethi" }
      ]
    },
    {
      id: "hist-malazgirt",
      category: "Türk & İslam Tarihi",
      era: "11. Yüzyıl",
      period: "26 Ağustos 1071",
      geography: "Muş / Malazgirt Ovası (Doğu Anadolu)",
      title: "Malazgirt Meydan Muharebesi (1071): Anadolu'nun Türklere Açılışı",
      howItStarted: "11. yüzyılda Orta Asya'dan batıya göç eden Oğuz Türkleri, Büyük Selçuklu Devleti yönetiminde İran ve Irak coğrafyasına yerleşmişti. Selçuklu akıncılarının Doğu Anadolu'ya düzenlediği seferleri durdurmak isteyen Bizans İmparatoru IV. Romen Diyojen, aralarında farklı milletlerden paralı askerlerin de bulunduğu çok büyük bir ordu toplayarak doğuya doğru harekete geçti.",
      turningPoint: "O sırada Suriye seferinde olan Büyük Selçuklu Sultanı Alparslan, Bizans ordusunun yaklaştığını öğrenince hızla kuzeye, Malazgirt'e döndü. 26 Ağustos 1071'deki savaş sırasında Bizans ordusundaki Türk kökenli Uz ve Peçenek askerlerinin Selçuklu safına geçmesi ve Alparslan'ın uyguladığı 'sahte geri çekilme ile çembere alma' (Hilal) taktiği Bizans ordusunu tamamen dağıttı.",
      warsAndRivals: [
        "Büyük Selçuklu Devleti (Sultan Alparslan) ve Bizans İmparatorluğu (IV. Romen Diyojen): Malazgirt Ovası'nda yapılan meydan savaşını Büyük Selçuklu Devleti kazandı ve Bizans İmparatoru tarihte ilk kez bir Türk hükümdara esir düştü."
      ],
      howTableChanged: "Bizans'ın doğu sınır savunması çöktü. Bu zaferden kısa süre sonra Anadolu'da Danişmentliler, Saltuklular, Mengücekliler gibi ilk Türk beylikleri ve ardından İznik merkezli Türkiye Selçuklu Devleti kuruldu. Anadolu'nun kalıcı Türk yurdu hâline gelme süreci başladı; Bizans'ın Avrupa'dan yardım istemesi ise 1096'da Haçlı Seferleri'nin başlamasına zemin hazırladı.",
      crossConnection: "Anadolu'nun Asya ile Avrupa arasında bir geçiş köprüsü olması bin yıl önce olduğu gibi bugün de Türkiye'nin ticaret, enerji ve dış politika öneminin ana nedenidir.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Malazgirt Savaşı'); Wikipedia TR ('Malazgirt Meydan Muharebesi').",
      links: [
        { label: "TDV İslam Ansiklopedisi: Malazgirt", url: "https://islamansiklopedisi.org.tr/malazgirt-savasi" },
        { label: "Wikipedia: Malazgirt", url: "https://tr.wikipedia.org/wiki/Malazgirt_Meydan_Muharebesi" }
      ]
    },
    {
      id: "hist-fransiz-ihtilali",
      category: "Dünya Tarihi",
      era: "18. Yüzyıl (Yakın Çağ)",
      period: "1789 – 1799",
      geography: "Fransa ve Avrupa",
      title: "Fransız İhtilali (1789): Kral Yönetiminden Yurttaş Haklarına Geçiş",
      howItStarted: "1780'lerde Fransa büyük bir ekonomik krizin ve açlığın içindeydi. Din adamları ve soylular vergi ödemezken tüm vergi yükü sıradan halkın ve tüccarların sırtındaydı. Kral XVI. Louis yeni vergi toplayabilmek için uzun yıllar sonra meclisi toplamak zorunda kalınca halk temsilcileri haksız düzene itiraz etti.",
      turningPoint: "Halk temsilcilerinin kendilerini 'Ulusal Meclis' ilan etmesinin hemen ardından 14 Temmuz 1789'da Paris halkı kralın baskı sembolü olan Bastille Hapishanesi'ni bastı. Kısa süre sonra herkesin eşit haklara sahip olduğunu ilan eden 'İnsan ve Yurttaş Hakları Bildirisi' kabul edildi.",
      warsAndRivals: [
        "Devrimci Fransa ve Avrupa Krallıkları (Avusturya, Prusya, İngiltere): Halkın kralı devirmesi kendi tahtlarını tehlikeye attığı için Avrupa krallıkları Fransa'ya savaş açtı. İçerideki çalkantılar sonrası Kral XVI. Louis idam edildi ve 1799'da ordu komutanı Napolyon Bonapart yönetimi devraldı."
      ],
      howTableChanged: "Kralın tek başına karar verdiği dönem kapanmaya başladı; özgürlük, eşitlik, millet egemenliği ve anayasal haklar fikri tüm Avrupa'ya yayıldı. Çok uluslu imparatorluklarda (Osmanlı ve Avusturya gibi) milletlerin kendi devletini kurma isteği güçlendi. Bugün siyasette kullandığımız 'sağ' ve 'sol' kavramları bile Fransız Meclisi'ndeki oturma düzeninden doğdu.",
      crossConnection: "Ağır vergi yükü, hayat pahalılığı ve gelir adaletsizliğinin büyük toplumsal sarsıntılara yol açabilmesi (1789 Fransa krizi), bugün de ülkelerin bütçe ve vergi politikalarını oluştururken göz önünde bulundurduğu en önemli tarihsel derstir.",
      sourcesCited: "Encyclopaedia Britannica ('French Revolution'); Wikipedia TR ('Fransız Devrimi').",
      links: [
        { label: "Wikipedia: Fransız Devrimi", url: "https://tr.wikipedia.org/wiki/Frans%C4%B1z_Devrimi" },
        { label: "Britannica: French Revolution", url: "https://www.britannica.com/event/French-Revolution" }
      ]
    },
    {
      id: "hist-kurtulus",
      category: "Türk & İslam Tarihi",
      era: "20. Yüzyıl (Cumhuriyet)",
      period: "1919 – 1923",
      geography: "Anadolu ve Trakya",
      title: "Türk Kurtuluş Savaşı ve Cumhuriyetin İlanı (1919–1923)",
      howItStarted: "I. Dünya Savaşı sonunda Osmanlı orduları dağıtılıp Anadolu'nun dört bir yanı işgal edilmeye başlanınca, 15 Mayıs 1919'da İzmir'e Yunan ordusu çıktı. Mustafa Kemal Paşa'nın 19 Mayıs 1919'da Samsun'a çıkışıyla yerel direniş grupları tek bir merkezde birleştirildi; Erzurum ve Sivas Kongreleri ile ulusal bağımsızlık kararı alındı.",
      turningPoint: "23 Nisan 1920'de Ankara'da Türkiye Büyük Millet Meclisi'nin açılmasıyla halk kendi yönetimini kurdu ve dağınık milis güçlerinden düzenli orduya geçildi. Üç cephede yürütülen zorlu mücadelelerle işgal güçleri geri püskürtüldü.",
      warsAndRivals: [
        "Doğu Cephesi (1920): Kâzım Karabekir komutasındaki birlikler doğu sınırını güvence altına aldı ve Gümrü Antlaşması imzalandı.",
        "Güney Cephesi (1919–1921): Antep, Maraş ve Urfa'daki halk direnişlerinin ardından Sakarya zaferi sonrası Fransa ile Ankara Antlaşması yapıldı.",
        "Batı Cephesi (1921–1922): I. ve II. İnönü savaşları, Sakarya Meydan Muharebesi ve 26–30 Ağustos 1922 Büyük Taarruz sonucunda Yunan ordusu Anadolu'dan çıkarıldı ve Türkiye Büyük Millet Meclisi orduları kesin zafer kazandı."
      ],
      howTableChanged: "24 Temmuz 1923 Lozan Barış Antlaşması ile yeni Türk devletinin bağımsızlığı ve sınırları tüm dünyaya kabul ettirildi; yabancı devletlere tanınan ekonomik ayrıcalıklar (kapitülasyonlar) tamamen kaldırıldı. 29 Ekim 1923'te Cumhuriyet ilan edilerek modern Türkiye Cumhuriyeti kuruldu.",
      crossConnection: "Lozan'da yabancı ekonomik ayrıcalıkların kaldırılması, bugün Türkiye'nin kendi gümrük kurallarını, sanayi politikasını ve ekonomik bağımsızlığını belirleyebilmesinin temel hukuki dayanağıdır.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Millî Mücadele'); Türk Tarih Kurumu / Wikipedia TR ('Türk Kurtuluş Savaşı').",
      links: [
        { label: "Wikipedia: Türk Kurtuluş Savaşı", url: "https://tr.wikipedia.org/wiki/T%C3%BCrk_Kurtulu%C5%9F_Sava%C5%9F%C4%B1" },
        { label: "Wikipedia: Lozan Antlaşması", url: "https://tr.wikipedia.org/wiki/Lozan_Antla%C5%9Fmas%C4%B1" }
      ]
    },
    {
      id: "hist-soguksavas",
      category: "Yakın Çağ",
      era: "20. Yüzyıl",
      period: "1947 – 1991",
      geography: "Küresel (Avrupa, Kore, Küba, Vietnam, Afganistan, Uzay)",
      title: "Soğuk Savaş (1947–1991): ABD ile Sovyetler Birliği Rekabeti",
      howItStarted: "II. Dünya Savaşı 1945'te bittikten hemen sonra savaşın iki büyük galibi ABD (kapitalist blok) ile Sovyetler Birliği (komünist blok) arasında dünyayı paylaşma yarışı başladı. Batı'da NATO ittifakı, Doğu'da ise Varşova Paktı kuruldu; Almanya ve Berlin duvarlarla ikiye ayrıldı.",
      turningPoint: "İki süper gücün de nükleer silahlara sahip olması doğrudan savaşmalarını engelledi; çünkü açılacak bir nükleer savaş iki tarafı da yok edecekti. Bu yüzden doğrudan çatışmak yerine 1962 Küba Füze Krizi gibi diplomatik gerginlikler, Uzay Yarışı ve başka ülkelerdeki yerel savaşlarda birbirlerinin rakiplerini destekleme yolu seçildi.",
      warsAndRivals: [
        "Kore Savaşı (1950–1953): Kuzey Kore (Sovyet ve Çin destekli) ile Güney Kore (ABD, BM ve Türkiye Tugayı) savaştı; ülke 38. paralelde ikiye bölünerek ateşkes yapıldı.",
        "Vietnam Savaşı (1955–1975): ABD güneyi destekledi ancak ağır kayıplar sonrası 1973'te çekildi ve Kuzey Vietnam tüm ülkeyi birleştirdi.",
        "Uzay Yarışı: Sovyetler 1957'de ilk uyduyu ve 1961'de ilk insanı (Yuri Gagarin) uzaya gönderdi; ABD ise 1969'da Apollo 11 ile Ay'a insan indirdi."
      ],
      howTableChanged: "Aşırı silahlanma harcamaları ve ekonomik durgunluk Sovyetler Birliği'ni içeriden zayıflattı. 1989'da Berlin Duvarı yıkıldı, 1991'de Sovyetler Birliği dağılarak 15 bağımsız devlete ayrıldı. Bugün günlük hayatta kullandığımız internetin temeli ve navigasyon (GPS) sistemleri de o dönemdeki savunma araştırmalarından doğdu.",
      crossConnection: "Bugün ABD ile Çin arasındaki çip ve yapay zekâ yarışı sıkça 'Yeni Soğuk Savaş' olarak adlandırılıyor. Ayrıca devletlerin savunma için yaptığı teknoloji yatırımlarının (internet, GPS) sonradan milyarlarca dolarlık dev borsa şirketleri doğurması bilim-ekonomi bağının en net örneğidir.",
      sourcesCited: "Encyclopaedia Britannica ('Cold War'); Wikipedia TR ('Soğuk Savaş').",
      links: [
        { label: "Wikipedia: Soğuk Savaş", url: "https://tr.wikipedia.org/wiki/So%C4%9Fuk_Sava%C5%9F" },
        { label: "Britannica: Cold War", url: "https://www.britannica.com/event/Cold-War" }
      ]
    },
    {
      id: "hist-cengiz",
      category: "Dünya Tarihi",
      era: "13. Yüzyıl",
      period: "1206 – 1227",
      geography: "Moğolistan Bozkırlarından Çin, Orta Asya, İran ve Doğu Avrupa'ya",
      title: "Cengiz Han ve Moğol İmparatorluğu: Bozkırdan Dünyaya Yayılış",
      howItStarted: "Asıl adı Temücin (y. 1162) olan Cengiz Han, babası öldürüldükten sonra Moğolistan bozkırlarında ailesiyle büyük yokluk içinde büyüdü. O dönemde birbirine düşman Moğol kabilelerini soy yerine yetenek ve sadakate dayalı bir ordu kurarak tek çatı altında topladı ve 1206 yılında büyük kurultayda 'Cengiz Han' ilan edildi.",
      turningPoint: "Cengiz Han başlangıçta batıdaki Harzemşah Devleti ile ticaret yapmak istemişti; ancak Otrar valisinin Moğol ticaret kervanını yağmalayıp elçileri öldürmesi üzerine büyük batı seferini başlattı. Çinli mühendislerden öğrendiği mancınık ve kuşatma silahlarıyla surlarla çevrili dev şehirleri birer birer ele geçirdi.",
      warsAndRivals: [
        "Kuzey Çin Seferi (1211–1215): Pekin dâhil Kuzey Çin şehirleri alındı.",
        "Harzemşahlar Savaşı (1219–1221): Semerkant, Buhara ve Merv fethedildi; Harzemşah Devleti yıkıldı.",
        "Kalka Nehri Savaşı (1223): Cengiz Han'ın komutanları Cebe ve Subutay, Rus prenslikleri ile Kıpçak ordularını mağlup etti."
      ],
      howTableChanged: "Cengiz Han tarihin sınırları birbirine bitişik en büyük kara imparatorluğunu kurdu. Ölümünden sonra devlet dört büyük kola (Altın Orda, İlhanlılar, Çağatay, Kubilay) ayrıldı. Büyük fetihlerin ardından sağlanan yol güvenliği sayesinde Çin ile Avrupa arasındaki İpek Yolu ticareti tarihin en canlı dönemlerinden birini yaşadı.",
      crossConnection: "Yol güvenliği ve ortak ticaret kuralları sağlandığında uzak ülkeler arasında ticaretin hızla büyümesi, bugünkü küresel kargo hatları ve ticaret koridorları için hâlâ geçerli bir örnektir.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Cengiz Han'); Encyclopaedia Britannica ('Genghis Khan'); Wikipedia TR ('Cengiz Han').",
      links: [
        { label: "TDV İslam Ansiklopedisi: Cengiz Han", url: "https://islamansiklopedisi.org.tr/cengiz-han" },
        { label: "Wikipedia: Cengiz Han", url: "https://tr.wikipedia.org/wiki/Cengiz_Han" }
      ]
    },
    {
      id: "hist-kanuni",
      category: "Türk & İslam Tarihi",
      era: "16. Yüzyıl (Klasik Çağ)",
      period: "1520 – 1566",
      geography: "Orta Avrupa, Akdeniz, Irak ve Kızıldeniz",
      title: "Kanuni Sultan Süleyman: Mohaç'tan Preveze'ye Osmanlı Zirvesi",
      howItStarted: "Babası Yavuz Sultan Selim'in doğu sınırlarını güvenceye alıp dolu bir hazine bırakmasının ardından 1520'de 26 yaşındaki I. Süleyman Osmanlı tahtına çıktı. Avrupa'da en büyük rakibi Habsburg İmparatoru Şarlken, doğuda ise Safevî Devleti idi. Adaleti ve yasa düzenlemeleri nedeniyle halk arasında 'Kanuni' adıyla anıldı.",
      turningPoint: "1526 Mohaç zaferiyle Macaristan'ın Osmanlı kontrolüne girmesi Avrupa içlerine giden kapıyı açtı; 1538'de Barbaros Hayreddin Paşa'nın Preveze Deniz Savaşı'nı kazanması ise Akdeniz'i bir Osmanlı iç denizi hâline getirdi.",
      warsAndRivals: [
        "Mohaç Meydan Muharebesi (1526): Osmanlı ordusu Macar ordusunu yaklaşık iki saat gibi kısa bir sürede yenerek Orta Avrupa'da büyük üstünlük kurdu.",
        "Preveze Deniz Muharebesi (1538): Barbaros Hayreddin Paşa, Andrea Doria yönetimindeki birleşik Haçlı donanmasını bozguna uğrattı.",
        "Irakeyn Seferi (1533–1535): Bağdat ve Tebriz alındı; doğu sınırları 1555 Amasya Antlaşması ile belirlendi."
      ],
      howTableChanged: "Osmanlı Devleti 46 yıl süren bu dönemde hem karada hem denizde dünya siyasetinin belirleyici gücü oldu; Fransa ile yapılan ittifakla Avrupa'daki rakip kuşatma kırıldı. Mimar Sinan'ın Süleymaniye gibi şaheserleri ve hukuk düzenlemeleriyle Osmanlı kültürü ve devlet yapısı zirve dönemini yaşadı.",
      crossConnection: "Osmanlı'nın Fransa'ya ticaret ayrıcalığı vererek Avrupa'da askerî ittifak kurması, bugün de ülkelerin ticaret anlaşmalarını dış politika aracı olarak kullanmasının en erken örneklerinden biridir.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Süleyman I', Feridun Emecen); Wikipedia TR ('I. Süleyman').",
      links: [
        { label: "TDV İslam Ansiklopedisi: I. Süleyman", url: "https://islamansiklopedisi.org.tr/suleyman-i" },
        { label: "Wikipedia: I. Süleyman", url: "https://tr.wikipedia.org/wiki/I._S%C3%BCleyman" }
      ]
    },
    {
      id: "hist-selahaddin",
      category: "Türk & İslam Tarihi",
      era: "12. Yüzyıl (Haçlı Seferleri)",
      period: "1174 – 1193",
      geography: "Mısır, Suriye ve Kudüs",
      title: "Selahaddin Eyyubi ve Kudüs'ün Geri Alınışı (1187)",
      howItStarted: "1099'daki I. Haçlı Seferi sonrasında Kudüs Haçlıların eline geçmiş, İslam dünyası ise kendi içinde dağınık beyliklere bölünmüştü. Komutan olarak gönderildiği Mısır'da yönetimi devralan Selahaddin Eyyubi, önce Mısır ve Suriye'yi tek bayrak altında birleştirerek güçlü bir birlik kurdu.",
      turningPoint: "Haçlı komutanlarından Renaud de Châtillon'un ateşkesi bozup sivil hacı ve ticaret kervanlarına saldırması üzerine Selahaddin 1187'de sefere çıktı. 4 Temmuz 1187'de Hıttin Savaşı'nda Haçlı ordusunun su kaynaklarına ulaşmasını keserek rakip orduyu tamamen etkisiz hâle getirdi ve aynı yıl Kudüs'ü geri aldı.",
      warsAndRivals: [
        "Hıttin Muharebesi (1187): Selahaddin Eyyubi, Kudüs Kralı'nın ordusunu yendi ve Ekim 1187'de Kudüs şehri Eyyubilere geçti.",
        "III. Haçlı Seferi (1189–1192): Kudüs'ü geri almak için gelen İngiltere Kralı Aslan Yürekli Richard ile yapılan uzun savaşların ardından 1192'de antlaşma imzalandı; Kudüs Müslüman yönetiminde kaldı, Hristiyan hacılara ise serbest ziyaret hakkı tanındı."
      ],
      howTableChanged: "88 yıllık Haçlı yönetiminin ardından Kudüs yeniden Müslümanların eline geçti. Selahaddin'in şehre girerken intikam yerine halkın canını ve malını koruması hem Doğu hem de Batı tarihçilerinin kitaplarında büyük bir devlet adamlığı ve hoşgörü örneği olarak yer aldı.",
      crossConnection: "Orta Doğu'daki kutsal şehirlerin statüsü, kervan-ticaret yolları ve bölgesel ittifaklar üzerindeki hassas dengeler, 12. yüzyıldan günümüze uzanan köklü bir tarihsel süreklilik taşır.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Selahaddin-i Eyyubi'); Encyclopaedia Britannica ('Saladin'); Wikipedia TR ('Selahaddin Eyyubi').",
      links: [
        { label: "TDV İslam Ansiklopedisi: Selahaddin", url: "https://islamansiklopedisi.org.tr/selahaddin-i-eyyubi" },
        { label: "Wikipedia: Selahaddin Eyyubi", url: "https://tr.wikipedia.org/wiki/Selahaddin_Eyyubi" }
      ]
    },
    {
      id: "hist-sanayi",
      category: "Dünya Tarihi",
      era: "18. – 19. Yüzyıl",
      period: "1760 – 1840",
      geography: "İngiltere'den Avrupa ve Kuzey Amerika'ya",
      title: "Sanayi Devrimi (1760–1840): Kas Gücünden Fabrika ve Buhar Çağına",
      howItStarted: "18. yüzyılın ortasına kadar insanlar binlerce yıl boyunca tarımla uğraşıp el emeğiyle üretim yaptı. İngiltere'de bol kömür-demir madenleri, deniz ticaretinden gelen sermaye ve icatları koruyan yasalar bir araya gelince üretim biçimi kökten değişmeye başladı.",
      turningPoint: "James Watt'ın 1760'larda buhar makinesini verimli hâle getirip dokuma tezgâhlarına ve trenlere uyarlamasıyla üretim ev atölyelerinden dev fabrikalara taşındı; bir işçinin haftalarca ürettiği kumaşı makineler saatler içinde çıkarabilir hâle geldi.",
      warsAndRivals: [
        "Sosyal Mücadeleler: İşini kaybeden dokuma işçileri 1811–1816 yılları arasında makineleri kırma eylemleri (Luddizm) başlattı; bu süreç sonunda sendikalar ve işçi haklarını koruyan ilk kanunlar ortaya çıktı.",
        "Hammadde Rekabeti: Fabrikalarına pamuk, kömür ve yeni müşteri arayan sanayileşmiş Avrupa ülkeleri Asya ve Afrika'da büyük bir sömürge yarışına girdi."
      ],
      howTableChanged: "Dünya tarihinde ilk kez insan başına düşen üretim sürekli artmaya başladı. Trenler ve buharlı gemiler uzak mesafeleri kısalttı; köylerden büyük şehirlere göç hızlandı, modern işçi sınıfı, zorunlu eğitim ve bugünkü günlük çalışma düzeni oluştu.",
      crossConnection: "Bugün yapay zekânın 'bazı meslekleri ortadan kaldırır mı, yoksa verimliliği mi artırır?' tartışması, 18. yüzyıl Sanayi Devrimi'nde makineler çıktığında yaşanan tartışmaların günümüzdeki birebir karşılığıdır.",
      sourcesCited: "Encyclopaedia Britannica ('Industrial Revolution'); Wikipedia TR ('Sanayi Devrimi').",
      links: [
        { label: "Wikipedia: Sanayi Devrimi", url: "https://tr.wikipedia.org/wiki/Sanayi_Devrimi" },
        { label: "Britannica: Industrial Revolution", url: "https://www.britannica.com/event/Industrial-Revolution" }
      ]
    },
    {
      id: "hist-ronesans",
      category: "Dünya Tarihi",
      era: "15. – 16. Yüzyıl",
      period: "1450 – 1600",
      geography: "İtalya (Floransa, Venedik, Roma) ve Batı Avrupa",
      title: "Rönesans ve Matbaa Devrimi: Bilim ile Sanatın Yeniden Doğuşu",
      howItStarted: "Orta Çağ'ın sonuna doğru İtalya'nın Floransa ve Venedik gibi ticaret şehirleri deniz ticaretiyle zenginleşmişti. Varlıklı aileler ressamları, heykeltıraşları ve bilim insanlarını desteklemeye başladı; Doğu'dan göç eden bilginler de Antik Yunan ve Roma döneminin unutulmuş kitaplarını İtalya'ya getirdi.",
      turningPoint: "1450 civarında Johannes Gutenberg'in metal harfli matbaayı geliştirmesi büyük sıçramayı yarattı. Eskiden elle kopyalanması aylar süren kitaplar haftalar içinde yüzlerce basılabilince, okuma ve bilim bilgisi sadece küçük bir zümrenin tekelinden çıkıp halka yayıldı.",
      warsAndRivals: [
        "Düşünce Mücadelesi: Eski kitapları sorgulamadan kabul etmek yerine gözlem ve deney yapılmasını savunan Galileo ve Kopernik gibi bilim insanları, dönemlerinin katı kilise yasaklarıyla karşı karşıya kaldı."
      ],
      howTableChanged: "Leonardo da Vinci ve Michelangelo gibi sanatçılarla resim ve heykelde insan bedeni ve derinlik (perspektif) anlayışı zirveye ulaştı. Matbaa sayesinde okuryazarlık arttı ve ilerleyen yüzyıllardaki modern bilimin önü açıldı.",
      crossConnection: "Matbaa kitap fiyatlarını düşürüp bilgiyi herkese nasıl ulaştırdıysa, bugün de internet ve yapay zekâ araçları bilgiye erişim maliyetini sıfırlayarak iş dünyasını ve eğitimi benzer şekilde değiştiriyor.",
      sourcesCited: "Encyclopaedia Britannica ('Renaissance', 'Printing Press'); Wikipedia TR ('Rönesans').",
      links: [
        { label: "Wikipedia: Rönesans", url: "https://tr.wikipedia.org/wiki/R%C3%B6nesans" },
        { label: "Britannica: Renaissance", url: "https://www.britannica.com/event/Renaissance" }
      ]
    },
    {
      id: "hist-tanzimat",
      category: "Türk & İslam Tarihi",
      era: "19. Yüzyıl (Osmanlı Modernleşmesi)",
      period: "1839 – 1876",
      geography: "Osmanlı İmparatorluğu (İstanbul, Balkanlar, Anadolu)",
      title: "Tanzimat'tan İlk Anayasaya (1839–1876): Osmanlı'da Reform Çağı",
      howItStarted: "19. yüzyıla girerken savaş yenilgileri, devlet borçları ve Balkanlar'daki ayaklanmalar Osmanlı yönetimini devleti yenileme zorunluluğuyla karşı karşıya bıraktı. Yönetim, hem ülkeyi güçlendirmek hem de tüm vatandaşları yasalar önünde güvenceye almak için köklü adımlar attı.",
      turningPoint: "3 Kasım 1839'da Gülhane Parkı'nda okunan Tanzimat Fermanı ile padişah ilk kez kendi yetkilerini yasalarla sınırlandırdı ve herkese can, mal güvenliği ile adil vergi sözü verdi. Bu süreç 1876 yılında ilk Osmanlı anayasası olan Kanun-i Esasi'nin ilan edilmesi ve ilk meclisin açılmasıyla taçlandı.",
      warsAndRivals: [
        "İç Siyasi Tartışmalar: Yenilikçi devlet adamları (Mustafa Reşid Paşa, Mithat Paşa ve Genç Osmanlılar) meclis ve anayasa sistemini savunurken, eski düzeni korumak isteyen çevrelerle karşı karşıya geldi. 1877–1878 Osmanlı-Rus Savaşı (93 Harbi) sonrasında meclis uzun süre kapatıldı."
      ],
      howTableChanged: "Bugünkü anlamda modern bakanlıklar, mahkemeler, ortaokullar (rüştiyeler) ve ilk meclis tecrübesi bu dönemde ortaya çıktı. Daha sonra Cumhuriyet döneminde yapılan hukuk ve eğitim yeniliklerinin altyapısı bu birikim üzerine kuruldu.",
      crossConnection: "Osmanlı'nın dış borçlanma döneminde yatırımcıya güven vermek için bütçe şeffaflığı ve hukuk güvencesi araması, bugün de yabancı yatırımın neden güçlü hukuk kurallarına bağlı olduğunu gösterir.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Tanzimat', Halil İnalcık); Wikipedia TR ('Tanzimat').",
      links: [
        { label: "TDV İslam Ansiklopedisi: Tanzimat", url: "https://islamansiklopedisi.org.tr/tanzimat" },
        { label: "Wikipedia: Tanzimat", url: "https://tr.wikipedia.org/wiki/Tanzimat" }
      ]
    },
    {
      id: "hist-ww1",
      category: "Yakın Çağ",
      era: "20. Yüzyıl",
      period: "1914 – 1918",
      geography: "Avrupa, Çanakkale, Kafkasya, Orta Doğu ve Okyanuslar",
      title: "I. Dünya Savaşı ve Çanakkale Zaferi (1914–1918)",
      howItStarted: "20. yüzyılın başında Avrupa iki büyük gruba ayrılmıştı: İngiltere, Fransa ve Rusya bir tarafta; Almanya ve Avusturya-Macaristan diğer taraftaydı. Sömürge paylaşımı ve sınır gerilimleri yüzünden büyük bir kıvılcım bekleniyordu.",
      turningPoint: "28 Haziran 1914'te Avusturya-Macaristan veliahdının Saraybosna'da suikasta uğramasıyla ülkeler peş peşe birbirine savaş ilan etti. Osmanlı Devleti Kasım 1914'te Almanya yanında savaşa girdi ve Çanakkale'den Kafkasya'ya kadar çok geniş cephelerde savaştı.",
      warsAndRivals: [
        "Çanakkale Cephesi (1915): İngiltere ve Fransa, Boğaz'ı geçip İstanbul'u alarak müttefikleri Rusya'ya yardım götürmek istedi. Mustafa Kemal ve Osmanlı askerlerinin olağanüstü savunmasıyla İtilaf güçleri geçemedi ve Osmanlı kesin zafer kazandı.",
        "Savaşın Genel Sonucu (1918): ABD'nin İtilaf devletleri safında savaşa katılması ve Rusya'da ihtilal çıkıp savaştan çekilmesinin ardından Almanya, Avusturya ve Osmanlı grubu yenilgiyi kabul etti."
      ],
      howTableChanged: "Savaş bittiğinde dünya haritası baştan çizildi; Osmanlı, Alman, Avusturya-Macaristan ve Rus imparatorlukları tarihe karıştı. Orta Doğu İngiltere ve Fransa arasında yeni sınırlara bölündü; Anadolu'daki ağır işgal şartlarına karşı ise Türk Kurtuluş Savaşı başlatıldı.",
      crossConnection: "Bugün Orta Doğu'da devam eden pek çok sınır tartışması ve petrol bölgeleri üzerindeki rekabet, doğrudan I. Dünya Savaşı sonrasında çizilen haritaların sonucudur.",
      sourcesCited: "Encyclopaedia Britannica ('World War I'); TDV İslam Ansiklopedisi ('Çanakkale Muharebeleri'); Wikipedia TR.",
      links: [
        { label: "TDV İslam Ansiklopedisi: Çanakkale", url: "https://islamansiklopedisi.org.tr/canakkale-muharebeleri" },
        { label: "Wikipedia: I. Dünya Savaşı", url: "https://tr.wikipedia.org/wiki/I._D%C3%BCnya_Sava%C5%9F%C4%B1" }
      ]
    },
    {
      id: "hist-gobeklitepe",
      category: "Dünya Tarihi",
      era: "Tarih Öncesi (Neolitik Çağ)",
      period: "M.Ö. 9600 – 8200",
      geography: "Şanlıurfa / Güneydoğu Anadolu (Taş Tepeler)",
      title: "Göbeklitepe ve Tarım Devrimi: İlk Yerleşik Uygarlığın Doğuşu",
      howItStarted: "Uzun yıllar boyunca tarih kitaplarında insanların önce tarımı öğrenip köyler kurduğu, daha sonra büyük anıtlar ve tapınaklar yaptığı yazılırdı. İnsanlık yüz binlerce yıl boyunca tarım yapmadan, avlanarak ve doğadan meyve-tahıl toplayarak küçük gruplar hâlinde yaşamıştı.",
      turningPoint: "Alman arkeolog Klaus Schmidt'in 1995 yılında Şanlıurfa yakınlarındaki Göbeklitepe'de başlattığı kazılar tarih bilgisini değiştirdi. Burada tarımın ve çanak çömleğin ortaya çıkışından bile yaklaşık bin yıl öncesine ait, 10–12 ton ağırlığında T biçimli taş sütunlardan oluşan dev yapılar gün yüzüne çıkarıldı.",
      warsAndRivals: [
        "Ortak Organizasyon Başarısı: Devletlerin veya şehirlerin henüz kurulmadığı bir çağda, bu ağır taşları kesip kilometrelerce taşımak için yüzlerce insanın ortak bir inanç ve iş bölümüyle birlikte çalışması gerekti."
      ],
      howTableChanged: "Bu büyük buluşma merkezlerine gelen kalabalık insan gruplarını doyurma ihtiyacı, yabani buğday ve arpanın tarlalarda ekilip biçilmesini (tarım devrimini) hızlandırdı. Göbeklitepe ve çevresindeki Taş Tepeler kazıları, insanlık tarihinin dönüm noktasının Anadolu topraklarında yaşandığını tüm dünyaya gösterdi.",
      crossConnection: "Tarımın başlamasıyla insanların ürettiği fazla ürünün depolanması ve takas edilmesi ekonomi tarihinin de ilk adımı oldu. Şanlıurfa'daki bu keşifler bugün Türkiye'nin kültür turizmi ve bilimsel mirası açısından en değerli varlıkları arasındadır.",
      sourcesCited: "UNESCO Dünya Mirası Listesi ('Göbekli Tepe'); German Archaeological Institute (DAI); Wikipedia TR ('Göbeklitepe').",
      links: [
        { label: "Wikipedia: Göbeklitepe", url: "https://tr.wikipedia.org/wiki/G%C3%B6beklitepe" },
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
