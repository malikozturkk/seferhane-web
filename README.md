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
| `NEXT_PUBLIC_APP_URL` | `https://app.seferhane.com` | "Panele giriş" bağlantısının hedefi |

## Sayfalar

| Rota | İçerik |
| --- | --- |
| `/` | Ana sayfa |
| `/urun` | Ürün vitrini ve modül kataloğu |
| `/akademi` | Akademi: kurulum yolu ve rehber kütüphanesi |
| `/akademi/[slug]` | Adım adım rehber (statik üretilir) |
| `/fiyatlandirma` | Paketler, eklentiler ve SSS |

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
