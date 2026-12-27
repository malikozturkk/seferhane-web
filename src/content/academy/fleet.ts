import type { GuideCategory } from "./types";

export const fleet: GuideCategory = {
  id: "fleet",
  title: "Filo & ekip",
  description: "Araç kartı, masraf, bakım; izin, avans ve şoför performansı.",
  guides: [
    {
      slug: "vehicle-card",
      title: "Araç kartı ve şoför ataması",
      description: "Aracın şoförünü, kilometresini, belgelerini ve bakım planını tek pencerede yönetin.",
      purpose: "Bir araçla ilgili her şeyi tek pencerede toplar. Şoför değişikliği ve kilometre güncellemesi buradan yapılır.",
      when: ["Araca yeni şoför atarken ya da şoförü değiştirirken", "Kilometre güncellerken", "Aracın belgesini, bakımını veya masrafını kontrol ederken"],
      who: "Filo, Müdür ve Şirket yöneticisi; Operasyon ve Planlama görür",
      place: "Filo & bakım › Araçlar › araç satırı",
      sections: [
        {
          id: "kart",
          title: "Kartı okuyun",
          blocks: [
            { shot: "vehicle-card", alt: "Araç kartı: durum, şoför, kilometre, bağlı belgeler ve bakım planı" },
            { p: "**Bağlı belgeler** bölümü aracın belgelerini kalan süreleriyle gösterir; süresi dolan belge kırmızıdır. Belge adına basınca belge açılır." },
          ],
        },
        {
          id: "sofor",
          title: "Şoförü değiştirin",
          blocks: [
            { steps: ["Araç satırına basıp kartı açın.", "Kartın ortasındaki listeden yeni şoförü seçin; seçtiğiniz anda kaydedilir.", "Atama geçiciyse yanındaki alana bitiş tarihini girin. Boş bırakırsanız atama süresiz olur."] },
            { info: "Bu değişiklik aracın bundan sonraki seferleri içindir. Yalnızca tek bir seferin şoförünü değiştirecekseniz [sefer dosyasından](trip-changes) yapın." },
          ],
        },
        {
          id: "kilometre",
          title: "Kilometreyi güncelleyin",
          blocks: [
            { p: "**Km güncelle** ile yeni değeri yazın. Sefer kapanışında girilen dönüş kilometresi de karta kendiliğinden işlenir. Kilometre geriye gidemez." },
          ],
        },
        {
          id: "durum",
          title: "Aracı bakıma alın veya bilgilerini değiştirin",
          blocks: [
            { p: "**Kartı düzenle** ile plaka, tip, kapasite ve **Durum** değişir. Araç servisteyken durumu **Bakımda** yapın: planlamada boş görünmez ve sefere atanamaz. Servisten çıkınca **Müsait**’e çevirin." },
          ],
        },
      ],
      related: ["maintenance", "vehicle-costs", "offboarding"],
      keywords: "şoför değiştir atama kilometre araç detayı zimmet",
    },
    {
      slug: "vehicle-costs",
      title: "Araç maliyetleri",
      description: "Yakıt, bakım, lastik, sigorta… araç başına ne harcadığınızı girin ve grafikle görün.",
      purpose: "Her aracın size aylık ya da yıllık kaça mal olduğunu gösterir. Hangi aracın masrafının arttığını erken fark edersiniz.",
      when: ["Servis, lastik ya da sigorta faturası geldiğinde", "Araçların maliyetini karşılaştırırken", "Bir aracı elden çıkarıp çıkarmamaya karar verirken"],
      who: "Filo, Finans, Müdür ve Şirket yöneticisi",
      place: "Filo & bakım › Araç maliyetleri",
      sections: [
        {
          id: "masraf-ekleyin",
          title: "Masraf ekleyin",
          blocks: [
            { steps: ["**Masraf ekle**’ye basın.", "**Araç** ve **Masraf kalemi** seçin: yakıt, bakım & onarım, lastik, muayene, kasko, trafik sigortası, HGS & köprü, ceza ya da diğer.", "**Tarih** ve **Tutar** girin.", "İsterseniz kısa bir açıklama yazın, fatura ya da fişin fotoğrafını ekleyin.", "**Masrafı ekle**’ye basın."] },
            { shot: "vehicle-expense", alt: "Masraf ekle penceresi: araç, masraf kalemi, tarih, tutar, açıklama ve fatura / fiş alanı" },
            { warning: "Sefer dosyasına yazdığınız yol giderlerini burada tekrar girmeyin; aynı harcama iki kez sayılır. Bkz. [Sefer giderleri](trip-costs)." },
          ],
        },
        {
          id: "grafikler",
          title: "Grafikleri okuyun",
          blocks: [
            { p: "Üstteki seçimlerle aracı, kalemi ve dönemi daraltın: haftalık, aylık, yıllık ya da özel aralık. Bütün grafikler ve toplamlar seçiminize göre değişir." },
            { shot: "vehicle-costs", alt: "Araç maliyetleri: araç, kalem ve dönem seçimi, toplam masraf, araç başı ortalama ve sıradaki bakımlar" },
            { shot: "vehicle-costs-charts", alt: "Araç bazında maliyet ve kalem dağılımı grafikleri" },
          ],
        },
        {
          id: "liste",
          title: "Kayıtları listeleyin veya düzeltin",
          blocks: [
            { p: "**Liste** görünümü her masrafı satır satır gösterir. Yanlış girilen masrafı açıp **Masrafı iptal et** deyin ve doğrusunu yeniden ekleyin." },
            { shot: "vehicle-costs-list", alt: "Masraf listesi: tarih, plaka, kalem, açıklama, fatura / fiş ve tutar" },
          ],
        },
      ],
      related: ["maintenance", "vehicle-card", "trip-costs"],
      keywords: "masraf gider yakıt lastik kasko sigorta ceza servis kilometre başı maliyet",
    },
    {
      slug: "maintenance",
      title: "Bakım planı",
      description: "Tarihe ya da kilometreye göre bakım planlayın; yaklaşınca panel hatırlatsın.",
      purpose: "Periyodik bakımların unutulmasını önler. Bakım yapıldığında masrafı ve sıradaki bakımı aynı anda kaydeder.",
      when: ["Yeni araç eklediğinizde", "Araç bakıma girdiğinde ve çıktığında", "Aylık bakım programını hazırlarken"],
      who: "Filo, Müdür ve Şirket yöneticisi",
      place: "Filo & bakım › Araç maliyetleri › Sıradaki bakımlar",
      sections: [
        {
          id: "planlayin",
          title: "Bakım planlayın",
          blocks: [
            { steps: ["**Bakım planla**’ya basın.", "**Araç** seçin.", "**Bakım tarihi**, **Bakım kilometresi** ya da ikisini birden girin. İkisi de varsa hangisi önce gelirse bakım zamanı odur.", "**Planı kaydet**’e basın."] },
            { shot: "maintenance-plan", alt: "Bakım planla penceresi: araç, bakım tarihi ve bakım kilometresi" },
          ],
        },
        {
          id: "takip",
          title: "Sıradaki bakımları izleyin",
          blocks: [
            { shot: "vehicle-maintenance", alt: "Sıradaki bakımlar listesi: zamanı gelen ve yaklaşan bakımlar, Bakım yapıldı düğmeleri" },
            { p: "Liste en yakın bakımı üstte gösterir. Kilometreye bağlı bakımların doğru çalışması için araçların kilometresi güncel olmalıdır; sefer kapanışında girilen dönüş kilometresi bunu sizin yerinize yapar." },
          ],
        },
        {
          id: "yapildi",
          title: "Bakımı tamamlayın",
          blocks: [
            { steps: ["Listede aracın yanındaki **Bakım yapıldı**’ya basın. Masraf penceresi, **Planlanan bakım yapıldı** işaretli açılır.", "Tarihi ve tutarı girin, faturasını ekleyin.", "**Sonraki bakım tarihi** ya da **kilometresi**ni yazın. İkisi de boş kalırsa aracın bakım planı kalmaz.", "**Masrafı ekle**’ye basın. Tutar araç masraflarına eklenir, yeni bakım listeye girer."] },
            { shot: "maintenance-done", alt: "Planlanan bakım yapıldı işaretli masraf penceresi: tarih, tutar ve sonraki bakım bilgisi" },
            { tip: "Araç serviste kalacaksa [araç kartından](vehicle-card) durumunu **Bakımda** yapın; o süre içinde yanlışlıkla sefere yazılmaz." },
          ],
        },
      ],
      related: ["vehicle-costs", "vehicle-card", "automation"],
      keywords: "bakım servis periyodik yağ değişimi hatırlatma kilometre",
    },
    {
      slug: "leaves",
      title: "İzinler",
      description: "Çalışan izinlerini girin, onaylayın; izindeki şoföre sefer yazılmasını önleyin.",
      purpose: "İzin taleplerini tek listede toplar ve planlamaya bağlar: onaylı izindeki şoför o günlerde sefere atanamaz.",
      when: ["Bir çalışan izin istediğinde", "Bayram ve yaz dönemi planı yaparken", "Şoförün neden atanamadığını anlamak istediğinizde"],
      who: "İK, Müdür ve Şirket yöneticisi",
      place: "Çalışanlar & İK › İzinler",
      plan: "compliance",
      sections: [
        {
          id: "talep",
          title: "İzin talebi girin",
          blocks: [
            { steps: ["**İzinler** sekmesinde **İzin ekle**’ye basın.", "**Çalışan**’ı ve izin tarihlerini seçin.", "**Onaylayan** alanında **Tüm yöneticiler** kalırsa onay yetkisi olan herkes onaylayabilir; bir kişi seçerseniz yalnızca o kişi onaylar.", "**Açıklama**’ya nedenini yazın (yıllık izin, sağlık izni…).", "**İzni kaydet**’e basın. Onaylayacak kişilere bildirim gider."] },
            { shot: "leave-add", alt: "İzin ekle penceresi: çalışan, izin tarihleri, onaylayan ve açıklama" },
          ],
        },
        {
          id: "onay",
          title: "Talebi yanıtlayın",
          blocks: [
            { p: "Listede talebe basın ve tarihleri kontrol edin. Uygunsa **İzni onayla**, uygun değilse **İzni iptal et** deyin; tarih değişecekse **Düzenle** ile düzeltin." },
            { shot: "leave-approve", alt: "Onay bekleyen izin: tarihler, açıklama, İzni iptal et ve İzni onayla düğmeleri" },
            { shot: "leaves", alt: "İzin listesi: çalışan, onaylayan, izin tarihleri ve durum" },
          ],
        },
        {
          id: "planlama",
          title: "Planlamaya etkisi",
          blocks: [
            { list: ["**Onaylı izin:** şoför o günlerde sefere atanamaz.", "**Onay bekleyen izin:** atama yapılabilir ama uyarı çıkar."] },
          ],
        },
      ],
      related: ["vehicle-check", "setup-employees", "advances"],
      keywords: "izin yıllık izin rapor onay tatil",
    },
    {
      slug: "advances",
      title: "Avanslar",
      description: "Maaş avansı ve sefer avans farklarını tek listede izleyin.",
      purpose: "Çalışanlara verilen avansları ve sefer sonunda çıkan farkları kaydeder; kimden ne alınacağı belli olur.",
      when: ["Çalışana avans verdiğinizde", "Sefer avansı hesaplaşması açık kaldığında", "Ay sonunda maaş hazırlığı yaparken"],
      who: "İK, Müdür ve Şirket yöneticisi",
      place: "Çalışanlar & İK › Avanslar",
      plan: "compliance",
      sections: [
        {
          id: "liste",
          title: "Avans ekleyin ve izleyin",
          blocks: [
            { shot: "advances", alt: "Avans listesi: verilen avanslar, seferlerden kalan avans farkları, tarih, durum ve tutar" },
            { steps: ["**Avanslar** sekmesinde **Avans ekle**’ye basın.", "Çalışanı, tutarı ve tarihi girin.", "Açıklamaya nasıl geri alınacağını yazın (ör. “Ocak maaşından düşülecek”).", "İsterseniz dekontu ya da imzalı belgeyi ekleyip kaydedin."] },
          ],
        },
        {
          id: "sefer-farki",
          title: "Sefer avansından gelen kayıtlar",
          blocks: [
            { p: "Sefer kapanışında verilen avans ile şoförün harcadığı tutar eşit değilse fark buraya kendiliğinden düşer. Para el değiştirip seferde **Ödendi işaretle** denince durum **Ödendi** olur." },
            { info: "Bu kayıtlar yalnızca [sefer kapanışından](trip-closing) düzeltilir. Gideri ya da avansı orada değiştirdiğinizde buradaki tutar da güncellenir." },
          ],
        },
      ],
      related: ["trip-closing", "leaves"],
      keywords: "avans maaş şoför borcu mahsup",
    },
    {
      slug: "driver-performance",
      title: "Şoför performansı",
      description: "Son 90 günün zamanında teslim oranını ve dosya sayısını şoför bazında görün.",
      purpose: "Şoförleri aynı ölçüyle karşılaştırmanızı sağlar; prim, eğitim ve görev dağılımı kararlarına veri sunar.",
      when: ["Aylık veya üç aylık değerlendirmede", "Prim hesaplarken", "Eğitim ihtiyacını belirlerken"],
      who: "İK, Müdür ve Şirket yöneticisi",
      place: "Çalışanlar & İK › Performans",
      plan: "compliance",
      sections: [
        {
          id: "puan",
          title: "Puan nasıl hesaplanır?",
          blocks: [
            { shot: "performance", alt: "Şoför performans listesi: teslimat sayısı, zamanında teslim oranı, hasar / şikâyet sayısı ve performans puanı" },
            { p: "**Puan = zamanında teslim yüzdesi − her hasar veya şikâyet dosyası için 10 puan.** Son 90 günde teslim edilen seferler hesaba katılır. Örneğin yüzde 95 zamanında teslim yapan ve bir hasar dosyası olan şoförün puanı 85’tir." },
            { info: "Puan elle değiştirilmez; seferlerin teslim saatinden ve hasar kayıtlarından hesaplanır. Doğru sonuç için teslim saatlerini gerçek saatle girin." },
          ],
        },
      ],
      related: ["trip-file", "claims", "reports"],
      keywords: "performans puan prim şoför değerlendirme zamanında teslim",
    },
    {
      slug: "offboarding",
      title: "Ayrılan çalışan ve satılan araç",
      description: "Geçmişi kaybetmeden çalışanı ve aracı listeden çıkarın.",
      purpose: "Artık çalışmayan şoförün ya da elden çıkan aracın yeni işlere yazılmasını önler; eski seferlerdeki kayıtları korur.",
      when: ["Bir çalışan işten ayrıldığında", "Araç satıldığında ya da kiralama bittiğinde"],
      who: "İK (çalışan), Filo (araç), Müdür ve Şirket yöneticisi",
      place: "Çalışan kartı ve araç kartı",
      sections: [
        {
          id: "calisan",
          title: "Çalışanın ayrılışını kaydedin",
          blocks: [
            { steps: ["**Çalışanlar** listesinde kişiye basın.", "**İşten ayrılış** bölümünde **İşe çıkış tarihi**ni girin.", "**Çıkışı kaydet**’e basın."] },
            { shot: "employee-card", alt: "Çalışan kartında İşten ayrılış bölümü ve Çıkışı kaydet düğmesi" },
            { p: "Kişi **Ayrıldı** olur ve yeni sefere atanamaz. Panele giriş yapıyorsa [kullanıcısını da pasifleştirin](setup-users); bu ikisi ayrı kayıtlardır." },
          ],
        },
        {
          id: "arac",
          title: "Aracı filodan çıkarın",
          blocks: [
            { steps: ["Araç kartını açıp **Filodan çıkar**’a basın.", "**Çıkış tarihi**ni ve isterseniz nedenini yazın.", "**Filodan çıkar** ile onaylayın."] },
            { p: "Araç planlama tahtasından ve araç seçim listelerinden kalkar, paketinizdeki araç sayısından düşer. Seferleri ve masrafları raporlarda kalır. Aracı sonradan bulmak için araç listesinde **Filtrele › Filo kaydı**’nı kullanın; kartındaki **Filoya geri al** ile geri alabilirsiniz." },
          ],
        },
      ],
      related: ["setup-employees", "vehicle-card", "setup-users"],
      keywords: "işten çıkış ayrıldı araç satışı filodan çıkar",
    },
  ],
};
