import type { GuideCategory } from "../types";

export const setup: GuideCategory = {
  id: "setup",
  title: "Kurulum",
  description: "Şirketinizi, ekibinizi, filonuzu ve müşterilerinizi tanımlayın.",
  guides: [
    {
      slug: "setup-company",
      title: "Şirket bilgileri ve logo",
      description: "Unvan, vergi, iletişim ve logo: müşterinizin gördüğü sayfalarda kullanılan bilgiler.",
      purpose: "Şirketinizin resmî bilgilerini ve logosunu tanımlar. Müşterinize giden teklif sayfası ve hesap ekstresi bu bilgilerle hazırlanır.",
      when: ["Çalışma alanını ilk kez kurarken", "Adres, telefon ya da unvan değiştiğinde", "Müşteriye ilk teklifi ya da ekstreyi göndermeden önce"],
      who: "Şirket yöneticisi ve Müdür",
      place: "Ayarlar & kullanıcılar › Şirket bilgileri",
      sections: [
        {
          id: "bilgileri-girin",
          title: "Şirket bilgilerini girin",
          blocks: [
            { steps: ["Sol menünün altındaki **Ayarlar & kullanıcılar**’ı açın; **Şirket bilgileri** sekmesi karşınıza gelir.", "**Şirket unvanı**, **Vergi dairesi**, **Vergi numarası** ve **Merkez adresi** alanlarını doldurun.", "**Telefon** ve **E-posta** yazın. Müşteriniz teklif sayfasından bu bilgilerle size ulaşır.", "Varsa **Departmanlar**’ı virgülle ayırarak yazın; çalışan eklerken departman bu listeden seçilir.", "**Değişiklikleri kaydet**’e basın."] },
            { shot: "settings-company", alt: "Ayarlar sayfasında şirket bilgileri formu, firma logosu ve departman listesi" },
          ],
        },
        {
          id: "logo",
          title: "Logonuzu ekleyin",
          blocks: [
            { p: "**Firma logosu** kartından logonuzu yükleyin. Logo, müşterinize gönderdiğiniz tekliflerin ve hesap ekstrelerinin başında görünür." },
            { shot: "settings-logo", alt: "Firma logosu kartı: Logoyu değiştir ve Kaldır düğmeleri" },
            { list: ["PNG, JPG veya WEBP olmalı, 2 MB’ı geçmemeli.", "Zemini şeffaf ya da beyaz olan logo en iyi sonucu verir."] },
          ],
        },
      ],
      related: ["required-documents", "quotes", "setup-users"],
      keywords: "unvan vergi adres logo departman antet",
    },
    {
      slug: "setup-users",
      title: "Kullanıcı davet etme ve roller",
      description: "Ofis ekibini davet edin, herkese yalnızca işine yarayan ekranları açın.",
      purpose: "Panele kimin gireceğini ve neleri görüp değiştirebileceğini belirler. Yetki kişiye değil role verilir; kişiye uygun rolü seçmeniz yeterlidir.",
      when: ["Ofis ekibini sisteme alırken", "Birinin görevi değiştiğinde", "Ayrılan bir çalışanın erişimini kapatırken"],
      who: "Şirket yöneticisi",
      place: "Ayarlar & kullanıcılar › Kullanıcılar & roller",
      sections: [
        {
          id: "davet-etme",
          title: "Kullanıcı davet edin",
          blocks: [
            { steps: ["**Kullanıcı davet et** düğmesine basın.", "**E-posta adresi**ni yazın; isterseniz **Ad soyad** da ekleyin.", "**Rol** seçin.", "**Davet oluştur**’a basın."] },
            { shot: "user-invite", alt: "Ekibinize kullanıcı davet edin penceresi: e-posta, ad soyad ve rol" },
            { p: "Kişi listede **Davet edildi** olarak görünür. Daveti kabul edince **Aktif** olur. Bekleyen davetin süresini **Yenile** ile uzatabilir, yanlış gönderdiyseniz **Daveti iptal et** ile kapatabilirsiniz." },
            { shot: "users", alt: "Kullanıcı listesi: roller, son giriş, durum ve Pasifleştir düğmeleri" },
            { info: "Bekleyen davetler de paketinizdeki ofis kullanıcısı sayısına dahildir. Şoförler ve müşteri portalı kullanıcıları bu sayıya girmez." },
          ],
        },
        {
          id: "roller",
          title: "Doğru rolü seçin",
          blocks: [
            {
              table: {
                head: ["Rol", "Kime uygun?", "Neler yapabilir?"],
                rows: [
                  ["Şirket yöneticisi", "Firma sahibi, genel müdür", "Her şey; kullanıcı, rol ve paket yönetimi dahil"],
                  ["Müdür", "Operasyon veya idari müdür", "Bütün modüller ve şirket ayarları; kullanıcı ve paket yönetimi hariç"],
                  ["Operasyon", "Seferi yürüten ekip", "Planlama, sefer, görev, hasar, duyuru; belge yükler ama onaylamaz"],
                  ["Planlama", "Araç–yük eşleştiren kişi", "Planlama tahtası, sefer açma ve düzenleme"],
                  ["Filo", "Filo sorumlusu", "Araç, bakım, masraf ve belgeler (onay dahil)"],
                  ["Kalite", "Kalite sorumlusu", "Denetim, uygunsuzluk, eğitim ve belgeler (onay dahil)"],
                  ["Satış", "Müşteri temsilcisi", "Müşteri kartı, teklif, tarife; sefer açma"],
                  ["Finans", "Muhasebe, finans", "Maliyet, fatura, tahsilat, cari hesap, araç masrafı"],
                  ["İK", "İnsan kaynakları", "Çalışan, izin, avans; belge yükleme"],
                  ["Salt okunur", "Danışman, ortak", "Her şeyi görür, hiçbir şeyi değiştirmez"],
                  ["Dış kullanıcı", "Müşterinizin temsilcisi", "Yalnızca müşteri portalı, yalnızca kendi kayıtları"],
                ],
              },
            },
            { p: "Hazır rollerden hiçbiri uymuyorsa birini kopyalayıp kendi rolünüzü oluşturabilirsiniz. Bkz. [Özel rol oluşturma](custom-roles)." },
          ],
        },
        {
          id: "degistirme",
          title: "Rol değiştirin veya erişimi kapatın",
          blocks: [
            { list: ["Rolü değiştirmek için kullanıcı satırındaki rol kutusundan yenisini seçin ve onaylayın.", "Erişimi kapatmak için **Pasifleştir**’e basın. Kişi artık giremez; yaptığı işlemler ve kayıtları olduğu gibi kalır.", "Geri dönerse aynı satırdan yeniden etkinleştirirsiniz."] },
            { warning: "Kendi rolünüzü ve durumunuzu değiştiremezsiniz. Çalışma alanında her zaman en az bir etkin şirket yöneticisi bulunmalıdır." },
          ],
        },
      ],
      related: ["custom-roles", "setup-employees", "portal-users"],
      keywords: "yetki erişim rol davet kullanıcı ekle pasifleştir personel",
    },
    {
      slug: "custom-roles",
      title: "Özel rol oluşturma",
      description: "Hazır bir rolü kopyalayıp modül ve işlem bazında kendi yetki setinizi kurun.",
      purpose: "Hazır rollerin karşılamadığı görevler için yetkileri tek tek seçtiğiniz bir rol oluşturur.",
      when: ["Bir kişi iki rolün işini birden yapıyorsa", "Birinin yalnızca belli bir işlemi yapmasını istiyorsanız (ör. belge yüklesin ama silmesin)", "Onay yetkisini ayrı bir kişiye vermek istediğinizde"],
      who: "Şirket yöneticisi",
      place: "Ayarlar & kullanıcılar › Kullanıcılar & roller › Roller & yetkiler",
      sections: [
        {
          id: "kopyalayin",
          title: "En yakın rolü kopyalayın",
          blocks: [
            { p: "Sistem rolleri değiştirilemez, kopyalanır. Böylece hazır roller her zaman güvenilir bir başlangıç noktası olarak kalır." },
            { steps: ["**Roller & yetkiler** listesinde işe en yakın rolün satırındaki **Kopyala**’ya basın.", "**Rol adı** verin.", "Tabloda her modül için izin verilecek işlemleri işaretleyin.", "Rolü kaydedin; artık kullanıcı davet ederken ve rol değiştirirken listede çıkar."] },
            { shot: "roles", alt: "Roller ve yetkiler listesi: sistem rolleri, veri kapsamı, izin sayısı ve Kopyala düğmeleri" },
          ],
        },
        {
          id: "islemler",
          title: "İşlemler ne anlama gelir?",
          blocks: [
            { shot: "role-editor", alt: "Özel rol oluşturma penceresi: modüller satırda, işlemler sütunda olan yetki tablosu" },
            {
              table: {
                head: ["İşlem", "Anlamı"],
                rows: [
                  ["Görüntüle", "Modülü açabilir, kayıtları okuyabilir. Diğer işlemlerin temelidir."],
                  ["Oluştur", "Yeni kayıt ekleyebilir."],
                  ["Düzenle", "Var olan kaydı değiştirebilir."],
                  ["Sil / arşivle", "Kaydı arşive kaldırabilir."],
                  ["Onayla", "Belge, izin, görev, dosya kapatma gibi onay gereken adımları tamamlayabilir."],
                  ["Dışa aktar", "Listeyi indirebilir."],
                  ["Yönet", "Ayar niteliğindeki yönetim işlemlerini yapabilir."],
                ],
              },
            },
            { warning: "Bir role kendi yetkilerinizden fazlasını veremezsiniz. Kullanıcısı ya da bekleyen daveti olan bir rol silinemez; önce o kişilere başka rol verin." },
          ],
        },
      ],
      related: ["setup-users", "activity-log"],
      keywords: "yetki matrisi izin özel rol onay yetkisi",
    },
    {
      slug: "required-documents",
      title: "Zorunlu belgeler",
      description: "Hangi seferde, hangi araçta ve hangi şoförde hangi belgenin isteneceğini bir kez belirleyin.",
      purpose: "Eksik evrakı insan hafızasına bırakmaz. Listeyi bir kez belirlersiniz; panel her sefer dosyasında, araçta ve şoförde eksik olanı kendisi gösterir.",
      when: ["Kurulumda, ilk seferden önce", "Yeni bir taşıma türüne başladığınızda (ADR, frigo, uluslararası)", "Bir müşteri ek belge istemeye başladığında"],
      who: "Şirket yöneticisi ve Müdür",
      place: "Ayarlar & kullanıcılar › Zorunlu belgeler",
      sections: [
        {
          id: "belirleyin",
          title: "Listeleri belirleyin",
          blocks: [
            { steps: ["**Zorunlu belgeler** sekmesini açın.", "**Operasyon dosyası** kartında her sefer türü için istenen belgeleri kontrol edin.", "Eklemek için belge adını yazıp **Enter**’a basın; çıkarmak için etiketteki çarpıya basın.", "**Araç, dorse ve şoför** kartında **Her çekici ve kamyonda**, **Her dorsede** ve **Her şoförde** bulunması gerekenleri aynı şekilde düzenleyin."] },
            { shot: "required-documents", alt: "Zorunlu belgeler ayarı: operasyon tiplerine göre sefer belgeleri; araç, dorse ve şoför belgeleri" },
          ],
        },
        {
          id: "hazir-listeler",
          title: "Hazır gelen listeler",
          blocks: [
            {
              table: {
                head: ["Nerede?", "Hazır gelen belgeler"],
                rows: [
                  ["Yurt içi · Komple ve Parsiyel", "Sevk irsaliyesi, Kantar fişi, Yükleme tutanağı, Teslimat kanıtı (POD)"],
                  ["Uluslararası", "Navlun sözleşmesi, CMR, TIR karnesi, Gümrük beyannamesi, Teslimat kanıtı (POD)"],
                  ["ADR · Tehlikeli madde", "Sevk irsaliyesi, ADR taşıma evrakı, Kantar fişi, Teslimat kanıtı (POD)"],
                  ["Frigo · Soğuk zincir", "Sevk irsaliyesi, Sıcaklık kaydı, Kantar fişi, Teslimat kanıtı (POD)"],
                  ["Her çekici ve kamyonda", "Muayene, Trafik sigortası"],
                  ["Her dorsede", "Muayene"],
                  ["Her şoförde", "Ehliyet, SRC"],
                ],
              },
            },
            { p: "Bunlar başlangıç önerisidir; işinize göre ekleyip çıkarabilirsiniz." },
          ],
        },
        {
          id: "etkisi",
          title: "Panelde neyi değiştirir?",
          blocks: [
            {
              list: [
                "**Sefer dosyası:** Belgeler tamamlanmadan ya da “Gerekmiyor” denmeden dosya kapanmaz.",
                "**Araç, dorse ve şoför:** Eksik olan **Belge & uyum › Eksik belgeler** sekmesinde listelenir ve sefer planlarken uyarı çıkar.",
                "**Hizmet araçları:** Yük taşımadıkları için bu listeden muaftır.",
              ],
            },
            { info: "Değişiklik yeni açılan seferlerde geçerli olur. Açık dosyalar açıldıkları günün listesini korur." },
            { tip: "Teslimat kanıtının adında **POD** geçsin. Panel teslim belgesini bu addan tanır: hatırlatma görevi açar ve müşteri portalında indirilebilir yapar." },
          ],
        },
      ],
      related: ["upload-documents", "trip-documents", "expiring-documents"],
      keywords: "evrak şablon irsaliye ruhsat muayene sigorta ehliyet src psikoteknik pod cmr adr dorse",
    },
    {
      slug: "notifications",
      title: "Bildirim tercihleri",
      description: "Ekibinize hangi konularda bildirim ve e-posta gideceğini seçin.",
      purpose: "Önemli olayları ilgili kişilere kendiliğinden haber verir, önemsizleri kapatmanızı sağlar.",
      when: ["Kurulumda", "Ekip çok fazla ya da çok az bildirim aldığını söylediğinde", "Yöneticiler sabah özetini e-postayla istediğinde"],
      who: "Şirket yöneticisi ve Müdür",
      place: "Ayarlar & kullanıcılar › Bildirimler",
      sections: [
        {
          id: "secin",
          title: "Konuları açın veya kapatın",
          blocks: [
            { p: "Her konunun yanındaki düğme o konuyu bütün şirket için açar ya da kapatır. Bildirim, konuyu görmeye yetkili kişilere gider; kapattığınız konu kimseye bildirilmez." },
            { shot: "notification-settings", alt: "Bildirim tercihleri: belgeler, seferler, görevler, onay talepleri, teklif yanıtları ve diğer konular" },
            {
              table: {
                head: ["Konu", "Ne zaman haber verir?"],
                rows: [
                  ["Belgeler", "Süresi yaklaşan ve dolan, onay bekleyen veya müşteriden gelen belge olduğunda"],
                  ["Seferler", "Teslim edilen seferin evrakı eksik kaldığında"],
                  ["Görevler", "Size görev atandığında ya da görev geciktiğinde"],
                  ["Onay talepleri", "İzin gibi onay bekleyen bir kayıt açıldığında"],
                  ["Teklif yanıtları", "Müşteri teklifi kabul ettiğinde veya reddettiğinde"],
                  ["Hasar & şikâyet", "Yeni dosya açıldığında ve yanıt süresi dolduğunda"],
                  ["Araç bakımı", "Bakım tarihi ya da kilometresi yaklaştığında"],
                  ["Alacak & borç vadesi", "Bir tahsilatın ya da ödemenin vadesi geldiğinde ve geçtiğinde"],
                  ["Haftalık raporlar", "Zamanlanan rapor hazır olduğunda"],
                  ["Duyurular", "Yeni duyuru yayınlandığında"],
                ],
              },
            },
          ],
        },
        {
          id: "gunluk-ozet",
          title: "E-posta ile günlük özet",
          blocks: [
            { p: "Bu seçenek kapalı gelir. Açarsanız hafta içi her sabah günün seferleri, belgeleri ve görevleri tek bir e-postada toplanır ve görev onaylama yetkisi olanlara gider. Panele girmeden güne hazırlanmak isteyen yöneticiler için uygundur." },
          ],
        },
      ],
      related: ["navigation", "automation", "announcements"],
      keywords: "bildirim e-posta mail günlük özet uyarı vade hatırlatma",
    },
    {
      slug: "setup-employees",
      title: "Çalışanlar ve şoförler",
      description: "Şoförlerinizi ve ofis ekibinizi ekleyin; araç, belge ve izin takibinin temeli bu kayıtlardır.",
      purpose: "Şirkette çalışan herkesin kartını tutar. Araca şoför atamak, belge takibi yapmak, izin ve avans girmek için önce çalışan kaydı gerekir.",
      when: ["Kurulumda, araçları eklemeden önce", "Yeni bir şoför ya da ofis çalışanı işe başladığında", "Telefon, görev veya SRC bilgisi değiştiğinde"],
      who: "Şirket yöneticisi, Müdür ve İK",
      place: "Çalışanlar & İK › Çalışanlar",
      sections: [
        {
          id: "ekleyin",
          title: "Çalışan ekleyin",
          blocks: [
            { steps: ["**Çalışan ekle** düğmesine basın.", "**Ad soyad** yazın, **Rol** seçin: Şoför, Ofis çalışanı, Müdür ya da Şirket yöneticisi.", "**Telefon** ve **İşe giriş tarihi**ni girin.", "Şoförse **SRC belgesi** türünü ve varsa **Atanan araç**’ı seçin; ofis çalışanıysa **Departman**’ı listeden seçin (departmanlar [Şirket bilgileri](setup-company)’nde tanımlanır).", "**Kaydı oluştur**’a basın."] },
            { shot: "employee-add", alt: "Çalışan ekle penceresi: ad soyad, rol, telefon, işe giriş tarihi, atanan araç ve SRC belgesi" },
            { tip: "Şoförün telefonunu eksiksiz yazın. Sefer planını iletirken bu numara karşınıza çıkar." },
          ],
        },
        {
          id: "fark",
          title: "Çalışan ile kullanıcı aynı şey değildir",
          blocks: [
            { p: "**Çalışan**, özlük kaydıdır; panele girmez. **Kullanıcı**, panele e-posta ve şifreyle giren kişidir. Ofis ekibinden biri hem çalışan olarak eklenir hem de [kullanıcı olarak davet edilir](setup-users). Şoförler yalnızca çalışandır." },
          ],
        },
        {
          id: "liste",
          title: "Listeyi okuyun",
          blocks: [
            { shot: "people", alt: "Çalışan listesi: atanan araç, belge ve iletişim bilgisi, durum" },
            { p: "Üstteki kutular aktif çalışan sayısını, bugün seferde olanları, aracı olmayan şoförleri, belgesi dolan ve belgesi eksik şoförleri gösterir. Bir satıra bastığınızda kart açılır; kartta eğitimler ve işlem geçmişi de vardır." },
            { shot: "employee-card", alt: "Şoför kartı: rol, telefon, atanan araç, SRC belgesi, eğitimler ve işten ayrılış" },
          ],
        },
      ],
      related: ["setup-vehicles", "upload-documents", "leaves", "offboarding"],
      keywords: "personel şoför ekle işe giriş src departman çalışan kartı",
    },
    {
      slug: "setup-vehicles",
      title: "Araçlar",
      description: "Çekici, kamyon, dorse ve hizmet araçlarınızı ekleyin, şoförlerini atayın.",
      purpose: "Filonuzu tanımlar. Sefer planlama, belge takibi, bakım ve araç masrafı bu kartlar üzerinden yürür.",
      when: ["Kurulumda, şoförleri ekledikten sonra", "Filoya yeni araç katıldığında", "Aracın şoförü değiştiğinde"],
      who: "Şirket yöneticisi, Müdür ve Filo",
      place: "Filo & bakım › Araçlar",
      before: ["Şoförlerinizi [ekleyin](setup-employees); araç açarken listeden seçersiniz."],
      sections: [
        {
          id: "ekleyin",
          title: "Araç ekleyin",
          blocks: [
            { steps: ["**Araç ekle** düğmesine basın.", "**Plaka** yazın, **Araç tipi** seçin: Çekici, Kamyon, Dorse ya da Hizmet aracı.", "**Marka / model** ve **Model yılı** yazın. Yük aracıysa **Kasa / dorse tipi** ve **Kapasite** girin; planlama, yükün istediği kasa ve tonajla bunları karşılaştırır.", "**Güncel kilometre**yi yazın; bakım takibi buradan başlar.", "Çekiciyse bağlı olduğu **Dorse**’yi seçin; dorse henüz kayıtlı değilse sonra da bağlayabilirsiniz.", "**Şoför** seçin. Atama geçiciyse **Atama bitiş tarihi** girin, boş bırakırsanız süresiz olur.", "**Kaydı oluştur**’a basın."] },
            { shot: "vehicle-add", alt: "Araç ekle penceresi: plaka, araç tipi, kasa tipi, marka, kapasite, kilometre, dorse ve şoför" },
            { tip: "Filonuz Excel’de duruyorsa tek tek eklemeyin; [listenizi aktarın](setup-data-import)." },
          ],
        },
        {
          id: "dorse",
          title: "Dorseleri ekleyin",
          blocks: [
            { p: "Her dorse kendi plakasıyla bir araç kaydıdır; böylece muayenesi, bakımı ve masrafı ayrı izlenir." },
            { steps: ["**Araç ekle**’ye basın, **Araç tipi** olarak **Dorse** seçin.", "**Kasa / dorse tipi**ni ve **Kapasite**yi girin. Şoför ve kilometre sorulmaz.", "**Kaydı oluştur**’a basın.", "Bağlamak için çekicinin kartını açıp dorseyi seçin. Bkz. [Araç kartı](vehicle-card#dorse)."] },
            { list: ["Yük dorsede taşındığı için planlama, kasa tipini ve kapasiteyi bağlı dorseden okur.", "Dorse tek başına sefere atanmaz; çekicisiyle birlikte gider.", "Dorseler paketinizdeki araç sınırına **sayılmaz**."] },
          ],
        },
        {
          id: "liste",
          title: "Listeyi okuyun",
          blocks: [
            { shot: "fleet", alt: "Araç listesi: tip, kapasite ve dorse, atanan çalışan, kilometre, durum ve sıradaki bakım" },
            { p: "Üstteki kutular sahadaki ve bakımdaki araçları, belgesi dolan ve zorunlu belgesi eksik araçları sayar. **Durum** sütunu seferlerden kendiliğinden güncellenir: Müsait, Yüklemede, Yolda. **Bakımda** durumunu siz seçersiniz; bakımdaki araca sefer atanamaz. Belgesi yaklaşan ya da dolan araç aynı sütunda yazar. Şoför ataması süreliyse bitiş günü şoförün altındadır." },
          ],
        },
        {
          id: "siradaki",
          title: "Sıradaki adım: belgeler",
          blocks: [
            { p: "Araç eklendiğinde zorunlu belgeleri henüz yoktur ve **Eksik belgeler** listesine düşer. [Belgelerini yükleyin ya da tarihlerini Excel’den aktarın](upload-documents); aksi hâlde sefer planlarken uyarı alırsınız." },
          ],
        },
      ],
      related: ["upload-documents", "vehicle-card", "maintenance"],
      keywords: "araç ekle plaka çekici kamyon dorse kasa filo şoför atama",
    },
    {
      slug: "setup-customers",
      title: "Müşteriler",
      description: "Sefer, teklif ve fatura için gereken müşteri kartlarını açın.",
      purpose: "Yük taşıdığınız firmaları tanımlar. Sefer, teklif, tarife, fatura ve cari hesap aynı karta bağlanır.",
      when: ["Kurulumda", "Yeni bir firmayla çalışmaya başladığınızda", "Müşterinin yetkilisi, telefonu ya da e-postası değiştiğinde"],
      who: "Şirket yöneticisi, Müdür ve Satış",
      place: "Müşteri & teklif › Müşteriler",
      sections: [
        {
          id: "ekleyin",
          title: "Müşteri ekleyin",
          blocks: [
            { steps: ["**Müşteri ekle** düğmesine basın.", "**Firma adı** ve **Yetkili** adını yazın.", "**Yetkili e-posta** girin. Müşteri tekliflerinizi bu adrese gelen kodla yanıtlar.", "**Vergi numarası**, **Telefon**, **Sektör** ve **Ülke** bilgilerini ekleyin.", "**Kaydı oluştur**’a basın."] },
            { shot: "customer-add", alt: "Müşteri ekle penceresi: firma adı, sektör, vergi numarası, yetkili, e-posta, telefon ve ülke" },
            { tip: "Müşteri ekleme yetkiniz varsa sefer açarken de ekleyebilirsiniz: müşteri listesinin altındaki **Yeni müşteri** satırı aynı pencereyi açar." },
          ],
        },
        {
          id: "liste",
          title: "Listeyi okuyun",
          blocks: [
            { shot: "customers", alt: "Müşteri listesi: kod, yetkili, ülke, durum ve son 30 günlük ciro" },
            { p: "Liste son 30 gündeki ciroya göre sıralı gelir; en çok çalıştığınız firma en üsttedir. Satıra basınca [müşteri kartı](customer-card) açılır." },
          ],
        },
      ],
      related: ["customer-card", "tariffs", "setup-data-import"],
      keywords: "müşteri ekle firma yetkili vergi no cari kart",
    },
    {
      slug: "setup-data-import",
      title: "Toplu veri aktarımı",
      description: "Elinizdeki Excel’i olduğu gibi yükleyin: müşteriler, araçlar, çalışanlar, belge tarihleri, yakıt ve HGS ekstreleri.",
      purpose: "Kayıtları tek tek yazmak yerine kullandığınız listeyi yükletir. Sütun adlarını sizin yerinize eşleştirir, yeni kayıtları ekler, var olanları günceller.",
      when: ["Kurulumda, listeleriniz Excel’deyse", "Başka bir programdan Seferhane’ye geçerken", "Filoya ya da ekibe topluca katılım olduğunda", "Kilometreleri veya belge tarihlerini topluca güncellerken"],
      who: "İlgili modülde kayıt ekleme yetkisi olanlar; var olanı güncellemek için düzenleme yetkisi de gerekir",
      place: "Müşteriler, Araçlar, Çalışanlar ve Belge & uyum listelerinde İçe aktar",
      sections: [
        {
          id: "aktarin",
          title: "Listenizi aktarın",
          blocks: [
            { steps: ["İlgili listede **İçe aktar**’a basın.", "Excel (.xlsx, .xls) ya da CSV dosyanızı pencereye bırakın. Şablona taşımanıza, sütun adlarını değiştirmenize gerek yok.", "Panel dosyayı hemen kontrol eder. Kaç kaydın ekleneceğini, kaçının güncelleneceğini ve alınamayacak satırları nedeniyle birlikte gösterir.", "**İçe aktar** düğmesiyle kaydedin. Hatalı satırlar atlanır, ötekiler alınır."] },
            { shot: "import", alt: "Araçları içe aktar penceresi: dosya bırakma alanı ve boş şablon bağlantısı" },
            { shot: "import-check", alt: "Kontrol sonucu: 3 araç eklenecek, 6 araç güncellenecek; alınamayacak 1 satır nedeniyle birlikte" },
            { tip: "Alınamayan satırları **Bu satırları indir** ile ayrı bir dosya olarak alın, düzeltip yalnızca onları yeniden yükleyin." },
          ],
        },
        {
          id: "sutunlar",
          title: "Sütunları kontrol edin",
          blocks: [
            { p: "Panel sütunları adından tanır: “Plaka no”, “Sürücü adı soyadı”, “Güncel km” gibi yaygın adlar kendiliğinden eşleşir. **… sütun eşleşti** satırını açarsanız dosyanızdaki her sütunun karşılığını görürsünüz." },
            { shot: "import-columns", alt: "Sütun eşleştirme tablosu: dosyadaki sütun, örnek değer ve Seferhane’deki karşılığı" },
            { list: ["Yanlış ya da boş kalan bir sütunun karşılığını listeden seçin; almak istemediğinizde **Kullanma** kalsın.", "Dosyanızda olmayan ama gerekli bir bilgi varsa pencere bir kez sorar. Örneğin bütün araçlar çekiciyse **Tür** için “Çekici” seçmeniz yeterlidir; değer yalnızca yeni eklenen kayıtlara yazılır."] },
            {
              table: {
                head: ["Liste", "Neler alınır?"],
                rows: [
                  ["Müşteriler", "Firma adı, Sektör, Vergi no, Yetkili, E-posta, Telefon, Ülke"],
                  ["Araçlar", "Plaka, Marka / model, Yıl, Tür, Kasa tipi, Kapasite, Sahiplik, Kilometre, Şoför, Dorse plakası"],
                  ["Çalışanlar", "Ad soyad, Görev, Telefon, E-posta, İşe giriş, Departman, SRC, Araç plakası"],
                  ["Belge tarihleri", "Araçlarda plaka, şoförlerde ad soyad; yanında her belge için bir bitiş tarihi sütunu (Muayene, Trafik sigortası, Ehliyet…)"],
                  ["Yakıt ve HGS ekstresi", "Plaka, tarih, saat ve tutar. Bkz. [Araç masrafları](vehicle-costs#ekstre)"],
                ],
              },
            },
          ],
        },
        {
          id: "ne-olur",
          title: "Kayıtlı olanlara ne olur?",
          blocks: [
            { list: ["**Aynı kayıt ikinci kez açılmaz.** Kayıtlı plakanın, firmanın ya da çalışanın bilgileri dosyadakilerle güncellenir.", "**Boş hücre bilgi silmez.** Yalnızca dolu hücreler yazılır; bütün kilometreleri güncellemek için plaka ve kilometre sütunu yeter.", "**Dorse plakası** kayıtlı değilse o plakayla yeni bir dorse kaydı açılır ve çekicisine bağlanır.", "**Belge tarihinde ileri olan kalır.** Panelde daha geç bitiş tarihli bir belge varsa dosyadaki eski tarih onu değiştirmez."] },
          ],
        },
        {
          id: "belge-tarihleri",
          title: "Belge tarihleri aynı dosyadaysa",
          blocks: [
            { p: "Araç ve şoför listelerinde muayene, sigorta, ehliyet gibi tarihler çoğu zaman yan sütunlardadır. Panel bunları görünce **Bu dosyada belge tarihleri de var** der. Listeyi aktardıktan sonra **Onları da aktar**’a basın; aynı dosyayı yeniden seçmeniz gerekmez." },
            { p: "Yalnızca tarihleri aktaracaksanız **Belge & uyum › İçe aktar**’ı kullanın. Boş şablonda kayıtlı araçlarınız ya da şoförleriniz yazılı gelir; tarihleri doldurup yüklersiniz." },
          ],
        },
        {
          id: "bilinmesi-gerekenler",
          title: "Bilmeniz gerekenler",
          blocks: [
            { list: ["Bir dosyada en fazla **2.000 satır** olabilir; ekstrelerde sınır **20.000 satır**dır.", "Listeniz yoksa penceredeki **Boş şablonu indirin** bağlantısıyla başlayın.", "Seferler, tarifeler, elle girilen araç masrafları ve cari açılış bakiyeleri dosyayla aktarılmaz; panelden girilir."] },
            { tip: "Önce çalışanları, sonra araçları aktarın. Araç listesindeki şoför adları kayıtlı çalışanlarla eşleşir ve atamalar kendiliğinden yapılır." },
          ],
        },
      ],
      related: ["setup-employees", "setup-vehicles", "setup-customers", "vehicle-costs"],
      keywords: "excel csv içe aktar toplu yükleme şablon veri taşıma import xlsx sütun eşleştirme liste yükle",
    },
    {
      slug: "upload-documents",
      title: "Araç ve şoför belgelerini yükleme",
      description: "Ruhsat, muayene, sigorta, ehliyet, SRC… bitiş tarihiyle yükleyin ya da tarihleri Excel’den aktarın, gerisini panel takip etsin.",
      purpose: "Belgeleri tek yerde toplar ve bitiş tarihlerini izler. Süresi dolan belgeyle yanlışlıkla sefere çıkılmasını engeller.",
      when: ["Kurulumda, araç ve şoförleri ekledikten sonra", "Yeni araç ya da şoför geldiğinde", "Bir belge yenilendiğinde"],
      who: "Şirket yöneticisi, Müdür, Filo, Kalite; Operasyon ve İK yükler, onaya düşer",
      place: "Belge & uyum › Belge yükle",
      before: ["[Zorunlu belgeler](required-documents) listesini belirleyin.", "Araç ve şoför kayıtlarını açın."],
      sections: [
        {
          id: "yukleyin",
          title: "Belgeyi yükleyin",
          blocks: [
            { steps: ["**Belge & uyum**’da **Belge yükle**’ye basın.", "**Belge adı**nı yazın. Zorunlu listedeki adla aynı olsun (ör. “Muayene”), böylece eksikler listesinden düşer.", "**Belge sahibi**ni seçin: Araç, Şoför, Şirket, Müşteri sözleşmesi ya da Operasyon; ardından plakayı, şoförü veya müşteriyi belirtin.", "**Bitiş tarihi**ni girin. Belgenin süresi yoksa **Süresiz belge**’yi işaretleyin.", "**Sorumlu** seçin; süre yaklaştığında kimin ilgileneceği belli olsun.", "Dosyayı seçin ya da pencereye bırakın, **Belgeyi yükle**’ye basın."] },
            { shot: "document-upload", alt: "Belge yükle penceresi: belge adı, belge sahibi, plaka, bitiş tarihi, sorumlu ve dosya alanı" },
            { p: "PDF, JPG, PNG, WEBP ve HEIC dosyaları yüklenebilir; telefonla çekilmiş fotoğraf yeterlidir." },
          ],
        },
        {
          id: "kisayol",
          title: "En hızlı yol: Eksik belgeler sekmesi",
          blocks: [
            { p: "**Eksik belgeler** sekmesi hangi araçta ya da şoförde neyin eksik olduğunu satır satır gösterir. Satırdaki **Yükle** düğmesi belge adını ve sahibini doldurulmuş hâlde açar; size tarihi ve dosyayı girmek kalır." },
            { shot: "documents-missing", alt: "Eksik belgeler sekmesi: eksik SRC belgesi için Yükle düğmesi ve onay bekleyen psikoteknik" },
          ],
        },
        {
          id: "excelden",
          title: "Tarihler Excel’deyse: topluca aktarın",
          blocks: [
            { p: "Yüzlerce belgeyi tek tek yüklemeden takibe başlayabilirsiniz. Bitiş tarihleri aktarıldığında süre takibi, uyarılar ve planlama kontrolü hemen çalışır; belgenin dosyasını sonradan eklersiniz." },
            { steps: ["**Belge & uyum**’da **İçe aktar**’a basın.", "**Araçlar** ya da **Şoförler** seçin.", "Listenizi bırakın: her satırda plaka (ya da ad soyad), yanında belgelerin bitiş tarihleri. Listeniz yoksa boş şablonu indirin; araçlarınız ve şoförleriniz içinde yazılı gelir.", "Sonucu kontrol edip içe aktarın."] },
            { info: "Panelde daha ileri tarihli bir belge varsa dosyadaki tarih onu değiştirmez. Ayrıntısı: [Toplu veri aktarımı](setup-data-import)." },
          ],
        },
        {
          id: "onay",
          title: "Yüklediğim belge neden “Onay bekliyor”?",
          blocks: [
            { p: "Belge onaylama yetkiniz varsa yüklediğiniz belge hemen geçerli olur. Yetkiniz yoksa belge **Onay bekliyor** durumuna düşer ve onaylanana kadar geçerli sayılmaz. Bkz. [Belgeleri izleme, yenileme ve onaylama](document-compliance)." },
          ],
        },
      ],
      related: ["document-compliance", "expiring-documents", "vehicle-check"],
      keywords: "evrak yükle ruhsat muayene kasko sigorta ehliyet src bitiş tarihi fotoğraf excel tarih aktar",
    },
  ],
};
