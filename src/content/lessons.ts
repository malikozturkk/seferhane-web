import type { LessonArtKind } from "@/components/lesson-art/LessonArt";

export type LessonCategory =
  | "Kurulum"
  | "Operasyon"
  | "Belge & uyum"
  | "Finans"
  | "Yönetim"
  | "Portal";

export type LessonStep = {
  title: string;
  body: string;
};

export type Lesson = {
  slug: string;
  title: string;
  category: LessonCategory;
  description: string;
  duration: string;
  art: LessonArtKind;
  steps: LessonStep[];
  tip: string;
};

export const lessons: Lesson[] = [
  {
    slug: "setup-company",
    title: "Şirketinizi Seferhane’ye taşıyın",
    category: "Kurulum",
    description:
      "Şirket bilgilerinizi, zorunlu belgelerinizi ve bildirim tercihlerinizi tanımlayarak sağlam bir temel kurun.",
    duration: "7 dk",
    art: "settings",
    steps: [
      {
        title: "Şirket bilgilerinizi girin",
        body: "Ayarlar & kullanıcılar ekranında şirket unvanını, vergi bilgilerini, adresi ve iletişim bilgilerini tamamlayın. Şubeleriniz ve departmanlarınız, ekiplerin ve kayıtların organizasyonunu belirler.",
      },
      {
        title: "Zorunlu belgelerinizi seçin",
        body: "Zorunlu belgeler sekmesinde her araçta ve her şoförde bulunması gereken belgeleri yazın: ruhsat, trafik sigortası, muayene, ehliyet, SRC, psikoteknik… Eksik olanlar ayrıca listelenir; süresi yaklaşanlar 30, 15 ve 7 gün kala hatırlatılır.",
      },
      {
        title: "Sefer evraklarınızı belirleyin",
        body: "Aynı sekmede yurt içi, uluslararası veya ADR gibi her operasyon tipi için sefer dosyasında istenecek belgeleri seçin. Yeni açılan her sefer bu listeyle başlar.",
      },
      {
        title: "Bildirim tercihlerinizi ayarlayın",
        body: "Bildirimler sekmesinde belgeler, görevler, teklif yanıtları ve günlük özet gibi konuları tek tek açıp kapatın. Her bildirim, o işi görmeye yetkili kişilere gider.",
      },
    ],
    tip: "Kurulumda seçtiğiniz zorunlu belgeler, sonradan açacağınız her sefer dosyasına kendiliğinden gelir; bu adıma ayırdığınız zaman her gün geri döner.",
  },
  {
    slug: "setup-users",
    title: "Kullanıcı ekleyin, rolleri belirleyin",
    category: "Kurulum",
    description:
      "Ofis ekibinizi doğru rollerle davet edin; kimin neyi görüp neyi değiştirebileceğini netleştirin.",
    duration: "5 dk",
    art: "settings",
    steps: [
      {
        title: "Doğru rolü seçin",
        body: "Kullanıcılar & roller sekmesinde yönetici, operasyon, planlama, filo, kalite, satış, finans, İK ve salt okunur rollerini inceleyin. Şoförler kullanıcı değildir; kayıtları Çalışanlar & İK modülünde tutulur.",
      },
      {
        title: "Kullanıcıyı davet edin",
        body: "Kullanıcı davet et düğmesiyle e-posta adresini ve rolünü belirleyin. Her kullanıcı yalnızca rolünün kapsadığı modülleri görür.",
      },
      {
        title: "Modül yetkilerini inceleyin",
        body: "Rol önizlemesinde hangi rolün hangi modüle erişebildiğini kontrol edin. Finans ve kullanıcı yönetimi erişimini yalnızca bu işlerden sorumlu ekibe açın.",
      },
      {
        title: "Aktivite kayıtlarını tanıyın",
        body: "Her değişiklik kullanıcı, zaman ve eski/yeni değerle birlikte saklanır. Aktivite kayıtları sekmesi, “kim ne zaman değiştirdi?” sorusunu tartışmasız yanıtlar.",
      },
    ],
    tip: "Az rolle başlayın; ekip alıştıkça yetki genişletmek, baştan geniş verilen yetkiyi daraltmaktan her zaman kolaydır.",
  },
  {
    slug: "setup-vehicles",
    title: "Araçlarınızı ve şoförlerinizi tanımlayın",
    category: "Kurulum",
    description:
      "Araç kartlarını, belgelerini ve bakım planını kurun; şoför kayıtlarını araçlara zimmetleyin.",
    duration: "8 dk",
    art: "planning",
    steps: [
      {
        title: "Araç kartını oluşturun",
        body: "Filo & bakım ekranında plaka, tip, model yılı, kapasite ve sahiplik bilgisini girin. Çekici ve dorse eşleştirmesi ayrı tutulur; hizmet araçlarını da aynı ekranda izleyebilirsiniz.",
      },
      {
        title: "Araç belgelerini yükleyin",
        body: "Ruhsat, sigorta, kasko ve muayene belgelerini Belge & uyum ekranından yükleyin. Bir kez yüklenen belge filo kartında, planlama tahtasında ve sefer dosyasında otomatik görünür.",
      },
      {
        title: "Bakım planını kurun",
        body: "Araç maliyetleri sekmesinde her aracın sıradaki bakımını tarih, kilometre veya ikisiyle birden planlayın. Yaklaşan bakım listede öne çıkar, uyarı ve görev olarak ilgili kişiye düşer; bakım yapılınca masrafını ve bir sonraki planı aynı formda girersiniz.",
      },
      {
        title: "Şoförü araca zimmetleyin",
        body: "Çalışanlar & İK ekranında şoför kaydını açın (şoförler sisteme giriş yapmaz), aracı atayın ve isterseniz atamanın bitiş tarihini belirleyin. İşten ayrılan çalışan silinmez; geçmişi arşivde kalır.",
      },
    ],
    tip: "Araç ve şoför tanımlanır tanımlanmaz “yola çıkabilir mi?” ışığı çalışmaya başlar; eksik belge daha ilk atamada kendini gösterir.",
  },
  {
    slug: "setup-data-import",
    title: "Excel’den verilerinizi aktarın",
    category: "Kurulum",
    description:
      "Araç, şoför, müşteri ve sefer listelerinizi hazır şablonlarla topluca içe aktarın.",
    duration: "6 dk",
    art: "documents",
    steps: [
      {
        title: "Şablonu indirin",
        body: "Araç, sürücü, müşteri, sefer ve tarife için hazırlanmış Excel şablonlarını indirin. Sütun başlıklarını değiştirmeden kendi verinizi yerleştirin.",
      },
      {
        title: "Verinizi yerleştirin",
        body: "Plaka formatı ve tekrar eden kayıtlar içe aktarma sırasında denetlenir. Aynı plakayı veya aynı vergi numarasını iki kez eklemeye çalıştığınızda sistem sizi uyarır.",
      },
      {
        title: "İçe aktarın ve hataları düzeltin",
        body: "Dosyayı yükleyin ve önizlemeyi inceleyin. Hatalı satırlar nedenleriyle birlikte işaretlenir; yalnızca temiz satırlar aktarılır, kalanları düzeltip yeniden yükleyebilirsiniz.",
      },
      {
        title: "Sonucu doğrulayın",
        body: "Aktarım sonrasında araç, çalışan ve müşteri listelerini açıp sayıları Excel’inizle karşılaştırın. Veriniz artık tek merkezde ve her modülde kullanılabilir durumda.",
      },
    ],
    tip: "İlk denemeyi 5–10 satırlık küçük bir dosyayla yapın; şablona alıştıktan sonra tüm listeyi tek seferde aktarın.",
  },
  {
    slug: "first-trip",
    title: "İlk seferinizi birlikte planlayalım",
    category: "Operasyon",
    description:
      "Bir yük talebini doğru araç ve şoförle eşleştirin, günlük planınızı oluşturun.",
    duration: "8 dk",
    art: "planning",
    steps: [
      {
        title: "Yük talebini açın",
        body: "Sefer planlama ekranındaki Bekleyen yükler alanına bakın. Müşteriyi, yükleme ve teslimat şehirlerini, tonajı ve planlanan zamanı kontrol edin. Yeni gelen talebi aynı alandan ekleyebilirsiniz.",
      },
      {
        title: "Araç ve şoförü eşleştirin",
        body: "Yükü aracın o günkü sütununa sürükleyin veya Araç ata düğmesine basın. Açılan ekranda tarihleri ve aracı belirleyin. Sistem, belge uygunluğunu, şoförün iznini ve aracın dolu olduğu günleri kontrol eder.",
      },
      {
        title: "Uygunluğu doğrulayın",
        body: "Kırmızı uyarı varsa atamayı tamamlamadan önce sebebini inceleyin. Süresi dolan bir muayene belgesi yenilenmeli; çakışan sefer için farklı araç veya zaman seçilmelidir.",
      },
      {
        title: "Şoföre WhatsApp’tan iletin",
        body: "Atamayı onaylayın; sefer dosyası kendiliğinden açılır. Planı şoförlere ilet penceresinden hazır mesajı kopyalayıp WhatsApp’tan gönderin. Operasyon dosyasında araç, şoför, zorunlu belgeler ve kapanış birlikte görünür.",
      },
    ],
    tip: "Şoför notuna yükleme kapısını ve yetkili kişiyi eklemek, sahadaki telefon trafiğini azaltır.",
  },
  {
    slug: "trip-closing",
    title: "Sefer kapanışını girin: yakıt, km, avans",
    category: "Operasyon",
    description:
      "Şoförün WhatsApp’tan ilettiği yakıt, kilometre, avans ve harcama bilgileriyle seferi eksiksiz kapatın.",
    duration: "9 dk",
    art: "operations",
    steps: [
      {
        title: "Sefer kapanışı sekmesini açın",
        body: "Operasyon dosyasında Sefer kapanışı sekmesine geçin. Şoförün WhatsApp’tan ilettiği fiş fotoğraflarını, yakıt ve kilometre bilgilerini elinizin altında bulundurun.",
      },
      {
        title: "Yakıt ve kilometreyi girin",
        body: "Çıkış ve dönüş kilometresini, çıkışta ve dönüşte depodaki yakıtı (litre) girin. Sistem yapılan yolu, harcanan yakıtı ve 100 kilometredeki tüketimi otomatik hesaplar; dönüş kilometresi aracın kartına da işlenir.",
      },
      {
        title: "Avans ve yol harcamalarını işleyin",
        body: "Sefer öncesi verilen avansı yazın; yakıt, HGS, yemek ve tamir gibi harcamaları seferin gider listesine kalem kalem girin. Şoförün ödediklerini “Şoför ödedi” diye işaretleyin. Avans hesabı otomatik çıkar: şoförden iade mi alınacak, şoföre ödeme mi yapılacak, netleşir.",
      },
      {
        title: "Sevkiyat faturalarını yükleyin",
        body: "Sevkiyat faturalarının PDF’lerini kapanışa ekleyin. Kapanış özeti, sefer bittikten sonra da dosyada görünür ve gerektiğinde düzenlenebilir; tüm kalemler sefer kârına yansır.",
      },
    ],
    tip: "Gideri girilmemiş seferin kârı olduğundan yüksek görünür; fişleri şoför döner dönmez girmeyi alışkanlık edinin.",
  },
  {
    slug: "pod-whatsapp",
    title: "WhatsApp’tan gelen teslimat kanıtını dosyaya işleyin",
    category: "Operasyon",
    description:
      "Şoförün gönderdiği fotoğrafları doğru sefer dosyasına bağlayın; evrak bekleyen seferleri azaltın.",
    duration: "6 dk",
    art: "operations",
    steps: [
      {
        title: "Şoförden fotoğrafı isteyin",
        body: "Şoförler Seferhane’ye giriş yapmaz. Teslimatta şoförden imzalı irsaliye ve teslim edilen yükün fotoğrafını WhatsApp’tan sefer numarasıyla birlikte göndermesini isteyin. Sefer numarası, doğru dosyayı saniyeler içinde bulmanızı sağlar.",
      },
      {
        title: "Doğru sefer dosyasını açın",
        body: "Operasyon dosyalarında sefer numarası, plaka veya müşteri adıyla arayın. Dosyanın Belgeler sekmesinde hangi zorunlu belgenin eksik olduğunu görürsünüz.",
      },
      {
        title: "Fotoğrafı belge olarak yükleyin",
        body: "Teslimat kanıtı (POD) satırındaki Yükle düğmesiyle WhatsApp’tan kaydettiğiniz fotoğrafı seçin. Belge sefer dosyasına bağlanır; zorunlu belgelerin hepsi tamamlandığında dosya kapanmaya hazırdır.",
      },
      {
        title: "Durumu güncelleyin ve dosyayı kapatın",
        body: "Seferin yolculuğu adımlarından Teslim edildi’yi işaretleyin ve teslim saatini yazın. Tüm zorunlu belgeler tamamlandığında Dosyayı kapat düğmesi seferi fatura hazırlığına aktarır.",
      },
    ],
    tip: "Fotoğrafta tarih, teslim alan kişi ve evrak üzerindeki yazılar net görünmelidir; okunmayan fotoğrafı şoförden yeniden isteyin.",
  },
  {
    slug: "document-compliance",
    title: "Süresi dolmadan belgelerinizi yenileyin",
    category: "Belge & uyum",
    description:
      "Belge sahiplerini, son geçerlilik tarihlerini ve yenileme sürecini tanıyın.",
    duration: "7 dk",
    art: "documents",
    steps: [
      {
        title: "Belge sahibini belirleyin",
        body: "Belge & uyum modülünde araç, şoför, şirket veya operasyonla ilişkili belgeleri görebilirsiniz. Aramada plaka, isim veya belge adıyla doğru kayda ulaşın.",
      },
      {
        title: "Yaklaşan belgeleri süzün",
        body: "Süresi yaklaşanlar sekmesini açın. Önceliği, bitişine en az süre kalan belgelere verin. Süresi dolan zorunlu belgeler yeni sefer atamasında uygunluk uyarısı oluşturur.",
      },
      {
        title: "Yeni belgeyi ekleyin",
        body: "Belge yükle düğmesinden dosyanızı seçin. Doğru belge kategorisini, sahibini ve bitiş tarihini tanımlayın. Sorumluyu seçin; okunamayan veya eksik belgeyi onaya göndermeyin.",
      },
      {
        title: "Onay ve geçmişi kontrol edin",
        body: "Onay bekleyenler sekmesinden belgeyi inceleyin ve onaylayın. Eski belgeleri silmek yerine arşivleyin. Versiyon geçmişi denetim ve ihtilaf süreçlerinde izlenebilirliği sağlar.",
      },
    ],
    tip: "Sigorta, muayene, SRC ve psikoteknik belgeleri için 30, 15 ve 7 günlük hatırlatma eşikleri kullanın.",
  },
  {
    slug: "trip-profitability",
    title: "Bir seferin gerçek kârını görün",
    category: "Finans",
    description:
      "Gelirleri, kaynaklarına bağlı giderleri ve brüt kâr marjını adım adım inceleyin.",
    duration: "9 dk",
    art: "profit",
    steps: [
      {
        title: "Sefer dosyasını açın",
        body: "Operasyon dosyalarından ilgili seferi bulun. Maliyet & kârlılık sekmesinde navlun gelirini ve kayıtlı giderleri inceleyin. Eksik maliyetle hesaplanan marjın yanıltıcı olabileceğini unutmayın.",
      },
      {
        title: "Giderin kaynağını izleyin",
        body: "Yakıt, HGS, yemek ve diğer tüm harcamalar bu tek listede durur. Şoförün ödedikleri sefer kapanışındaki avans hesabından kendiliğinden düşer; aynı gideri ikinci kez girmeniz gerekmez.",
      },
      {
        title: "Eksik kalemi ekleyin",
        body: "Gider ekle düğmesiyle giderin türünü, tutarını ve tarihini girin. Toplam gider, brüt kâr ve marj aynı anda güncellenir. Yanlış girilen kalemi sonradan düzeltebilirsiniz.",
      },
      {
        title: "Hat ve müşteri bazında karşılaştırın",
        body: "Maliyet & kârlılık modülünde sefer, müşteri ve hat görünümlerini açın. Tek bir sefer yerine düzenli çalışılan hatların performansını karşılaştırarak fiyatlama kararlarınızı destekleyin.",
      },
    ],
    tip: "Brüt kâr = gelir − gider. Brüt kâr marjı = brüt kâr / gelir. Bu ekran muhasebe defteri yerine geçmez.",
  },
  {
    slug: "customer-accounts",
    title: "Cari hesapları vadesinde takip edin",
    category: "Finans",
    description:
      "Borç ve alacak kayıtlarını açın, parça parça ödemeleri işleyin, vadesi gelenleri kaçırmayın.",
    duration: "6 dk",
    art: "profit",
    steps: [
      {
        title: "Cari kaydı açın",
        body: "Fatura dosyalarınızın alacağı cari hesaba kendiliğinden düşer. Diğerleri için firmayı, yönünü (alacak: firma size borçlu; borç: siz firmaya borçlusunuz), tutarı ve vadeyi girin.",
      },
      {
        title: "Ödemeleri parça parça işleyin",
        body: "Gelen veya yapılan her ödemeyi kayda ekleyin; kalan tutar otomatik düşer. Tutarı sonradan güncelleyebilir veya aynı cariye ayrı yeni bir kayıt açabilirsiniz.",
      },
      {
        title: "Vadesi gelenleri izleyin",
        body: "Vadesi gelen ve kapanmamış kayıtlar için menüde rozet, ekranda uyarı bandı ve bildirim görünür. Vadesi gelenler sekmesi günün tahsilat ve ödeme listenizdir.",
      },
      {
        title: "Toplamları okuyun",
        body: "Ekranın üstünde toplam alacak, toplam borç ve net cari durum görünür. Firmalar sekmesinde her firmanın bakiyesini ve hesap ekstresini açarsınız. Tamamı ödenen kayıtlar Kapananlar sekmesine taşınır; geçmiş her zaman elinizin altındadır.",
      },
    ],
    tip: "Cari hesaplar operasyonel takip içindir; resmî muhasebe ve fatura kayıtları ERP’nizde kalmaya devam eder.",
  },
  {
    slug: "vehicle-costs",
    title: "Araç maliyetlerinizi dönem dönem izleyin",
    category: "Finans",
    description:
      "Her plakanın masrafını kalem kalem kaydedin; haftalıktan beş yıllığa maliyet görünümü alın.",
    duration: "7 dk",
    art: "profit",
    steps: [
      {
        title: "Masrafı plakaya işleyin",
        body: "Filo & bakım modülünün Araç maliyetleri sekmesinde yakıt, bakım, lastik, muayene, kasko, sigorta, HGS & köprü, ceza ve diğer kalemleri tarihleriyle girin.",
      },
      {
        title: "Dönemi seçin",
        body: "Seçili araç veya tüm filo için haftalık, aylık, 1 yıllık, 3 yıllık, 5 yıllık ya da özel tarih aralığında toplam, araç başı ve aylık ortalama maliyeti görüntüleyin.",
      },
      {
        title: "Kalem dağılımını okuyun",
        body: "Yığılmış grafikte hangi kalemin maliyeti sürüklediğini görün; tarihli listede tek tek kayıtlara inin. Beklenmedik artış, çoğu zaman bakım veya yakıt kaleminde kendini gösterir.",
      },
      {
        title: "Listeyi Excel’e aktarın",
        body: "Dönem raporunu Excel’e aktarıp yönetim veya muhasebe ekibinizle paylaşın. Veriniz her zaman dışa aktarılabilir durumda kalır.",
      },
    ],
    tip: "Aynı masrafı hem sefer kapanışına hem araç maliyetine girmeyin; hangi masrafın hangi ekranda tutulacağını ekipçe baştan kararlaştırın.",
  },
  {
    slug: "task-flows",
    title: "Görevlerle her işi sahiplendirin",
    category: "Yönetim",
    description:
      "Görev oluşturun, adımlarını yazın ve otomatik görevlerle hiçbir işin unutulmamasını sağlayın.",
    duration: "6 dk",
    art: "documents",
    steps: [
      {
        title: "Görev oluşturun",
        body: "Başlık, sorumlu, son tarih ve önceliği belirleyin. Sahipsiz ve tarihsiz görev kaydedilmez; her işin bir sahibi olur.",
      },
      {
        title: "Adımlarını yazın",
        body: "Birkaç adımlı işlerde göreve kontrol listesi ekleyin; her satır bir madde olur. Görevi yapan kişi tamamladıkça işaretler, işin neresinde olduğunu sormadan görürsünüz.",
      },
      {
        title: "Görevi kayda bağlayın",
        body: "Göreve sefer numarasını veya plakayı yazın. Görevi açan kişi tek tıkla sefer dosyasına geçer; bağlam hiç kaybolmaz.",
      },
      {
        title: "Otomatik görevleri izleyin",
        body: "Kural motoru; belge süresi 15 güne düştüğünde, POD eksik kaldığında veya bakım kilometresi yaklaştığında görevi kendiliğinden açar ve sorumlusuna bildirir.",
      },
    ],
    tip: "Geciken görevler panoda ve raporlarda görünür; haftalık toplantıya geciken görevler listesiyle başlamak takibi kolaylaştırır.",
  },
  {
    slug: "reports",
    title: "Raporları görüntüleyin ve paylaşın",
    category: "Yönetim",
    description:
      "Hazır rapor kütüphanesini kullanın; raporları dışa aktarın, kaydedin ve zamanlayın.",
    duration: "6 dk",
    art: "profit",
    steps: [
      {
        title: "Rapor kütüphanesini açın",
        body: "Operasyon performansı, belge & uyum, sefer kâr özeti ve görev & ekip performansı raporları hazır şablon olarak gelir. Her sayı, kaynağındaki kayıtlara geri izlenebilir.",
      },
      {
        title: "Raporu oluşturun",
        body: "Raporu açın ve tarih aralığını seçin. Evrak tamlığı, zamanında teslim ve kâr özetleri seçtiğiniz dönem için anında hesaplanır.",
      },
      {
        title: "Dışa aktarın",
        body: "Raporu Excel uyumlu dosya olarak indirin veya PDF / yazdır seçeneğini kullanın. Müşterinizle veya yönetimle paylaşacağınız çıktı birkaç saniyede hazırdır.",
      },
      {
        title: "Kaydedin ve zamanlayın",
        body: "Sık kullandığınız raporu kayıtlı raporlara ekleyin; takvim simgesiyle haftalık e-posta zamanlaması kurun. Rapor, siz istemeden gelen bir alışkanlığa dönüşür.",
      },
    ],
    tip: "Haftalık yönetim toplantısına sefer kâr özeti ve belge & uyum raporlarıyla girin; iki rapor toplantının yarısını kısaltır.",
  },
  {
    slug: "customer-portal",
    title: "Müşterinizle aynı sayfada olun",
    category: "Portal",
    description:
      "Müşterilerinize yalnızca kendi operasyonlarını ve belgelerini sunun.",
    duration: "7 dk",
    art: "portal",
    steps: [
      {
        title: "Portal görünümünü tanıyın",
        body: "Müşteri portalında müşteriniz yalnızca kendi yüklerini, belgelerini ve tekliflerini görür; iç yorumlar ve maliyet bilgileri hiçbir zaman gösterilmez.",
      },
      {
        title: "Belgeleri paylaşın",
        body: "Belgeler & POD sekmesinden ilgili seferin belge durumuna ulaşın. Eksik evrakı müşteri aynı ekrandan yükleyebilir, teslim edilen seferin POD belgesini kendisi indirebilir.",
      },
      {
        title: "Teklifi onaya sunun",
        body: "Her teklifin firmanızın bilgileriyle hazırlanan kendi sayfası vardır; bağlantısını WhatsApp veya e-postayla gönderin. Müşteri giriş yapmadan inceler, e-postasına gelen onay koduyla kabul eder veya reddeder; yanıtı size bildirim olarak gelir ve kabul edilen teklif aynı bilgilerle sefere dönüşür.",
      },
      {
        title: "Bağlantıyla evrak toplayın",
        body: "Portal kullanmayan müşteriye süreli bir evrak bağlantısı gönderin. Müşteri giriş yapmadan seferin eksik belgelerini tek tek yükler, ekibiniz onaylar; hepsi tamamlanınca bağlantı kendiliğinden kapanır.",
      },
    ],
    tip: "Müşteriden belge istemeden önce doğru seferi seçtiğinizden emin olun; bağlantı o seferin tüm eksik belgelerini ister.",
  },
];

export const lessonCategories: LessonCategory[] = [
  ...new Set(lessons.map((lesson) => lesson.category)),
];

export const setupLessons = lessons.filter(
  (lesson) => lesson.category === "Kurulum",
);

export const firstLesson = lessons[0];

export function getLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getNextLesson(slug: string) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return lessons[(index + 1) % lessons.length];
}
