import {
  FileText,
  LayoutDashboard,
  Route,
  ShieldCheck,
  TrendingUp,
  Truck,
  type LucideIcon,
} from "lucide-react";

export type PreviewVariant = "dashboard" | "documents" | "profit";

export type PreviewMetric = {
  label: string;
  value: string;
  note: string;
};

export type PreviewDocumentStatus = "warning" | "valid";

export type PreviewDocument = {
  name: string;
  owner: string;
  status: string;
  tone: PreviewDocumentStatus;
};

type VariantContent = {
  navIndex: number;
  title: string;
  subtitle: string;
  metrics: PreviewMetric[];
};

export const previewNav: { icon: LucideIcon; label: string }[] = [
  { icon: LayoutDashboard, label: "Genel bakış" },
  { icon: Route, label: "Sefer planlama" },
  { icon: FileText, label: "Operasyon dosyaları" },
  { icon: ShieldCheck, label: "Belge & uyum" },
  { icon: Truck, label: "Filo & bakım" },
  { icon: TrendingUp, label: "Maliyet & kârlılık" },
];

const weeklyGrowth = "↗ Geçen haftaya göre artış";

export const previewVariants: Record<PreviewVariant, VariantContent> = {
  dashboard: {
    navIndex: 0,
    title: "Günaydın, Muhammet.",
    subtitle: "Yeni bir gün. Yolunda giden operasyonlar.",
    metrics: [
      { label: "Bugünkü seferler", value: "5", note: weeklyGrowth },
      { label: "Sahadaki araçlar", value: "2", note: weeklyGrowth },
      { label: "Haftalık brüt kâr", value: "₺76.600", note: weeklyGrowth },
    ],
  },
  documents: {
    navIndex: 3,
    title: "Her belge, yerinde.",
    subtitle: "Süreler sizi takip eder. Uyarılar, süre dolmadan gelir.",
    metrics: [
      { label: "Toplam belge", value: "58", note: "Tümü süre takibinde" },
      { label: "Uyum oranı", value: "%93", note: "↗ Geçen aya göre artış" },
      { label: "Süresi yaklaşan", value: "2", note: "Yenileme görevi açıldı" },
    ],
  },
  profit: {
    navIndex: 5,
    title: "Her kuruş, görünür.",
    subtitle: "Yeni bir gün. Yolunda giden operasyonlar.",
    metrics: [
      { label: "Toplam gelir", value: "₺311.500", note: weeklyGrowth },
      { label: "Toplam gider", value: "₺234.900", note: weeklyGrowth },
      { label: "Brüt kâr", value: "₺76.600", note: weeklyGrowth },
    ],
  },
};

export const previewDocuments: PreviewDocument[] = [
  { name: "Trafik sigortası", owner: "34 HZN 614", status: "5 gün kaldı", tone: "warning" },
  { name: "SRC 4 belgesi", owner: "Galip Erdoğan", status: "15 gün kaldı", tone: "warning" },
  { name: "Taşıma sözleşmesi", owner: "Anadolu Beyaz Eşya A.Ş.", status: "Geçerli", tone: "valid" },
];

export type PreviewTrip = {
  number: string;
  customer: string;
  from: string;
  to: string;
  status: "Yolda" | "Yüklemede" | "Planlandı";
};

export const previewTrips: PreviewTrip[] = [
  { number: "0842", customer: "Anadolu Beyaz Eşya A.Ş.", from: "İstanbul", to: "Ankara", status: "Yolda" },
  { number: "0841", customer: "Ege Kimya San.", from: "Kocaeli", to: "İzmir", status: "Yüklemede" },
  { number: "0840", customer: "Marmara Cam San.", from: "Bursa", to: "Gaziantep", status: "Planlandı" },
];

export const chartDays = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
