import type { GuideCategory } from "../types";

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
            { list: ["**Bugünkü seferler:** bugün yükleme, yol ya da teslimatı olan seferler.", "**Sahadaki araçlar:** şu an seferde olan ve müsait bekleyen araçlar.", "**Haftalık brüt kâr:** son 7 günde teslim edilen seferlerin geliri eksi girilen giderleri.", "**Aksiyon bekleyenler:** sefer, alacak, görev, belge ve bakımda ilgilenilmesi gerekenlerin toplamı."] },
            { p: "Kutulara bastığınızda ilgili liste açılır. Sağ üstteki kutudan **Genel müdür** (gelir ve kâr) ve **Operasyon müdürü** (günlük iş) görünümleri arasında geçebilirsiniz." },
          ],
        },
        {
          id: "dikkat",
          title: "Dikkat gerektirenler",
          blocks: [
            { p: "Sayfanın ortasındaki kartlar bugün ilgilenmeniz gereken işleri gösterir. Bekleyen iş yoksa o kart hiç çıkmaz." },
            { shot: "dashboard-attention", alt: "Genel bakışın tamamı: dikkat gerektirenler kartları ve bugünün teslimatları tablosu" },
            { list: ["**Seferler:** teslim tarihi geçenler ve evrak bekleyen dosyalar.", "**Alacaklar:** vadesi geçen tutarlar.", "**Belgeler:** süresi dolan ya da onay bekleyenler; zorunlu belgesi hiç yüklenmemiş araç ve şoförler.", "**Bakım:** kilometresi veya tarihi gelen araçlar.", "**Görevler:** gecikenler ve son günü bugün olanlar."] },
            { p: "Kartın altındaki bağlantı sizi o işin listesine götürür; liste yalnızca ilgili kayıtlarla açılır. Güne bu bölümü boşaltarak başlamak iyi bir alışkanlıktır." },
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
            { list: ["**Sol taraf:** araç bekleyen yükler. Tahtayı kaydırdığınızda da yerinde durur.", "**Her satır bir araç:** plaka, şoför, kasa, kapasite ve bağlı dorse; altında belge, bakım ya da izin uyarısı.", "**Her kutu bir sefer:** müşteri, güzergâh, saat ve durum. Basınca sefer dosyası açılır.", "**Üstteki satır:** boş araç ve şoför sayısı, uyarı bulunan araçlar ve planlanan araç oranı."] },
            { p: "Araçlar işinize göre sıralanır: o günlerde seferi olanlar en üstte, boş ve yola çıkabilecek olanlar ortada, çıkamayacak olanlar en altta." },
            { p: "**Günlük** görünüm saatleri, **Haftalık** görünüm günleri gösterir. Oklarla önceki ve sonraki döneme geçer, sağdaki simgeyle tahta ile liste arasında değiştirirsiniz." },
            { shot: "planning-day", alt: "Günlük planlama tahtası: seferler saat çizelgesi üzerinde, saati olmayan seferler ayrı bölümde" },
            { p: "Saati yazılmamış seferler günlük görünümde aracın satırında **Saati girilmedi** bölümünde durur." },
          ],
        },
        {
          id: "bulma",
          title: "Aradığınız aracı bulun",
          blocks: [
            { p: "Filonuz büyükse tahtanın üstündeki alana plaka, şoför, müşteri ya da şehir yazın; yalnızca uyan araçlar ve seferler kalır. Yanındaki kutudan tek bir kasa tipini (ör. Frigo) seçerek boş frigo araçları bir bakışta görürsünüz." },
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
      keywords: "plan takvim tahta haftalık günlük boş araç müsait sürükle bırak arama kasa tipi frigo dorse",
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
            { steps: ["Bekleyen yükler listesinin altındaki **Yük talebi ekle**’ye basın.", "**Müşteri** seçin. Daha önce çalıştığınız müşteride **Son hatlar** çıkar; birine basınca şehirler ve adresler dolar.", "Yeni bir hatsa **Yükleme şehri** ve **Teslimat şehri**ni yazın.", "Müşterinin istediği yükleme ve teslim tarihlerini yazın.", "**Navlun** girin; varsa yük, kasa tipi, tonaj, müşteri referansı ve not ekleyin.", "**Yük talebini ekle**’ye basın. Yük, bekleyenler listesine düşer."] },
            { shot: "load-add", alt: "Yük talebi ekle penceresi: müşteri, son hatlar, şehirler, adresler, tarihler, yük, tonaj ve navlun" },
            { info: "Fiyat henüz belli değilse navlunu boş bırakın. Yük, araca atandığında da **Fiyat bekliyor** olarak ilerler; rakam fatura hazırlanırken istenir." },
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
            { steps: ["Kartta **Araç ata**’ya basın ya da kartı tahtada aracın gününe sürükleyin.", "**Araç & şoför** seçin. Bu yüke uygun araçlar listenin başındadır; ötekilerin yanında neden uygun olmadıkları yazar.", "Altında çıkan uygunluk sonucunu okuyun.", "Tarihleri kontrol edin; gerekirse değiştirin.", "**Operasyon tipi**ni seçin; seferin zorunlu belgeleri buna göre gelir.", "İsterseniz **Şoför notu** yazın (giriş kapısı, irtibat kişisi…). Not, şoföre gidecek mesaja eklenir.", "**Sefere ata**’ya basın. Sefer dosyası açılır, yük bekleyenlerden çıkar."] },
            { shot: "load-assign", alt: "Yükü sefere ata penceresi: araç ve şoför atamaya uygun sonucu" },
            { p: "Yüke yazdığınız adres, referans, yük bilgisi ve navlun sefere kendiliğinden geçer; ikinci kez yazmazsınız. Araç uygun değilse **Sefere ata** düğmesi kapalı kalır ve nedeni yazılır. Bkz. [Araç ve şoför uygunluk kontrolü](vehicle-check)." },
          ],
        },
        {
          id: "parsiyel",
          title: "Parsiyel yükleri aynı araca koyun",
          blocks: [
            { p: "Aynı günlerde birkaç müşterinin yükünü tek araçta taşıyorsanız her yük için ayrı sefer açın. **Operasyon tipi** olarak **Yurt içi · Parsiyel** seçtiğinizde araç dolu sayılmaz; kasada kalan yer hesaplanır." },
            { shot: "load-assign-partial", alt: "Parsiyel yük atama: araçta başka bir parsiyel sefer var, iki yük birlikte kapasiteye sığıyor" },
            { list: ["Uluslararası, ADR ve Frigo seferlerde **Parsiyel yük** kutusunu işaretleyin.", "Tonajları yazın; panel yükler toplamı aracın kapasitesini aşarsa atamaya izin vermez.", "Araçtaki öteki sefer de parsiyel olmalı. Komple yük taşıyan araca ikinci yük verilmez."] },
          ],
        },
      ],
      related: ["planning", "vehicle-check", "first-trip"],
      keywords: "yük talebi bekleyen yük araç ata sefere ata navlun parsiyel son hatlar fiyat bekliyor",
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
            { steps: ["**Yeni sefer** düğmesine basın.", "**Müşteri** seçin. Listede yoksa altındaki **Yeni müşteri** ile hemen ekleyin.", "**Son hatlar**dan bir güzergâha basın ya da **Yükleme şehri** ve **Teslimat şehri**ni yazın. İlk harflerde il ve ilçeler önerilir.", "Tarihleri girin. Takvimden seçebilir ya da **31.12.2026** gibi yazabilirsiniz. Saat yazarsanız çakışma kontrolü daha isabetli olur.", "**Operasyon tipi**ni seçin. Seferin zorunlu belgeleri buna göre gelir.", "**Navlun**u yazın. Müşteriyle bu hatta [tarifeniz](tariffs) varsa anlaşmalı fiyat alana kendiliğinden gelir.", "**Araç & şoför** seçin ve uygunluk sonucunu okuyun. Uygun araçlar listenin başındadır.", "**Seferi oluştur**’a basın."] },
            { shot: "trip-new", alt: "Yeni sefer oluştur penceresi: müşteri, son hatlar, şehirler, adresler, tarihler, kendiliğinden gelen anlaşmalı fiyat ve uygun araç sonucu" },
            { tip: "Aynı müşteriye aynı işi yeniden yapıyorsanız eski seferin dosyasında sağ üstteki üç noktadan **Kopyala**’yı seçin. Tarih, araç ve müşteri referansı dışındaki bilgiler dolu gelir." },
          ],
        },
        {
          id: "adres",
          title: "Adresler her seferde yeniden yazılmaz",
          blocks: [
            { p: "**Yükleme adresi** ve **Teslimat adresi** şoföre giden mesajda yazar. Bir müşterinin bir şehirdeki adresini bir kez yazmanız yeterlidir; aynı müşteriye o şehirde yeni sefer açtığınızda son adres kendiliğinden gelir. Farklıysa üzerine yazın." },
          ],
        },
        {
          id: "fiyat-belli-degilse",
          title: "Fiyat henüz belli değilse",
          blocks: [
            { p: "**Navlun** alanını boş bırakıp seferi açabilirsiniz. Sefer listede **Fiyat bekliyor** etiketiyle görünür ve gelir toplamlarına katılmaz. Fiyat kesinleşince sefer dosyasındaki **Navlunu gir** düğmesinden yazın; unutulursa [fatura hazırlanırken](invoices) panel ister." },
          ],
        },
        {
          id: "istege-bagli",
          title: "İsteğe bağlı bilgiler",
          blocks: [
            { list: ["**Aracın tahmini dönüş tarihi:** araç teslimden sonra da bir süre dolu kalacaksa yazın. Boşsa araç teslim gününe kadar dolu sayılır.", "**Kasa tipi, tonaj, yük açıklaması, müşteri referansı ve not ekle:** kasa tipi ve tonaj seçtiğiniz araçla karşılaştırılır; referans ve not şoföre giden mesajda yazar.", "**Parsiyel yük:** aynı araçta başka müşterilerin yükü de gidecekse. Bkz. [Parsiyel yükler](loads#parsiyel).", "**Dönüş yükü ekle:** araç dönüşte başka bir yük getirecekse. Bkz. [Uluslararası sefer ve dönüş yükü](international-trips)."] },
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
      keywords: "sefer aç sefer ekle operasyon dosyası oluştur navlun anlaşmalı fiyat son hatlar kopyala adres fiyat bekliyor",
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
          id: "liste",
          title: "Sonucu araç listesinde de görürsünüz",
          blocks: [
            { p: "**Araç & şoför** listesi açılırken bütün araçlar o yük ve o tarihler için kontrol edilir. Uygun olanlar başta durur, uyarı bulunanlar onları izler. Gidemeyecek araçlar en alttadır; seçilemez ama nedeni yanında yazar." },
            { shot: "vehicle-picker", alt: "Araç ve şoför listesi: uygun araçlar başta, diğerlerinin yanında başka seferde, bakımda, şoför izinli veya muayene süresi doldu yazıyor" },
            { p: "Tarihi ya da tonajı değiştirdiğinizde liste yeniden hesaplanır." },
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
                  ["Aracın, dorsesinin ya da şoförün bir belgesinin süresi dolmuş", "[Yenisini yükleyin](document-compliance) ve onaylatın"],
                  ["Araç veya dorsesi bakımda", "Araç kartına dönüş tarihini yazın; o günden sonrası için sefer açılır. Bakım bittiyse durumunu değiştirin"],
                  ["Araca şoför atanmamış", "[Araç kartından](vehicle-card) şoför seçin"],
                  ["Şoför işten ayrılmış ya da o gün onaylı izinde", "Başka şoför seçin"],
                  ["Araç o gün ya da saatte başka seferde", "Tarihi değiştirin veya başka araç seçin"],
                  ["Araç aynı gün başka seferde ve saatler yazılmamış", "Aynı güne ikinci sefer için iki seferin de saatini girin"],
                  ["Araçtaki parsiyel yüklerle birlikte kapasite aşılıyor", "Kalan yere sığan bir yük seçin ya da başka araca verin"],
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
            { list: ["Zorunlu bir belge hiç yüklenmemiş ya da onay bekliyor.", "Bir belgenin süresi yakında ya da sefer bitmeden doluyor.", "Müşterinin istediği kasa tipi ya da tonaj araca uymuyor.", "Şoförün onay bekleyen bir izni var.", "Şoförün araca ataması yakında bitiyor.", "Araç, teslim tarihi geçmiş bir seferde hâlâ yolda görünüyor. Teslim edildiyse o seferi güncelleyin."] },
            { info: "Belgenin geçerliliğine seferin gününe göre bakılır. İleri tarihli bir seferi, belgesi o güne kadar dolacak araçla da açabilirsiniz; panel yenilemeniz için uyarır." },
          ],
        },
      ],
      related: ["document-compliance", "leaves", "vehicle-card"],
      keywords: "uygunluk kontrol engel uyarı çakışma muayene izin kapasite atama yapılamıyor dorse bakımda dönüş tarihi parsiyel",
    },
    {
      slug: "driver-dispatch",
      title: "Planı şoförlere iletme",
      description: "Hazır sefer mesajını tek düğmeyle WhatsApp’tan gönderin, kime haber verdiğiniz kayıtta kalsın.",
      purpose: "Şoföre gidecek sefer bilgisini tek tek yazmaktan kurtarır ve kime haber verildiğini kayıt altına alır.",
      when: ["Ertesi günün planı kesinleştiğinde", "Yeni açılan bir seferi şoföre bildirirken", "Kime haber verilmediğini kontrol ederken"],
      who: "Planlama, Operasyon, Müdür ve Şirket yöneticisi",
      place: "Sefer planlama › Planı şoförlere ilet",
      sections: [
        {
          id: "iletin",
          title: "Mesajları gönderin",
          blocks: [
            { steps: ["**Sefer planlama**’da günü ya da haftayı seçin.", "**Planı şoförlere ilet**’e basın. O tarihlerde henüz iletilmemiş seferler şoför şoför listelenir.", "Şoförün satırındaki **WhatsApp’tan gönder**’e basın. WhatsApp, o şoförün konuşmasında mesaj hazır yazılmış olarak açılır.", "WhatsApp’ta gönder düğmesine basıp panele dönün. Şoför kendiliğinden işaretlenir.", "Bütün şoförler bitince alttaki **iletildi işaretle** düğmesine basın. Seferler **Şoföre iletildi** durumuna geçer."] },
            { shot: "planning-dispatch", alt: "Planı şoförlere ilet penceresi: şoförler, seferleri, WhatsApp’tan gönder ve Kopyala düğmeleri" },
            { p: "Mesajı SMS’le ya da başka bir uygulamadan göndermek isterseniz **Kopyala**’yı kullanın." },
            { warning: "Panel şoföre kendiliğinden mesaj göndermez; mesaj sizin WhatsApp’ınızdan gider. İşaretlemek yalnızca haber verdiğinizi kaydeder." },
            { tip: "Şoförün telefonu [çalışan kartında](setup-employees) kayıtlı değilse WhatsApp yine açılır, ama kişiyi sizin seçmeniz gerekir." },
          ],
        },
        {
          id: "mesajda",
          title: "Mesajda ne yazar?",
          blocks: [
            { p: "Bir şoförün o tarihlerdeki bütün seferleri tek mesajdadır. Her sefer için şunlar yazar:" },
            { list: ["Sefer numarası, plaka ve dorse plakası", "Yükleme ve teslim: tarih, saat, şehir ve girdiyseniz adres", "Müşteri, müşteri referansı ve yük bilgisi", "Varsa dönüş yükü ve şoför notu"] },
            { info: "Navlun mesajda yazmaz." },
          ],
        },
      ],
      related: ["trip-file", "planning"],
      keywords: "whatsapp mesaj şoföre haber sms ilet gönder kopyala",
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
            { p: "**Operasyon dosyaları** bütün seferlerinizi listeler. Sekmelerle aktif, geciken, evrak bekleyen ya da tamamlanan seferlere geçersiniz. **Aktif seferler**’de en acil olan üsttedir: önce gecikenler, sonra bugün ve yarın teslim edilecekler. Sağdaki simgeyle kart görünümünü açabilirsiniz." },
            { shot: "trips", alt: "Operasyon dosyaları listesi: sefer, güzergâh, araç, durum, evrak ve teslimat sütunları" },
          ],
        },
        {
          id: "listeden",
          title: "Durumu dosyayı açmadan değiştirin",
          blocks: [
            { list: ["**Tek sefer:** satırdaki durum etiketine basıp yeni durumu seçin.", "**Birçok sefer:** satırları işaretleyin, listenin üstünde çıkan **Durumu değiştir** kutusundan yeni durumu seçin."] },
            { shot: "trips-bulk", alt: "Operasyon dosyalarında üç sefer işaretli; listenin üstünde Durumu değiştir ve Seçilenleri dışa aktar" },
            { p: "Değiştirilemeyen sefer olursa hangileri olduğu ve nedeni listelenir, diğerleri değişir." },
          ],
        },
        {
          id: "bolumler",
          title: "Dosyanın bölümleri",
          blocks: [
            { shot: "trip-road", alt: "Yoldaki bir seferin dosyası; sıradaki adım düğmesi, diğer işlemler, sekmeler ve sefer yolculuğu numaralı işaretlerle gösterilmiş" },
            { legend: ["**Sıradaki adım:** Seferi bir sonraki duruma geçirir.", "**Diğer işlemler:** Bilgileri düzenleme, araç değiştirme, kopyalama ve iptal. Bkz. [Değişiklik, iptal ve yeniden açma](trip-changes).", "**Sekmeler:** Belgeler, maliyet, kapanış, hasar kayıtları ve aktivite.", "**Seferin yolculuğu:** Tamamlanan ve bekleyen adımlar."] },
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
                  ["Dosyayı kapat", "Belgeler tamamsa; sefer faturaya hazır olur. Çoğu zaman gerekmez: son belge yüklendiğinde dosya [kendiliğinden kapanır](trip-closing#kapatin)"],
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
      keywords: "durum güncelle toplu durum değiştir teslim edildi yola çıktı operasyon dosyası takip nerede",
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
            { steps: ["Şoförün WhatsApp’tan gönderdiği fotoğrafları bilgisayarınıza kaydedin.", "Sefer dosyasında **Belgeler** sekmesini açıp **Belge yükle**’ye basın.", "Fotoğrafların **hepsini birlikte** seçin.", "Her fotoğrafın yanında hangi belge olduğunu seçin. Panel dosya adından ya da tek eksik belgeden tahmin edebiliyorsa kendisi doldurur.", "Yükleme düğmesine basın."] },
            { shot: "trip-documents-upload", alt: "Belge yükle penceresi: üç fotoğraf, her birinin yanında hangi belge olduğu seçili" },
            { list: ["Bir belgenin birkaç sayfası varsa hepsine aynı belgeyi seçin; sayfalar birlikte saklanır.", "Listede olmayan bir evrak için **Başka bir belge**’yi seçip adını yazın.", "Bir seferde en çok 30 dosya yükleyebilirsiniz."] },
            { shot: "trip-documents", alt: "Sefer dosyasında belgeler: dört zorunlu belgeden ikisi yüklü, kantar fişi ve teslimat kanıtı bekleniyor" },
            { p: "Üstteki çubuk kaç zorunlu belgenin tamamlandığını gösterir. Tek bir belge yükleyecekseniz satırındaki **Yükle** de yeterlidir. Yanlış dosyayı **Değiştir** ile düzeltirsiniz." },
          ],
        },
        {
          id: "son-belge",
          title: "Son belge gelince dosya kapanır",
          blocks: [
            { p: "Teslim edilmiş seferin son zorunlu belgesini yüklediğinizde dosya kendiliğinden **Tamamlandı** olur ve faturalanacak seferlere düşer. Bunun için navlunun girilmiş ve sizde sefer onay yetkisinin bulunması gerekir. Biri eksikse dosya, **Dosyayı kapat** düğmesiyle kapatılmayı bekler." },
          ],
        },
        {
          id: "gerekmiyor",
          title: "Bu seferde gerekmeyen belge varsa",
          blocks: [
            { p: "Belgenin satırındaki **Gerekmiyor**’a basın; o belge yalnızca bu dosyada istenmez. Fikrinizi değiştirirseniz **Gerekli yap** ile geri alırsınız." },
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
      keywords: "pod irsaliye kantar fişi cmr teslimat kanıtı whatsapp fotoğraf evrak eksik toplu yükle",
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
            { steps: ["Sefer dosyasında **Maliyet & kârlılık** sekmesini açın.", "**Gider ekle**’ye basın.", "**Gider türü**nü seçin, **Tutar** ve **Tarih** girin.", "Yakıtsa **Litre** yazın; ortalama tüketim bundan hesaplanır.", "**Fiş ekle** ile fişin fotoğrafını ya da PDF’ini ekleyin. İsteğe bağlıdır; sonradan “bu harcama neydi?” sorusunu yanıtlar.", "Parayı şoför cebinden ya da avanstan verdiyse **Şoför ödedi**’yi işaretleyin.", "**Gideri kaydet**’e basın. Sıradaki fiş için **Kaydet ve yeni ekle** daha hızlıdır."] },
            { shot: "trip-expense", alt: "Gider ekle penceresi: gider türü, tutar, tarih, litre, açıklama, eklenmiş yakıt fişi ve Şoför ödedi seçeneği" },
          ],
        },
        {
          id: "ekstreden",
          title: "Yakıt ve HGS’yi tek tek yazmayın",
          blocks: [
            { p: "Yakıt kartı ya da HGS kullanıyorsanız firmanızın gönderdiği ekstreyi [Filo & bakım](vehicle-costs#ekstre) sayfasından yükleyin. Panel her satırı plakaya ve güne göre o gün yolda olan sefere yazar." },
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
      keywords: "gider masraf yakıt hgs köprü yemek fiş fotoğraf kâr marj litre ekstre",
    },
    {
      slug: "trip-closing",
      title: "Sefer kapanışı ve avans hesabı",
      description: "Dönüş kilometresini girin, şoförün avans hesabını görün, dosyayı kapatıp faturaya gönderin.",
      purpose: "Dönen aracın yolunu ve yakıt ortalamasını kayda geçirir, şoförle aranızdaki hesabı gösterir ve dosyayı kapatarak seferi faturalanabilir yapar.",
      when: ["Araç seferden döndüğünde", "Şoförle avans hesabı görülürken", "Seferi faturaya göndermeden önce"],
      who: "Operasyon; dosyayı onay yetkisi olanlar kapatır",
      place: "Sefer dosyası › Sefer kapanışı",
      before: ["Dosyayı kapatmak için sefer **Teslim edildi** olmalı.", "[Sefer giderleri](trip-costs) girilmiş, şoförün ödedikleri işaretlenmiş olmalı."],
      sections: [
        {
          id: "km-yakit",
          title: "Kilometreyi girin",
          blocks: [
            { steps: ["Sefer dosyasında **Sefer kapanışı** sekmesini açın.", "**Kilometre ve yakıt** kartında **Çıkış km** araç kartından dolu gelir; farklıysa düzeltin.", "**Dönüş km** yazıp **Kaydet**’e basın. Dönüş kilometresi araç kartına da işlenir."] },
            { shot: "trip-closing", alt: "Sefer kapanışı: yapılan yol, yakıt ortalaması, yolda alınan yakıt, kilometre bilgileri, şoförün avans hesabı ve sevkiyat faturaları" },
            { p: "Yapılan yol ve 100 kilometredeki yakıt ortalaması kendiliğinden hesaplanır. Ortalama, yakıt giderlerindeki litrelerden bulunur." },
            { tip: "Kesin tüketim istiyorsanız çıkışta ve dönüşte depodaki yakıtı da yazın. İsteğe bağlıdır; yazmazsanız **Yaklaşık yakıt ortalaması** gösterilir." },
          ],
        },
        {
          id: "avans",
          title: "Şoförle hesabı kapatın",
          blocks: [
            { p: "Her şoförün bütün seferleri için **tek bir avans hesabı** vardır. **Şoförün avans hesabı** kartı bu hesabın son durumunu gösterir: verilen avanslardan, şoförün ödediği giderler kendiliğinden düşer." },
            { steps: ["Bu sefer için para verdiyseniz **Avans ver**’e basıp tutarı yazın.", "Şoförün getirdiği fişleri **Şoför ödedi** işaretiyle [gider](trip-costs) olarak girin.", "Kartta kalan tutara bakın: **Geri alınacak** yazıyorsa para şoförde kalmıştır, **Ödenecek** yazıyorsa şoför cebinden harcamıştır.", "Para el değiştirince **Hesabı kapat**’a basın, tutarı onaylayın."] },
            { shot: "trip-settle", alt: "Avans hesabını kapat penceresi: verilen, harcanan, geri alınacak tutar ve Alındı, hesabı kapat düğmesi" },
            { info: "Hesabı her seferde kapatmanız gerekmez. Kalan para sonraki seferin avansı sayılır. Tutarın bir kısmını aldıysanız onu yazın; gerisi hesapta durur." },
            { p: "Şoförün bütün hareketlerini [Avanslar](advances) sekmesinde görürsünüz." },
          ],
        },
        {
          id: "kapatin",
          title: "Dosyayı kapatın",
          blocks: [
            { p: "Çoğu zaman bir şey yapmanız gerekmez: teslim edilmiş seferin son zorunlu belgesi yüklendiğinde dosya kendiliğinden kapanır, sefer **Tamamlandı** olur ve **Fatura & tahsilat › Faturalanacak seferler** listesine düşer." },
            { p: "Şu durumlarda dosya açık kalır; sağ üstteki düğmeyle siz kapatırsınız:" },
            { list: ["**Navlun girilmemişse:** önce **Navlunu gir** ile fiyatı yazın, sonra **Dosyayı kapat**’a basın. Fiyatsız da kapatabilirsiniz; o zaman tutar fatura hazırlanırken istenir.", "**Son belgeyi yükleyenin onay yetkisi yoksa:** yetkisi olan biri **Dosyayı kapat**’a basar.", "**Belge eksikse:** düğmede **Belgeleri tamamla** yazar; eksik belgeyi yükleyin ya da **Gerekmiyor** deyin."] },
            { info: "Dosya kapandıktan sonra da kilometre, gider ve avans girebilirsiniz; yeniden açmanız gerekmez." },
          ],
        },
      ],
      related: ["trip-costs", "invoices", "advances"],
      keywords: "kapanış dosya kapat km yakıt tüketim ortalama avans mahsup şoför hesabı hesabı kapat",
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
            { shot: "trip-menu", alt: "Diğer işlemler menüsü: Bilgileri düzenle, Araç / şoför değiştir, Kopyala, Seferi iptal et" },
            { list: ["**Bilgileri düzenle:** güzergâh, tarih, yük, navlun ve adresler.", "**Araç / şoför değiştir:** yeni aracı seçtiğinizde [uygunluk kontrolü](vehicle-check) yeniden yapılır. Yalnızca bu seferin şoförünü de değiştirebilirsiniz; aracın kendi ataması aynı kalır.", "**Teslim tarihini düzelt:** teslim edilmiş seferde yanlış girilen tarihi değiştirir.", "**Navlunu gir:** fiyatı belli olmadan açılan seferde çıkar.", "**Kopyala:** aynı müşteri ve güzergâhla yeni sefer açar; tarih ve aracı siz seçersiniz."] },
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
      keywords: "iptal düzenle araç değiştir şoför değiştir yeniden aç geri al kopyala navlunu gir",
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
            { steps: ["**Yeni sefer** penceresinde müşteriyi, şehirleri ve tarihleri girin.", "**Aracın tahmini dönüş tarihi**ni yazın; araç o güne kadar dolu görünür.", "**Operasyon tipi** olarak **Uluslararası**’yı seçin. Gümrük alanları bu seçimle açılır.", "**Gidiş navlunu** girin.", "**Ülke güzergâhı**nı (ör. TR-BG-RS-HU-AT-DE), **Çıkış gümrüğü** ve **Varış gümrüğü**nü yazın."] },
            { shot: "trip-new-return", alt: "Uluslararası sefer: gidiş navlunu, ülke güzergâhı, gümrükler, araç seçimi ve dönüş yükü bölümü" },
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
