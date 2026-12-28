import type { GuideCategory } from "../types";

export const compliance: GuideCategory = {
  id: "compliance",
  title: "Belge & uyum",
  description: "Süre takibi, onay, geçiş belgesi kotaları ve kalite kayıtları.",
  guides: [
    {
      slug: "document-compliance",
      title: "Belgeleri izleme, yenileme ve onaylama",
      description: "Araç, şoför ve şirket belgelerini tek listeden izleyin; yenisini yükleyip onaylayın.",
      purpose: "Bütün belgelerin geçerlilik durumunu tek listede gösterir. Yenilenen belgenin eski sürümü de arşivde durur.",
      when: ["Bir belgenin süresi dolduğunda ya da yaklaştığında", "Ekipten biri onay bekleyen belge yüklediğinde", "Denetimde belge göstermeniz istendiğinde"],
      who: "Filo, Kalite, Müdür ve Şirket yöneticisi onaylar; Operasyon ve İK yükler",
      place: "Uyum & belge › Belge & uyum",
      sections: [
        {
          id: "liste",
          title: "Listeyi okuyun",
          blocks: [
            { shot: "documents", alt: "Tüm belgeler listesi: süresi dolan muayene, yaklaşan kasko ve sigorta belgeleri" },
            { p: "En acil belge en üsttedir. Üstteki dört kutu eksik, süresi dolan, süresi yaklaşan ve onay bekleyen belge sayısını verir; **Arşiv** sekmesinde eski sürümler durur." },
          ],
        },
        {
          id: "yenileyin",
          title: "Belgeyi yenileyin",
          blocks: [
            { steps: ["Belgenin satırına basın.", "**Yenile** düğmesine basın.", "Yeni **Bitiş tarihi**ni girip yeni dosyayı seçin.", "Kaydedin. Belge yeni bir sürüm numarası alır (v2, v3…)."] },
            { info: "Yeni sürüm onaylanana kadar eskisi geçerli kalır. Onaylandığında eskisi kendiliğinden arşive geçer; elle silmeniz gerekmez." },
            { tip: "Çok sayıda belgenin tarihi birlikte değiştiyse (ör. filo sigortası) tek tek açmayın; bitiş tarihlerini [Excel’den aktarın](upload-documents#excelden)." },
          ],
        },
        {
          id: "onaylayin",
          title: "Onay bekleyenleri onaylayın",
          blocks: [
            { shot: "documents-approval", alt: "Onay bekleyenler sekmesi: onay bekleyen muayene belgesi ve psikoteknik raporu" },
            { steps: ["**Onay bekleyenler** sekmesini açın.", "Belgeye basın, **Dosyayı indir** ile içeriğini kontrol edin.", "Bitiş tarihi ve dosya doğruysa **Onayla**’ya basın.", "Dosya yanlışsa **Dosyayı değiştir**, bilgi yanlışsa **Düzenle** ile düzeltin."] },
            { shot: "document-detail", alt: "Onay bekleyen muayene belgesi: dosya, sürüm, işlem geçmişi ve Onayla düğmesi" },
            { warning: "Onaylanmamış belge geçerli sayılmaz. Muayenesi yeni yapılmış ama belgesi onaylanmamış araç, eskisinin süresi dolduysa sefere atanamaz." },
          ],
        },
        {
          id: "bilgi-duzeltme",
          title: "Artık gerekmeyen belge",
          blocks: [
            { p: "Belgenin penceresindeki **Arşivle** onu listeden kaldırır. Belge silinmez; **Arşiv** sekmesinden her zaman açabilirsiniz." },
          ],
        },
      ],
      related: ["expiring-documents", "upload-documents", "vehicle-check"],
      keywords: "belge yenile onayla sürüm arşiv muayene sigorta kasko geçerlilik",
    },
    {
      slug: "expiring-documents",
      title: "Eksik ve süresi yaklaşan belgeler",
      description: "Sorun çıkmadan önce hangi belgeyle ilgilenmeniz gerektiğini görün.",
      purpose: "Süresi 30 gün içinde dolacak belgeleri ve hiç yüklenmemiş zorunlu belgeleri ayrı ayrı listeler.",
      when: ["Haftada bir belge kontrolü yaparken", "Muayene ve sigorta randevularını planlarken", "Araç planlamada uyarı verdiğinde"],
      who: "Filo, Kalite, İK, Müdür ve Şirket yöneticisi",
      place: "Belge & uyum › Eksik belgeler ve Süresi yaklaşanlar",
      sections: [
        {
          id: "suresi-yaklasanlar",
          title: "Süresi yaklaşanlar",
          blocks: [
            { shot: "documents-expiring", alt: "Süresi yaklaşan belgeler: kalan gün sayısıyla kasko, muayene ve trafik sigortası" },
            { p: "Liste, süresi dolmuş ve önümüzdeki 30 gün içinde dolacak belgeleri kalan gün sayısıyla gösterir. Yenisi yüklenmiş ama onaylanmamışsa satırda **Yenisi onay bekliyor** yazar." },
          ],
        },
        {
          id: "eksikler",
          title: "Eksik belgeler",
          blocks: [
            { p: "[Zorunlu belgeler](required-documents) listesinde olup araçta, dorsede ya da şoförde hiç bulunmayan belgeler burada çıkar. Satırdaki **Yükle** düğmesi, belge adı ve sahibi doldurulmuş pencereyi açar." },
            { shot: "documents-missing", alt: "Eksik belgeler: muayenesi girilmemiş dorse ve SRC belgesi eksik şoför" },
          ],
        },
        {
          id: "hatirlatmalar",
          title: "Panel sizi ne zaman uyarır?",
          blocks: [
            { list: ["Bitişe 30 ve 7 gün kala bildirim gider.", "Bitişe 15 gün kala belgenin sorumlusuna yenileme görevi açılır.", "Yeni belge yüklendiğinde görev kendiliğinden tamamlanır."] },
            { p: "Bu zamanları değiştirebilir ya da yeni kural ekleyebilirsiniz. Bkz. [Otomasyon](automation). Önümüzdeki 60 ya da 90 günü topluca görmek için [Belge & uyum raporu](reports#belge-raporu)’nu açın." },
          ],
        },
      ],
      related: ["document-compliance", "required-documents", "automation"],
      keywords: "süresi dolan yaklaşan eksik evrak hatırlatma muayene randevu",
    },
    {
      slug: "permit-quotas",
      title: "Geçiş belgesi kotaları",
      description: "UBAK, transit ve ikili geçiş belgelerinin yıllık kullanımını izleyin.",
      purpose: "Ülke bazında kaç geçiş belgeniz olduğunu ve kaçını kullandığınızı gösterir; belge bitmeden uyarır.",
      when: ["Yıl başında yeni kota geldiğinde", "Uluslararası sefer planlarken", "Geçiş belgesi kullandığınızda"],
      who: "Filo, Kalite, Müdür ve Şirket yöneticisi",
      place: "Belge & uyum › Geçiş belgesi kotaları",
      plan: "compliance",
      sections: [
        {
          id: "ekleyin",
          title: "Kota ekleyin",
          blocks: [
            { steps: ["**Geçiş belgesi kotaları** sekmesinde **Kota ekle**’ye basın.", "**Ülke**, **Ülke kodu** ve **Belge türü** yazın.", "**Yıl**, **Yıllık kota** ve bugüne kadar **Kullanılan** adedi girin.", "**Sorumlu** seçip **Kotayı ekle**’ye basın."] },
            { shot: "quota-add", alt: "Kota ekle penceresi: ülke, belge türü, yıl, yıllık kota ve kullanılan adet" },
          ],
        },
        {
          id: "guncelleyin",
          title: "Kullanımı güncelleyin",
          blocks: [
            { shot: "quotas", alt: "Geçiş belgesi kotaları: Almanya UBAK kotasında eşik aşıldı uyarısı" },
            { p: "Belge kullandıkça satıra basıp **Kullanılan** adedi artırın. Kullanım yıllık kotanın yüzde 85’ine ulaşınca durum **Eşik aşıldı** olur ve ekibe bildirim gider." },
            { info: "Kullanım sayısını siz girersiniz; sefer açmak kotadan kendiliğinden düşmez." },
          ],
        },
      ],
      related: ["international-trips", "document-compliance"],
      keywords: "ubak transit ikili geçiş belgesi kota dozvola",
    },
    {
      slug: "quality",
      title: "Kalite ve denetim",
      description: "Denetim, uygunsuzluk, eğitim ve prosedürlerinizi tek yerde yönetin.",
      purpose: "Kalite belgesi olan ya da almaya hazırlanan şirketlerin denetçiye göstereceği kayıtları düzenli tutar.",
      when: ["İç denetim planlarken", "Bir hata tekrar etmesin diye önlem alırken", "Şoför eğitimlerini kaydederken", "Kalite denetimine hazırlanırken"],
      who: "Kalite, Müdür ve Şirket yöneticisi",
      place: "Uyum & belge › Kalite & denetim",
      plan: "compliance",
      sections: [
        {
          id: "denetimler",
          title: "Denetimler",
          blocks: [
            { steps: ["**Denetim oluştur**’a basın; ad, referans (depo, araç…), sorumlu ve tarih girin.", "Denetim günü kaydı açın, kontrol listesindeki maddeleri işaretleyin.", "Bitince **Denetimi tamamla**’ya basın."] },
            { shot: "quality", alt: "Kalite ve denetim sayfası: denetim listesi, açık uygunsuzluk ve eğitim oranları" },
            { shot: "quality-audit", alt: "Denetim kaydı: kontrol listesi, işlem geçmişi ve Denetimi tamamla düğmesi" },
          ],
        },
        {
          id: "uygunsuzluk",
          title: "Uygunsuzluk ve DÖF",
          blocks: [
            { p: "Bir şey olması gerektiği gibi yapılmadığında uygunsuzluk açılır; tekrarlanmaması için alınan önlem DÖF’tür." },
            { steps: ["**Uygunsuzluk & DÖF** sekmesinde **Uygunsuzluk kaydı**’na basın; ne olduğunu, sorumluyu ve hedef tarihi yazın.", "Sebebi bulunca kaydı açıp **Kök neden** alanını doldurun.", "**Yapılan işlem** alanına aldığınız önlemi yazın.", "**DÖF’ü kapat**’a basın."] },
            { shot: "quality-nonconformity", alt: "Uygunsuzluk ve DÖF sekmesi: incelemede olan ve tamamlanan kayıtlar" },
            { shot: "quality-capa", alt: "Uygunsuzluk kaydı: kök neden, yapılan işlem ve DÖF’ü kapat düğmesi" },
            { info: "Kök neden ve yapılan işlem yazılmadan kayıt kapanmaz; denetçilerin baktığı bilgi tam olarak budur." },
          ],
        },
        {
          id: "egitimler",
          title: "Eğitimler",
          blocks: [
            { p: "**Eğitimler** sekmesinde **Eğitim planla**’ya basın, katılımcıları seçin; **Tüm şoförler** düğmesi bütün şoförleri tek seferde ekler. Eğitim yapılınca **Eğitim tamamlandı** deyin; kayıt her katılımcının [çalışan kartında](setup-employees) da görünür." },
            { shot: "quality-training", alt: "Eğitimler sekmesi: planlanan ADR eğitimi ve tamamlanan yük emniyeti eğitimi" },
          ],
        },
        {
          id: "sop",
          title: "SOP kütüphanesi",
          blocks: [
            { p: "Yazılı çalışma talimatlarınızı (prosedürlerinizi) departman ve yayın tarihiyle saklar. **Prosedür ekle** ile dosyasını yükleyin; hazır olunca **Yayınla**’ya basın." },
            { shot: "quality-sop", alt: "SOP kütüphanesi: yayınlanmış ve hazırlanan prosedürler" },
          ],
        },
      ],
      related: ["claims", "setup-employees", "tasks"],
      keywords: "denetim döf uygunsuzluk eğitim sop prosedür iso kalite kök neden",
    },
  ],
};
