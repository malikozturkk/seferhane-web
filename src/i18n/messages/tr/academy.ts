/** Akademi sayfalarının sunucuda çizilen metinleri; rehberlerin kendisi `content/academy/<dil>` altındadır. */
export const academy = {
  metaTitle: "Akademi · Kullanım rehberi",
  metaDescription:
    "Seferhane panelinin adım adım kullanım rehberi: kurulum, sefer, belge, filo, müşteri, fatura ve raporlar; gerçek ekran görüntüleriyle.",
  guideMetaTitle: "{title} · Akademi",
  /** Panel bu dilde değilse okuyucuya not; Türkçede boştur. */
  panelLanguageNote: "",
  hero: {
    label: "Seferhane Akademi",
    title: "Seferhane’yi adım adım öğrenin.",
    lead: "İlk girişten ay sonu raporuna kadar panelin bütün modülleri, gerçek ekran görüntüleriyle. Her rehber özelliğin ne işe yaradığını, nasıl kullanıldığını ve ne zaman gerektiğini anlatır.",
    start: "Kuruluma başlayın",
    count: "{guides} rehber, {categories} kategori",
  },
  setup: {
    title: "Sıfırdan başlıyorsanız bu sırayı izleyin",
    description:
      "Dört aşamanın sonunda paneliniz kurulmuş, ilk seferiniz faturaya hazır olur. Bitirdiğiniz rehberi “Tamamladım” diye işaretleyin, kaldığınız yerden devam edin.",
  },
  all: {
    title: "Bütün rehberler",
    description: "Modüller, paneldeki menü sırasıyla kategorilere ayrıldı.",
  },
  routines: {
    title: "Ne zaman, neye bakmalı?",
    description: "Kurulum bittikten sonra en sık dönülen rehberler.",
  },
  help: {
    title: "Aradığınızı bulamadınız mı?",
    text: "Nerede takıldığınızı yazın; ekibimiz kurulumu ve ilk seferi sizinle birlikte tamamlasın.",
    contactTitle: "Size nasıl yardımcı olalım?",
    action: "Bize yazın",
  },
  article: {
    breadcrumb: "Konum",
    academy: "Akademi",
    readingTime: "{minutes} dakikalık okuma",
    updated: "Güncelleme: {date}",
    summary: "Kısaca",
    purpose: "Ne işe yarar?",
    when: "Hangi işlemler için gerekli?",
    who: "Kimler kullanır?",
    place: "Panelde nerede?",
    plan: "Hangi pakette?",
    before: "Başlamadan önce",
    neighbours: "Sıradaki rehberler",
    previous: "Önceki",
    next: "Sıradaki",
    related: "İlgili rehberler",
    tip: "İpucu",
    info: "Bilgi",
    warning: "Dikkat",
    table: "Tablo: {columns}",
  },
};

/** Akademinin tarayıcıda çalışan bileşenleri: menü, arama, görüntüler ve ilerleme. */
export const guides = {
  menu: {
    academy: "Akademi",
    guides: "Rehberler",
    search: "Rehberde ara",
    close: "Menüyü kapat",
    completed: "tamamlandı",
  },
  toc: "Bu sayfada",
  search: {
    trigger: "Ne yapmak istiyorsunuz?",
    label: "Rehberlerde ara",
    close: "Aramayı kapat",
    results: "Arama sonuçları",
    failed: "Arama şu an açılamadı. Sayfayı yenileyip yeniden deneyin.",
    empty: "“{query}” için rehber bulunamadı. Daha kısa bir sözcük deneyin; örneğin “belge” ya da “araç”.",
    popular: "Sık arananlar",
    suggestions: ["sefer oluştur", "belge yenileme", "fatura", "kullanıcı davet", "avans", "teklif"],
  },
  complete: {
    question: "Bu adımı bitirdiniz mi?",
    done: "Bu rehberi tamamladınız.",
    note: "İşaretler bu tarayıcıda saklanır; nerede kaldığınızı görürsünüz.",
    mark: "Tamamladım",
    marked: "Tamamlandı",
  },
  progress: {
    label: "Kurulum ilerlemesi",
    done: "{total} adımın {done} tanesi tamam",
    total: "Toplam {total} adım",
    resume: "Devam edin: {title}",
    completed: "Tamamlandı",
  },
  shot: {
    enlarge: "Görüntüyü büyüt: {alt}",
    hint: "Büyüt",
    close: "Kapat",
  },
};
