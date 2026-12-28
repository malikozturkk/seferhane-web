import type { GuideCategory } from "../types";

export const account: GuideCategory = {
  id: "account",
  title: "Hesap & destek",
  description: "Paket, aktivite kayıtları, veri indirme ve sık sorulanlar.",
  guides: [
    {
      slug: "subscription",
      title: "Paket, kullanım ve ödeme",
      description: "Paketinizi, kalan hakkınızı ve abonelik faturalarınızı görün.",
      purpose: "Hangi modüllerin açık olduğunu, kaç araç ve kullanıcı hakkınız kaldığını ve ödeme durumunuzu gösterir.",
      when: ["Yeni araç ya da kullanıcı eklemeden önce", "Abonelik faturanızı ararken", "Bir modül kilitli göründüğünde"],
      who: "Şirket yöneticisi",
      place: "Ayarlar & kullanıcılar › Paket & kullanım",
      sections: [
        {
          id: "kullanim",
          title: "Kullanımınızı görün",
          blocks: [
            { shot: "usage", alt: "Kullanımınız kartı: depolama, ofis kullanıcıları, araçlar, şoför kayıtları ve portal kullanıcıları" },
            { p: "Sınıra ulaştığınızda yeni araç ya da kullanıcı eklenmez, panel nedenini yazar. Artık kullanmadığınız aracı [filodan çıkararak](offboarding) ya da kullanıcıyı pasifleştirerek yer açabilirsiniz. Şoför ve portal kullanıcısı sayısı sınırsızdır; dorseler araç sayısına dahil değildir." },
          ],
        },
        {
          id: "paketler",
          title: "Hangi pakette ne var?",
          blocks: [
            {
              table: {
                head: ["", "Başlangıç", "Profesyonel", "Kurumsal"],
                rows: [
                  ["Araç", "10", "50", "Sınırsız"],
                  ["Ofis kullanıcısı", "2", "10", "Sınırsız"],
                  ["Depolama", "20 GB", "200 GB", "1 TB"],
                  ["Sefer, belge, filo, çalışan, cari, görev, rapor", "Var", "Var", "Var"],
                  ["Teklif, tarife, kârlılık, fatura & tahsilat", "Eklenebilir", "Var", "Var"],
                  ["Kalite, kotalar, izin, avans, performans", "Eklenebilir", "Var", "Var"],
                  ["Müşteri portalı, duyurular", "—", "Eklenebilir", "Var"],
                  ["Otomasyon", "—", "Eklenebilir", "Var"],
                ],
              },
            },
            { p: "Paket değişikliği için **info@seferhane.com** adresine yazın. Geçişte verileriniz olduğu gibi kalır." },
          ],
        },
        {
          id: "odeme",
          title: "Ödeme ve gecikme",
          blocks: [
            { p: "Abonelik faturanız kesildiğinde bildirim alırsınız; fatura ve banka bilgileri bu sekmede durur. Ödeme havale ya da EFT ile yapılır." },
            { steps: ["Ödeme gecikirse panelin üstünde bir uyarı çıkar; her şey çalışmaya devam eder.", "Ek süre dolarsa panel **salt okunur** olur: kayıtları görür, yenisini ekleyemezsiniz.", "Ödeme yine yapılmazsa panel kilitlenir; yalnızca abonelik bilgileri görünür.", "Ödeme kaydedildiğinde panel kaldığı yerden açılır."] },
            { info: "Verileriniz hiçbir aşamada silinmez. Ek sürenin son günü bu sekmede tarih olarak yazar." },
          ],
        },
      ],
      related: ["data-export", "setup-users", "faq"],
      keywords: "paket abonelik ödeme fatura limit kota plan yükseltme salt okunur kilit",
    },
    {
      slug: "activity-log",
      title: "Aktivite kayıtları",
      description: "Kim, neyi, ne zaman değiştirdi?",
      purpose: "Paneldeki her değişikliği kişi ve zamanıyla saklar. Anlaşmazlıkta ya da hatada kaynağı bulmanızı sağlar.",
      when: ["Bir kaydın kim tarafından değiştirildiğini ararken", "Beklenmedik bir değişiklik fark ettiğinizde", "Denetim için kayıt sunarken"],
      who: "Müdür ve Şirket yöneticisi",
      place: "Ayarlar & kullanıcılar › Aktivite kayıtları",
      sections: [
        {
          id: "arayin",
          title: "Değişikliği bulun",
          blocks: [
            { steps: ["Aramaya kullanıcı adı, sefer numarası, plaka ya da işlem yazın.", "Gerekirse **Filtrele** ile kişi veya tarihe göre daraltın.", "Kayıtları indirmek için kartın köşesindeki **… kaydı dışa aktar** düğmesine basın; süzdüğünüz kayıtların tamamı iner, sayısı düğmede yazar."] },
            { shot: "activity-log", alt: "Aktivite kayıtları: zaman, kullanıcı, kayıt ve yapılan işlem" },
            { tip: "Tek bir kaydın geçmişine bakacaksanız buraya gelmenize gerek yok: sefer, araç, müşteri ve fatura pencerelerinin altında kendi **İşlem geçmişi** vardır." },
          ],
        },
      ],
      related: ["setup-users", "data-export"],
      keywords: "log denetim izi geçmiş kim değiştirdi",
    },
    {
      slug: "data-export",
      title: "Verilerinizi indirme",
      description: "Bütün kayıtlarınızı Excel’de açılan dosyalar olarak alın.",
      purpose: "Verileriniz size aittir; istediğiniz an tamamını indirebilirsiniz.",
      when: ["Yedek almak istediğinizde", "Muhasebeci ya da danışman veri istediğinde", "Kendi Excel analizlerinizi yaparken"],
      who: "Şirket yöneticisi ve Müdür",
      place: "Ayarlar & kullanıcılar › Şirket bilgileri › Verileriniz size ait",
      sections: [
        {
          id: "tamami",
          title: "Bir türün bütün kayıtlarını indirin",
          blocks: [
            { steps: ["**Şirket bilgileri** sekmesinde **Verileriniz size ait** kartını bulun.", "İstediğiniz türe basın: Müşteriler, Araçlar, Çalışanlar, Seferler, Belgeler, Araç masrafları, Cari hesaplar, Hasar & şikâyet, Fatura dosyaları ya da Tahsilat.", "İnen CSV dosyasını Excel’de açın."] },
            { shot: "settings-export", alt: "Verileriniz size ait kartı: müşteriler, araçlar, seferler ve diğer kayıtlar için indirme düğmeleri" },
          ],
        },
        {
          id: "bir-kismi",
          title: "Yalnızca bir kısmını indirin",
          blocks: [
            { p: "Belirli bir müşterinin seferleri gibi dar bir liste için ilgili sayfada filtreleyip **Dışa aktar**’a basın. Bkz. [Listelerle çalışmak](lists#disa-aktarma)." },
          ],
        },
      ],
      related: ["lists", "setup-data-import", "activity-log"],
      keywords: "yedek export csv excel kvkk indir",
    },
    {
      slug: "faq",
      title: "Sık sorulan sorular",
      description: "En çok takılınan yerler ve kısa çözümleri.",
      purpose: "Bir işlem beklediğiniz gibi olmadığında nedenini ve yapmanız gerekeni hızla bulmanızı sağlar.",
      when: ["Bir düğmeyi göremediğinizde", "Bir işlem engellendiğinde", "Destek ekibine yazmadan önce"],
      who: "Paneli kullanan herkes",
      place: "Bütün panel",
      sections: [
        {
          id: "sefer",
          title: "Sefer ve planlama",
          blocks: [
            {
              table: {
                head: ["Soru", "Yanıt"],
                rows: [
                  ["Araca neden sefer atayamıyorum?", "Nedeni araç listesinde plakanın yanında, pencerede kırmızı kutuda yazar: süresi dolan belge, bakım, izin ya da çakışma. Bkz. [Uygunluk kontrolü](vehicle-check)."],
                  ["Aynı güne ikinci seferi neden açamıyorum?", "İki seferin de yükleme ve teslim saatini yazın; saatler çakışmıyorsa atama yapılır. Yükler aynı araçta birlikte gidecekse [Parsiyel yük](loads#parsiyel) seçin."],
                  ["“Dosyayı kapat” düğmesi neden yok?", "Zorunlu belge eksiktir ya da onay yetkiniz yoktur. Bkz. [Sefer kapanışı](trip-closing)."],
                  ["Dosya kendiliğinden kapandı, neden?", "Son zorunlu belge yüklendiğinde ya da **Gerekmiyor** dendiğinde teslim edilmiş seferin dosyası kapanır. Bkz. [Sefer kapanışı](trip-closing)."],
                  ["Yanlış adıma bastım, nasıl geri alırım?", "Sefer dosyasında **Seferin yolculuğu** bölümünde doğru adıma basın."],
                  ["Kapanan dosyaya gider ekleyebilir miyim?", "Evet, gider ve avansı dosyayı yeniden açmadan ekleyebilirsiniz."],
                ],
              },
            },
          ],
        },
        {
          id: "belge",
          title: "Belgeler",
          blocks: [
            {
              table: {
                head: ["Soru", "Yanıt"],
                rows: [
                  ["Muayeneyi yükledim, araç hâlâ engelli. Neden?", "Yeni belge onay bekliyordur. Yetkili biri [onaylayınca](document-compliance#onaylayin) engel kalkar."],
                  ["Belgeyi yükledim ama hâlâ eksik görünüyor.", "Belge adı zorunlu listedeki adla aynı değildir. **Eksik belgeler** sekmesindeki **Yükle** düğmesini kullanın."],
                  ["Bu seferde irsaliye gerekmiyor, ne yapmalıyım?", "Sefer dosyasında belgenin yanındaki **Gerekmiyor**’a basın."],
                ],
              },
            },
          ],
        },
        {
          id: "para",
          title: "Fatura ve para",
          blocks: [
            {
              table: {
                head: ["Soru", "Yanıt"],
                rows: [
                  ["Seferhane fatura keser mi?", "Hayır, faturayı hazırlar. Kesimi muhasebe programınızda yaparsınız. Bkz. [Fatura dosyası](invoices)."],
                  ["Sefer neden faturalanacaklar listesinde yok?", "Dosyası henüz kapatılmamıştır."],
                  ["Seferi neden faturaya ekleyemiyorum?", "Navlunu girilmemiştir; listede **Fiyat bekliyor** yazar. Satırına basıp [navlunu girin](invoices#fiyat-bekliyor)."],
                  ["Yanlış tahsilat girdim.", "Kaydı açıp **Geri al**’a basın, doğrusunu yeniden girin."],
                  ["Kâr neden “Gider girilmedi” diyor?", "Seferin hiç gideri yoktur. [Gider ekleyin](trip-costs), kâr hesaplanır."],
                ],
              },
            },
          ],
        },
        {
          id: "yetki",
          title: "Kullanıcı ve erişim",
          blocks: [
            {
              table: {
                head: ["Soru", "Yanıt"],
                rows: [
                  ["Menüde bir modülü göremiyorum.", "Rolünüz o modüle kapalıdır ya da paketinizde yoktur. Şirket yöneticinize sorun."],
                  ["Davet e-postası gelmedi.", "Gereksiz kutusuna bakın. Zaten hesabınız varsa e-posta gelmez; davet panelde bildirimlerinizdedir."],
                  ["Davet bağlantısı çalışmıyor.", "7 günlük süresi dolmuştur. Yöneticiniz kullanıcı listesinden **Yenile**’ye bassın."],
                  ["Şoförlerime hesap açmalı mıyım?", "Hayır. Şoförler panele girmez; planı WhatsApp’tan alır, belgeleri oradan gönderirler."],
                ],
              },
            },
          ],
        },
        {
          id: "destek",
          title: "Yanıtı bulamadıysanız",
          blocks: [
            { p: "Panelde sol menünün altındaki **Yardım merkezi**’ni açın ya da **info@seferhane.com** adresine yazın. Hangi sayfada, hangi kayıtta takıldığınızı ve ekranda ne yazdığını eklerseniz daha hızlı yardımcı oluruz." },
          ],
        },
      ],
      related: ["what-is-seferhane", "step-by-step-setup", "glossary"],
      keywords: "sss yardım destek sorun hata neden",
    },
  ],
};
