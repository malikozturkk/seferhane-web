const weeklyGrowth = "↗ Geçen haftaya göre artış";

export const preview = {
  heading: "OPERASYON MERKEZİNİZ",
  date: "3 Kasım 2026",
  workspace: "Çalışma alanı",
  nav: {
    dashboard: "Genel bakış",
    planning: "Sefer planlama",
    operations: "Operasyon dosyaları",
    documents: "Belge & uyum",
    fleet: "Filo & bakım",
    costs: "Maliyet & kârlılık",
  },
  variants: {
    dashboard: {
      title: "Günaydın, Muhammet.",
      subtitle: "Yeni bir gün. Yolunda giden operasyonlar.",
      metrics: [
        { label: "Bugünkü seferler", value: "5", note: weeklyGrowth },
        { label: "Sahadaki araçlar", value: "2", note: weeklyGrowth },
        { label: "Haftalık brüt kâr", value: "₺76.600", note: weeklyGrowth },
      ],
    },
    documents: {
      title: "Her belge, yerinde.",
      subtitle: "Süreler sizi takip eder. Uyarılar, süre dolmadan gelir.",
      metrics: [
        { label: "Toplam belge", value: "58", note: "Tümü süre takibinde" },
        { label: "Uyum oranı", value: "%93", note: "↗ Geçen aya göre artış" },
        { label: "Süresi yaklaşan", value: "2", note: "Yenileme görevi açıldı" },
      ],
    },
    profit: {
      title: "Her kuruş, görünür.",
      subtitle: "Yeni bir gün. Yolunda giden operasyonlar.",
      metrics: [
        { label: "Toplam gelir", value: "₺311.500", note: weeklyGrowth },
        { label: "Toplam gider", value: "₺234.900", note: weeklyGrowth },
        { label: "Brüt kâr", value: "₺76.600", note: weeklyGrowth },
      ],
    },
  },
  documents: {
    insurance: { name: "Trafik sigortası", status: "5 gün kaldı" },
    license: { name: "SRC 4 belgesi", status: "15 gün kaldı" },
    contract: { name: "Taşıma sözleşmesi", status: "Geçerli" },
  },
  chart: {
    title: "Gelir & gider görünümü",
    period: "Bu hafta",
    alt: "Örnek haftalık gelir eğilimi",
    days: ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"],
  },
  trips: {
    title: "Güncel seferler",
    all: "Tümünü gör",
    statuses: { onRoad: "Yolda", loading: "Yüklemede", planned: "Planlandı" },
  },
  cities: {
    istanbul: "İstanbul",
    ankara: "Ankara",
    kocaeli: "Kocaeli",
    izmir: "İzmir",
    bursa: "Bursa",
    gaziantep: "Gaziantep",
  },
};
