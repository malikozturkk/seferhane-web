import type { GuideCategory } from "../types";

export const finance: GuideCategory = {
  id: "finance",
  title: "Finans",
  description: "Fatura hazırlığı, tahsilat, cari hesap ve kârlılık.",
  guides: [
    {
      slug: "invoices",
      title: "Fatura dosyası hazırlama",
      description: "Kapanan seferleri seçin, KDV ve vadeyle birlikte muhasebeye hazır dosya oluşturun.",
      purpose: "Hangi seferin faturalandığını ve hangisinin beklediğini kesinleştirir. Seferhane faturayı hazırlar; resmî faturayı kendi muhasebe programınızda kesersiniz.",
      when: ["Sefer dosyaları kapandığında", "Haftalık ya da aylık fatura kesiminde", "Bir müşterinin birkaç seferini tek faturada toplarken"],
      who: "Finans, Müdür ve Şirket yöneticisi",
      place: "Ticari › Fatura & tahsilat",
      plan: "commercial",
      before: ["Seferin dosyası [kapatılmış](trip-closing) olmalı."],
      sections: [
        {
          id: "secin",
          title: "Seferleri seçin",
          blocks: [
            { steps: ["**Fatura & tahsilat › Faturalanacak seferler** sekmesini açın.", "Aynı müşterinin faturalanacak seferlerini işaretleyin.", "**Fatura dosyası oluştur**’a basın."] },
            { shot: "invoice-select", alt: "Faturalanacak seferler listesinde aynı müşterinin seçilmiş seferleri" },
            { info: "Bir fatura dosyasında yalnızca aynı müşterinin seferleri bulunabilir. Farklı müşteriler için ayrı dosya açın." },
          ],
        },
        {
          id: "fiyat-bekliyor",
          title: "Navlunu girilmemiş sefer varsa",
          blocks: [
            { p: "Fiyatı konuşulmadan yola çıkan sefer bu listede **Fiyat bekliyor** diye görünür ve navlunu yazılana kadar faturaya eklenemez. Operasyona geri dönmeniz gerekmez: satırına basın, tutarı yazın, **Navlunu kaydet** deyin. Müşteriyle o hat için [tarife](tariffs) varsa tutar kendiliğinden gelir." },
            { shot: "invoice-price", alt: "Navlunu gir penceresi: sefer, müşteri, güzergâh ve navlun tutarı" },
          ],
        },
        {
          id: "olusturun",
          title: "Dosyayı oluşturun",
          blocks: [
            { steps: ["Faturaya yazılacak **Açıklama**’yı kontrol edin.", "**KDV oranı**nı, gerekiyorsa **Tevkifat**’ı seçin.", "**Fatura tarihi** ve **Vade** girin: peşin, 30, 45 ya da 60 gün.", "Alttaki **Müşterinin ödeyeceği** tutarı kontrol edip **Dosyayı oluştur**’a basın."] },
            { shot: "invoice-new", alt: "Fatura dosyası oluşturma penceresi: açıklama, KDV, tevkifat, fatura tarihi, vade ve toplam" },
          ],
        },
        {
          id: "aktarildi",
          title: "Faturayı kesin ve işaretleyin",
          blocks: [
            { steps: ["Muhasebe programınızda faturayı kesin.", "**Fatura dosyaları** sekmesinde dosyayı açıp **ERP’ye aktarıldı**’ya basın.", "Alacak hem **Tahsilat** sekmesine hem de müşterinin cari hesabına düşer.", "**Tahsilat** sekmesinde aynı kaydı açıp **Kesilen faturanın numarası**nı yazarsanız resmî faturayla eşleşir."] },
            { shot: "invoice-detail", alt: "Fatura dosyası ayrıntısı: seferler, tutarlar ve ERP’ye aktarıldı düğmesi" },
            { shot: "invoice-files", alt: "Fatura dosyaları listesi ve durumları" },
          ],
        },
        {
          id: "duzeltme",
          title: "Yanlış hazırlanan dosyayı düzeltin",
          blocks: [
            {
              table: {
                head: ["Durum", "Ne yapmalı?"],
                rows: [
                  ["Aktarıma hazır", "**Düzenle** ile değiştirin ya da **Dosyayı iptal et** deyin; seferler faturalanacaklar listesine döner"],
                  ["ERP’ye aktarıldı, tahsilat yok", "Önce **Aktarımı geri al**, sonra düzenleyin ya da iptal edin"],
                  ["Tahsilat girilmiş", "Önce [tahsilatı geri alın](collections), ardından yukarıdaki adımları izleyin"],
                ],
              },
            },
          ],
        },
      ],
      related: ["trip-closing", "collections", "customer-accounts"],
      keywords: "fatura kdv tevkifat vade erp muhasebe faturalanacak fiyat bekliyor navlun gir",
    },
    {
      slug: "collections",
      title: "Tahsilat takibi",
      description: "Hangi müşteri ne kadar borçlu, hangi ödeme gecikti; gelen parayı işleyin.",
      purpose: "Kesilen faturaların ödenip ödenmediğini izler. Kısmi ödemeleri de kaydeder, kalan tutarı gösterir.",
      when: ["Banka hesabına ödeme geldiğinde", "Geciken müşterileri ararken", "Haftalık nakit planı yaparken"],
      who: "Finans, Müdür ve Şirket yöneticisi",
      place: "Fatura & tahsilat › Tahsilat",
      plan: "commercial",
      sections: [
        {
          id: "liste",
          title: "Alacakları görün",
          blocks: [
            { shot: "collections", alt: "Tahsilat listesi: müşteri, fatura dosyası, vade, gecikme durumu, tutar ve kalan" },
            { p: "Vadesi geçen faturalar kaç gün geciktiğiyle birlikte gösterilir. Bir satıra bastığınızda faturanın seferlerini ve daha önce yapılan ödemeleri görürsünüz." },
          ],
        },
        {
          id: "girin",
          title: "Tahsilat girin",
          blocks: [
            { steps: ["Faturanın satırına basın.", "**Tahsilat gir**’i seçin.", "**Tutar** kalan borçla dolu gelir. Paranın tamamı gelmediyse gelen kısmı yazın; kalan açık durur.", "**Tahsilat tarihi**ni ve isterseniz not (EFT, çek numarası) girin.", "**Tahsilatı kaydet**’e basın."] },
            { shot: "collection-add", alt: "Tahsilat girme penceresi: tutar, tarih ve not" },
            { shot: "collection-detail", alt: "Fatura ayrıntısı: kısmi tahsilat ve kalan tutar" },
            { info: "Tahsilat, müşterinin [cari hesabına](customer-accounts) da işlenir. İki yere ayrı ayrı girmeyin." },
          ],
        },
        {
          id: "geri-alin",
          title: "Yanlış tahsilatı geri alın",
          blocks: [
            { p: "Faturanın ayrıntısında ilgili ödemenin yanındaki **Geri al**’a basın, ardından doğrusunu girin. Geri alınan kayıt silinmez; kimin ne zaman geri aldığı görünür." },
          ],
        },
      ],
      related: ["invoices", "customer-accounts", "account-statement"],
      keywords: "ödeme alacak gecikme vade kısmi tahsilat banka",
    },
    {
      slug: "customer-accounts",
      title: "Cari hesaplar",
      description: "Kimin kime ne kadar borcu olduğunu görün; borç ve alacak kaydı ekleyin.",
      purpose: "Müşteri, tedarikçi ve servislerle olan bütün borç ve alacağınızı tek yerde toplar.",
      when: ["Bir firmaya borçlandığınızda veya alacaklandığınızda", "Seferhane’den önceki açık bakiyeleri girerken", "Yaklaşan ödemeleri planlarken"],
      who: "Finans, Müdür ve Şirket yöneticisi",
      place: "Ticari › Cari hesaplar",
      sections: [
        {
          id: "okuyun",
          title: "Hesapları okuyun",
          blocks: [
            { shot: "ledger", alt: "Cari hesaplar: toplam alacak ve borç, firmaların alacağı, borcu, vadesi geçen tutarı ve bakiyesi" },
            { list: ["**Firmalar:** her firmanın toplam durumu.", "**Tüm kayıtlar:** tek tek borç ve alacaklar.", "**Alacaklarımız** ve **Borçlarımız:** yön bazında liste.", "**Vadesi gelenler:** bugün ya da öncesinde ödenmesi gerekenler.", "**Kapananlar:** tamamı ödenmiş kayıtlar."] },
            { shot: "ledger-entries", alt: "Tüm kayıtlar listesi: firma, tutar, vade ve durum" },
          ],
        },
        {
          id: "ekleyin",
          title: "Borç veya alacak ekleyin",
          blocks: [
            { steps: ["**Borç / alacak ekle**’ye basın.", "Firmayı seçin; listede yoksa **Listede yok, yeni firma yaz** ile adını girin.", "**Kimin kime borcu var?** sorusunu yanıtlayın.", "**Tutar**, **Kayıt tarihi** ve **Vade** yazın.", "**Kaydı ekle**’ye basın."] },
            { shot: "ledger-add", alt: "Borç / alacak ekle penceresi: firma, yön, tutar, tarih ve vade" },
            { warning: "Fatura dosyasından gelen alacağı burada yeniden eklemeyin; faturayı aktardığınızda cari hesaba kendiliğinden düşer." },
          ],
        },
        {
          id: "vade",
          title: "Vadeyi panel takip etsin",
          blocks: [
            { p: "Vadesi o gün gelen ve gecikmeye düşen kayıtlar bildirim olarak gelir; tahsil edilecekler ile ödenecekler ayrı bildirilir. Bildirime bastığınızda **Vadesi gelenler** sekmesi açılır. İstemezseniz [Bildirim tercihleri](notifications)’nden **Alacak & borç vadesi**’ni kapatın." },
          ],
        },
        {
          id: "odeme",
          title: "Ödemeyi işleyin",
          blocks: [
            { p: "Kaydı açıp gelen ya da giden ödemeyi girin. Bir kısmı ödendiyse durum **Kısmi ödendi**, tamamı ödendiyse **Kapandı** olur. Yanlış girilen ödemeyi geri alıp yeniden yazarsınız. Ödeme girilmiş bir kaydı iptal etmek için önce ödemelerini geri alın." },
          ],
        },
      ],
      related: ["account-statement", "collections", "customer-card"],
      keywords: "cari borç alacak bakiye tedarikçi vade ödeme hatırlatma geciken",
    },
    {
      slug: "account-statement",
      title: "Hesap ekstresi",
      description: "Bir firmayla olan hareketlerin dökümünü antetli PDF ya da Excel olarak alın ve paylaşın.",
      purpose: "Firmayla mutabakat yapmanızı sağlar: hangi tarihte ne borç yazıldı, ne ödendi, bugün ne kaldı.",
      when: ["Müşteriyle ay sonu mutabakatı yaparken", "Firma hesap dökümü istediğinde", "Bakiyede uyuşmazlık çıktığında"],
      who: "Finans, Müdür ve Şirket yöneticisi",
      place: "Cari hesaplar › Firmalar › firma satırı",
      sections: [
        {
          id: "alin",
          title: "Ekstreyi alın",
          blocks: [
            { steps: ["**Cari hesaplar › Firmalar** sekmesinde firmaya basın. Müşteri kartındaki **Hesap ekstresi** de aynı yeri açar.", "Tarih aralığını seçin.", "Hareketleri ve kalan bakiyeyi kontrol edin."] },
            { shot: "ledger-statement", alt: "Hesap ekstresi penceresi: bakiye, tarih aralığı, hareketler, Excel uyumlu indir ve PDF / yazdır düğmeleri" },
          ],
        },
        {
          id: "gonderin",
          title: "Firmaya gönderin",
          blocks: [
            { steps: ["**PDF / yazdır**’a basın; logonuzla hazırlanmış ekstre sayfası açılır.", "**Yazdır / PDF kaydet**’e basın. Yazdırma penceresinde hedef olarak **PDF olarak kaydet**’i ya da yazıcınızı seçin.", "Kaydettiğiniz PDF’i e-posta veya WhatsApp ile gönderin; dosya adı firmayı ve tarihi içerir."] },
            { shot: "statement-page", alt: "Antetli hesap ekstresi: firma logosu ve vergi bilgileri, müşteri, bakiye, borç ve alacak hareketleri" },
            { list: ["Antetteki logo, adres ve vergi bilgileri [Şirket bilgileri](setup-company)’nden gelir.", "Ekstre firmanın gözüyle yazılır: bakiyenin yanındaki **B** firmanın borçlu, **A** alacaklı olduğunu gösterir.", "Tarih aralığı seçtiyseniz ilk satırdaki **Önceki dönemden devreden**, o tarihten önceki bakiyedir."] },
            { tip: "Hareketleri kendi listenizle karşılaştıracaksanız **Excel uyumlu indir**’i kullanın." },
          ],
        },
      ],
      related: ["customer-accounts", "collections"],
      keywords: "ekstre mutabakat döküm bakiye pdf yazdır antetli excel",
    },
    {
      slug: "trip-profitability",
      title: "Maliyet ve kârlılık",
      description: "Hangi sefer, hangi müşteri, hangi hat kazandırıyor?",
      purpose: "Ciroya değil kâra bakmanızı sağlar. Gelir ve giderleri sefer, müşteri ve hat bazında karşılaştırır.",
      when: ["Ay sonu değerlendirmesinde", "Müşteriye yeni fiyat vermeden önce", "Zarar eden hattı bulmak istediğinizde"],
      who: "Finans, Müdür ve Şirket yöneticisi; Satış görür",
      place: "Ticari › Maliyet & kârlılık",
      plan: "commercial",
      before: ["[Sefer giderleri](trip-costs) girilmiş olmalı; kâr bu giderlerden hesaplanır."],
      sections: [
        {
          id: "genel",
          title: "Genel bakış",
          blocks: [
            { shot: "costs", alt: "Maliyet ve kârlılık genel bakışı: gelir, gider, brüt kâr ve gider dağılımı" },
            { p: "Sağ üstten dönemi seçin; kutular ve grafikler seçtiğiniz tarihlere göre hesaplanır. Alt sekmelerdeki **Gerçekleşen** teslim edilen seferleri, **Planlanan** henüz teslim edilmemiş seferleri gösterir." },
          ],
        },
        {
          id: "kirilim",
          title: "Sefer, müşteri ve hat bazında bakın",
          blocks: [
            { shot: "costs-trips", alt: "Sefer kârlılığı listesi: navlun, gider, kâr ve marj" },
            { shot: "costs-customers", alt: "Müşteri bazlı kârlılık: sefer sayısı, gelir, gider ve marj" },
            { shot: "costs-lanes", alt: "Hat bazlı kârlılık: güzergâhlara göre gelir, gider ve marj" },
            { p: "Düşük marjlı bir hat görürseniz satıra basıp seferlerine inin; farkın yakıttan mı, köprüden mi, düşük navlundan mı geldiğini sefer dosyasında bulursunuz." },
          ],
        },
        {
          id: "gider-girilmedi",
          title: "“Gider girilmedi” ne demek?",
          blocks: [
            { p: "Seferin hiç gideri yoksa panel bütün navlunu kâr saymaz; seferi **Gider girilmedi** diye işaretler. Gideri girince sefer hesaba katılır." },
          ],
        },
      ],
      related: ["trip-costs", "tariffs", "reports"],
      keywords: "kâr marj karlılık hat müşteri bazlı zarar gelir gider",
    },
  ],
};
