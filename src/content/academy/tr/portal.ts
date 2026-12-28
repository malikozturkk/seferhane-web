import type { GuideCategory } from "../types";

export const portal: GuideCategory = {
  id: "portal",
  title: "Müşteri portalı",
  description: "Müşterinizin yükünü, belgesini ve teklifini kendisinin izlediği alan.",
  guides: [
    {
      slug: "portal-users",
      title: "Müşteriye portal erişimi açma",
      description: "Müşteri temsilcisini davet edin; yalnızca kendi firmasının kayıtlarını görsün.",
      purpose: "Müşterinizin “yüküm nerede?” ve “irsaliyeyi gönderir misiniz?” sorularına kendi başına yanıt bulmasını sağlar.",
      when: ["Düzenli çalıştığınız müşteriye erişim vermek istediğinizde", "Müşteri tarafında yetkili değiştiğinde"],
      who: "Şirket yöneticisi",
      place: "Ayarlar & kullanıcılar › Kullanıcılar & roller",
      plan: "external",
      sections: [
        {
          id: "davet",
          title: "Müşteri temsilcisini davet edin",
          blocks: [
            { steps: ["**Kullanıcı davet et**’e basın.", "Müşteri temsilcisinin e-posta adresini yazın.", "**Rol** olarak **Dış kullanıcı**’yı seçin.", "Açılan **Bağlı müşteri** alanından firmayı seçin.", "**Davet oluştur**’a basın."] },
            { shot: "user-invite-external", alt: "Dış kullanıcı daveti: e-posta, Dış kullanıcı rolü ve bağlı müşteri seçimi" },
            { warning: "**Bağlı müşteri** alanını dikkatle seçin. Kullanıcı seçtiğiniz firmanın bütün seferlerini ve belgelerini görür." },
          ],
        },
        {
          id: "izleme",
          title: "Kimin erişimi olduğunu görün",
          blocks: [
            { p: "**Yönetim › Müşteri portalı** sayfası portal kullanıcılarını ve bağlı oldukları firmaları listeler. Erişimi kapatmak için **Kullanıcılar & roller**’de kişinin satırındaki **Pasifleştir**’i kullanın." },
            { shot: "portal-panel", alt: "Müşteri portalı sayfası: evrak isteme bağlantısı ve portal kullanıcıları" },
            { info: "Portal kullanıcıları ücretsizdir ve ofis kullanıcısı sayınıza girmez." },
          ],
        },
      ],
      related: ["customer-portal", "document-links", "setup-users"],
      keywords: "dış kullanıcı müşteri girişi portal daveti",
    },
    {
      slug: "customer-portal",
      title: "Müşteriniz portalda ne görür?",
      description: "Seferler, belgeler, teklifler, aylık rapor ve şikâyet: müşteri gözüyle portal.",
      purpose: "Müşterinize portalı anlatırken ya da ondan gelen soruyu yanıtlarken onun ekranını bilmenizi sağlar.",
      when: ["Müşteriye portalı tanıtırken", "Müşteri “nereden bakacağım?” diye sorduğunda", "Hangi bilginin görünüp hangisinin görünmediğini öğrenmek istediğinizde"],
      who: "Müşteri temsilciniz (dış kullanıcı)",
      place: "Müşteri girişi sonrası açılan portal",
      plan: "external",
      sections: [
        {
          id: "seferler",
          title: "Seferlerim",
          blocks: [
            { p: "Müşteri aktif seferlerini, plakayı, güzergâhı ve tahmini teslimatı görür. Bir sefere bastığında yolculuğun hangi adımda olduğunu izler." },
            { shot: "portal-trips", alt: "Portalda Seferlerim listesi: güzergâh, plaka, durum ve teslimat" },
            { shot: "portal-trip", alt: "Portalda sefer ayrıntısı: sefer durumu, yükleme ve teslimat bilgisi, belgeler" },
          ],
        },
        {
          id: "belgeler",
          title: "Belgeler ve POD",
          blocks: [
            { p: "Müşteri, teslimat kanıtını (POD) kendisi indirir. Kendisinden beklenen belge varsa buradan yükler; yüklediği belge sizin onayınıza düşer." },
            { shot: "portal-documents", alt: "Portalda Belgeler ve POD bölümü: indirilebilir teslimat kanıtları ve beklenen belgeler" },
          ],
        },
        {
          id: "teklifler",
          title: "Teklifler",
          blocks: [
            { p: "Portala giriş yapmış müşteri teklifi doğrudan burada kabul eder ya da nedenini yazarak reddeder. Yanıt panelinize bildirim olarak gelir." },
            { shot: "portal-quotes", alt: "Portalda teklifler: onay bekleyen teklif için Kabul et ve Reddet düğmeleri" },
          ],
        },
        {
          id: "rapor-sikayet",
          title: "Hizmet raporları ve şikâyetler",
          blocks: [
            { p: "**Hizmet raporları** ay ay sefer sayısını ve zamanında teslim durumunu gösterir. **Şikâyetlerim** bölümünden iletilen sorun, sizde [hasar ve şikâyet](claims) dosyası olarak açılır." },
            { shot: "portal-reports", alt: "Portalda aylık hizmet raporları" },
            { shot: "portal-complaint-add", alt: "Portalda yeni şikâyet penceresi: ilgili sefer ve açıklama" },
          ],
        },
        {
          id: "gorunmeyenler",
          title: "Müşterinin göremedikleri",
          blocks: [
            { list: ["Başka müşterilerin hiçbir kaydı", "Sefer giderleri, kâr ve maliyetler", "Ekip içi notlar ve yorumlar", "Kontrol edilmemiş iç belgeler"] },
          ],
        },
      ],
      related: ["portal-users", "document-links", "claims"],
      keywords: "müşteri ekranı yük takibi pod indir teklif kabul portal",
    },
    {
      slug: "document-links",
      title: "Evrak isteme bağlantısı",
      description: "Hesabı olmayan müşteriden ya da alıcıdan tek bağlantıyla belge isteyin.",
      purpose: "Eksik belgeyi elinde bulunduran kişinin, giriş yapmadan ve üye olmadan yükleyebilmesini sağlar.",
      when: ["Teslimat kanıtı müşteride ya da alıcıda kaldığında", "Müşterinin portal hesabı yoksa", "Faturayı bekleten son evrakı toplarken"],
      who: "Müdür ve Şirket yöneticisi; yüklenen belgeyi belge onaylama yetkisi olanlar onaylar",
      place: "Yönetim › Müşteri portalı › Evrak isteme bağlantısı",
      plan: "external",
      sections: [
        {
          id: "olusturun",
          title: "Bağlantıyı oluşturun ve gönderin",
          blocks: [
            { steps: ["**Evrakı eksik sefer** listesinden seferi seçin.", "**Geçerlilik** seçin: 3, 7, 14 ya da 30 gün.", "**Bağlantı oluştur**’a basın.", "Çıkan adresi **Kopyala** ya da **WhatsApp ile gönder** ile iletin."] },
            { shot: "evrak-link-new", alt: "Evrak isteme bağlantısı oluşturuldu: adres, Kopyala ve WhatsApp ile gönder düğmeleri" },
            { warning: "Bağlantının adresi güvenlik nedeniyle yalnızca o an gösterilir. Kaybederseniz eskisini iptal edip yenisini oluşturun." },
          ],
        },
        {
          id: "karsi-taraf",
          title: "Karşı taraf ne görür?",
          blocks: [
            { p: "Bağlantıyı açan kişi, sizin adınızı, sefer numarasını ve kendisinden beklenen belgeleri görür. Her belgeyi kendi satırından yükler; başka hiçbir bilgiye ulaşamaz." },
            { shot: "evrak-link", alt: "Girişsiz evrak yükleme sayfası: sefer bilgisi ve beklenen belgeler" },
          ],
        },
        {
          id: "onay",
          title: "Gelen belgeyi onaylayın",
          blocks: [
            { p: "Yüklenen belge **Belge & uyum › Onay bekleyenler** sekmesine düşer. Onayladığınızda sefer dosyasına girer. Bkz. [Belgeleri onaylama](document-compliance#onaylayin)." },
            { p: "Bağlantı, istenen son belge gelince ya da süresi dolunca kendiliğinden kapanır. Erken kapatmak için **İptal et**’e basın." },
          ],
        },
      ],
      related: ["trip-documents", "document-compliance", "customer-portal"],
      keywords: "link evrak iste pod yükle girişsiz müşteri belge",
    },
  ],
};
