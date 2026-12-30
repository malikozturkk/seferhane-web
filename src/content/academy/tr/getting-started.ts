import type { GuideCategory } from "../types";

export const gettingStarted: GuideCategory = {
  id: "getting-started",
  title: "Başlangıç",
  description: "Seferhane’nin mantığı, ilk giriş ve panelin ana hatları.",
  guides: [
    {
      slug: "what-is-seferhane",
      title: "Seferhane nedir, nasıl çalışır?",
      description: "Bir yükün talepten tahsilata kadar panelde izlediği yol ve modüllerin görev dağılımı.",
      purpose: "Seferhane; seferlerinizi, belgelerinizi, filonuzu, müşterilerinizi ve paranızı tek bir panelde toplar. Bir bilgi bir kez girilir, gerekli olduğu her yerde kendiliğinden görünür.",
      when: ["Paneli ilk kez kullanmaya başlarken", "Ekibe yeni katılan birine sistemi anlatırken", "Bir işin hangi modülde yapıldığını bulurken"],
      who: "Paneli kullanan herkes",
      place: "Bütün panel",
      sections: [
        {
          id: "bir-yukun-yolculugu",
          title: "Bir yükün paneldeki yolculuğu",
          blocks: [
            { p: "Seferhane’deki hemen her iş aynı hat üzerinde ilerler. Bu sırayı bilirseniz hangi ekranda ne yapacağınızı da bilirsiniz." },
            {
              steps: [
                "**Teklif:** Müşteriye fiyat verirsiniz, müşteri kendi sayfasından kabul eder. Bkz. [Teklif hazırlama ve gönderme](quotes).",
                "**Planlama:** Yük bekleyen yüklere düşer ya da doğrudan araca atanır. Bkz. [Sefer planlama tahtası](planning).",
                "**Sefer dosyası:** Atama yapılınca dosya açılır; yükleme, yol ve teslimat adımları burada işlenir. Bkz. [Sefer dosyası ve adımlar](trip-file).",
                "**Giderler:** Yakıt, HGS ve şoförün masrafları girilir; şoförün ödedikleri avans hesabından düşer. Bkz. [Sefer giderleri](trip-costs).",
                "**Belgeler ve kapanış:** İrsaliye, kantar fişi ve teslimat kanıtı (POD) yüklenir. Son belgeyle birlikte dosya kendiliğinden kapanır. Bkz. [Sefer belgeleri ve POD](trip-documents).",
                "**Fatura:** Kapanan sefer faturalanacaklar listesine düşer, fatura dosyası hazırlanır. Bkz. [Fatura dosyası hazırlama](invoices).",
                "**Tahsilat:** Alacak cari hesaba işlenir, ödeme gelince kapatılır. Bkz. [Tahsilat takibi](collections).",
              ],
            },
          ],
        },
        {
          id: "moduller",
          title: "Hangi iş hangi modülde?",
          blocks: [
            { p: "Sol menü altı gruba ayrılır. Menüde yalnızca rolünüzün ve paketinizin açtığı modülleri görürsünüz." },
            {
              table: {
                head: ["Grup", "Modüller", "Burada ne yapılır?"],
                rows: [
                  ["Operasyon", "Genel bakış, Sefer planlama, Operasyon dosyaları", "Günün özeti, araç–yük eşleştirme, seferlerin takibi"],
                  ["Uyum & belge", "Belge & uyum, Kalite & denetim", "Araç, şoför ve şirket belgeleri; denetim, uygunsuzluk ve eğitim"],
                  ["Kaynaklar", "Filo & bakım, Çalışanlar & İK", "Araç ve dorse kartları, bakım, masraf; çalışan, izin ve avans hesapları"],
                  ["Ticari", "Müşteri & teklif, Maliyet & kârlılık, Fatura & tahsilat, Cari hesaplar", "Müşteri ilişkisi, fiyat, kâr ve para takibi"],
                  ["Yönetim", "Görev & iş akışı, Hasar & şikâyet, Duyurular, Raporlar & analitik, Otomasyon, Müşteri portalı", "Ekibin işleri, sorunların çözümü, raporlama"],
                  ["Sistem", "Ayarlar & kullanıcılar", "Şirket bilgileri, kullanıcılar, zorunlu belgeler, paket"],
                ],
              },
            },
          ],
        },
        {
          id: "temel-kurallar",
          title: "Her ekranda geçerli dört kural",
          blocks: [
            {
              list: [
                "**Kayıtlar silinmez.** Belge arşivlenir, sefer iptal edilir, çalışan “Ayrıldı” olur. Geçmiş her zaman yerinde durur.",
                "**Para hareketi değiştirilmez, geri alınır.** Yanlış girilen bir tahsilatı geri alıp doğrusunu yazarsınız; ikisi de kayıtlarda kalır.",
                "**Her işlem iz bırakır.** Kimin, neyi, ne zaman değiştirdiği [aktivite kayıtlarında](activity-log) görünür.",
                "**Şoförler kullanıcı değildir.** Fotoğraf ve bilgileri WhatsApp gibi bir yoldan ofise iletirler, dosyaya ofis ekibi işler.",
              ],
            },
            { info: "Seferhane faturayı hazırlar ama kesmez. Resmî fatura, kullandığınız muhasebe programında (ERP) kesilmeye devam eder." },
          ],
        },
      ],
      related: ["step-by-step-setup", "navigation", "glossary"],
      keywords: "tanıtım genel akış süreç modüller",
    },
    {
      slug: "step-by-step-setup",
      title: "Adım adım kurulum",
      description: "Boş bir çalışma alanından ilk sefere kadar yapılacakların doğru sırası.",
      purpose: "Kurulumu doğru sırayla yaparsanız ilk seferi açtığınızda araç, şoför, müşteri ve zorunlu belgeler hazır olur; hiçbir ekranda geri dönmeniz gerekmez.",
      when: ["Seferhane’yi yeni kullanmaya başlarken", "Yeni bir şirket için çalışma alanı açıldığında", "Eksik kalan kurulum adımlarını kontrol ederken"],
      who: "Şirket yöneticisi",
      place: "Ayarlar & kullanıcılar, Çalışanlar & İK, Filo & bakım, Müşteri & teklif",
      before: ["Vergi numarası, adres ve şirket logonuz", "Elinizdeki araç, dorse ve şoför listeleri; Excel’i olduğu gibi kullanabilirsiniz", "Muayene, sigorta ve ehliyet bitiş tarihlerinin listesi", "Çalıştığınız müşterilerin listesi"],
      sections: [
        {
          id: "sirket",
          title: "1. Şirketi tanımlayın",
          blocks: [
            {
              steps: [
                "[Davet e-postanızdaki bağlantıyla](sign-in) şifrenizi belirleyip panele girin.",
                "[Şirket bilgilerini ve logonuzu](setup-company) girin.",
                "[Zorunlu belgeleri](required-documents) seçin: hangi seferde, araçta, dorsede ve şoförde ne istenecek?",
                "[Bildirim tercihlerini](notifications) gözden geçirin.",
              ],
            },
            { tip: "Zorunlu belgeleri ilk seferden önce belirleyin. Yeni açılan her sefer dosyası o anki listeyi alır; açık dosyalar sonradan değişmez." },
          ],
        },
        {
          id: "ekip",
          title: "2. Ekibi ve filoyu ekleyin",
          blocks: [
            {
              steps: [
                "Paneli kullanacak ofis ekibini [davet edin ve rollerini verin](setup-users).",
                "[Çalışanları ve şoförleri](setup-employees) ekleyin.",
                "[Araçları ve dorseleri](setup-vehicles) ekleyin, şoförlerini atayın.",
                "[Belgelerin bitiş tarihlerini](upload-documents) girin.",
                "[Bakım aralığını](maintenance) bir kez verin; sıradaki bakımlar kendiliğinden hesaplanır.",
              ],
            },
            { tip: "Bunların hiçbirini tek tek yazmanız gerekmez. Elinizdeki Excel listelerini [olduğu gibi yükleyin](setup-data-import); 500 araçlık bir liste birkaç saniyede aktarılır." },
            { p: "Önce şoförleri, sonra araçları aktarın: araç listenizde şoför adı ya da dorse plakası varsa eşleştirme de kendiliğinden yapılır." },
          ],
        },
        {
          id: "musteri",
          title: "3. Müşterileri ve borç–alacağı girin",
          blocks: [
            {
              steps: [
                "[Müşteri kartlarını](setup-customers) açın ya da topluca aktarın.",
                "Anlaşmalı fiyatlarınız varsa [tarife](tariffs) olarak ekleyin; sefer açarken fiyat kendiliğinden yazılır.",
                "Seferhane’den önceki açık borç ve alacakları [cari hesaplara](customer-accounts) yazın.",
              ],
            },
          ],
        },
        {
          id: "ilk-sefer",
          title: "4. İlk seferi uçtan uca deneyin",
          blocks: [
            {
              steps: [
                "[Yeni sefer oluşturun](first-trip) ve aracın uygunluk sonucunu okuyun.",
                "[Planı şoföre iletin](driver-dispatch).",
                "Seferi [adım adım ilerletin](trip-file): yükleme, yola çıkış, varış, teslim.",
                "[Giderleri](trip-costs) girin, [belgeleri yükleyin](trip-documents); son belgeyle [dosya kapanır](trip-closing).",
                "[Fatura dosyasını](invoices) hazırlayın.",
              ],
            },
            { info: "Bu sırayı bir kez tamamladığınızda günlük işin tamamını yapmış olursunuz. Sonrasında ekibinizle rolleri paylaşmak yeterlidir." },
          ],
        },
        {
          id: "kontrol",
          title: "Kurulum bitti mi? Kontrol listesi",
          blocks: [
            {
              table: {
                head: ["Kontrol", "Nereden bakılır?"],
                rows: [
                  ["Teklif sayfasında logomuz görünüyor", "Ayarlar & kullanıcılar › Şirket bilgileri"],
                  ["Eksik belge kalmadı", "Belge & uyum › Eksik belgeler"],
                  ["Her yük aracının şoförü, her çekicinin dorsesi var", "Filo & bakım › Araçlar"],
                  ["Araçların bakım aralığı girildi", "Filo & bakım › Araç maliyetleri › Sıradaki bakımlar"],
                  ["Ofis ekibi davetini kabul etti", "Ayarlar & kullanıcılar › Kullanıcılar & roller"],
                  ["Müşterilerin yetkili e-postası yazılı", "Müşteri & teklif › Müşteriler"],
                ],
              },
            },
          ],
        },
      ],
      related: ["setup-company", "setup-data-import", "first-trip"],
      keywords: "onboarding kurulum sırası başlangıç kontrol listesi",
    },
    {
      slug: "sign-in",
      title: "Davet, giriş ve şifre",
      description: "Davetle hesap açma, panele giriş, şifre yenileme ve çalışma alanları arasında geçiş.",
      purpose: "Her kullanıcı kendi e-postası ve şifresiyle girer. Tek hesapla birden fazla şirketin çalışma alanında bulunabilirsiniz.",
      when: ["Size davet e-postası geldiğinde", "Panele ilk kez veya yeniden girerken", "Şifrenizi unuttuğunuzda ya da değiştirmek istediğinizde"],
      who: "Paneli ve müşteri portalını kullanan herkes",
      place: "panel.seferhane.com",
      sections: [
        {
          id: "daveti-kabul",
          title: "Daveti kabul edin",
          blocks: [
            { p: "Seferhane’ye davetle girilir. Yöneticiniz sizi eklediğinde e-postanıza bir bağlantı gelir." },
            { steps: ["E-postadaki bağlantıyı açın.", "Adınızı kontrol edin ve en az 8 karakterlik bir **Şifre** belirleyin.", "**Hesabı oluştur ve katıl** düğmesine basın; panel açılır."] },
            { shot: "invite", alt: "Academy çalışma alanına katılım ekranı: ad soyad, şifre ve Hesabı oluştur ve katıl düğmesi" },
            { info: "Davet bağlantısı 7 gün geçerlidir. Süresi dolduysa yöneticinizden kullanıcı listesindeki **Yenile** düğmesine basmasını isteyin." },
            { p: "**Zaten bir Seferhane hesabınız varsa** e-posta gelmez. Davet, panelde bildirimlerinizde ve çalışma alanı seçim ekranında görünür; oradan **Kabul et** ya da **Reddet** dersiniz." },
          ],
        },
        {
          id: "giris",
          title: "Panele girin",
          blocks: [
            { steps: ["Tarayıcınızda **panel.seferhane.com** adresini açın.", "**E-posta** ve **Şifre** alanlarını doldurup **Giriş yap** düğmesine basın.", "Tek bir çalışma alanınız varsa doğrudan açılır; birden fazlaysa listeden seçersiniz."] },
            { shot: "login", alt: "Seferhane giriş ekranı: e-posta, şifre, Giriş yap düğmesi ve Şifremi unuttum bağlantısı" },
            { p: "Şirketinizin kendi adresini (örneğin **sirketiniz.seferhane.com**) de kullanabilirsiniz; oturumunuz kapalıysa sizi aynı giriş ekranına götürür." },
          ],
        },
        {
          id: "sifre",
          title: "Şifrenizi yenileyin veya değiştirin",
          blocks: [
            { list: ["**Unuttuysanız:** giriş ekranındaki **Şifremi unuttum** bağlantısına basın, e-postanıza gelen bağlantıdan yeni şifre belirleyin.", "**Değiştirmek isterseniz:** sağ üstteki kullanıcı menüsünden **Şifre değiştir**’i seçin."] },
            { shot: "user-menu", alt: "Kullanıcı menüsü: Hesap & ayarlar, Müşteri portalı, Panel dili, Şifre değiştir, Uygulama hakkında, Çıkış yap" },
            { tip: "Ortak bir bilgisayarda çalışıyorsanız işiniz bitince **Çıkış yap**’ı seçin; bütün çalışma alanlarındaki oturumunuz birlikte kapanır." },
          ],
        },
        {
          id: "dil",
          title: "Panel dilini değiştirin",
          blocks: [
            { steps: ["Sağ üstteki kullanıcı menüsünden **Panel dili**’ni seçin. Ayarları görebiliyorsanız **Ayarlar & kullanıcılar › Dil** sekmesi de aynı işi yapar.", "**Türkçe** veya **English** seçeneğini işaretleyin.", "**Dili değiştir** düğmesine basın; sayfa seçtiğiniz dilde yeniden açılır."] },
            { shot: "settings-language", alt: "Ayarlar sayfasındaki Dil sekmesi: Türkçe ve English seçenekleri, Dili değiştir düğmesi" },
            { info: "Dil yalnızca size aittir: ekibinizdeki diğer kişilerin paneli değişmez. Seçiminiz hesabınızda saklanır, başka bir bilgisayardan girdiğinizde de geçerlidir. Panelin size gönderdiği e-postalar da bu dilde gelir." },
          ],
        },
      ],
      related: ["navigation", "setup-users"],
      keywords: "login parola şifremi unuttum davetiye hesap açma çalışma alanı dil ingilizce english türkçe language",
    },
    {
      slug: "navigation",
      title: "Paneli tanıyın",
      description: "Sol menü, hızlı arama, bildirimler, yardım ve telefonda kullanım.",
      purpose: "Panelin sabit bölümlerini bir kez öğrenmeniz yeterli: menü, arama ve bildirimler her sayfada aynı yerdedir.",
      when: ["Panele ilk girişte", "Bir sefer, plaka ya da müşteriyi hızla bulmak isterken", "Sizden beklenen işleri görmek isterken"],
      who: "Paneli kullanan herkes",
      place: "Her sayfada; sol menü ve üst çubuk",
      sections: [
        {
          id: "ekranin-bolumleri",
          title: "Ekranın bölümleri",
          blocks: [
            { shot: "panel-tour", alt: "Panelin ana ekranı; menü, arama, ana işlem düğmesi, bildirimler, kullanıcı menüsü ve Rehber bağlantısı numaralı işaretlerle gösterilmiş" },
            {
              legend: [
                "**Çalışma alanı:** Hangi şirkette olduğunuzu gösterir. Birden fazla şirketiniz varsa buradan geçersiniz.",
                "**Hızlı erişim:** Kayıt ve sayfa araması. Kısayolu **⌘K** (Windows’ta **Ctrl+K**).",
                "**Menü:** Modüller. Yanındaki sayılar ilgilenmeniz gereken kayıtları gösterir.",
                "**Ana işlem düğmesi:** Her sayfanın sağ üstünde, o sayfada en çok yapılan iş durur (Yeni sefer, Araç ekle, Belge yükle…).",
                "**Bildirimler:** Size gelen onaylar, uyarılar, duyurular ve davetler.",
                "**Kullanıcı menüsü:** Ayarlar, şifre değiştirme ve çıkış.",
                "**Rehber:** O sayfanın nasıl kullanıldığını anlatan rehberi açar.",
              ],
            },
          ],
        },
        {
          id: "yardim",
          title: "Takıldığınızda rehberi açın",
          blocks: [
            { p: "Her sayfanın başlığında **Rehber** bağlantısı vardır; bulunduğunuz sayfayı anlatan rehber yeni sekmede açılır. Sol menünün altındaki **Yardım merkezi** aynı rehberi, bütün rehberleri ve destek bilgilerini tek pencerede toplar." },
            { shot: "help", alt: "Yardım merkezi penceresi: Bu sayfanın rehberi, Tüm rehberler ve destek iletişim bilgileri" },
          ],
        },
        {
          id: "hizli-arama",
          title: "Bir kaydı saniyeler içinde bulun",
          blocks: [
            { p: "Sefer numarası, plaka, müşteri, çalışan ya da belge adı yazın. Sonuca bastığınızda kayıt doğrudan açılır." },
            { shot: "search", alt: "Hızlı erişim penceresinde AKD 101 araması: seferler, araç ve şoför sonuçları" },
          ],
        },
        {
          id: "bildirimler",
          title: "Bildirimleri okuyun",
          blocks: [
            { p: "Zil simgesindeki nokta okunmamış bildirim olduğunu söyler. Bildirime basınca ilgili kayıt açılır; hepsini birden kapatmak için **Tümünü okundu işaretle**’yi kullanın." },
            { shot: "notifications", alt: "Bildirimler penceresi: bakımı yaklaşan araçlar, vadesi gelen ve geçen ödemeler" },
            { p: "Hangi konularda bildirim gideceğini şirketiniz belirler. Bkz. [Bildirim tercihleri](notifications)." },
          ],
        },
        {
          id: "telefonda",
          title: "Telefonda kullanın",
          blocks: [
            { p: "Panel telefonun tarayıcısında da çalışır; uygulama indirmeniz gerekmez. Sol üstteki üç çizgi menüyü açar, tablolar yana kaydırılır. Sahadan durum güncellemek veya belge fotoğrafı yüklemek için yeterlidir." },
            { phones: [{ shot: "mobile-dashboard", alt: "Telefonda genel bakış ekranı" }, { shot: "mobile-trip", alt: "Telefonda sefer dosyası: Varış yaptı düğmesi ve seferin yolculuğu" }] },
          ],
        },
      ],
      related: ["lists", "dashboard", "glossary"],
      keywords: "menü arama kısayol mobil telefon bildirim zil yardım merkezi rehber",
    },
    {
      slug: "lists",
      title: "Listelerle çalışmak",
      description: "Bütün modüllerde aynı olan arama, filtre, sekme, sıralama ve dışa aktarma.",
      purpose: "Seferhane’deki bütün listeler aynı düzendedir. Bir listeyi kullanmayı öğrendiğinizde hepsini öğrenmiş olursunuz.",
      when: ["Çok sayıda kayıt içinden aradığınızı bulurken", "Belirli bir müşterinin, aracın ya da durumun kayıtlarını süzerken", "Bir listeyi Excel’de açmak isterken"],
      who: "Paneli kullanan herkes",
      place: "Liste bulunan bütün sayfalar",
      sections: [
        {
          id: "liste-duzeni",
          title: "Bir listenin bölümleri",
          blocks: [
            { shot: "list-anatomy", alt: "Müşteri listesi; sekmeler, arama, filtrele, içe aktar, dışa aktar ve satır numaralı işaretlerle gösterilmiş" },
            {
              legend: [
                "**Sekmeler** aynı modülün alt listelerini açar.",
                "**Arama** yazdıkça listeyi daraltır.",
                "**Filtrele** ayrıntılı süzme panelini açar.",
                "**İçe aktar** kayıtları Excel’den topluca ekler (müşteri, araç, çalışan ve belge listelerinde).",
                "**Dışa aktar** gördüğünüz listeyi indirir.",
                "**Satıra basın:** kaydın ayrıntısı açılır.",
              ],
            },
            { p: "Yanında ok bulunan sütun başlığına basarak listeyi o sütuna göre sıralayabilirsiniz." },
          ],
        },
        {
          id: "filtreleme",
          title: "Filtreleyin",
          blocks: [
            { steps: ["**Filtrele** düğmesine basın.", "Bir özelliği açıp istediğiniz değerleri işaretleyin.", "**Uygula**’ya basın. Seçtikleriniz listenin üstünde etiket olarak görünür; etiketteki çarpıyla kaldırırsınız."] },
            { shot: "filter-panel", alt: "Filtreler paneli: sefer durumları, müşteri, operasyon tipi ve araç tipi" },
            { info: "Aynı özellikte birden fazla değer seçerseniz herhangi birine uyanlar gelir. Farklı özelliklerde seçim yaparsanız hepsine birden uyanlar gelir." },
          ],
        },
        {
          id: "toplu",
          title: "Birçok kayıtta aynı işi yapın",
          blocks: [
            { p: "Satırların başında kutu bulunan listelerde işaretlediğiniz kayıtlarla topluca işlem yaparsınız; düğmeler listenin üstünde çıkar." },
            { list: ["**Operasyon dosyaları:** durumu değiştirme, seçilenleri dışa aktarma.", "**Araçlar:** bakım aralığı verme.", "**Tarifeler:** zam yapma.", "**Faturalanacak seferler:** tek fatura dosyasında birleştirme."] },
            { p: "Başlıktaki kutu sayfadaki bütün satırları işaretler. Liste birkaç sayfaysa hepsini birden seçme seçeneği de çıkar. Yapılamayan kayıt olursa hangisi olduğu ve nedeni gösterilir." },
          ],
        },
        {
          id: "disa-aktarma",
          title: "Excel’e aktarın",
          blocks: [
            { p: "**Dışa aktar**, listeyi Excel’de açılan bir CSV dosyası olarak indirir. Dosyada ekrandaki arama, sekme, filtre ve sıralama geçerlidir ve **bütün sayfalar** bulunur." },
            { tip: "Yalnızca birkaç seferi indirmek için operasyon dosyaları listesinde satırları işaretleyip **Seçilenleri dışa aktar**’ı kullanın." },
          ],
        },
      ],
      related: ["navigation", "data-export", "setup-data-import"],
      keywords: "filtre arama sıralama csv excel dışa aktar liste tablo toplu işlem seç",
    },
    {
      slug: "glossary",
      title: "Sözlük ve durumlar",
      description: "Panelde geçen terimlerin ve renkli durum etiketlerinin anlamı.",
      purpose: "Bir terimin ya da durum etiketinin ne anlattığını tek yerden görün.",
      when: ["Bir kısaltmanın anlamını merak ettiğinizde", "Bir kaydın neden kırmızı ya da sarı göründüğünü anlamak istediğinizde"],
      who: "Paneli kullanan herkes",
      place: "Bütün panel",
      sections: [
        {
          id: "terimler",
          title: "Terimler",
          blocks: [
            {
              table: {
                head: ["Terim", "Anlamı"],
                rows: [
                  ["Çalışma alanı", "Şirketinizin Seferhane’deki kapalı alanı. Verileriniz başka şirketlerle karışmaz."],
                  ["Operasyon dosyası", "Bir sefere ait her şeyin durduğu dosya. “Sefer dosyası” ile aynı şeydir."],
                  ["Yük talebi", "Müşterinin istediği, henüz araca atanmamış yük."],
                  ["POD", "Teslimat kanıtı: teslim alanın imzaladığı belge veya fotoğrafı."],
                  ["CMR", "Uluslararası karayolu taşıma senedi."],
                  ["Navlun", "Taşıma ücreti; seferin geliridir."],
                  ["Dorse", "Çekicinin çektiği, yükün taşındığı kısım. Kendi plakası, muayenesi ve bakımı vardır."],
                  ["Parsiyel yük", "Aracın tamamını doldurmayan yük; aynı araçta başka müşterilerin yükleriyle birlikte gider."],
                  ["Avans hesabı", "Çalışana verilen para, onun yolda harcadığı ve geri verdiği tutarların toplandığı tek hesap."],
                  ["Tevkifat", "KDV’nin müşteri tarafından doğrudan vergi dairesine ödenen kısmı."],
                  ["Cari hesap", "Bir firmayla aranızdaki toplam borç ve alacak."],
                  ["SLA", "Şikâyet ve hasarlarda ilk yanıt için tanınan süre."],
                  ["DÖF", "Düzeltici ve önleyici faaliyet: uygunsuzluğun tekrarını önleyen işlem."],
                  ["SRC, Psikoteknik", "Ticari araç şoförlerinde aranan mesleki yeterlilik belgesi ve raporu."],
                  ["ERP", "Faturayı kestiğiniz muhasebe programı."],
                ],
              },
            },
          ],
        },
        {
          id: "sefer-durumlari",
          title: "Sefer durumları",
          blocks: [
            {
              table: {
                head: ["Durum", "Ne anlatır?"],
                rows: [
                  ["Planlandı", "Araç ve şoför belli, sefer henüz şoföre iletilmedi."],
                  ["Şoföre iletildi", "Şoföre haber verildi, yükleme bekleniyor."],
                  ["Yüklemede", "Araç yükleme noktasında."],
                  ["Yolda", "Araç teslimat noktasına gidiyor."],
                  ["Varış yaptı", "Araç teslimat noktasında, teslim bekleniyor."],
                  ["Teslim edildi", "Yük teslim edildi, dosya henüz kapanmadı."],
                  ["Evrak bekliyor", "Teslim edildi ama zorunlu belgeleri eksik."],
                  ["Tamamlandı", "Belgeler tamam, dosya kapatıldı; faturaya hazır."],
                  ["İptal edildi", "Sefer yapılmayacak; dosya kayıtlarda durur."],
                ],
              },
            },
            { p: "Durumun yanında ayrıca **Gecikti** görürseniz planlanan teslim zamanı geçmiş, **Fiyat bekliyor** görürseniz navlun henüz girilmemiş demektir." },
          ],
        },
        {
          id: "renkler",
          title: "Renkler",
          blocks: [
            { list: ["**Yeşil:** tamam, geçerli veya aktif.", "**Mavi:** planlandı ya da sürüyor.", "**Sarı:** yaklaşıyor, bekliyor; bakmakta yarar var.", "**Kırmızı:** gecikti, süresi doldu veya eksik; işlem gerekir."] },
          ],
        },
      ],
      related: ["what-is-seferhane", "trip-file", "document-compliance"],
      keywords: "terimler kısaltma pod cmr sla döf navlun tevkifat durum renk etiket dorse parsiyel avans hesabı fiyat bekliyor",
    },
  ],
};
