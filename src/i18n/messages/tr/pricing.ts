export const pricing = {
  metaTitle: "Fiyatlandırma",
  overline: "ŞEFFAF FİYAT. ÖNGÖRÜLEBİLİR BÜYÜME.",
  title: "Operasyonunuza uygun.\n*Büyümenize hazır.*",
  description:
    "İhtiyacınız kadar kapasite. Birbirini tamamlayan paketler.\nŞoförler için kullanıcı lisansı, müşteri portalı için ekstra ücret yok.",
  contactTitle: "Şirketinize uygun paketi bulalım",
  secondaryAction: "Ürünü inceleyin",
  billing: {
    label: "Ödeme dönemi",
    monthly: "Aylık ödeme",
    annual: "Yıllık ödeme",
    savings: "%{percent} avantaj",
  },
  card: {
    popular: "BÜYÜYEN EKİPLERİN PAKETİ",
    perMonth: "/ ay",
    custom: "Birlikte planlayalım.",
    billedAnnually: "Yıllık {amount} faturalandırılır.",
    billedMonthly: "Aylık faturalandırılır.",
    contactTitle: "{plan} paketi için görüşelim",
    included: "PAKETE DAHİL OLANLAR",
    addon: "{addon} eklentisi",
  },
  note: "Tüm paketlerde sınırsız şoför kaydı ve müşteri portalı kullanıcısı. Fiyatlar KDV hariçtir.",
  plans: {
    starter: {
      name: "Başlangıç",
      label: "Düzenli bir operasyonun ilk adımı.",
      capacity: "10 araca kadar · Küçük ekipler",
      cta: "Bu paketle tanışın",
      features: [
        "10 araca kadar kapasite",
        "2 ofis kullanıcısı",
        "Operasyon çekirdeği: genel bakış, sefer planlama, operasyon dosyaları",
        "Sefer kapanışı: WhatsApp’tan gelen POD, fiş, yakıt & km girişi, avans mutabakatı",
        "Belge & uyum (süre takibi ve uyarılar), görev & iş akışı",
        "Cari hesaplar ve vade uyarıları",
        "Filo, çalışan ve hasar kayıtları (temel) + araç maliyetleri",
        "Temel raporlar, ayarlar & kullanıcı yönetimi",
        "20 GB depolama · E-posta desteği",
      ],
    },
    professional: {
      name: "Profesyonel",
      label: "Operasyon ve kârlılık aynı merkezde.",
      capacity: "10–50 araç · Büyüyen ekipler",
      cta: "Bu paketle tanışın",
      features: [
        "50 araca kadar kapasite",
        "10 ofis kullanıcısı",
        "Başlangıç paketindeki her şey",
        "Ticari paket: müşteri & online teklif sayfası, tam maliyet & kârlılık, fatura hazırlığı & tahsilat",
        "Uyum paketi: kalite & denetim, geçiş belgesi kotaları, tam İK, Hasar Pro",
        "200 GB depolama",
        "Öncelikli destek: e-posta + iş saatlerinde telefonla canlı destek",
      ],
    },
    enterprise: {
      name: "Kurumsal",
      label: "İhtiyaçlarınıza özel bir çalışma merkezi.",
      capacity: "50+ araç · Büyük filolar & çok şube",
      cta: "Fiyat için bize ulaşın",
      features: [
        "Sınırsız araç & ofis kullanıcısı",
        "Tüm özellik paketleri",
        "Çoklu şube yönetimi",
        "Analitik & otomasyon, müşteri portalı dahil",
        "1 TB depolama",
        "Özel müşteri temsilcisi",
        "SSO planlaması · Faz 3",
      ],
    },
  },
  customPriceNote: "Yıllık ödemede ₺28.000/ay’dan başlayan, size özel teklif.",
  addons: {
    overline: "PAKETİNİZ SİZİNLE BÜYÜSÜN.",
    title: "Daha fazlasına hazır olduğunuzda.",
    description: "Profesyonel paketinize eklentileri seçin.\nYukarıdaki aylık toplam anında güncellensin.",
    items: {
      external: { name: "Dış dünya", description: "Müşteri portalı, duyurular, hizmet raporları." },
      analytics: {
        name: "Analitik & otomasyon",
        description: "Gelişmiş raporlar, kural tasarlayıcı ve otomasyon.",
      },
    },
  },
  starterAddons: {
    title: "Başlangıç paketini mi kullanıyorsunuz?",
    action: "Eklentileri konuşalım",
    contactTitle: "Başlangıç paketime eklenti ekleyelim",
    items: { commercial: "Ticari eklentisi", compliance: "Uyum eklentisi" },
    price: "{name}: {amount}/ay",
    note: "— her ikisi de Profesyonel pakette dahildir.",
  },
  faq: {
    overline: "AKLINIZDA SORU KALMASIN.",
    title: "İşin detayları.",
    intro: "Başka bir sorunuz mu var?\nKonuşmaktan memnun oluruz.",
    action: "Bize ulaşın",
    items: [
      {
        question: "Şoförlerim için kullanıcı açmam gerekir mi?",
        answer:
          "Hayır. Şoförler Seferhane’ye giriş yapmaz; fotoğraf ve bilgileri WhatsApp’tan iletir, ofis ekibiniz dosyaya işler. Müşteri portalı kullanıcıları tüm paketlerde ücretsizdir. Fiyatlandırma araç kapasitesi ve ofis kullanıcısı dilimi üzerinden yapılır. Dorseler araç sayısına dahil edilmez.",
      },
      {
        question: "TMS veya muhasebe programım varsa kullanabilir miyim?",
        answer:
          "Evet. Seferhane operasyon, belge, saha ve maliyet süreçlerinizi birleştirir. Fatura kalemlerini hazırlar; fatura kesme ve muhasebe işlemleri mevcut ERP’nizde kalır. Gerçek entegrasyonlar ayrıca değerlendirilir.",
      },
      {
        question: "Nasıl başlıyoruz? Demo hesabı alabilir miyim?",
        answer:
          "Bize ulaşın; ekibimiz operasyonunuzu dinler ve şirketinize özel bir demo hesabı hazırlar. Demonun ardından kurulum, veri taşıma ve eğitim birlikte planlanır; 1–2 hafta içinde canlıya geçersiniz.",
      },
      {
        question: "Paketimi daha sonra büyütebilir miyim?",
        answer:
          "Evet. Başlangıç paketine Ticari ve Uyum eklentilerini, Profesyonel pakete Dış dünya ve Analitik & otomasyon eklentilerini ekleyebilirsiniz. Daha fazla araç veya ofis kullanıcısı gerektiğinde bir üst pakete geçersiniz. Eklenti ücretleri, yukarıda seçtiğiniz ödeme dönemine göre gösterilir; yıllık ödemede paketlerle aynı oranda avantajlıdır.",
      },
      {
        question: "Kurulum ve veri taşıma dahil mi?",
        answer:
          "Veri taşıma, şablon kurulumu ve eğitim gereksinimleri şirketinize göre değerlendirilir. Tek seferlik kurulum ve veri taşıma bedeli, kapsama göre ₺20.000–₺60.000 arasındadır.",
      },
      {
        question: "Fiyatlara KDV dahil mi?",
        answer:
          "Hayır. Sayfadaki tüm fiyatlar KDV hariçtir; faturaya %20 KDV eklenir. Yıllık ödemede yıllık tutar tek faturayla, aylık ödemede her ay faturalandırılır.",
      },
    ],
  },
};
