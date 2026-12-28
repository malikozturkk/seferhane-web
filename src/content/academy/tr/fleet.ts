import type { GuideCategory } from "../types";

export const fleet: GuideCategory = {
  id: "fleet",
  title: "Filo & ekip",
  description: "Araç kartı, masraf, bakım; izin, avans ve şoför performansı.",
  guides: [
    {
      slug: "vehicle-card",
      title: "Araç kartı ve şoför ataması",
      description: "Aracın şoförünü, dorsesini, kilometresini, belgelerini ve bakım planını tek pencerede yönetin.",
      purpose: "Bir araçla ilgili her şeyi tek pencerede toplar. Şoför ve dorse değişikliği, kilometre güncellemesi buradan yapılır.",
      when: ["Araca yeni şoför atarken ya da şoförü değiştirirken", "Çekiciye dorse bağlarken", "Kilometre güncellerken", "Aracın belgesini, bakımını veya masrafını kontrol ederken"],
      who: "Filo, Müdür ve Şirket yöneticisi; Operasyon ve Planlama görür",
      place: "Filo & bakım › Araçlar › araç satırı",
      sections: [
        {
          id: "kart",
          title: "Kartı okuyun",
          blocks: [
            { shot: "vehicle-card", alt: "Araç kartı: durum, şoför, dorse, kilometre, sıradaki bakım, bakım aralığı ve bağlı belgeler" },
            { p: "**Bağlı belgeler** bölümü aracın belgelerini kalan süreleriyle gösterir; süresi dolan belge kırmızıdır. Zorunlu olup hiç yüklenmemiş belge **Eksik** olarak yazar. Belge adına basınca belge açılır." },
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
          id: "dorse",
          title: "Çekiciye dorse bağlayın",
          blocks: [
            { p: "Dorseler de filonuza kendi plakasıyla eklenir ([araç tipi: Dorse](setup-vehicles#dorse)); böylece muayenesi ve bakımı ayrı izlenir." },
            { steps: ["Çekicinin kartını açın.", "Şoförün altındaki listeden dorseyi seçin; seçtiğiniz anda kaydedilir.", "Dorse değiştiğinde aynı yerden yenisini seçin."] },
            { list: ["Yük dorsede taşındığı için **kasa tipi ve kapasite dorseden okunur**.", "Dorsenin muayenesi dolmuşsa ya da dorse bakımdaysa çekici sefere verilemez.", "Bir dorse aynı anda tek çekiciye bağlıdır; başka çekicide seçerseniz eskisinden ayrılır."] },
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
            { p: "**Kartı düzenle** ile plaka, tip, kapasite ve **Durum** değişir. Araç servisteyken durumu **Bakımda** yapın: planlamada boş görünmez ve sefere atanamaz." },
            { shot: "vehicle-maintenance-until", alt: "Araç kartını düzenle: durum Bakımda, bakımdan dönüş tarihi 30 Aralık 2026" },
            { p: "**Bakımdan dönüş tarihi**ni de yazarsanız araç o gün kendiliğinden **Müsait** olur ve dönüşten sonrası için şimdiden sefer planlayabilirsiniz. Tarih yazmazsanız servisten çıkınca durumu siz değiştirirsiniz." },
          ],
        },
      ],
      related: ["maintenance", "vehicle-costs", "offboarding"],
      keywords: "şoför değiştir atama kilometre araç detayı zimmet dorse bağla bakımda dönüş tarihi",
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
          id: "ekstre",
          title: "Yakıt kartı ve HGS ekstresini yükleyin",
          blocks: [
            { p: "Yakıtı ve geçişleri tek tek yazmak yerine firmanızdan gelen ekstreyi olduğu gibi yükleyin. Panel her satırı plakaya ve güne göre doğru yere yazar: araç o gün seferdeyse sefer giderine, değilse araç masrafına." },
            { steps: ["**Ekstre yükle**’ye basıp **Yakıt kartı ekstresi** ya da **HGS ekstresi**ni seçin.", "Excel veya CSV dosyasını bırakın. Sütunlar kendiliğinden eşleşir.", "Sonucu okuyun: kaç satır işlenecek, kaçı seferlere, kaçı araçlara yazılacak.", "**Satırı içe aktar** düğmesine basın."] },
            { shot: "statement-check", alt: "Yakıt kartı ekstresi yükle penceresi: işlenecek satırlar, seferlere ve araçlara düşen tutar, alınamayacak satır ve elle girilmiş yakıt uyarısı" },
            { list: ["**Alınamayacak satırlar:** plakası filonuzda olmayan satırlar aktarılmaz. **Bu satırları indir** ile ayrı bir dosya olarak alabilirsiniz.", "**Bilmeniz gerekenler:** aynı seferde elle girilmiş yakıt gideri varsa uyarır; ikisi aynı harcamaysa birini silin.", "**Aynı ekstreyi iki kez yüklerseniz** satırlar tekrar yazılmaz.", "**Yanlış dosya yüklerseniz** aynı pencereyi yeniden açın, alttaki **Son aktarımlar** listesinde **Geri al** deyin; o ekstreden yazılan bütün giderler kalkar."] },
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
            { p: "**Liste** görünümü her masrafı satır satır gösterir. Arama alanına plakayı ya da açıklamadan bir sözcük yazarak aradığınızı bulun." },
            { shot: "vehicle-costs-list", alt: "Masraf listesi: arama alanı, tarih, plaka, kalem, açıklama, fatura / fiş ve tutar" },
            { p: "Yanlış girilen masrafı açıp **Düzenle** ile düzeltin. Hiç olmaması gereken bir kayıtsa **Masrafı iptal et** deyin; toplamlardan çıkar." },
          ],
        },
      ],
      related: ["maintenance", "vehicle-card", "trip-costs"],
      keywords: "masraf gider yakıt lastik kasko sigorta ceza servis kilometre başı maliyet ekstre yakıt kartı hgs yükle",
    },
    {
      slug: "maintenance",
      title: "Bakım planı",
      description: "Bakım aralığını bir kez girin; sıradaki bakımı panel hesaplasın, yaklaşınca hatırlatsın.",
      purpose: "Periyodik bakımların unutulmasını önler. Aralığı bir kez verirsiniz; her bakımdan sonra sıradaki tarih ve kilometre kendiliğinden yazılır.",
      when: ["Yeni araç eklediğinizde", "Araç bakıma girdiğinde ve çıktığında", "Aylık bakım programını hazırlarken"],
      who: "Filo, Müdür ve Şirket yöneticisi",
      place: "Filo & bakım › Araç maliyetleri › Sıradaki bakımlar",
      sections: [
        {
          id: "aralik",
          title: "Bütün filoya bakım aralığı verin",
          blocks: [
            { p: "Araçları tek tek planlamanız gerekmez. Örneğin bütün çekicilere “60.000 kilometrede veya 12 ayda bir” demeniz yeterlidir." },
            { steps: ["**Sıradaki bakımlar** kartında **Bakım aralığı ver**’e basın.", "**Araçlar** alanından bütün araçları ya da yalnızca çekicileri, kamyonları, dorseleri veya hizmet araçlarını seçin.", "**Kaç kilometrede bir?** ve **Kaç ayda bir?** alanlarını doldurun. İkisini de girerseniz hangisi önce dolarsa bakım zamanı odur.", "**Aralığı kaydet**’e basın."] },
            { shot: "service-interval", alt: "Bakım aralığı ver penceresi: çekiciler, 60.000 kilometrede bir, 12 ayda bir" },
            { info: "Bakım planı olmayan araçların sıradaki bakımı bugünden başlayarak hesaplanır. Planı olan araçların planı değişmez; aralık bir sonraki bakımdan sonra işler." },
            { tip: "Yalnızca birkaç araca vermek için **Araçlar** listesinde satırları işaretleyip üstte çıkan **Bakım aralığı ver**’i kullanın." },
          ],
        },
        {
          id: "planlayin",
          title: "Tek bir aracın bakımını planlayın",
          blocks: [
            { steps: ["**Bakım planla**’ya basıp **Araç** seçin.", "Aracın aralığını kontrol edin.", "Son bakımın ne zaman yapıldığını biliyorsanız **Sıradaki bakım tarihi** ya da **Sıradaki bakım kilometresi**ni yazın. Boş bırakırsanız aralık bugünden sayılır.", "**Planı kaydet**’e basın."] },
            { shot: "maintenance-plan", alt: "Bakım planla penceresi: araç, bakım aralığı, sıradaki bakım tarihi ve kilometresi" },
          ],
        },
        {
          id: "takip",
          title: "Sıradaki bakımları izleyin",
          blocks: [
            { shot: "vehicle-maintenance", alt: "Sıradaki bakımlar listesi: zamanı gelen ve yaklaşan bakımlar, Bakım yapıldı düğmeleri" },
            { p: "Liste en yakın bakımı üstte gösterir. Kilometreye bağlı bakımların doğru çalışması için araçların kilometresi güncel olmalıdır; sefer kapanışında girilen dönüş kilometresi bunu sizin yerinize yapar." },
            { info: "Bakıma 15 gün ya da 1.000 kilometre kala bildirim gelir. Zamanı gelen araçlar [Genel bakış](dashboard) sayfasında da görünür." },
          ],
        },
        {
          id: "yapildi",
          title: "Bakımı tamamlayın",
          blocks: [
            { steps: ["Listede aracın yanındaki **Bakım yapıldı**’ya basın. Masraf penceresi, **Periyodik bakım yapıldı** işaretli açılır.", "Tarihi ve tutarı girin, faturasını ekleyin.", "Altta yazan sıradaki bakımı kontrol edin; aralıktan kendiliğinden hesaplanır.", "**Masrafı ekle**’ye basın. Tutar araç masraflarına eklenir, yeni bakım listeye girer."] },
            { shot: "maintenance-done", alt: "Periyodik bakım yapıldı işaretli masraf penceresi: tarih, tutar ve kendiliğinden hesaplanan sıradaki bakım" },
            { p: "Araca aralık verilmemişse panel sonraki bakımın tarihini ve kilometresini bu pencerede sorar." },
            { tip: "Araç serviste kalacaksa [araç kartından](vehicle-card) durumunu **Bakımda** yapın; o süre içinde yanlışlıkla sefere yazılmaz." },
          ],
        },
      ],
      related: ["vehicle-costs", "vehicle-card", "automation"],
      keywords: "bakım servis periyodik yağ değişimi hatırlatma kilometre bakım aralığı toplu bakım planı",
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
            { steps: ["**İzinler** sekmesinde **İzin ekle**’ye basın.", "**Çalışan**’ı seçin, izin tarihlerini takvimden işaretleyin ya da yazın.", "**Onaylayan** alanında **Tüm yöneticiler** kalırsa onay yetkisi olan herkes onaylayabilir; bir kişi seçerseniz yalnızca o kişi onaylar.", "**Açıklama**’ya nedenini yazın (yıllık izin, sağlık izni…).", "**İzni kaydet**’e basın. Onaylayacak kişilere bildirim gider."] },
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
      description: "Her çalışanın verilen avansını, harcadığını ve kalanını tek hesapta görün.",
      purpose: "Her çalışanın tek bir avans hesabı vardır. Verilen avanslar, yolda ödenen giderler ve geri alınan tutarlar aynı hesapta toplanır; kimden ne alınacağı ya da kime ne ödeneceği her an bellidir.",
      when: ["Çalışana avans verdiğinizde", "Şoförle hesaplaşırken", "Ay sonunda maaş hazırlığı yaparken"],
      who: "İK, Müdür ve Şirket yöneticisi",
      place: "Çalışanlar & İK › Avanslar",
      plan: "compliance",
      sections: [
        {
          id: "liste",
          title: "Hesapları izleyin",
          blocks: [
            { shot: "advances", alt: "Avans hesapları: çalışan, verilen, harcanan, kapatılan, kalan ve son hareket" },
            { list: ["**Verilen:** çalışana verdiğiniz bütün avanslar.", "**Harcanan:** seferlerde **Şoför ödedi** işaretiyle girilen giderler.", "**Kapatılan:** elden geri alınan ya da ödenen tutarlar.", "**Kalan:** sarıysa çalışandan geri alınacak, kırmızıysa çalışana ödenecek para vardır."] },
          ],
        },
        {
          id: "avans-verin",
          title: "Avans verin",
          blocks: [
            { steps: ["**Avanslar** sekmesinde **Avans ver**’e basın.", "Çalışanı seçip tutarı yazın.", "İsterseniz dekontu ya da imzalı belgeyi ekleyin, açıklamaya notunuzu yazın (ör. “Ocak maaşından düşülecek”).", "**Avansı kaydet**’e basın."] },
            { shot: "advance-add", alt: "Avans ver penceresi: çalışan, tutar, dekont ve açıklama" },
            { p: "Sefer dosyasından verilen avans da aynı hesaba yazılır; iki yerde ayrı ayrı girmezsiniz." },
          ],
        },
        {
          id: "hareketler",
          title: "Hareketlere bakın ve hesabı kapatın",
          blocks: [
            { p: "Çalışana basınca hesabının bütün hareketleri açılır: avanslar, yol giderleri, kapatmalar ve hangi seferden geldikleri." },
            { shot: "advance-account", alt: "Bir şoförün avans hesabı: verilen, harcanan, geri alınacak tutar ve seferlere göre hareketler" },
            { list: ["**Hesabı kapat:** kalan parayı elden aldığınızda ya da ödediğinizde. Tamamını almadıysanız aldığınız tutarı yazın, gerisi hesapta durur.", "**Düzenle:** yanlış yazılan avansın tutarını ya da tarihini düzeltir.", "**Geri al:** yanlış girilen kaydı hesaptan çıkarır."] },
            { info: "Yol giderleri [sefer dosyasından](trip-costs) düzeltilir; orada değiştirdiğinizde hesap da güncellenir." },
          ],
        },
      ],
      related: ["trip-closing", "leaves"],
      keywords: "avans maaş şoför borcu mahsup avans hesabı hesabı kapat dekont harcanan kalan",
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
