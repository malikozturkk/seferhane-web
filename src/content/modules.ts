import {
  Building2,
  ChartNoAxesCombined,
  ChartPie,
  ClipboardCheck,
  FolderOpen,
  LayoutDashboard,
  ListTodo,
  MessagesSquare,
  PanelsTopLeft,
  ReceiptText,
  Route,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Truck,
  UsersRound,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const moduleGroups = [
  "OPERASYON",
  "UYUM & BELGE",
  "KAYNAKLAR",
  "TİCARİ",
  "YÖNETİM",
  "SİSTEM",
] as const;

export type ModuleGroup = (typeof moduleGroups)[number];

export type ProductModule = {
  id: string;
  name: string;
  group: ModuleGroup;
  icon: LucideIcon;
  phase: "MVP" | "Faz 2" | "Faz 3";
  description: string;
};

export const productModules: ProductModule[] = [
  {
    id: "dashboard",
    name: "Genel bakış",
    group: "OPERASYON",
    icon: LayoutDashboard,
    phase: "MVP",
    description: "Operasyonunuzun nabzı, tek bir ekranda.",
  },
  {
    id: "planning",
    name: "Sefer planlama",
    group: "OPERASYON",
    icon: Route,
    phase: "MVP",
    description: "Doğru yük, doğru araç, doğru zamanda.",
  },
  {
    id: "operations",
    name: "Operasyon dosyaları",
    group: "OPERASYON",
    icon: FolderOpen,
    phase: "MVP",
    description: "Seferden evrak kapanışına, tüm operasyonlarınız.",
  },
  {
    id: "documents",
    name: "Belge & uyum",
    group: "UYUM & BELGE",
    icon: ShieldCheck,
    phase: "MVP",
    description: "Her belge yerinde, her sefer güvenle yolda.",
  },
  {
    id: "quality",
    name: "Kalite & denetim",
    group: "UYUM & BELGE",
    icon: ClipboardCheck,
    phase: "Faz 2",
    description: "Denetime her zaman hazır bir operasyon.",
  },
  {
    id: "fleet",
    name: "Filo & bakım",
    group: "KAYNAKLAR",
    icon: Truck,
    phase: "MVP",
    description: "Filonuzun sağlığı, kapasitesi ve tüm geçmişi.",
  },
  {
    id: "people",
    name: "Çalışanlar & İK",
    group: "KAYNAKLAR",
    icon: UsersRound,
    phase: "MVP",
    description:
      "Şoförleriniz ve ofis ekibiniz; belgeler, araç zimmeti ve özlük bilgileri bir arada.",
  },
  {
    id: "customers",
    name: "Müşteri & teklif",
    group: "TİCARİ",
    icon: Building2,
    phase: "Faz 2",
    description: "Müşteri ilişkilerinden onaylanan tekliflere.",
  },
  {
    id: "costs",
    name: "Maliyet & kârlılık",
    group: "TİCARİ",
    icon: ChartNoAxesCombined,
    phase: "MVP",
    description: "Her seferin maliyeti, her kararın karşılığı görünür.",
  },
  {
    id: "invoices",
    name: "Fatura & tahsilat",
    group: "TİCARİ",
    icon: ReceiptText,
    phase: "Faz 2",
    description: "Eksiksiz evraktan, eksiksiz fatura hazırlığına.",
  },
  {
    id: "ledger",
    name: "Cari hesaplar",
    group: "TİCARİ",
    icon: Wallet,
    phase: "MVP",
    description:
      "Kimin kime ne kadar borcu var, ne zaman tahsil edilecek — tek ekranda.",
  },
  {
    id: "tasks",
    name: "Görev & iş akışı",
    group: "YÖNETİM",
    icon: ListTodo,
    phase: "MVP",
    description: "Her işin bir sahibi, her adımın bir zamanı var.",
  },
  {
    id: "claims",
    name: "Hasar & şikâyet",
    group: "YÖNETİM",
    icon: ShieldAlert,
    phase: "MVP",
    description: "İlk bildirimden çözüme, tüm süreç kontrolünüzde.",
  },
  {
    id: "messages",
    name: "Duyurular",
    group: "YÖNETİM",
    icon: MessagesSquare,
    phase: "Faz 2",
    description: "Ekibinizin görmesi gerekenler; herkese bildirim olarak gider.",
  },
  {
    id: "reports",
    name: "Raporlar & analitik",
    group: "YÖNETİM",
    icon: ChartPie,
    phase: "MVP",
    description: "Verinizi, bir sonraki doğru karara dönüştürün.",
  },
  {
    id: "automation",
    name: "Otomasyon",
    group: "YÖNETİM",
    icon: Workflow,
    phase: "Faz 3",
    description: "Tekrarlayan işleri kurallara, zamanınızı operasyona bırakın.",
  },
  {
    id: "portal",
    name: "Müşteri portalı",
    group: "YÖNETİM",
    icon: PanelsTopLeft,
    phase: "Faz 2",
    description: "Müşterileriniz için şeffaf, güvenli bir çalışma alanı.",
  },
  {
    id: "settings",
    name: "Ayarlar & kullanıcılar",
    group: "SİSTEM",
    icon: Settings2,
    phase: "MVP",
    description: "Seferhane’yi şirketinizin çalışma şekline uyarlayın.",
  },
];
