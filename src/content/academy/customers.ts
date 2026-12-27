import type { GuideCategory } from "./types";

export const customers: GuideCategory = {
  id: "customers",
  title: "Müşteri & teklif",
  description: "Müşteri kartı, teklif, anlaşmalı fiyat ve görüşme notları.",
  guides: [
    {
      slug: "customer-card",
      title: "Müşteri kartı",
      description: "Bir müşterinin seferlerini, tekliflerini, borcunu ve görüşmelerini tek pencerede görün.",
      purpose: "Müşteriyle konuşmadan önce bilmeniz gereken her şeyi bir araya getirir.",
      when: ["Müşteri aradığında durumuna bakarken", "Yeni teklif vermeden önce", "Ödeme görüşmesi yaparken"],
      who: "Satış, Finans, Müdür ve Şirket yöneticisi; Operasyon ve Planlama görür",
      place: "Müşteri & teklif › Müşteriler › müşteri satırı",
      sections: [
        {
          id: "kart",
          title: "Kartı okuyun",
          blocks: [
            { shot: "customer-card", alt: "Müşteri kartı: iletişim bilgileri, açık alacak, seferler, teklifler ve son görüşmeler" },
            { list: ["**Açık alacak:** müşterinin size olan borcu. **Hesap ekstresi** ile dökümünü açarsınız.", "**Seferler** ve **Teklifler:** en son kayıtlar; basınca dosyası açılır.", "**Son görüşmeler:** ekibin müşteriyle yaptığı konuşmaların notları."] },
            { info: "Kartta yalnızca yetkiniz olan bölümleri görürsünüz. Örneğin cari hesap yetkisi olmayan biri açık alacağı görmez." },
          ],
        },
        {
          id: "duzenleme",
          title: "Düzenleyin veya pasife alın",
          blocks: [
            { p: "Yetkili kişi, e-posta ya da telefon değiştiğinde kartı düzenleyin. Artık çalışmadığınız müşteriyi **Pasife al** ile yeni sefer ve teklif listelerinden çıkarırsınız; geçmişi olduğu gibi kalır." },
          ],
        },
      ],
      related: ["quotes", "customer-accounts", "meeting-notes"],
      keywords: "müşteri detayı geçmiş bakiye pasif",
    },
    {
      slug: "quotes",
      title: "Teklif hazırlama ve gönderme",
      description: "Navlun teklifini hazırlayın, logonuzla açılan bağlantıyı müşteriye gönderin.",
      purpose: "Müşteriye PDF yerine, kendi logonuzla açılan bir teklif sayfası gönderir. Müşterinin sayfaya bakıp bakmadığını görür, yanıtını panelde alırsınız.",
      when: ["Müşteri fiyat istediğinde", "Yeni bir hat ya da müşteri için fiyat çalışırken", "Önceki teklifin fiyatını güncellerken"],
      who: "Satış, Müdür ve Şirket yöneticisi",
      place: "Müşteri & teklif › Teklifler",
      plan: "commercial",
      before: ["[Şirket bilgileri ve logo](setup-company) girilmiş olmalı; teklif sayfasında görünür.", "Müşterinin yetkili e-postası yazılı olmalı; yanıt kodu bu adrese gider."],
      sections: [
        {
          id: "hazirlayin",
          title: "Teklifi hazırlayın",
          blocks: [
            { steps: ["**Teklifler** sekmesinde **Teklif oluştur**’a basın.", "**Müşteri**, **Yetkili kişi** ve **Yetkili e-postası** alanlarını kontrol edin.", "Taşıma bilgilerini girin: yükleme ve teslimat şehri, araç tipi, tonaj, yük ve yükleme tarihi.", "**Sefer fiyatı**nı KDV hariç yazın; **Ödeme vadesi** ve **Teklifin geçerlilik tarihi**ni girin.", "İsterseniz müşteriye kısa bir mesaj yazın ve teklif koşullarını seçin. Her satır teklif sayfasında ayrı bir madde olur.", "Teklifi kaydedin."] },
            { shot: "quote-new", alt: "Teklif oluşturma penceresi: müşteri, güzergâh, fiyat, vade, geçerlilik ve koşullar" },
          ],
        },
        {
          id: "gonderin",
          title: "Müşteriye gönderin",
          blocks: [
            { p: "Teklif kaydedilince bir bağlantı oluşur. Bağlantıyı istediğiniz yoldan gönderin:" },
            { list: ["**Kopyala:** istediğiniz yere yapıştırın.", "**WhatsApp ile gönder** ya da **E-posta ile gönder:** hazır mesajla açılır, siz gönderirsiniz.", "**Müşterinin göreceği sayfa:** göndermeden önce kendiniz bakın."] },
            { shot: "quote-share", alt: "Teklif bağlantısı: Kopyala, WhatsApp ile gönder ve E-posta ile gönder seçenekleri" },
            { tip: "Bağlantı yanlış kişiye gittiyse **Bağlantıyı yenile** deyin; eski bağlantı çalışmaz olur." },
          ],
        },
        {
          id: "takip",
          title: "Teklifleri izleyin",
          blocks: [
            { shot: "quotes", alt: "Teklif listesi: müşteri ve güzergâh, referans, hazırlayan, geçerlilik, durum ve tutar" },
            { p: "Durumun yanındaki göz simgesi müşterinin sayfayı açtığını gösterir; teklifi açınca kaç kez ve en son ne zaman baktığı yazar. Kabul edilmemiş teklifi **Teklifi düzenle** ile değiştirebilirsiniz; bağlantı aynı kalır, müşteri yeni hâlini görür." },
          ],
        },
      ],
      related: ["quote-answers", "tariffs", "setup-company"],
      keywords: "fiyat teklifi navlun whatsapp bağlantı link gönder pdf",
    },
    {
      slug: "quote-answers",
      title: "Müşteri yanıtı ve sefere dönüştürme",
      description: "Müşteri teklifi nasıl kabul eder, kabul edilen teklif nasıl sefere dönüşür?",
      purpose: "Müşterinin yanıtını doğrulanmış biçimde kaydeder ve kabul edilen teklifi yeniden yazmadan sefere çevirir.",
      when: ["Müşteri “nasıl onaylayacağım?” diye sorduğunda", "Teklif kabul edildiğinde", "Müşteri telefonla yanıt verdiğinde"],
      who: "Satış, Müdür ve Şirket yöneticisi",
      place: "Müşteri & teklif › Teklifler › teklif satırı",
      plan: "commercial",
      sections: [
        {
          id: "musteri-ne-gorur",
          title: "Müşteriniz ne görür?",
          blocks: [
            { p: "Bağlantıya basan müşteri, logonuzun ve iletişim bilgilerinizin olduğu sayfayı açar. Hesap açması ya da giriş yapması gerekmez; sayfa telefonda da rahat okunur." },
            { shot: "quote-page", alt: "Müşterinin gördüğü teklif sayfası: firma logosu, güzergâh, fiyat ve kabul düğmesi" },
            { shot: "quote-phone", alt: "Teklif sayfasının telefondaki görünümü" },
          ],
        },
        {
          id: "nasil-yanitlar",
          title: "Müşteri nasıl yanıtlar?",
          blocks: [
            { steps: ["Sayfada **Teklifi kabul et** ya da **Teklifi reddet**’e basar.", "Adını yazar, isterse not ekler.", "**Onay kodu gönder**’e basar. Teklifteki e-posta adresine 6 haneli bir kod gelir.", "Kodu girip yanıtını onaylar."] },
            { shot: "quote-code", alt: "Teklifi kabul etme adımı: ad soyad, not ve Onay kodu gönder düğmesi" },
            { info: "Bağlantı başkasına iletilse bile yalnızca teklifteki e-postayı okuyabilen kişi yanıt verebilir." },
          ],
        },
        {
          id: "sefere-donusturme",
          title: "Kabul edilen teklifi sefere dönüştürün",
          blocks: [
            { steps: ["Müşteri kabul edince bildirim gelir; teklif **Kabul edildi** olur.", "Teklifi açıp **Sefere dönüştür**’e basın.", "Müşteri, güzergâh ve fiyat dolu gelir. Tarih ile aracı seçip seferi oluşturun."] },
            { shot: "quote-accepted", alt: "Kabul edilmiş teklif: müşterinin yanıtı ve Sefere dönüştür düğmesi" },
            { p: "Müşteri telefonla yanıt verdiyse kodu beklemeden **Müşteri kabul etti, sefere dönüştür** ya da **Müşteri reddetti** seçeneğini siz işaretleyebilirsiniz." },
            { warning: "Kabul edilmiş ya da sefere dönüşmüş teklif değiştirilemez. Fiyat değiştiyse yeni teklif hazırlayın." },
          ],
        },
      ],
      related: ["quotes", "first-trip", "loads"],
      keywords: "teklif kabul red onay kodu müşteri onayı sefere dönüştür",
    },
    {
      slug: "tariffs",
      title: "Tarifeler ve anlaşmalı fiyatlar",
      description: "Müşteriyle anlaştığınız hat fiyatlarını kaydedin, sefer açarken panel önersin.",
      purpose: "Hat bazlı anlaşmalı fiyatları tutar. Yeni sefer ya da teklif hazırlarken fiyatı hatırlamanız gerekmez.",
      when: ["Bir müşteriyle dönemlik fiyat anlaşması yaptığınızda", "Fiyatlara zam geldiğinde", "Sefer açarken doğru navlunu kullanmak için"],
      who: "Satış, Müdür ve Şirket yöneticisi",
      place: "Müşteri & teklif › Tarifeler",
      plan: "commercial",
      sections: [
        {
          id: "ekleyin",
          title: "Tarife ekleyin",
          blocks: [
            { steps: ["**Tarifeler** sekmesinde **Tarife ekle**’ye basın.", "**Müşteri**’yi, yükleme ve teslimat şehrini girin.", "**Araç tipi**ni ve **Geçerlilik bitişi**ni seçin.", "**Anlaşılan fiyat**ı sefer başına, KDV hariç yazın.", "**Tarifeyi ekle**’ye basın."] },
            { shot: "tariff-add", alt: "Tarife ekle penceresi: müşteri, yükleme ve teslimat şehri, araç tipi, geçerlilik bitişi ve anlaşılan fiyat" },
            { shot: "tariffs", alt: "Tarife listesi: müşteri, hat, fiyat ve geçerlilik" },
          ],
        },
        {
          id: "kullanim",
          title: "Sefer açarken kullanın",
          blocks: [
            { p: "[Yeni sefer](first-trip) penceresinde aynı müşteri ve hattı seçtiğinizde **Anlaşmalı fiyat** kutusu çıkar. **Bu fiyatı kullan**’a basınca navlun dolar; farklı bir fiyat yazmakta serbestsiniz." },
            { info: "Tarifeyi sonradan değiştirmek açılmış seferlerin navlununu etkilemez." },
          ],
        },
      ],
      related: ["first-trip", "quotes"],
      keywords: "fiyat listesi anlaşma hat fiyatı zam kontrat",
    },
    {
      slug: "meeting-notes",
      title: "Görüşme notları",
      description: "Müşteriyle konuştuklarınızı kısa notlarla kaydedin, ekip aynı bilgiyle devam etsin.",
      purpose: "Müşteriyle yapılan konuşmaları kişilerin hafızasından çıkarıp müşteri kartına bağlar.",
      when: ["Müşteriyle fiyat, vade ya da şikâyet konuştuğunuzda", "Müşteri ziyaretinden sonra", "Müşteri temsilcisi değiştiğinde"],
      who: "Satış, Müdür ve Şirket yöneticisi",
      place: "Müşteri & teklif › Görüşme notları",
      sections: [
        {
          id: "ekleyin",
          title: "Not ekleyin",
          blocks: [
            { steps: ["**Görüşme notları** sekmesinde **Görüşme notu ekle**’ye basın.", "**Müşteri**, **Görüşme tarihi** ve **Görüşme şekli**ni seçin: telefon, yüz yüze, e-posta, WhatsApp ya da online toplantı.", "**Konu**’yu ve ne konuşulduğunu yazın; sırada bir iş varsa onu da ekleyin.", "**Notu kaydet**’e basın. Not müşteri kartında da görünür."] },
            { shot: "note-add", alt: "Görüşme notu ekle penceresi: müşteri, görüşme tarihi, görüşme şekli, konu ve not" },
            { shot: "notes", alt: "Görüşme notları listesi" },
            { tip: "Not bir işe dönüşecekse ayrıca [görev](tasks) açın; not hatırlatma yapmaz, görev yapar." },
          ],
        },
      ],
      related: ["customer-card", "tasks"],
      keywords: "crm görüşme ziyaret telefon not",
    },
  ],
};
