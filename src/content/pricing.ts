import { UsersRound, Workflow, type LucideIcon } from "lucide-react";

export type BillingCycle = "monthly" | "annual";

/**
 * Tüm fiyatlar yıllık ödemedeki ay karşılığı olarak (KDV hariç) tanımlanır.
 * Aylık ödeme bunun 1,5 katıdır; böylece yıllık ödeme her kalemde aynı oranda
 * (%33,3) avantajlıdır — paketlerde, eklentilerde ve ek kapasitede.
 */
export const MONTHLY_BILLING_MULTIPLIER = 1.5;

/** Seçilen ödeme döneminde ay başına düşen fiyat. */
export const monthlyPriceFor = (annualMonthlyPrice: number, cycle: BillingCycle) =>
  cycle === "annual" ? annualMonthlyPrice : annualMonthlyPrice * MONTHLY_BILLING_MULTIPLIER;

/** Yıllık ödemenin aylık ödemeye göre sağladığı avantaj (%). */
export const annualSavingsPercent = Math.round((1 - 1 / MONTHLY_BILLING_MULTIPLIER) * 100);

export type Plan = {
  id: "starter" | "professional" | "enterprise";
  name: string;
  label: string;
  capacity: string;
  /** Yıllık ödemedeki ay karşılığı; Kurumsal pakette fiyat görüşmeyle belirlenir. */
  annualMonthlyPrice: number | null;
  customPriceNote?: string;
  cta: string;
  featured?: boolean;
  /** Eklentiler yalnızca bu pakete eklenebilir. */
  acceptsAddons?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Başlangıç",
    label: "Düzenli bir operasyonun ilk adımı.",
    capacity: "10 araca kadar · Küçük ekipler",
    annualMonthlyPrice: 4000,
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
  {
    id: "professional",
    name: "Profesyonel",
    label: "Operasyon ve kârlılık aynı merkezde.",
    capacity: "10–50 araç · Büyüyen ekipler",
    annualMonthlyPrice: 12000,
    cta: "Bu paketle tanışın",
    featured: true,
    acceptsAddons: true,
    features: [
      "50 araca kadar kapasite",
      "10 ofis kullanıcısı",
      "Başlangıç paketindeki her şey",
      "Ticari paket: müşteri & teklif, tam maliyet & kârlılık, fatura hazırlığı & tahsilat",
      "Uyum paketi: kalite & denetim, tam filo (lastik, yakıt, ceza), tam İK, Hasar Pro",
      "200 GB depolama",
      "Öncelikli destek: e-posta + iş saatlerinde telefonla canlı destek",
    ],
  },
  {
    id: "enterprise",
    name: "Kurumsal",
    label: "İhtiyaçlarınıza özel bir çalışma merkezi.",
    capacity: "50+ araç · Büyük filolar & çok şube",
    annualMonthlyPrice: null,
    customPriceNote: "Yıllık ödemede ₺28.000/ay’dan başlayan, size özel teklif.",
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
];

export type Addon = {
  id: string;
  name: string;
  description: string;
  annualMonthlyPrice: number;
  icon: LucideIcon;
};

export const addons: Addon[] = [
  {
    id: "external",
    name: "Dış dünya",
    description: "Müşteri portalı, duyurular, hizmet raporları.",
    annualMonthlyPrice: 3000,
    icon: UsersRound,
  },
  {
    id: "analytics",
    name: "Analitik & otomasyon",
    description: "Gelişmiş raporlar, kural tasarlayıcı ve otomasyon.",
    annualMonthlyPrice: 2500,
    icon: Workflow,
  },
];

export type PricedItem = {
  label: string;
  annualMonthlyPrice: number;
};

/** Ek kapasite seçenekleri. */
export const capacityOptions: PricedItem[] = [
  { label: "Ek 5 araç", annualMonthlyPrice: 800 },
  { label: "Ek 3 ofis kullanıcısı", annualMonthlyPrice: 1000 },
];

/** Başlangıç paketine eklenebilen, Profesyonel pakette dahil olan eklentiler. */
export const starterAddons: PricedItem[] = [
  { label: "Ticari eklentisi", annualMonthlyPrice: 2500 },
  { label: "Uyum eklentisi", annualMonthlyPrice: 2000 },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "Şoförlerim için kullanıcı açmam gerekir mi?",
    answer:
      "Hayır. Şoförler Seferhane’ye giriş yapmaz; fotoğraf ve bilgileri WhatsApp’tan iletir, ofis ekibiniz dosyaya işler. Müşteri portalı kullanıcıları tüm paketlerde ücretsizdir. Fiyatlandırma araç kapasitesi ve ofis kullanıcısı dilimi üzerinden yapılır.",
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
      "Evet. Başlangıç paketine Ticari ve Uyum eklentilerini, Profesyonel pakete Dış dünya ve Analitik & otomasyon eklentilerini ekleyebilir; ek araç ve ofis kullanıcısı kapasitesi alabilirsiniz. Eklenti ve kapasite ücretleri, yukarıda seçtiğiniz ödeme dönemine göre gösterilir; yıllık ödemede paketlerle aynı oranda avantajlıdır.",
  },
  {
    question: "Kurulum ve veri taşıma dahil mi?",
    answer:
      "Veri taşıma, şablon kurulumu ve eğitim gereksinimleri şirketinize göre değerlendirilir. Ürün planında tek seferlik kurulum ve veri taşıma bedeli ₺20.000–₺60.000 aralığında öngörülmüştür.",
  },
  {
    question: "Buradaki fiyatlar kesin mi?",
    answer:
      "Bu sayfa ürün planına dayalı bir tasarım önizlemesidir. Fiyatlar örnektir; satışa sunulmadan önce ticari koşullar, kapsam ve güncel ücretler doğrulanmalıdır. Tüm fiyatlar KDV hariç gösterilir.",
  },
];
