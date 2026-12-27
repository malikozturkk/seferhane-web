# seferhane-web

Seferhane'nin tanıtım (landing) sitesi — Next.js 16 (App Router, Cache Components) + CSS Modules.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Ortam değişkeni (isteğe bağlı):

| Değişken | Varsayılan | Açıklama |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://seferhane.com` | Canonical adresler, sitemap ve robots |
| `NEXT_PUBLIC_APP_URL` | `https://panel.seferhane.com` | "Panele giriş" bağlantısının hedefi |

## Sayfalar

| Rota | İçerik |
| --- | --- |
| `/` | Ana sayfa |
| `/product` | Ürün vitrini ve modül kataloğu |
| `/academy` | Akademi: arama, kurulum sırası ve bütün rehberler |
| `/academy/[slug]` | Kullanım rehberi (statik üretilir) |
| `/academy/search.json` | Akademi aramasının dizini (derlemede üretilir) |
| `/pricing` | Paketler, eklentiler ve SSS |

## Yapı

```
src/
  app/          Rotalar, layout ve global stiller (sıfırlama + başlık tipografisi)
  components/   Sayfalar arası paylaşılan bileşenler (ui, layout, contact, product-preview, ...)
  features/     Sayfaya özel bölümler (home, product, academy, pricing)
  content/      Metin ve veri kaynakları (modüller, rehberler, fiyatlar, SSS)
  config/       Rotalar, navigasyon ve site ayarları
  lib/          Küçük yardımcılar (biçimlendirme, className birleştirme)
```

- Her bileşenin stili kendi `*.module.css` dosyasındadır; kırılımlar 1500 / 1100 / 800 / 580 px.
- Bir bileşen alt bileşenin stilini ezmek istediğinde `className` geçirir ve kendi modülünde
  `.ebeveyn .cocuk` biçiminde daha yüksek özgüllükle yazar.
- Fiyatlar `src/content/pricing.ts` içindedir; yıllık avantaj yüzdesi bu fiyatlardan hesaplanır.

## Akademi

Panelin kullanım kılavuzu. Rehberler `src/content/academy/` altında, her kategori kendi dosyasındadır; menü, arama,
önceki/sonraki bağlantıları, sitemap ve sayfalar bu verilerden üretilir.

**Rehber eklemek:** ilgili kategori dosyasına bir `Guide` ekleyin (`types.ts` alanları anlatır). Dosyadaki sıra, menüdeki ve
"Sıradaki" bağlantısındaki sıradır. Metinlerde `**kalın**`, `[yazı](rehber)` ve `[yazı](rehber#bolum)` kullanılabilir.
Yeni kurulum adımıysa `index.ts` içindeki `setupStages` listesine de yazın.

**Görüntü eklemek:** panelin iki kat çözünürlüklü görüntüsünü `public/academy/<ad>.webp` olarak koyun, ekrandaki (yarı) boyutunu
`src/content/academy/shots.ts` içine yazın ve rehberde `{ shot: "<ad>", alt: "…" }` ile kullanın. Görüntülerde gerçek müşteri
verisi bulunmaz; hepsi örnek "Academy" şirketinden alınmıştır.

**Panel değişince:** ilgili rehberin metnini ve görüntüsünü yenileyin, `index.ts` içindeki `guidesUpdatedAt` tarihini güncelleyin.

Bir rehberin adresi değişirse eskisini `next.config.ts` içindeki yönlendirmelere ekleyin.
