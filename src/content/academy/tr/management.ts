import type { GuideCategory } from "../types";

export const management: GuideCategory = {
  id: "management",
  title: "Yönetim",
  description: "Görevler, hasar dosyaları, duyurular, raporlar ve otomasyon.",
  guides: [
    {
      slug: "tasks",
      title: "Görevler",
      description: "Yapılacak işi kişiye ve tarihe bağlayın; geciken iş kendini belli etsin.",
      purpose: "İşlerin mesajlaşmalarda kaybolmasını önler. Her işin bir sorumlusu, bir son tarihi ve bir sonucu olur.",
      when: ["Birinden bir iş istediğinizde", "Bir işin ne durumda olduğunu merak ettiğinizde", "Otomatik açılan evrak ve belge görevlerini takip ederken"],
      who: "Operasyon, Planlama, Filo, Kalite, İK, Müdür ve Şirket yöneticisi",
      place: "Yönetim › Görev & iş akışı",
      sections: [
        {
          id: "olusturun",
          title: "Görev oluşturun",
          blocks: [
            { steps: ["**Görev oluştur**’a basın.", "**Görev başlığı**nı yapılacak iş gibi yazın (ör. “34 AKD 103 kış lastiği kontrolü”).", "**Sorumlu** ve **Son tarih** seçin.", "**İlişkili kayıt**a sefer numarası ya da plaka yazın; sefer numarası yazarsanız görevden sefere geçilir.", "Birkaç adımı varsa **Kontrol listesi**ne her satıra bir madde gelecek şekilde yazın.", "**Görevi oluştur**’a basın. Sorumlusuna bildirim gider."] },
            { shot: "task-add", alt: "Görev oluştur penceresi: başlık, sorumlu, son tarih, öncelik, ilişkili kayıt ve kontrol listesi" },
          ],
        },
        {
          id: "takip",
          title: "Takip edin ve tamamlayın",
          blocks: [
            { shot: "tasks", alt: "Görev listesi: açık, bugün bitecek ve geciken görev sayıları; görev, sorumlu, öncelik, son tarih ve durum" },
            { p: "Kendi işleriniz **Bana atananlar** sekmesindedir. Görevi açıp kontrol listesini işaretleyin, bitince **Tamamlandı**’ya basın." },
            { shot: "task-detail", alt: "Görev ayrıntısı: sorumlu, ilişkili sefer, kontrol listesi ve Tamamlandı düğmesi" },
            { info: "Görev onaylama yetkiniz yoksa düğmede **Onaya gönder** yazar. Yöneticiniz **Onay bekleyenler** sekmesinden onaylayınca görev tamamlanır." },
          ],
        },
        {
          id: "otomatik",
          title: "“Otomatik görev” nedir?",
          blocks: [
            { p: "Süresi yaklaşan belge ya da eksik teslimat kanıtı gibi durumlarda panel kendisi görev açar. Gereken yapıldığında (belge yüklendiğinde) görev kendiliğinden tamamlanır; elle kapatmanız gerekmez. Bkz. [Otomasyon](automation)." },
          ],
        },
      ],
      related: ["automation", "claims", "dashboard"],
      keywords: "görev iş takip yapılacak sorumlu kontrol listesi onay",
    },
    {
      slug: "claims",
      title: "Hasar ve şikâyet",
      description: "Hasar, gecikme ve müşteri şikâyetlerini dosya açıp sonuçlanana kadar izleyin.",
      purpose: "Sorunun ne olduğunu, kimin ilgilendiğini, ne kadar tuttuğunu ve nasıl sonuçlandığını kayıt altına alır.",
      when: ["Yükte ya da araçta hasar oluştuğunda", "Müşteri şikâyet ilettiğinde", "Sigorta dosyası açarken belge toplarken"],
      who: "Operasyon, Müdür ve Şirket yöneticisi; Kalite ve Filo görür",
      place: "Yönetim › Hasar & şikâyet",
      sections: [
        {
          id: "dosya-acin",
          title: "Dosya açın",
          blocks: [
            { steps: ["**Dosya aç**’a basın. Sefer dosyasındaki **Hasar kayıtları** sekmesinden de açabilirsiniz.", "**Dosya başlığı** ve **Tür** girin: yük hasarı, araç hasarı, müşteri şikâyeti ya da gecikme.", "**İlişkili kayıt**a sefer numarasını yazın, **Sorumlu** seçin.", "Biliyorsanız tahmini tutarı ve sigorta dosya numarasını ekleyin.", "Fotoğraf, tutanak ve taşıma belgesini yükleyin (en fazla 10 dosya).", "**Dosyayı aç**’a basın."] },
            { shot: "claim-add", alt: "Hasar dosyası açma penceresi: başlık, tür, ilişkili sefer, sorumlu, tahmini tutar ve dosya alanı" },
            { tip: "Müşterilerinizin portaldan gönderdiği şikâyetler burada kendiliğinden dosya olarak açılır." },
          ],
        },
        {
          id: "ilk-yanit",
          title: "24 saat içinde ilk yanıtı verin",
          blocks: [
            { shot: "claims", alt: "Açık dosyalar: ilk yanıt için kalan süre, durum ve tutar" },
            { p: "**İlk yanıt** sütunu geri sayar. Dosyayı açıp **İncelemeye al**’a bastığınızda ilk yanıt verilmiş sayılır ve süre durur." },
          ],
        },
        {
          id: "sonuclandirin",
          title: "Dosyayı sonuçlandırın",
          blocks: [
            { steps: ["Dosyayı açıp **Sonuçlandır**’a basın.", "Nasıl sonuçlandığını seçin: ödeme yapıldı, sigortadan karşılandı, ödemesiz çözüldü, reddedildi ya da hatalı kayıt.", "Ödeme olduysa tutarı, ardından kısa bir açıklama yazın."] },
            { shot: "claim-detail", alt: "İncelemedeki hasar dosyası: ayrıntılar, işlem geçmişi ve Sonuçlandır düğmesi" },
          ],
        },
        {
          id: "analiz",
          title: "Tekrar eden sorunu görün",
          blocks: [
            { p: "**Hasar analizi** sekmesi dosyaların türlere dağılımını gösterir. Aynı tür sürekli tekrar ediyorsa [uygunsuzluk kaydı](quality) açıp kalıcı önlem alın." },
            { shot: "claims-analysis", alt: "Hasar türüne göre dağılım grafiği" },
          ],
        },
      ],
      related: ["quality", "driver-performance", "customer-portal"],
      keywords: "hasar şikâyet sigorta tutanak gecikme sla",
    },
    {
      slug: "announcements",
      title: "Duyurular",
      description: "Bütün ekibe tek seferde haber verin.",
      purpose: "Toplantı, tatil, kural değişikliği gibi herkesi ilgilendiren bilgileri panelde yayınlar ve bildirim olarak gönderir.",
      when: ["Ekibin tamamını ilgilendiren bir haber olduğunda", "Çalışma saati ya da kural değiştiğinde"],
      who: "Operasyon, Müdür ve Şirket yöneticisi",
      place: "Yönetim › Duyurular",
      plan: "external",
      sections: [
        {
          id: "yayinlayin",
          title: "Duyuru yayınlayın",
          blocks: [
            { steps: ["**Duyuru yaz**’a basın.", "Metni kısa ve net yazın; tarih ve saat varsa belirtin.", "**Duyuruyu yayınla**’ya basın."] },
            { shot: "announcement-add", alt: "Duyuru yaz penceresi: duyuru metni ve Duyuruyu yayınla düğmesi" },
            { shot: "announcements", alt: "Yayınlanmış duyurular listesi" },
            { warning: "Yayınlanan duyuru değiştirilemez. Yayınlamadan önce metni bir kez daha okuyun." },
            { info: "Şoförler kullanıcı olmadığı için duyuruları görmez; onlara haberi WhatsApp’tan iletin." },
          ],
        },
      ],
      related: ["notifications", "tasks"],
      keywords: "duyuru mesaj haber ekip toplantı",
    },
    {
      slug: "reports",
      title: "Raporlar",
      description: "Hazır raporları açın, indirin, yazdırın ya da her hafta e-postayla gönderin.",
      purpose: "Panele girilen kayıtlardan hazır rapor üretir. Excel’de toplama yapmanız gerekmez.",
      when: ["Haftalık ve aylık toplantılarda", "Müşteriye hizmet performansı sunarken", "Yöneticiye düzenli bilgi gönderirken"],
      who: "Operasyon, Satış, Finans, Müdür ve Şirket yöneticisi",
      place: "Yönetim › Raporlar & analitik",
      sections: [
        {
          id: "hazir-raporlar",
          title: "Hangi rapor neyi gösterir?",
          blocks: [
            { shot: "reports", alt: "Rapor kütüphanesi: altı hazır rapor ve Raporu aç düğmeleri" },
            {
              table: {
                head: ["Rapor", "Yanıtladığı soru"],
                rows: [
                  ["Operasyon performansı", "Kaç sefer yaptık, kaçı zamanında teslim edildi, evrak tam mı?"],
                  ["Belge & uyum raporu", "Hangi belgeler eksik, hangilerinin süresi 30, 60 ve 90 günde doluyor?"],
                  ["Sefer kâr özeti", "Seferlerin geliri, gideri ve kârı ne kadar?"],
                  ["Görev & ekip performansı", "Görevlerin kaçı tamamlandı, kaçı gecikti?"],
                  ["Müşteri hizmet raporu", "Her müşteriye nasıl hizmet verdik?"],
                  ["Gelişmiş kârlılık analizi", "Hangi müşteri, hat, araç ve şoför ne kadar kazandırdı?"],
                ],
              },
            },
          ],
        },
        {
          id: "acin",
          title: "Raporu açın ve paylaşın",
          blocks: [
            { steps: ["Raporun kartında **Raporu aç**’a basın; son 30 günle açılır.", "**Tarih aralığı**nı değiştirin (en fazla iki yıl).", "**Excel uyumlu indir** ile dosyayı alın ya da **Yazdır**’a basın.", "Aynı tarihlerle yeniden bakacaksanız **Raporu kaydet** deyin; **Kayıtlı raporlar** sekmesinde durur."] },
            { shot: "report-open", alt: "Sefer kâr özeti raporu: tarih aralığı, toplamlar, grafik ve sefer tablosu" },
            { p: "**Gelişmiş kârlılık analizi**nde müşteri, hat, araç ve şoför ayrı sekmelerdedir; her biri kendi toplamıyla listelenir." },
            { shot: "report-profit", alt: "Gelişmiş kârlılık analizi: Müşteri, Hat, Araç ve Şoför sekmeleri; sefer, gelir, gider, kâr ve marj" },
          ],
        },
        {
          id: "belge-raporu",
          title: "Belge raporu ileriye bakar",
          blocks: [
            { p: "**Belge & uyum raporu** geçmişi değil, yaklaşanı gösterir: önümüzdeki 30 günle açılır, **60 gün** ve **90 gün** düğmeleriyle uzatırsınız. Süresi dolmuş belgeler, eksik zorunlu belgeler ve evrakı eksik seferler de aynı listededir; muayene ve sigorta randevularını toplu planlarken kullanın." },
            { shot: "report-docs", alt: "Belge & uyum raporu: 30, 60 ve 90 gün seçimi, süresi dolmuş ve dolacak belgeler, eksik belgeler" },
          ],
        },
        {
          id: "zamanlayin",
          title: "Her hafta e-postayla gönderin",
          blocks: [
            { steps: ["Rapor kartındaki takvim simgesine basın.", "Raporu alacak kişileri işaretleyin.", "**Zamanla**’ya basın. Her pazartesi 08.00’de önceki haftanın raporu gider; belge raporu ise önümüzdeki 30 günü gönderir."] },
            { info: "Raporu kaydetme ve zamanlama Finans, Müdür ve Şirket yöneticisi rollerinde açıktır; Operasyon ve Satış raporu görür ve indirir." },
            { shot: "report-schedule", alt: "Her hafta e-postayla gönder penceresi: alıcı listesi ve Zamanla düğmesi" },
          ],
        },
      ],
      related: ["trip-profitability", "driver-performance", "dashboard"],
      keywords: "rapor excel yazdır analiz haftalık e-posta zamanlanmış 30 60 90 gün belge bitiş",
    },
    {
      slug: "automation",
      title: "Otomasyon",
      description: "“Şu olunca bunu yap” kurallarıyla takip işlerini panele bırakın.",
      purpose: "Unutulması kolay takipleri sizin yerinize yapar: süresi yaklaşan belge için görev açar, bakımı gelen aracı haber verir, geciken işi yöneticiye bildirir.",
      when: ["Aynı hatırlatmayı sürekli elle yapıyorsanız", "Hazır hatırlatma sürelerini değiştirmek istediğinizde", "Bir görevin neden kendiliğinden açıldığını merak ettiğinizde"],
      who: "Müdür ve Şirket yöneticisi",
      place: "Yönetim › Otomasyon",
      plan: "analytics",
      sections: [
        {
          id: "hazir-kurallar",
          title: "Hazır kurallar",
          blocks: [
            { shot: "automation", alt: "Otomasyon sayfası: açık kurallar, hazır kural etiketleri ve son çalışma zamanı" },
            { p: "Seferhane yedi hazır kuralla gelir. Bu kurallar **bütün paketlerde** çalışır; değiştirmek ve yeni kural eklemek için Otomasyon modülü gerekir." },
            { list: ["Belgenin bitmesine 30 gün kala ekibe bildirilir.", "15 gün kala sorumlusuna görev açılır.", "7 gün kala yöneticiye bildirilir.", "Sefer teslim edilip POD eksik kalınca görev açılır.", "Bir görev 24 saat gecikince yöneticiye bildirilir.", "Aracın bakım tarihine 15 gün kala ekibe bildirilir.", "Aracın bakımına 1.000 km kala ekibe bildirilir."] },
          ],
        },
        {
          id: "kural-ekleyin",
          title: "Kendi kuralınızı ekleyin",
          blocks: [
            { steps: ["**Kural ekle**’ye basın.", "**Ne olunca?** sorusunda durumu seçin (ör. bir aracın bakım tarihi yaklaşırken).", "Kaç gün, saat ya da kilometre kala çalışacağını yazın.", "**Ne yapılsın?** sorusunda görev açmayı, yöneticiye ya da ekibe bildirmeyi seçin.", "**Kuralınız** kutusundaki cümleyi okuyun; istediğiniz buysa **Kuralı ekle**’ye basın."] },
            { shot: "automation-add", alt: "Kural ekle penceresi: ne olunca, kaç gün kala, ne yapılsın ve kuralın cümlesi" },
          ],
        },
        {
          id: "calisma",
          title: "Kurallar ne zaman çalışır?",
          blocks: [
            { p: "Kurallar her gece kendiliğinden çalışır. Beklemek istemezseniz **Şimdi çalıştır**’a basın. **Çalıştırma geçmişi** sekmesinde hangi kuralın kaç kayıt bulduğunu görürsünüz." },
            { shot: "automation-history", alt: "Çalıştırma geçmişi: kurallar, bulunan kayıt ve açılan görev sayıları" },
            { info: "Bir kuralı geçici olarak durdurmak için anahtarını kapatın; silmeniz gerekmez. Aynı kayıt için aynı görev ikinci kez açılmaz." },
          ],
        },
      ],
      related: ["tasks", "expiring-documents", "maintenance"],
      keywords: "kural otomatik hatırlatma görev aç bildirim tetikleyici",
    },
  ],
};
