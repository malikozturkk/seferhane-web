import type { GuideCategory } from "./types";

export const operations: GuideCategory = {
  id: "operations",
  title: "Operasyon",
  description: "Yük talebinden dosya kapanışına kadar günlük sefer işleri.",
  guides: [
    {
      slug: "dashboard",
      title: "Genel bakış",
      description: "Güne başlarken bakılacak ekran: bugünkü seferler, kâr ve sizden beklenen işler.",
      purpose: "Bütün modüllerin özetini tek ekranda gösterir. Neyin yolunda gittiğini ve neyin sizi beklediğini birkaç saniyede görürsünüz.",
      when: ["Her sabah güne başlarken", "Gün içinde geciken işleri kontrol ederken", "Yöneticiye kısa durum bilgisi verirken"],
      who: "Paneli kullanan ofis ekibi",
      place: "Operasyon › Genel bakış (panelin açılış sayfası)",
      sections: [
        {
          id: "ust-kutular",
          title: "Üstteki dört kutu",
          blocks: [
            { shot: "dashboard", alt: "Genel bakış: bugünkü seferler, sahadaki araçlar, haftalık brüt kâr, aksiyon bekleyenler, gelir-gider grafiği ve bugünkü operasyon" },
            { list: ["**Bugünkü seferler:** bugün yükleme, yol ya da teslimatı olan seferler.", "**Sahadaki araçlar:** şu an seferde olan ve müsait bekleyen araçlar.", "**Haftalık brüt kâr:** son 7 günde teslim edilen seferlerin geliri eksi girilen giderleri.", "**Aksiyon bekleyenler:** belge, sefer ve görevlerde ilgilenilmesi gerekenlerin toplamı."] },
            { p: "Kutulara bastığınızda ilgili liste açılır. Sağ üstteki kutudan **Genel müdür** (gelir ve kâr) ve **Operasyon müdürü** (günlük iş) görünümleri arasında geçebilirsiniz." },
          ],
        },
        {
          id: "dikkat",
          title: "Dikkat gerektirenler",
          blocks: [
            { p: "Sayfanın ortasındaki kartlar geciken seferleri, geciken görevleri, belge sorunlarını ve evrak bekleyen dosyaları ayrı ayrı gösterir. Her kartın altındaki bağlantı sizi doğrudan o listeye götürür. Güne bu bölümü boşaltarak başlamak iyi bir alışkanlıktır." },
            { shot: "dashboard-attention", alt: "Genel bakışın tamamı: dikkat gerektirenler kartları ve bugünün teslimatları tablosu" },
          ],
        },
        {
          id: "gider-girilmedi",
          title: "Kâr neden eksik görünüyor?",
          blocks: [
            { p: "Kâr, sefer dosyalarına girilen giderlerden hesaplanır. Gideri girilmemiş bir sefer varsa panel bunu **Gider girilmedi** notuyla belirtir; gideri girdiğinizde rakam kendiliğinden düzelir. Bkz. [Sefer giderleri](trip-costs)." },
          ],
        },
      ],
      related: ["trip-file", "tasks", "trip-profitability"],
      keywords: "dashboard ana sayfa özet kpi günlük",
    },
    {
      slug: "planning",
      title: "Sefer planlama tahtası",
      description: "Araçların gününü ve haftasını tek bakışta görün, boş araca yük yerleştirin.",
      purpose: "Hangi araç nerede, ne zaman boşalıyor ve hangi yük araç bekliyor sorularını tek ekranda yanıtlar.",
      when: ["Ertesi günün planını yaparken", "Gelen bir yüke uygun araç ararken", "Boş kalan aracı fark etmek için"],
      who: "Planlama, Operasyon, Müdür ve Şirket yöneticisi; Filo yalnızca görür",
      place: "Operasyon › Sefer planlama",
      sections: [
        {
          id: "tahta",
          title: "Tahtayı okuyun",
          blocks: [
            { shot: "planning-week", alt: "Haftalık planlama tahtası: solda bekleyen yükler, sağda araç satırları ve günlere yerleşmiş seferler" },
            { list: ["**Sol taraf:** araç bekleyen yükler.", "**Her satır bir araç:** plaka, şoför, kasa ve kapasite; altında belge ya da izin uyarısı.", "**Her kutu bir sefer:** müşteri, güzergâh, saat ve durum. Basınca sefer dosyası açılır.", "**Üstteki satır:** boş araç ve şoför sayısı, uyarı bulunan araçlar ve planlanan araç oranı."] },
            { p: "**Günlük** görünüm saatleri, **Haftalık** görünüm günleri gösterir. Oklarla önceki ve sonraki döneme geçer, sağdaki simgeyle tahta ile liste arasında değiştirirsiniz." },
            { shot: "planning-day", alt: "Günlük planlama tahtası: seferler saat çizelgesi üzerinde" },
          ],
        },
        {
          id: "yuk-yerlestirme",
          title: "Yükü araca yerleştirin",
          blocks: [
            { p: "Soldaki yük kartını tutup aracın ilgili günündeki kutuya bırakın ya da karttaki **Araç ata**’ya basın. İkisi de aynı pencereyi açar; atama siz onaylayınca yapılır. Ayrıntısı: [Yük talepleri ve araç atama](loads)." },
            { info: "“Önceki seferi henüz teslim edilmedi” yazan araç, teslim tarihi geçtiği hâlde hâlâ dolu görünen araçtır. Seferi teslim edildiyse dosyasını güncelleyin; araç boşa çıkar." },
          ],
        },
      ],
      related: ["loads", "vehicle-check", "driver-dispatch"],
      keywords: "plan takvim tahta haftalık günlük boş araç müsait sürükle bırak",
    },
    {
      slug: "loads",
      title: "Yük talepleri ve araç atama",
      description: "Müşteriden gelen yükü kaydedin, aracı belli olunca tek adımda sefere çevirin.",
      purpose: "Aracı henüz belli olmayan yükleri unutulmadan bekletir. Araç seçildiğinde yük, bilgileriyle birlikte sefer dosyasına dönüşür.",
      when: ["Müşteri yük bildirdi ama araç henüz belli değilse", "Birkaç yükü aynı anda planlarken", "İptal edilen bir seferin yükünü başka araca verirken"],
      who: "Planlama, Operasyon, Müdür ve Şirket yöneticisi",
      place: "Sefer planlama › Bekleyen yükler",
      sections: [
        {
          id: "talep-ekleyin",
          title: "Yük talebi ekleyin",
          blocks: [
            { steps: ["Bekleyen yükler listesinin altındaki **Yük talebi ekle**’ye basın.", "**Müşteri**, **Yükleme şehri** ve **Teslimat şehri**ni girin.", "Müşterinin istediği yükleme ve teslim tarihlerini yazın.", "**Navlun** girin; varsa yük, kasa tipi ve tonaj bilgisini ekleyin.", "**Yük talebini ekle**’ye basın. Yük, bekleyenler listesine düşer."] },
            { shot: "load-add", alt: "Yük talebi ekle penceresi: müşteri, şehirler, tarihler, yük, tonaj ve navlun" },
          ],
        },
        {
          id: "bekleyen-yukler",
          title: "Bekleyen yükleri izleyin",
          blocks: [
            { p: "Yükler tarihe göre sıralanır. Yükleme günü geçmiş olanlar kırmızı **Günü geçti** etiketiyle en üstte durur. Karttan yükü düzenleyebilir ya da neden yazarak iptal edebilirsiniz." },
            { shot: "planning-loads", alt: "Bekleyen yükler: günü geçmiş bir yük ve araç bekleyen diğer yükler" },
          ],
        },
        {
          id: "arac-atayin",
          title: "Araç atayın",
          blocks: [
            { steps: ["Kartta **Araç ata**’ya basın ya da kartı tahtada aracın gününe sürükleyin.", "Tarihleri kontrol edin; gerekirse değiştirin.", "**Araç & şoför** seçin ve altında çıkan uygunluk sonucunu okuyun.", "**Operasyon tipi**ni seçin; seferin zorunlu belgeleri buna göre gelir.", "İsterseniz **Şoför notu** yazın (giriş kapısı, irtibat kişisi…). Not, şoföre gidecek mesaja eklenir.", "**Sefere ata**’ya basın. Sefer dosyası açılır, yük bekleyenlerden çıkar."] },
            { shot: "load-assign", alt: "Yükü sefere ata penceresi: araç ve şoför atamaya uygun sonucu" },
            { p: "Araç uygun değilse düğme kapalı kalır ve nedeni yazılır. Bkz. [Araç ve şoför uygunluk kontrolü](vehicle-check)." },
          ],
        },
      ],
      related: ["planning", "vehicle-check", "first-trip"],
      keywords: "yük talebi bekleyen yük araç ata sefere ata navlun",
    },
    {
      slug: "first-trip",
      title: "Yeni sefer oluşturma",
      description: "Müşteri, güzergâh, tarih, araç ve navlunu tek ekranda girip sefer dosyasını açın.",
      purpose: "Aracı ve şoförü belli olan bir taşımayı doğrudan sefere çevirir. Sefer dosyası, zorunlu belge listesiyle birlikte hazır açılır.",
      when: ["Aracı belli olan bir iş aldığınızda", "Telefonla gelen acil bir yükü hemen planlarken", "Seferhane’de ilk seferinizi denerken"],
      who: "Planlama, Operasyon, Satış, Müdür ve Şirket yöneticisi",
      place: "Genel bakış, Sefer planlama veya Operasyon dosyaları › Yeni sefer",
      before: ["En az bir [müşteri](setup-customers), bir [araç](setup-vehicles) ve araca atanmış bir şoför."],
      sections: [
        {
          id: "olusturun",
          title: "Seferi oluşturun",
          blocks: [
            { p: "Yıldızlı alanlar yeterlidir; diğerlerini sonradan dosyadan tamamlayabilirsiniz." },
            { steps: ["**Yeni sefer** düğmesine basın.", "**Müşteri** seçin. Listede yoksa altındaki **Yeni müşteri** ile hemen ekleyin.", "**Yükleme şehri**, **Teslimat şehri** ve tarihleri girin. Saat yazarsanız çakışma kontrolü daha isabetli olur.", "**Operasyon tipi**ni seçin. Seferin zorunlu belgeleri buna göre gelir.", "**Navlun**u yazın. Müşteriyle bu hatta anlaşmanız varsa **Anlaşmalı fiyat** kutusu çıkar; **Bu fiyatı kullan** ile alana geçirin.", "**Araç & şoför** seçin ve uygunluk sonucunu okuyun.", "**Seferi oluştur**’a basın."] },
            { shot: "trip-new", alt: "Yeni sefer oluştur penceresi: müşteri, şehirler, tarihler, navlun, anlaşmalı fiyat önerisi ve uygun araç sonucu" },
          ],
        },
        {
          id: "istege-bagli",
          title: "İsteğe bağlı bilgiler",
          blocks: [
            { list: ["**Aracın tahmini dönüş tarihi:** araç teslimden sonra da bir süre dolu kalacaksa yazın. Boşsa araç teslim gününe kadar dolu sayılır.", "**Kasa tipi, tonaj ve yük açıklaması ekle:** yazarsanız seçtiğiniz araçla karşılaştırılır.", "**Dönüş yükü ekle:** araç dönüşte başka bir yük getirecekse. Bkz. [Uluslararası sefer ve dönüş yükü](international-trips)."] },
          ],
        },
        {
          id: "yuk-mu-sefer-mi",
          title: "Yük talebi mi, yeni sefer mi?",
          blocks: [
            {
              table: {
                head: ["Durum", "Kullanın"],
                rows: [
                  ["Araç belli, iş kesin", "Yeni sefer"],
                  ["Araç henüz belli değil", "[Yük talebi](loads)"],
                  ["Müşteri fiyat bekliyor", "[Teklif](quotes); kabul edilince sefere dönüştürürsünüz"],
                ],
              },
            },
          ],
        },
      ],
      related: ["vehicle-check", "trip-file", "tariffs"],
      keywords: "sefer aç sefer ekle operasyon dosyası oluştur navlun anlaşmalı fiyat",
    },
    {
      slug: "vehicle-check",
      title: "Araç ve şoför uygunluk kontrolü",
      description: "Araç seçtiğinizde panel belgeleri, izinleri, çakışmaları ve kapasiteyi sizin yerinize kontrol eder.",
      purpose: "Muayenesi bitmiş aracın, izindeki şoförün ya da dolu aracın yanlışlıkla sefere yazılmasını önler.",
      when: ["Yeni sefer açarken", "Yüke araç atarken", "Seferin aracını veya şoförünü değiştirirken"],
      who: "Sefer planlayan herkes",
      place: "Yeni sefer, Yükü sefere ata ve Araç / şoför değiştir pencereleri",
      sections: [
        {
          id: "uc-sonuc",
          title: "Üç sonuçtan birini görürsünüz",
          blocks: [
            {
              table: {
                head: ["Sonuç", "Anlamı", "Atama yapılır mı?"],
                rows: [
                  ["Yeşil", "Belgeler geçerli, tarihler boş", "Evet"],
                  ["Sarı", "Dikkat edilecek bir şey var, nedeni yazar", "Evet, karar sizin"],
                  ["Kırmızı", "Atamaya engel bir durum var, nedeni yazar", "Hayır"],
                ],
              },
            },
            { shot: "load-assign-blocked", alt: "Muayenesi dolan araç seçildiğinde çıkan kırmızı uyarı: Yola çıkış uygun değil" },
          ],
        },
        {
          id: "engeller",
          title: "Atamayı engelleyen durumlar",
          blocks: [
            {
              table: {
                head: ["Neden", "Ne yapmalı?"],
                rows: [
                  ["Aracın ya da şoförün bir belgesinin süresi dolmuş", "[Yenisini yükleyin](document-compliance) ve onaylatın"],
                  ["Araç bakımda", "Bakım bittiyse araç kartından durumunu değiştirin"],
                  ["Araca şoför atanmamış", "[Araç kartından](vehicle-card) şoför seçin"],
                  ["Şoför işten ayrılmış ya da o gün onaylı izinde", "Başka şoför seçin"],
                  ["Araç o gün ya da saatte başka seferde", "Tarihi değiştirin veya başka araç seçin"],
                  ["Araç aynı gün başka seferde ve saatler yazılmamış", "Aynı güne ikinci sefer için iki seferin de saatini girin"],
                ],
              },
            },
          ],
        },
        {
          id: "uyarilar",
          title: "Uyarı veren ama engellemeyen durumlar",
          blocks: [
            { shot: "trip-vehicle", alt: "Araç / şoför değiştir penceresinde üç uyarı: kasa tipi, kapasite ve yaklaşan kasko tarihi" },
            { list: ["Zorunlu bir belge hiç yüklenmemiş ya da onay bekliyor.", "Bir belgenin süresi yakında doluyor.", "Müşterinin istediği kasa tipi ya da tonaj araca uymuyor.", "Şoförün onay bekleyen bir izni var.", "Şoförün araca ataması yakında bitiyor."] },
          ],
        },
      ],
      related: ["document-compliance", "leaves", "vehicle-card"],
      keywords: "uygunluk kontrol engel uyarı çakışma muayene izin kapasite atama yapılamıyor",
    },
    {
      slug: "driver-dispatch",
      title: "Planı şoförlere iletme",
      description: "Hazır sefer mesajını kopyalayıp şoföre gönderin, ilettiğinizi işaretleyin.",
      purpose: "Şoföre gidecek sefer bilgisini tek tek yazmaktan kurtarır ve kime haber verildiğini kayıt altına alır.",
      when: ["Ertesi günün planı kesinleştiğinde", "Yeni açılan bir seferi şoföre bildirirken", "Kime haber verilmediğini kontrol ederken"],
      who: "Planlama, Operasyon, Müdür ve Şirket yöneticisi",
      place: "Sefer planlama › Planı şoförlere ilet",
      sections: [
        {
          id: "iletin",
          title: "Mesajları gönderin",
          blocks: [
            { steps: ["**Sefer planlama**’da günü ya da haftayı seçin.", "**Planı şoförlere ilet**’e basın. O tarihlerde henüz iletilmemiş seferler listelenir.", "Şoförün satırındaki **Mesajı kopyala**’ya basın.", "Mesajı WhatsApp’ta ya da SMS’te şoföre yapıştırıp gönderin.", "Gönderdiğiniz seferleri işaretleyip **iletildi işaretle** düğmesine basın. Seferler **Şoföre iletildi** durumuna geçer."] },
            { shot: "planning-dispatch", alt: "Planı şoförlere ilet penceresi: şoförler, seferleri ve Mesajı kopyala düğmeleri" },
            { warning: "Panel şoföre kendiliğinden mesaj göndermez. İşaretlemek yalnızca haber verdiğinizi kaydeder." },
          ],
        },
        {
          id: "mesajda",
          title: "Mesajda ne yazar?",
          blocks: [
            { p: "Sefer numarası, plaka, yükleme ve teslim yeri ile zamanı, yük bilgisi ve yazdıysanız şoför notu. Yükleme ve teslimat adresini sefer dosyasına girerseniz mesaja da eklenir." },
          ],
        },
      ],
      related: ["trip-file", "planning"],
      keywords: "whatsapp mesaj şoföre haber sms ilet",
    },
    {
      slug: "trip-file",
      title: "Sefer dosyası ve adımlar",
      description: "Seferi yüklemeden teslimata tek düğmeyle ilerletin; her şeyi aynı dosyada bulun.",
      purpose: "Bir seferin bilgisini, belgesini, giderini, hasarını ve geçmişini tek dosyada tutar. Dosyanın sağ üstündeki düğme her zaman sıradaki adımı söyler.",
      when: ["Seferin durumunu güncellerken", "Müşteri “yük nerede?” diye sorduğunda", "Teslimat sonrası evrak ve gider işlerken"],
      who: "Operasyon ve Planlama; diğer roller görüntüler",
      place: "Operasyon › Operasyon dosyaları › sefer satırı",
      sections: [
        {
          id: "dosyayi-bulun",
          title: "Dosyayı bulun",
          blocks: [
            { p: "**Operasyon dosyaları** bütün seferlerinizi listeler. Sekmelerle aktif, geciken, evrak bekleyen ya da tamamlanan seferlere geçersiniz. Sağdaki simgeyle kart görünümünü açabilirsiniz." },
            { shot: "trips", alt: "Operasyon dosyaları listesi: sefer, güzergâh, araç, durum, evrak ve teslimat sütunları" },
          ],
        },
        {
          id: "bolumler",
          title: "Dosyanın bölümleri",
          blocks: [
            { shot: "trip-road", alt: "Yoldaki bir seferin dosyası; sıradaki adım düğmesi, diğer işlemler, sekmeler ve sefer yolculuğu numaralı işaretlerle gösterilmiş" },
            { legend: ["**Sıradaki adım:** Seferi bir sonraki duruma geçirir.", "**Diğer işlemler:** Bilgileri düzenleme, araç değiştirme ve iptal. Bkz. [Değişiklik, iptal ve yeniden açma](trip-changes).", "**Sekmeler:** Belgeler, maliyet, kapanış, hasar kayıtları ve aktivite.", "**Seferin yolculuğu:** Tamamlanan ve bekleyen adımlar."] },
            { p: "Sağdaki sütunda araç ve şoförün belge durumu, kâr özeti ve dosya sorumlusu her sekmede görünür." },
          ],
        },
        {
          id: "adimlar",
          title: "Seferi ilerletin",
          blocks: [
            {
              table: {
                head: ["Düğme", "Ne zaman basılır?"],
                rows: [
                  ["Şoföre iletildi", "Sefer bilgisi şoföre gönderildiğinde"],
                  ["Yükleme başladı", "Araç yükleme noktasına girdiğinde"],
                  ["Yola çıktı", "Yükleme bitip araç hareket ettiğinde"],
                  ["Varış yaptı", "Araç teslimat noktasına ulaştığında"],
                  ["Teslim edildi", "Yük teslim alındığında; tarih ve saat sorulur"],
                  ["Belgeleri tamamla", "Zorunlu belge eksikse; Belgeler sekmesini açar"],
                  ["Dosyayı kapat", "Belgeler tamamsa; sefer faturaya hazır olur"],
                ],
              },
            },
            { shot: "trip-deliver", alt: "Ne zaman teslim edildi penceresi: teslim tarihi ve saati" },
            { info: "Teslim saatini doğru girin. Zamanında teslim oranı, şoför performansı ve müşterinizin gördüğü rapor bu bilgiden hesaplanır." },
            { tip: "Yanlış adıma bastıysanız **Seferin yolculuğu** bölümünde doğru adıma basarak düzeltebilirsiniz." },
          ],
        },
        {
          id: "aktivite",
          title: "Not bırakın, geçmişi okuyun",
          blocks: [
            { p: "**Aktivite & yorumlar** sekmesi seferde kimin ne yaptığını saatiyle gösterir. Alttaki alana yazdığınız notları yalnızca ekibiniz görür; müşteri portalında çıkmaz." },
            { shot: "trip-activity", alt: "Sefer dosyasında aktivite ve yorumlar: durum değişiklikleri, eklenen belgeler ve iç yorum" },
          ],
        },
      ],
      related: ["trip-documents", "trip-costs", "trip-closing"],
      keywords: "durum güncelle teslim edildi yola çıktı operasyon dosyası takip nerede",
    },
    {
      slug: "trip-documents",
      title: "Sefer belgeleri ve POD",
      description: "İrsaliye, kantar fişi ve teslimat kanıtını dosyaya yükleyin; eksik kalanı panel söylesin.",
      purpose: "Faturalama için gereken evrakı seferin dosyasında toplar. Neyin eksik olduğu her an bellidir.",
      when: ["Şoför belge fotoğraflarını gönderdiğinde", "Sefer teslim edildikten sonra dosyayı kapatmadan önce", "Müşteri teslimat kanıtı istediğinde"],
      who: "Operasyon ve Planlama",
      place: "Sefer dosyası › Belgeler",
      sections: [
        {
          id: "yukleyin",
          title: "Belgeleri yükleyin",
          blocks: [
            { steps: ["Şoförün WhatsApp’tan gönderdiği fotoğrafı bilgisayarınıza kaydedin.", "Sefer dosyasında **Belgeler** sekmesini açın.", "İlgili belgenin satırındaki **Yükle**’ye basıp dosyayı seçin.", "Yanlış dosya yüklediyseniz **Değiştir** ile doğrusunu koyun."] },
            { shot: "trip-documents", alt: "Sefer dosyasında belgeler: dört zorunlu belgeden ikisi yüklü, kantar fişi ve teslimat kanıtı bekleniyor" },
            { p: "Üstteki çubuk kaç zorunlu belgenin tamamlandığını gösterir. Dosyanın sağ üstündeki düğme de eksik sayısını yazar." },
          ],
        },
        {
          id: "gerekmiyor",
          title: "Bu seferde gerekmeyen belge varsa",
          blocks: [
            { list: ["**Gerekmiyor:** o belge yalnızca bu dosyanın listesinden çıkar. Fikrinizi değiştirirseniz **Gerekli yap** ile geri alırsınız.", "**Belge ekle:** listede olmayan bir belgeyi (ör. fotoğraf, tutanak) dosyaya koyar."] },
            { p: "Bir belge hiçbir seferde gerekmiyorsa tek tek uğraşmayın; [Zorunlu belgeler](required-documents) ayarından çıkarın." },
          ],
        },
        {
          id: "pod-gecikirse",
          title: "Teslimat kanıtı (POD) gecikirse",
          blocks: [
            { p: "Teslim edilen bir seferin POD’u gelmezse panel sefer sorumlusuna görev açar. POD yüklendiğinde görev kendiliğinden tamamlanır." },
            { p: "Belge müşterideyse [evrak bağlantısı](document-links) gönderin: müşteri hesap açmadan yükler, siz onaylarsınız." },
          ],
        },
      ],
      related: ["required-documents", "document-links", "trip-closing"],
      keywords: "pod irsaliye kantar fişi cmr teslimat kanıtı whatsapp fotoğraf evrak eksik",
    },
    {
      slug: "trip-costs",
      title: "Sefer giderleri",
      description: "Yakıt, HGS, yemek, konaklama… seferin masraflarını girin, kârı anında görün.",
      purpose: "Seferin gerçekte ne kazandırdığını gösterir. Şoförün ödediği giderler ayrıca avans hesabına yansır.",
      when: ["Şoför seferden fişlerle döndüğünde", "Yakıt ya da HGS dökümü geldiğinde", "Bir seferin kârlı olup olmadığına bakarken"],
      who: "Operasyon ve Planlama girer; kârı maliyet görme yetkisi olanlar görür",
      place: "Sefer dosyası › Maliyet & kârlılık",
      sections: [
        {
          id: "gider-ekleyin",
          title: "Gider ekleyin",
          blocks: [
            { steps: ["Sefer dosyasında **Maliyet & kârlılık** sekmesini açın.", "**Gider ekle**’ye basın.", "**Gider türü**nü seçin, **Tutar** ve **Tarih** girin.", "Yakıtsa **Litre** yazın; ortalama tüketim bundan hesaplanır.", "Parayı şoför cebinden ya da avanstan verdiyse **Şoför ödedi**’yi işaretleyin.", "**Gideri kaydet**’e basın. Sıradaki fiş için **Kaydet ve yeni ekle** daha hızlıdır."] },
            { shot: "trip-expense", alt: "Gider ekle penceresi: gider türü, tutar, tarih, litre, açıklama ve Şoför ödedi seçeneği" },
          ],
        },
        {
          id: "kar",
          title: "Kârı okuyun",
          blocks: [
            { shot: "trip-costs", alt: "Seferin gelir ve gider listesi: toplam gelir, toplam gider ve brüt kâr" },
            { p: "**Brüt kâr = navlun − girilen giderler.** Dönüş yükü varsa onun navlunu da gelire eklenir. Hiç gider girilmemişse kâr hesaplanmaz; panel yanıltıcı bir rakam göstermek yerine **Gider girilmedi** yazar." },
            { info: "Dosya kapandıktan sonra gelen bir fişi de ekleyebilirsiniz; dosyayı yeniden açmanız gerekmez." },
          ],
        },
        {
          id: "sefer-mi-arac-mi",
          title: "Sefer gideri mi, araç masrafı mı?",
          blocks: [
            { p: "Yalnızca o sefer için yapılan harcama buraya yazılır: yol yakıtı, köprü, şoför yemeği. Aracın kendisine yapılan bakım, lastik, sigorta gibi harcamalar [araç masraflarına](vehicle-costs) girilir." },
          ],
        },
      ],
      related: ["trip-closing", "trip-profitability", "vehicle-costs"],
      keywords: "gider masraf yakıt hgs köprü yemek fiş kâr marj litre",
    },
    {
      slug: "trip-closing",
      title: "Sefer kapanışı ve avans hesabı",
      description: "Kilometre, yakıt ve avansı girin, şoförle hesaplaşın, dosyayı kapatıp faturaya gönderin.",
      purpose: "Dönen aracın yolunu ve yakıtını kayda geçirir, şoförün avans farkını hesaplar ve dosyayı kapatarak seferi faturalanabilir yapar.",
      when: ["Araç seferden döndüğünde", "Şoförle avans hesabı görülürken", "Seferi faturaya göndermeden önce"],
      who: "Operasyon; dosyayı onay yetkisi olanlar kapatır",
      place: "Sefer dosyası › Sefer kapanışı",
      before: ["Sefer **Teslim edildi** durumunda olmalı.", "[Sefer giderleri](trip-costs) girilmiş, şoförün ödedikleri işaretlenmiş olmalı."],
      sections: [
        {
          id: "km-yakit",
          title: "Kilometre, yakıt ve avansı girin",
          blocks: [
            { steps: ["**Sefer kapanışı** sekmesini açın, **Kilometre, yakıt ve avans** kartında **Düzenle**’ye basın.", "**Çıkış km** ve **Dönüş km** yazın. Dönüş kilometresi araç kartına da işlenir.", "Çıkışta ve dönüşte depodaki yakıtı girin.", "**Sefer öncesi verilen avans** tutarını yazıp kaydedin."] },
            { shot: "trip-closing", alt: "Sefer kapanışı: yapılan yol, harcanan yakıt, kilometre bilgileri, şoförle avans hesabı ve sevkiyat faturaları" },
            { p: "Panel yapılan yolu, harcanan yakıtı ve 100 kilometredeki ortalama tüketimi hesaplar." },
          ],
        },
        {
          id: "avans",
          title: "Şoförle hesabı kapatın",
          blocks: [
            { p: "**Şoförle avans hesabı** kartı, verilen avanstan şoförün ödediği giderleri düşer:" },
            { list: ["Avans fazla kaldıysa **Şoförden alınacak** tutar yazar.", "Şoför cebinden fazla harcadıysa **Şoföre ödenecek** tutar yazar."] },
            { p: "Para el değiştirince **Ödendi işaretle**’ye basın. Fark ayrıca [Avanslar](advances) listesinde de görünür." },
          ],
        },
        {
          id: "kapatin",
          title: "Dosyayı kapatın",
          blocks: [
            { steps: ["Belgeler tamamsa sağ üstte **Dosyayı kapat** düğmesi çıkar; eksikse yerine **Belgeleri tamamla** yazar.", "**Dosyayı kapat**’a basın.", "Sefer **Tamamlandı** olur ve **Fatura & tahsilat › Faturalanacak seferler** listesine düşer."] },
            { info: "Dosyayı kapatmak onay yetkisi ister. Düğmeyi görmüyorsanız yöneticinizden kapatmasını isteyin." },
          ],
        },
      ],
      related: ["trip-costs", "invoices", "advances"],
      keywords: "kapanış dosya kapat km yakıt tüketim avans mahsup şoför hesabı",
    },
    {
      slug: "trip-changes",
      title: "Değişiklik, iptal ve yeniden açma",
      description: "Açık seferi düzenleyin, aracını değiştirin, iptal edin ya da kapanmış dosyayı geri açın.",
      purpose: "Plan değiştiğinde dosyayı bozmadan güncellemenizi sağlar. Her değişiklik nedeniyle birlikte kayıtlarda kalır.",
      when: ["Müşteri tarih, adres ya da yük bilgisini değiştirdiğinde", "Araç arızalandığında ya da şoför değiştiğinde", "Sefer iptal olduğunda", "Kapanmış bir dosyada hata fark ettiğinizde"],
      who: "Operasyon ve Planlama; yeniden açmayı onay yetkisi olanlar yapar",
      place: "Sefer dosyası › sağ üstteki üç nokta",
      sections: [
        {
          id: "duzenleme",
          title: "Bilgileri düzenleyin veya aracı değiştirin",
          blocks: [
            { shot: "trip-menu", alt: "Diğer işlemler menüsü: Bilgileri düzenle, Araç / şoför değiştir, Seferi iptal et" },
            { list: ["**Bilgileri düzenle:** güzergâh, tarih, yük, navlun ve adresler.", "**Araç / şoför değiştir:** yeni aracı seçtiğinizde [uygunluk kontrolü](vehicle-check) yeniden yapılır. Yalnızca bu seferin şoförünü de değiştirebilirsiniz; aracın kendi ataması aynı kalır.", "**Teslim tarihini düzelt:** teslim edilmiş seferde yanlış girilen tarihi değiştirir."] },
          ],
        },
        {
          id: "iptal",
          title: "Seferi iptal edin",
          blocks: [
            { steps: ["Menüden **Seferi iptal et**’i seçin.", "**İptal nedeni** yazın.", "Yük hâlâ taşınacaksa **Yük planlamaya geri dönsün**’ü işaretleyin; yük yeniden bekleyenlere düşer. Bu seçenek, yük talebinden açılan seferlerde çıkar.", "**Seferi iptal et** ile onaylayın."] },
            { shot: "trip-cancel", alt: "Seferi iptal et penceresi: iptal nedeni" },
            { p: "Araç ve şoför boşa çıkar. Dosya silinmez; gelir, rapor ve fatura listelerinden düşer. Yanlışlıkla iptal ettiyseniz menüden **İptali geri al**’ı seçin." },
          ],
        },
        {
          id: "yeniden-acma",
          title: "Kapanmış dosyayı yeniden açın",
          blocks: [
            { p: "Menüden **Dosyayı yeniden aç**’ı seçin. Sefer **Teslim edildi** durumuna döner, düzenlenebilir olur ve faturalanacak seferlerden çıkar. İşiniz bitince yeniden kapatın." },
            { warning: "Sefer bir fatura dosyasına girmişse önce **Fatura & tahsilat**’tan o dosyayı iptal etmeniz gerekir." },
          ],
        },
      ],
      related: ["trip-file", "vehicle-check", "invoices"],
      keywords: "iptal düzenle araç değiştir şoför değiştir yeniden aç geri al",
    },
    {
      slug: "international-trips",
      title: "Uluslararası sefer ve dönüş yükü",
      description: "Gümrük ve ülke bilgilerini girin, aracın dönüşte getirdiği yükü aynı dosyada izleyin.",
      purpose: "Yurt dışı seferin gümrük bilgilerini ve dönüş yükünü ana seferle birlikte tutar; iki yönün geliri aynı kâra yazılır.",
      when: ["Yurt dışına yük taşırken", "Araç dönüşte başka bir müşterinin yükünü alıyorsa"],
      who: "Operasyon ve Planlama",
      place: "Yeni sefer › Operasyon tipi: Uluslararası",
      sections: [
        {
          id: "uluslararasi",
          title: "Uluslararası sefer açın",
          blocks: [
            { steps: ["**Yeni sefer** penceresinde **Operasyon tipi** olarak **Uluslararası**’yı seçin.", "**Gidiş navlunu** girin.", "**Ülke güzergâhı**nı yazın (ör. TR-BG-RS-HU-AT-DE).", "**Çıkış gümrüğü** ve **Varış gümrüğü**nü girin.", "**Aracın tahmini dönüş tarihi**ni yazın; araç o güne kadar dolu görünür."] },
            { shot: "trip-new-return", alt: "Uluslararası sefer: ülke güzergâhı, gümrükler ve dönüş yükü bölümü" },
            { p: "CMR, TIR karnesi, gümrük beyannamesi gibi belgeler dosyaya kendiliğinden eklenir." },
            { shot: "trip-international", alt: "Uluslararası sefer dosyası: ülke güzergâhı, çıkış ve varış gümrüğü, tahmini dönüş" },
          ],
        },
        {
          id: "donus-yuku",
          title: "Dönüş yükü ekleyin",
          blocks: [
            { p: "**Dönüş yükü ekle** bölümünü yeni sefer açarken ya da sonradan sefer dosyasından doldurabilirsiniz. Dönüş yükünün **kendi müşterisi** ve **kendi navlunu** vardır; alacağı o müşteriye yazılır." },
            { info: "Gidiş ve dönüş yükleri faturalanacaklar listesinde ayrı satırlar olarak çıkar; her müşteriye kendi yükünü faturalarsınız." },
          ],
        },
        {
          id: "gecis-belgesi",
          title: "Geçiş belgelerini unutmayın",
          blocks: [
            { p: "UBAK, transit ve ikili geçiş belgelerinin yıllık kullanımını [Geçiş belgesi kotaları](permit-quotas) sekmesinden izleyebilirsiniz." },
          ],
        },
      ],
      related: ["first-trip", "permit-quotas", "trip-documents"],
      keywords: "yurt dışı ihracat ithalat gümrük cmr tır karnesi dönüş yükü ubak",
    },
  ],
};
