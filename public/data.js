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
      conceptTitle: "Enerji Arz Şoku, Enflasyon ve Tarihsel Döngü",
      whyImportant: "Enerji fiyatlarındaki sert yükseliş taşımacılık ve üretim maliyetlerini artırarak küresel enflasyonu ve merkez bankası faiz patikasını doğrudan değiştirir.",
      background: "Petrol ve doğal gaz arzı yalnızca ekonomik değil jeopolitik bir kaldıraçtır; dar boğazlardaki riskler vadeli piyasalarda hızla fiyatlanır.",
      crossConnection: "🔗 Finans & Tarih Bağlantısı: Petrol/doğalgaz şokları 1973 Arap-İsrail Savaşı sonrası OPEC ambargosu ve 1979 İran Devrimi dönemlerinde olduğu gibi 'stagflasyon' (yüksek enflasyon + durgun büyüme) riskini tetikleyebilir; bu yüzden merkez bankaları enerji maliyetlerini yakından izler."
    },
    {
      keywords: ["enflasyon", "tüfe", "faiz", "tcmb", "merkez bankası", "fed", "ecb", "dolar", "euro", "kur", "bist", "borsa", "altın", "bütçe", "cari açık", "kredi", "likidite", "inflation", "rate"],
      conceptTitle: "Para Politikası, Faiz ve Enflasyon Dengesi",
      whyImportant: "Faiz, enflasyon ve kur hareketleri; kredi maliyetlerini, mevduat getirisini ve hane halkının reel satın alma gücünü doğrudan belirler.",
      background: "Merkez bankaları fiyat istikrarını korumak için politika faizini araç olarak kullanır; faiz enflasyonun altında kaldığında reel getiri geriler.",
      crossConnection: "🔗 Dünya Siyaseti & Tarih Bağlantısı: Küresel rezerv para politikaları 1944 Bretton Woods düzeni ve 1971 altın standardının kaldırılmasından bu yana jeopolitik güç dengeleriyle iç içedir; bugün Fed/ECB faiz kararları gelişen ülkelerin borçlanma maliyetini ve iç siyaset dengelerini etkiler."
    },
    {
      keywords: ["tbmm", "meclis", "kanun", "yasa", "anayasa", "kabine", "bakan", "cumhurbaşkanı", "chp", "ak parti", "mhp", "dem", "iyi parti", "seçim", "belediye", "muhalefet", "parti"],
      conceptTitle: "Yasama Süreci ve Kuvvetler Ayrılığı",
      whyImportant: "Meclis görüşmeleri, parti hamleleri ve yürütme kararları; kamu bütçesinin dağılımını, hukuki düzenlemeleri ve iç siyasi dengeyi şekillendirir.",
      background: "Türkiye'de kanun teklifleri ihtisas komisyonlarında görüşülüp TBMM Genel Kurulu'nda oylandıktan sonra Cumhurbaşkanı onayıyla Resmî Gazete'de yayımlanır.",
      crossConnection: "🔗 Tarih & Finans Bağlantısı: Türkiye'de meclis ve anayasa tartışmalarının kökeni 1876 Kanun-i Esasi ve 1920 TBMM geleneğine dayanır; yasama ve bütçe öngörülebilirliği tahvil faizleri ve yatırım risk primi (CDS) üzerinden ekonomiye doğrudan yansır."
    },
    {
      keywords: ["nato", "bm", "birleşmiş milletler", "avrupa birliği", "ab ", "ukrayna", "rusya", "gazze", "israil", "suriye", "iran", "çin", "tayvan", "abd", "trump", "putin", "diplomasi", "ateşkes", "yaptırım", "zirve"],
      conceptTitle: "Caydırıcılık, İttifaklar ve Küresel Diplomasi",
      whyImportant: "Büyük güçlerin diplomatik ve askerî adımları; enerji fiyatlarını, küresel ticaret rotalarını ve Türkiye'nin bölgesel güvenlik ortamını doğrudan etkiler.",
      background: "Modern uluslararası ilişkilerde caydırıcılık, ekonomik yaptırımlar ve NATO gibi kolektif güvenlik anlaşmaları çatışma riskini yönetmenin temel araçlarıdır.",
      crossConnection: "🔗 Finans & Tarih Bağlantısı: Boğazlar, Kızıldeniz veya Doğu Avrupa gerilimleri sigorta/navlun maliyetlerini ve altın gibi güvenli liman talebini yükseltir; tıpkı Soğuk Savaş ittifaklarında ve Tarihî İpek Yolu rekabetinde olduğu gibi ticaret yollarını kontrol eden güç diplomatik avantaj sağlar."
    },
    {
      keywords: ["yapay zeka", "yapay zekâ", "kuantum", "uzay", "nasa", "teleskop", "mars", "ay ", "arkeoloji", "fosil", "evrim", "genetik", "dna", "hücre", "fizik", "iklim", "tıp", "kanser", "nöron", "bilim"],
      conceptTitle: "Bilimsel Yöntem ve Teknolojik Sıçrama",
      whyImportant: "Temel bilim ve teknoloji araştırmalarındaki ilerlemeler; önümüzdeki yıllarda sağlık, enerji, üretim ve günlük yaşam standartlarını dönüştürür.",
      background: "Bilimsel bilgi gözlem, ölçüm ve hakemli tekrarlanabilirlik üzerine kuruludur; yeni kanıtlar ortaya çıktıkça mevcut modeller güncellenir.",
      crossConnection: "🔗 Finans & Tarih Bağlantısı: Buhar makinesi (Sanayi Devrimi) ve matbaa (Rönesans) nasıl üretim ve bilgi tekellerini dağıttıysa, bugün de yapay zekâ ve yarı iletken yatırımları borsalarda sermaye dağılımını ve ülkeler arası teknolojik egemenlik yarışını belirliyor."
    }
  ],

  defaultContextByCategory: {
    "Bilim": {
      conceptTitle: "Bilimsel Okuryazarlık ve Kanıt Değerlendirmesi",
      whyImportant: "Bilimsel bulgular yalnızca laboratuvarda kalmaz; uzun vadede tıp, mühendislik ve kamu politikalarının temelini oluşturur.",
      background: "Tek bir haber başlığı yerine araştırmanın örneklem büyüklüğüne, yöntemine ve hakemli dergi kaynağına bakmak doğru yorumlamayı sağlar.",
      crossConnection: "🔗 Finans & Tarih Bağlantısı: Tarih boyunca bilimsel keşifler (pusula, telgraf, yarı iletken) yeni endüstriler yaratarak küresel ekonomik liderliği belirlemiştir."
    },
    "Türkiye Siyaseti & Gündem": {
      conceptTitle: "İç Politika ve Kurumsal Denge",
      whyImportant: "Siyasi aktörlerin açıklamaları ve kurumsal kararlar; ekonomi, hukuk ve toplumsal gündemin önceliklerini doğrudan etkiler.",
      background: "Haberleri değerlendirirken resmî kurum açıklamaları (Olgu) ile parti/köşe yorumlarını ve teyit edilmemiş kulisleri (İddia) ayırmak gerekir.",
      crossConnection: "🔗 Finans & Dünya Siyaseti Bağlantısı: İç politika kararları ve reform adımları yabancı sermaye akışını, kredi notunu ve dış politika müzakere zeminini yakından ilgilendirir."
    },
    "Dünya Siyaseti & Gündem": {
      conceptTitle: "Jeopolitik ve Uluslararası Çıkarlar",
      whyImportant: "Küresel siyasetteki kırılmalar; tedarik zincirleri, enerji maliyetleri ve bölgesel güvenlik üzerinden yerel ekonomilere de yansır.",
      background: "Ülkelerin dış politika hamleleri çoğunlukla güvenlik kaygıları, ticaret yolları ve bölgesel nüfuz dengeleri çerçevesinde şekillenir.",
      crossConnection: "🔗 Finans & Tarih Bağlantısı: Büyük güç rekabeti hem tarihte (1914 öncesi bloklaşma, Soğuk Savaş) hem bugün ticaret tarifeleri, enerji güvenliği ve altın/rezerv para tercihlerini doğrudan şekillendirir."
    },
    "Finans": {
      conceptTitle: "Risk, Getiri ve Fiyatlama Mekanizması",
      whyImportant: "Makroekonomik veriler ve şirket gelişmeleri; yatırım araçlarının fiyatlamasını ve bireysel birikim stratejilerini doğrudan etkiler.",
      background: "Piyasalar yalnızca bugünkü veriyi değil, merkez bankaları ve şirketlerin gelecek dönem beklentilerini de önceden fiyatlar.",
      crossConnection: "🔗 Dünya Siyaseti & Tarih Bağlantısı: Piyasalardaki oynaklık çoğu zaman jeopolitik riskler ve enerji/tedarik şoklarıyla tetiklenir; 1929 Buhranı ve 1973 petrol krizi bu iki alanın birbirinden ayrılamayacağını gösterir."
    }
  },

  financeConcepts: [
    {
      title: "Reel Getiri vs. Nominal Getiri",
      summary: "Bir yatırımın kâğıt üzerindeki kazancı (nominal) değil, enflasyon düşüldükten sonra sağladığı gerçek alım gücü artışı (reel) önemlidir. Formül: ((1 + Nominal) / (1 + Enflasyon)) - 1.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/r/realrateofreturn.asp"
    },
    {
      title: "Bileşik Getiri (Compound Interest)",
      summary: "Elde edilen faiz veya kârın ana paraya eklenerek sonraki dönemlerde kendisinin de getiri üretmesidir. Uzun vadede sermaye büyümesinin temel motorudur.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/c/compoundinterest.asp"
    },
    {
      title: "F/K Oranı (Price-to-Earnings / P/E Ratio)",
      summary: "Bir şirketin hisse fiyatının yıllık hisse başı kârına bölünmesiyle bulunur. Yatırımcının şirketin 1 birim kârı için kaç birim fiyat ödemeye razı olduğunu gösterir.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/p/price-earningsratio.asp"
    },
    {
      title: "Likidite (Liquidity)",
      summary: "Bir varlığın değerinden büyük kayıp yaşamadan ne kadar hızlı nakde çevrilebildiğidir. Nakit ve kısa vadeli tahviller yüksek likiditeye, gayrimenkul düşük likiditeye sahiptir.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/l/liquidity.asp"
    },
    {
      title: "Portföy Çeşitlendirmesi (Diversification)",
      summary: "Riski azaltmak için yatırımları birbiriyle aynı yönde hareket etmeyen farklı varlık sınıflarına (hisse, tahvil, altın, nakit) dağıtmaktır.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/d/diversification.asp"
    },
    {
      title: "Enflasyon ve Satın Alma Gücü",
      summary: "Mal ve hizmet fiyatlarının genel düzeyindeki sürekli artıştır. Enflasyon yükseldikçe aynı miktardaki parayla alınabilecek ürün miktarı azalır.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/i/inflation.asp"
    },
    {
      title: "Temettü Verimi (Dividend Yield)",
      summary: "Şirketin yıllık dağıttığı nakit kâr payının hisse fiyatına oranıdır. Düzenli nakit akışı arayan uzun vadeli yatırımcılar için temel ölçüttür.",
      source: "Finansal Okuryazarlık Rehberi",
      url: "https://www.investopedia.com/terms/d/dividendyield.asp"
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
      geography: "Maveraünnehir (Özbekistan), İran, Kafkasya, Hindistan ve Anadolu",
      title: "Emir Timur ve Timur İmparatorluğu: Bozkırdan Cihan Hakimiyetine",
      howItStarted: "TDV İslam Ansiklopedisi ve Britannica kayıtlarına göre Timur, 1336'da bugünkü Özbekistan sınırlarındaki Keş (Şehrisebz) yakınlarında Türkleşmiş Moğol Barlas boyuna mensup yerel bir bey olan Taragay'ın oğlu olarak doğdu. Döneminde Cengiz Han soyundan gelen Çağatay Hanlığı iç çekişmelerle parçalanmıştı. Gençlik yıllarında girdiği bir çatışmada sağ bacağından ve elinden yaralandığı için rakipleri ona Farsça 'Timurlenk' (Aksak Timur) adını verdi. Cengiz soyundan gelmediği için 'Han' unvanı alamadı; bunun yerine 'Emir' ve Cengiz soyundan bir prensesle evlenerek 'Gürkan' (Damat) unvanını kullandı.",
      turningPoint: "Asıl kırılma 1369–1370'te yaşandı. Timur önce ittifak yaptığı kayınbiraderi Emir Hüseyin ile birlikte Maveraünnehir'deki rakiplerini saf dışı bıraktı, ardından Belh'te Emir Hüseyin'i yenerek bölgenin tek hâkimi oldu ve Semerkant'ı başkent ilan etti. Bu zaferle yerel bir kabile liderliğinden düzenli imparatorluk ordusu kuran devlet kurucusuna dönüştü.",
      warsAndRivals: [
        "Harezm ve İran Seferleri (1379–1393): Celayirliler ve Muzafferîlerle savaştı; İran, Irak ve Azerbaycan'ı topraklarına kattı (Kazanan: Timur).",
        "Altın Orda / Toktamış (1391 Kunduzca & 1395 Terek Muharebeleri): Tahta çıkmasına yardım ettiği Altın Orda Hanı Toktamış'ın kendisine karşı sefere çıkması üzerine kuzeye yürüdü ve iki büyük meydan savaşını da kazandı. Altın Orda'nın zayıflaması dolaylı olarak Moskova Knezliği'nin yükselişini kolaylaştırdı.",
        "Delhi Sultanlığı (1398): Kuzey Hindistan'a yürüyerek Tuğluklu Sultanı II. Mahmud Han'ın ordusunu yendi ve Delhi'ye girdi (Kazanan: Timur).",
        "Memlük Devleti (1400–1401): Suriye'de Halep ve Şam önlerinde Memlük kuvvetlerini mağlup etti (Kazanan: Timur).",
        "Osmanlı Devleti / Yıldırım Bayezid — 1402 Ankara Savaşı: Anadolu beyliklerinin Timur'a sığınması ve iki hükümdar arasındaki sert mektuplaşmalar savaşı tetikledi. 28 Temmuz 1402'de Çubuk Ovası'nda Osmanlı safındaki bazı Anadolu beylik askerleri ve Kara Tatarların saf değiştirmesiyle Timur kesin zafer kazandı; Yıldırım Bayezid esir düştü."
      ],
      howTableChanged: "Timur meydan savaşlarında yenilgi almadı; 1405'te Çin (Ming Hanedanı) seferine çıkarken Otrar'da hastalanarak öldü. Sonrasında Anadolu'da Osmanlı Devleti 11 yıl süren 'Fetret Devri'ne girdi ve İstanbul'un fethi yaklaşık yarım yüzyıl gecikti. Öte yandan Timur'un Semerkant'ta topladığı bilgin ve sanatçılar sayesinde torunu Uluğ Bey döneminde astronomi ve mimaride 'Timurlu Rönesansı' yaşandı; torunlarından Babür Şah ise 1526'da Hindistan'da Babür İmparatorluğu'nu kurdu.",
      crossConnection: "Orta Asya ticaret koridorları (bugünkü Orta Koridor / Kuşak-Yol tartışmaları) ve Semerkant eksenli bölgesel güç dengeleri, Timur döneminden günümüze jeopolitik stratejinin değişmeyen eksenlerindendir; Rusya'nın yükselişinde Altın Orda'nın dağılmasının oynadığı rol bugün de Avrasya jeopolitiğini anlamada anahtardır.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Timur' maddesi, İsmail Aka); Encyclopaedia Britannica ('Timur'); Wikipedia TR ('Timur', 'Ankara Savaşı').",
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
      title: "İstanbul'un Fethi (1453): Bizans'tan Osmanlı Cihan İmparatorluğuna",
      howItStarted: "TDV İslam Ansiklopedisi'ne göre 1453'te Bizans İmparatorluğu yalnızca İstanbul sur içi, Mora'nın bir bölümü ve birkaç adadan ibaret küçük bir devlete dönüşmüştü. Ancak şehir, Osmanlı'nın Anadolu ve Rumeli topraklarını ikiye bölüyordu. 1451'de ikinci kez tahta çıkan 19 yaşındaki Sultan II. Mehmed, başkenti Edirne'den buraya taşıyıp devleti merkezî bir imparatorluğa dönüştürmek için Boğazkesen (Rumeli Hisarı) inşasıyla hazırlıklara başladı.",
      turningPoint: "Bizans'ın Haliç girişini kalın bir zincirle kapatması üzerine Osmanlı donanması şehrin zayıf deniz surlarına yanaşamadı. Kırılma noktası 22 Nisan 1453 gecesi II. Mehmed'in yaklaşık 70 gemiyi Dolmabahçe'den Kasımpaşa'ya yağlı kızaklar üzerinden karadan yürüterek Haliç'e indirmesi ve Macar usta Urban'ın döktüğü büyük kuşatma toplarıyla kara surlarında gedikler açması oldu.",
      warsAndRivals: [
        "Osmanlı Devleti (II. Mehmed) vs. Bizans İmparatorluğu (XI. Konstantinos) ve Cenevizli Giovanni Giustiniani komutasındaki savunma birlikleri: 53 gün süren kuşatma sonucunda 29 Mayıs 1453 sabahı Osmanlı ordusu şehre girdi (Kazanan: Osmanlı Devleti)."
      ],
      howTableChanged: "Doğu Roma (Bizans) İmparatorluğu resmen sona erdi. İstanbul Osmanlı başkenti oldu ve Osmanlı bir bölgesel güçten cihan imparatorluğuna yükseldi. Büyük kuşatma toplarının kalın kale surlarını yıkabileceğinin kanıtlanması Avrupa'da feodal şatoların önemini azaltırken, Doğu ticaret yollarının Osmanlı denetimine geçmesi Avrupalı denizcilerin okyanuslara açılarak Coğrafi Keşifleri başlatmasında etkili oldu.",
      crossConnection: "Ticaret yollarının jeopolitik kontrolünün alternatif rota ve finans merkezleri doğurması bugünkü deniz taşımacılığı ve ticaret savaşlarıyla birebir örtüşür; İstanbul Boğazı'nın stratejik statüsü Montrö Sözleşmesi'ne uzanan küresel deniz ticaretinin kalbinde yer almayı sürdürmektedir.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Mehmed II' maddesi, Halil İnalcık); Wikipedia TR ('İstanbul'un Fethi').",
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
      title: "Malazgirt Meydan Muharebesi (1071): Anadolu'nun Kapısı Nasıl Açıldı?",
      howItStarted: "11. yüzyılda Orta Asya'dan batıya göç eden Oğuz Türkleri, Büyük Selçuklu Devleti çatısı altında İran ve Irak'a hâkim olmuştu. Türkmen akıncıları Doğu Anadolu sınırlarına seferler düzenliyordu. Bu akınları kalıcı olarak durdurmak isteyen Bizans İmparatoru IV. Romen Diyojen, aralarında Peçenek ve Uz paralı askerlerinin de bulunduğu büyük bir orduyla doğuya yürüdü.",
      turningPoint: "Sultan Alparslan asıl olarak Mısır/Suriye seferindeyken Bizans ordusunun Doğu Anadolu'ya ilerlediğini öğrenince yönünü kuzeye çevirdi. Savaş günü Bizans ordusundaki Türk kökenli Uz ve Peçenek birliklerinin Selçuklu tarafına geçmesi ve Alparslan'ın uyguladığı sahte ricat (Turan/Hilal) taktiği Bizans merkezini kuşatarak sonucu belirledi.",
      warsAndRivals: [
        "Büyük Selçuklu Devleti (Sultan Alparslan) vs. Bizans İmparatorluğu (IV. Romen Diyojen): 26 Ağustos 1071'de Malazgirt'te karşı karşıya geldiler. Bizans ordusu bozguna uğradı ve İmparator Romen Diyojen esir alındı (Kazanan: Büyük Selçuklu Devleti)."
      ],
      howTableChanged: "Bizans'ın doğu sınır savunması çöktü. Kısa süre içinde Anadolu'da ilk Türk beylikleri (Danişmentliler, Saltuklular, Mengücekliler) ve İznik merkezli Türkiye Selçuklu Devleti kuruldu. Anadolu'nun Türkleşmesi ve İslamlaşması süreci hızlanırken, Bizans'ın Batı'dan yardım istemesi 1096'da Haçlı Seferleri'nin başlamasına giden yolu açtı.",
      crossConnection: "Anadolu'nun Asya ile Avrupa arasında bir geçiş ve enerji/ticaret köprüsü olma özelliği bin yıl sonra da Türkiye'nin dış politika ve lojistik öneminin temelini oluşturmaktadır.",
      sourcesCited: "TDV İslam Ansiklopedisi ('Malazgirt Savaşı' maddesi); Wikipedia TR ('Malazgirt Meydan Muharebesi').",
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
      title: "Fransız İhtilali (1789): Kralın Tebası Olmaktan Yurttaşlığa",
      howItStarted: "1780'lerde Fransa ağır bir mali kriz içindeydi; Yedi Yıl Savaşları ve Amerika Bağımsızlık Savaşı'na yapılan harcamalar hazineyi tüketmiş, kötü tarım sezonları kıtlığa yol açmıştı. Toplum üç zümreye ayrılmıştı: vergi muafiyetine sahip Ruhban ve Soylular ile tüm vergi yükünü taşıyan halk/burjuvazi. Kral XVI. Louis yeni vergiler için meclisi (Etats-Généraux) toplamak zorunda kaldı.",
      turningPoint: "Üçüncü Meclis temsilcilerinin kendilerini 'Ulusal Meclis' ilan etmesinin ardından 14 Temmuz 1789'da Paris halkının monarşinin baskı simgesi Bastille Kalesi'ni basması ve Ağustos 1789'da 'İnsan ve Yurttaş Hakları Bildirisi'nin kabul edilmesi geri dönüşsüz kırılmayı oluşturdu.",
      warsAndRivals: [
        "Devrimci Fransa vs. Avrupa Monarşileri Koalisyonu (Avusturya, Prusya, İngiltere): Devrimin yayılmasını engellemek isteyen krallıklar Fransa ile savaştı; iç politikada ise Jakoben döneminde Kral XVI. Louis idam edildi ve 1799'da Napolyon Bonapart iktidarı devraldı."
      ],
      howTableChanged: "Ulusal egemenlik, milliyetçilik, laiklik ve anayasal haklar fikri tüm dünyaya yayıldı. Osmanlı ve Avusturya-Macaristan gibi çok uluslu imparatorluklar milliyetçilik akımlarıyla sarsıldı; modern siyasetteki 'sağ' ve 'sol' kavramları bile Fransız Meclisi'ndeki oturma düzeninden doğdu.",
      crossConnection: "Devletin kamu borcu ve vergi adaletsizliğinin büyük toplumsal/siyasal kırılmalara dönüşebilmesi (1789 Fransa mali krizi) bugün de enflasyon, vergi politikası ve bütçe disiplini tartışmalarının temel tarihsel dersidir.",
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
      title: "Türk Kurtuluş Savaşı ve Cumhuriyetin İlanı: Millî Mücadele",
      howItStarted: "I. Dünya Savaşı sonrası 30 Ekim 1918'de imzalanan Mondros Mütarekesi'nin ardından İtilaf Devletleri stratejik noktaları işgal etti; 15 Mayıs 1919'da İzmir'e Yunan kuvvetleri çıktı. Anadolu'da bölgesel Müdafaa-i Hukuk cemiyetleri ve Kuvâ-yi Milliye birlikleri oluştu.",
      turningPoint: "Mustafa Kemal Paşa'nın 19 Mayıs 1919'da Samsun'a çıkması, Amasya Genelgesi ile Erzurum ve Sivas Kongreleri'nde yerel direnişi ulusal çatı altında birleştirmesi ve 23 Nisan 1920'de Ankara'da TBMM'nin açılması düzenli orduya ve millî egemenliğe geçişin dönüm noktası oldu.",
      warsAndRivals: [
        "Doğu Cephesi (1920): Kâzım Karabekir komutasındaki birlikler doğu sınırını güvenceye aldı ve Gümrü Antlaşması imzalandı.",
        "Güney Cephesi (1919–1921): Antep, Maraş ve Urfa'daki direnişin ardından Sakarya zaferi sonrası Fransa ile Ankara Antlaşması imzalandı.",
        "Batı Cephesi (1921–1922): I. ve II. İnönü, Sakarya Meydan Muharebesi ve 26–30 Ağustos 1922 Büyük Taarruz (Başkomutanlık Meydan Muharebesi) ile Yunan ordusu Anadolu'dan çıkarıldı (Kazanan: TBMM Orduları)."
      ],
      howTableChanged: "24 Temmuz 1923 Lozan Barış Antlaşması ile yeni Türk devletinin bağımsızlığı ve sınırları uluslararası alanda tescillendi, kapitülasyonlar kaldırıldı. 29 Ekim 1923'te Cumhuriyet ilan edilerek laik, anayasal ve ulus egemenliğine dayalı Türkiye Cumhuriyeti kuruldu.",
      crossConnection: "Kapitülasyonların kaldırılmasıyla kazanılan ekonomik ve gümrük egemenliği, bugün Türkiye'nin AB Gümrük Birliği, merkez bankası bağımsızlığı ve sanayi politikası tartışmalarının hukuki ve iktisadi zeminini oluşturur.",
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
      title: "Soğuk Savaş: ABD ile SSCB Rekabeti Nasıl Başladı ve Bitti?",
      howItStarted: "II. Dünya Savaşı'nın 1945'te sona ermesinden hemen sonra savaşın iki büyük galibi ABD ve Sovyetler Birliği arasında ideolojik ve jeopolitik rekabet başladı. Doğu Avrupa'da Sovyet etkisindeki yönetimler, Batı'da ise Marshall Planı ve NATO (1949) kuruldu; Almanya ve Berlin ikiye bölündü.",
      turningPoint: "İki tarafın da nükleer silahlara sahip olması ('Karşılıklı Kesin Yıkım') doğrudan sıcak savaşı caydırdı; bunun yerine 1962 Küba Füze Krizi gibi diplomatik gerilimler, üçüncü ülkelerde vekâlet savaşları ve Uzay Yarışı öne çıktı.",
      warsAndRivals: [
        "Kore Savaşı (1950–1953): Kuzey Kore (Çin/SSCB destekli) vs. Güney Kore (BM/ABD ve Türkiye Tugayı) — 38. paralelde ateşkesle sonlandı.",
        "Vietnam Savaşı (1955–1975): ABD güneyi destekledi ancak 1973'te çekildi; Kuzey Vietnam birleşmeyi sağladı.",
        "Uzay Yarışı: SSCB ilk yapay uydu Sputnik (1957) ve Yuri Gagarin (1961) ile öne geçti; ABD 1969'da Apollo 11 ile Ay'a insan indirdi."
      ],
      howTableChanged: "Ekonomik durgunluk, silahlanma maliyeti ve Afganistan müdahalesinin ardından Gorbaçov'un reformları SSCB'yi koruyamadı. 1989'da Berlin Duvarı yıkıldı, 1991'de SSCB 15 devlete bölündü. Bugünkü internetin öncülü ARPANET ve GPS altyapısı da bu dönemdeki savunma araştırmalarından doğdu.",
      crossConnection: "Bugün ABD-Çin çip/yapay zekâ rekabeti ve Doğu Avrupa'daki NATO güvenlik gerilimleri sıkça 'Yeni Soğuk Savaş' terimiyle karşılaştırılıyor; ayrıca devletlerin Ar-Ge harcamalarının (internet, GPS) sonradan özel sektör borsalarını büyütmesi bilim-finans bağının en net örneğidir.",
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
      title: "Cengiz Han ve Moğol İmparatorluğu: Tarihin En Büyük Bitişik Devleti",
      howItStarted: "Britannica ve TDV İslam Ansiklopedisi'ne göre asıl adı Temücin (y. 1162) olan Cengiz Han, babası Yesügey'in öldürülmesinin ardından bozkırda ailesiyle hayatta kalma mücadelesi verdi. O dönemde Moğolistan'daki kabileler birbirleriyle kan davası içindeydi. Temücin, soy yerine yeteneğe (liyakate) dayalı bir ordu kurarak boyları birleştirdi ve 1206 kurultayında 'Cengiz Han' ilan edildi.",
      turningPoint: "İlk büyük batı kırılması 1218'de Harzemşahlar Devleti ile yaşandı. Cengiz Han başlangıçta ticaret anlaşması istemişti; ancak Otrar valisinin Moğol ticaret kervanını casusluk suçlamasıyla katletmesi ve ardından gönderilen elçilerin öldürülmesi batıya yönelik büyük Moğol seferini başlattı.",
      warsAndRivals: [
        "Kuzey Çin / Jin Hanedanı (1211–1215): Çinli mühendislerden öğrenilen kuşatma teknolojisiyle Pekin dahil büyük şehirler alındı (Kazanan: Moğollar).",
        "Harzemşahlar (1219–1221): Semerkant, Buhara ve Merv fethedildi; Harzemşah Devleti yıkıldı (Kazanan: Moğollar).",
        "Kalka Nehri (1223): Cengiz'in komutanları Cebe ve Subutay, Rus knezlikleri ile Kıpçak ordusunu yendi (Kazanan: Moğollar)."
      ],
      howTableChanged: "Ölümünden sonra imparatorluk dört ulusa (Altın Orda, İlhanlılar, Çağatay, Kubilay) bölündü. Büyük yıkımların ardından sağlanan güvenlik ortamı ('Pax Mongolica') Çin ile Avrupa arasındaki İpek Yolu ticaretini canlandırdı.",
      crossConnection: "Bölgesel güvenliğin ve ortak hukuk kurallarının kıtalararası ticareti büyütmesi ('Pax Mongolica'), günümüz küresel tedarik zinciri ve lojistik koridor güvenliği tartışmalarıyla doğrudan paraleldir.",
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
      howItStarted: "Yavuz Sultan Selim'in doğuda Safevî ve Memlük sınırlarını güvenceye alıp dolu bir hazine bırakmasının ardından 1520'de 26 yaşındaki I. Süleyman tahta çıktı. Batıda Osmanlı'nın karşısında Habsburg İmparatorluğu (Şarlken) ve Macaristan Krallığı, doğuda ise Safevî Devleti bulunuyordu.",
      turningPoint: "1526 Mohaç Meydan Muharebesi ve 1538 Preveze Deniz Savaşı iki ana kırılmadır. Macaristan'ın Osmanlı kontrolüne girmesi Osmanlı'yı doğrudan Habsburglarla komşu yaptı; Barbaros Hayreddin Paşa'nın Preveze zaferi ise Akdeniz'de Osmanlı deniz üstünlüğünü kurdu.",
      warsAndRivals: [
        "Mohaç Meydan Muharebesi (1526): Kanuni komutasındaki Osmanlı ordusu Macar Kralı II. Lajos'u yaklaşık 2 saatte yendi (Kazanan: Osmanlı).",
        "Preveze Deniz Muharebesi (1538): Barbaros Hayreddin Paşa, Andrea Doria komutasındaki Haçlı donanmasını yendi (Kazanan: Osmanlı).",
        "Irakeyn Seferi (1533–1535): Safevîlerden Bağdat ve Tebriz alındı; doğu sınırı 1555 Amasya Antlaşması'yla çizildi."
      ],
      howTableChanged: "Osmanlı, Avrupa güç dengelerinin belirleyici aktörüne dönüştü; Fransa ile ittifak kurularak Habsburg kuşatması kırıldı. Mimar Sinan'ın eserleri (Süleymaniye) ve Ebussuud Efendi'nin kanun çalışmalarıyla devlet teşkilatı klasik zirvesine ulaştı.",
      crossConnection: "16. yüzyıl Akdeniz deniz hâkimiyeti ve ticari imtiyazlar (ilk Fransız kapitülasyonları), ekonomik ortaklıkların askerî ittifakları güçlendirmesi bakımından modern diplomatik anlaşmaların erken örneğidir.",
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
      title: "Selahaddin Eyyubi ve Hıttin Savaşı (1187): Kudüs'ün Geri Alınışı",
      howItStarted: "1099'da I. Haçlı Seferi sonucunda Kudüs Haçlıların eline geçmiş ve bölgede Kudüs Krallığı kurulmuştu. İslam dünyası kendi içinde parçalıydı. Nureddin Mahmud Zengi'nin komutanı olarak Mısır'a gönderilen Selahaddin Eyyubi, Fatımî Halifeliği'ne son verip Mısır ve Suriye'yi tek yönetim altında birleştirdi.",
      turningPoint: "Haçlı komutanı Renaud de Châtillon'un ateşkesi bozarak Müslüman hacı ve ticaret kervanlarına saldırması üzerine Selahaddin 1187'de büyük sefer başlattı. 4 Temmuz 1187'de Hıttin'de Haçlı ordusunu su kaynaklarından keserek kuşatması tüm dengeleri değiştirdi.",
      warsAndRivals: [
        "Hıttin Muharebesi (1187): Selahaddin Eyyubi, Kudüs Kralı Guy de Lusignan'ın ordusunu ağır yenilgiye uğrattı ve Ekim 1187'de Kudüs'ü fethetti (Kazanan: Eyyubiler).",
        "III. Haçlı Seferi (1189–1192): İngiltere Kralı Aslan Yürekli Richard ile yaşanan mücadeleler sonucunda 1192 Yafa/Ramla Antlaşması imzalandı; Kudüs Müslümanlarda kaldı, Hristiyan hacılara ziyaret serbestliği tanındı."
      ],
      howTableChanged: "88 yıl sonra Kudüs yeniden Müslüman yönetimine geçti. Selahaddin'in fetihte intikam yerine af ve güvenlik sağlaması hem Doğu hem Batı kaynaklarında şövalyelik ve devlet adamlığı örneği olarak kayda geçti.",
      crossConnection: "Orta Doğu'da kutsal mekânlar, ticaret kervan hatları ve bölgesel ittifaklar üzerindeki çatışma dinamikleri, XII. yüzyıldan modern dönem diplomasisine uzanan kalıcı bir tarihsel süreklilik taşır.",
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
      title: "Sanayi Devrimi: Kas Gücünden Buhar ve Makine Çağına",
      howItStarted: "18. yüzyılın ortasına kadar insanlık binlerce yıl boyunca tarım ekonomisi ve insan/hayvan kas gücüyle yaşadı. İngiltere'de bol kömür-demir yatakları, deniz ticaretinden biriken sermaye ve patent/mülkiyet haklarını koruyan hukuk sistemi aynı anda bir araya geldi.",
      turningPoint: "James Watt'ın 1760'lar–1770'lerde buhar makinesini yüksek verimli hâle getirmesi ve mekanik dokuma tezgâhlarına bağlanması üretimi ev atölyelerinden büyük fabrikalara taşıdı.",
      warsAndRivals: [
        "Ekonomik & Sosyal Mücadele: İşsiz kalmaktan endişe eden işçilerin makine kırma hareketleri (Luddizm, 1811–1816) yaşandı; ardından sendikal haklar ve iş kanunları doğdu.",
        "Küresel Rekabet: Sanayileşen Avrupa güçleri hammadde ve pazar için Asya ve Afrika'da sömürge yarışına girdi."
      ],
      howTableChanged: "Kişi başına düşen ekonomik üretim tarihte ilk kez sürekli artışa geçti. Demiryolları ve buharlı gemiler dünyayı küçülttü; modern şehirleşme, işçi sınıfı, zorunlu eğitim ve sosyal devlet kurumları bu dönüşümün içinde şekillendi.",
      crossConnection: "Bugün enerji dönüşümü (yeşil hidrojen/güneş) ve yapay zekâ otomasyonu hakkındaki istihdam-verimlilik tartışmaları, 18. yüzyıl Sanayi Devrimi'ndeki makineleşme şokunun modern devamıdır.",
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
      howItStarted: "Orta Çağ sonlarında İtalyan şehir devletleri Akdeniz ticareti sayesinde zenginleşmişti. Floransa'da Medici gibi aileler sanatçıları ve düşünürleri himaye etti; Bizans'tan İtalya'ya göç eden bilginler ise Antik Yunan ve Roma metinlerini yanlarında getirdi.",
      turningPoint: "Johannes Gutenberg'in 1450 civarında hareketli metal harfli matbaayı geliştirmesi asıl sıçramayı yarattı. Aylarca elle kopyalanan kitaplar haftalar içinde yüzlerce basılabilir hâle gelince bilgi tekel olmaktan çıktı.",
      warsAndRivals: [
        "Düşünce Mücadelesi: Skolastik dogmalara karşı gözlem ve deney yöntemini savunan Galileo, Kopernik ve Kepler ile kilise otoritesi arasında büyük entelektüel çatışmalar yaşandı."
      ],
      howTableChanged: "Leonardo da Vinci ve Michelangelo ile sanatta perspektif ve insan anatomisi zirveye çıktı; matbaa sayesinde okuryazarlık arttı ve Reform hareketleri ile 17. yüzyıl Bilim Devrimi'nin yolu açıldı.",
      crossConnection: "Matbaanın bilgiye erişim maliyetini düşürerek ekonomik ve siyasal gücü dağıtması, bugün internet ve açık yapay zekâ araçlarının sermaye ve eğitim üzerindeki dönüştürücü etkisiyle paraleldir.",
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
      title: "Tanzimat'tan Kanun-i Esasi'ye: Osmanlı'da Anayasal Hukuk Arayışı",
      howItStarted: "18. ve 19. yüzyıl başlarında askerî yenilgiler, Mısır Valisi Kavalalı Mehmed Ali Paşa krizi ve Balkanlar'daki milliyetçi ayaklanmalar Osmanlı yönetimini köklü idari ve hukuki reforma mecbur bıraktı.",
      turningPoint: "3 Kasım 1839'da Gülhane Parkı'nda okunan Tanzimat Fermanı ile padişah ilk kez kendi yetkilerini kanunla sınırlayıp tüm tebaaya can, mal, namus güvenliği ve adil vergi sözü verdi; 1876'da ise ilk Osmanlı anayasası Kanun-i Esasi ilan edildi.",
      warsAndRivals: [
        "Siyasi Mücadele: Reformcu bürokratlar (Mustafa Reşid Paşa, Mithat Paşa) ve Genç Osmanlılar anayasal meşrutiyeti savunurken, muhafazakâr ve mutlakiyetçi çevrelerle gerilim yaşandı; 1877–78 Osmanlı-Rus Savaşı (93 Harbi) sonrası meclis uzun süre tatil edildi."
      ],
      howTableChanged: "Modern mahkemeler, bakanlıklar, rüştiyeler ve ilk meclis (Meclis-i Mebusan) deneyimi ortaya çıktı. Cumhuriyet dönemi hukuk ve eğitim reformları bu bir asırlık modernleşme birikimi üzerinde yükseldi.",
      crossConnection: "Osmanlı'nın dış borçlanma ve Kırım Savaşı finansmanı sürecinde hukuki güvence ve bütçe şeffaflığı araması, bugün de yabancı yatırım ile hukuk devleti güveni arasındaki doğrudan bağı hatırlatır.",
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
      title: "I. Dünya Savaşı ve Çanakkale (1915): Eski Dünyanın Çöküşü",
      howItStarted: "20. yüzyıl başında Avrupa iki silahlı ittifaka bölünmüştü: İtilaf (İngiltere, Fransa, Rusya) ve İttifak (Almanya, Avusturya-Macaristan). Sömürge rekabeti ve Balkanlar'daki milliyetçilik gerilimi büyük bir patlamaya hazırdı.",
      turningPoint: "28 Haziran 1914'te Saraybosna'da Avusturya-Macaristan veliahdı Franz Ferdinand'ın suikasta uğramasıyla ittifak antlaşmaları zincirleme devreye girdi. Osmanlı Kasım 1914'te Almanya safında savaşa katıldı.",
      warsAndRivals: [
        "Çanakkale Cephesi (1915): İtilaf donanması ve kara kuvvetleri Boğaz'ı geçip İstanbul'u alarak Çarlık Rusyası'na yardım ulaştırmak istedi; Mustafa Kemal ve Osmanlı ordusu geçit vermedi (Kazanan: Osmanlı).",
        "Genel Sonuç (1918): ABD'nin İtilaf safında savaşa girmesi ve Rusya'daki 1917 Bolşevik Devrimi'nin ardından İttifak bloku yenildi."
      ],
      howTableChanged: "Dört imparatorluk (Osmanlı, Alman, Avusturya-Macaristan, Rus Çarlığı) yıkıldı. Orta Doğu manda sınırlarına bölündü; Sevr dayatmasına karşı Anadolu'da Türk Kurtuluş Savaşı başladı.",
      crossConnection: "I. Dünya Savaşı sonrası çizilen Orta Doğu sınırları, petrol havzalarının paylaşımı ve boğazlar statüsü, bugün küresel gündemi meşgul eden pek çok enerji ve güvenlik krizinin doğrudan tarihsel arka planıdır.",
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
      title: "Göbeklitepe ve Tarım Devrimi: Uygarlık Nasıl Başladı?",
      howItStarted: "Uzun yıllar boyunca arkeolojide hâkim görüş, insanların önce tarımı öğrenip köyler kurduğu, ardından tapınaklar inşa ettiği yönündeydi. İnsanlık yaklaşık 200 bin yıl boyunca küçük göçebe avcı-toplayıcı gruplar hâlinde yaşamıştı.",
      turningPoint: "Alman arkeolog Klaus Schmidt'in 1995'te Şanlıurfa yakınlarındaki Göbeklitepe'de başlattığı kazılar, tarım ve çanak çömlekten bile yaklaşık bin yıl öncesine tarihlenen 10-12 tonluk T biçimli dikilitaşlı anıtsal yapıları ortaya çıkardı.",
      warsAndRivals: [
        "Devletler arası bir savaş değil, doğa ve organizasyon mücadelesi: Bu devasa taşları yontup taşımak için yüzlerce avcı-toplayıcının ortak bir inanç ve iş bölümü etrafında örgütlenmesi gerekti."
      ],
      howTableChanged: "Bu büyük toplanma merkezlerine gelen kalabalıkları besleme ihtiyacı yabani tahılların evcilleştirilmesini (tarım devrimini) hızlandırmış olabilir. Göbeklitepe ve Karahantepe keşifleri uygarlık tarihinin başlangıcını Anadolu merkezli olarak yeniden yorumlattı.",
      crossConnection: "Tarım devrimiyle artı ürün ve yerleşik mülkiyetin doğması ekonomi ve vergi tarihinin başlangıcı sayılır; aynı zamanda Şanlıurfa Taş Tepeler kazıları bugün Türkiye'nin kültür turizmi ve bilimsel diplomasi alanındaki en güçlü varlıklarındandır.",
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
