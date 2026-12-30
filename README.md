# seferhane-web

Seferhane'nin tanıtım (landing) sitesi — Next.js 16 (App Router, Cache Components) + CSS Modules.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run check:i18n   # Akademi ve sözlükler bütün dillerde aynı iskelette mi?
```

Ortam değişkeni (isteğe bağlı):

| Değişken | Varsayılan | Açıklama |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://seferhane.com` | Canonical adresler, sitemap ve robots |
| `NEXT_PUBLIC_APP_URL` | `https://panel.seferhane.com` | "Panele giriş" bağlantısının hedefi |

## Sayfalar

Türkçe adresler öneksizdir; öteki diller aynı yolların önüne kendi önekini alır (`/en`, `/en/pricing` …).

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
  app/          Rotalar (`[lang]/` altında), layout ve global stiller (sıfırlama + başlık tipografisi)
  components/   Sayfalar arası paylaşılan bileşenler (ui, layout, contact, product-preview, ...)
  features/     Sayfaya özel bölümler (home, product, academy, pricing)
  content/      Dilden bağımsız veri (modüller, fiyatlar) ve her dilde Akademi rehberleri
  i18n/         Diller, dil sözlükleri ve dile göre bağlantı
  config/       Rotalar, navigasyon ve site ayarları
  lib/          Küçük yardımcılar (biçimlendirme, className birleştirme)
```

- Her bileşenin stili kendi `*.module.css` dosyasındadır; kırılımlar 1500 / 1100 / 800 / 580 px.
- Bir bileşen alt bileşenin stilini ezmek istediğinde `className` geçirir ve kendi modülünde
  `.ebeveyn .cocuk` biçiminde daha yüksek özgüllükle yazar.
- Fiyatlar `src/content/pricing.ts` içindedir; yıllık avantaj yüzdesi bu fiyatlardan hesaplanır.

## Diller

Diller tek yerde tanımlıdır: `src/i18n/config.ts`. Yönlendirme, dil seçici, `hreflang`, sitemap ve statik üretim bu listeden
beslenir. Bugün Türkçe (varsayılan, öneksiz) ve İngilizce (`/en`) var.

- **Metinler:** `src/i18n/messages/<dil>/`. Türkçe sözlük tipi belirler; başka dilde eksik kalan metin derlemeyi durdurur.
  `\n` satır başı, `*x*` vurgu, `**x**` kalın (`FormattedText`), `{ad}` sonradan doldurulan alandır (`fill`).
- **Sunucu bileşeni:** `await getMessages()`, `await getLocale()`. **İstemci bileşeni:** `useMessages("bölüm")`, `useLocale()`;
  tarayıcıya hangi bölümlerin gideceğini en yakın `<ClientMessages namespaces={[…]}>` söyler.
- **Bağlantılar:** `@/i18n/Link` okuyucunun dilinde kalır; `next/link` ESLint ile kapalıdır.
- **Adresler:** sayfalar `app/[lang]/` altındadır; öneksiz adresleri `next.config.ts` varsayılan dile bağlar.

**Dil eklemek:** `config.ts` içindeki `locales` listesine dili yazın, `messages/<dil>/` ve `content/academy/<dil>/` klasörlerini
çevirip `messages/index.ts` ile `content/academy/index.ts` içine ekleyin, panelin o dildeki görüntülerini çekin. TypeScript ve `npm run check:i18n` eksikleri gösterir.

## Akademi

Panelin kullanım kılavuzu. Rehberler `src/content/academy/<dil>/` altında, her kategori kendi dosyasındadır; menü, arama,
önceki/sonraki bağlantıları, sitemap ve sayfalar bu verilerden üretilir.

**Rehber eklemek:** ilgili kategori dosyasına bir `Guide` ekleyin (`types.ts` alanları anlatır). Dosyadaki sıra, menüdeki ve
"Sıradaki" bağlantısındaki sıradır. Metinlerde `**kalın**`, `[yazı](rehber)` ve `[yazı](rehber#bolum)` kullanılabilir.
Yeni kurulum adımıysa `<dil>/index.ts` içindeki `setupStages` listesine de yazın. Rehberi bütün dillerde ekleyin: adresler, bölüm
kimlikleri, blok sırası ve görüntü adları her dilde aynıdır (`npm run check:i18n`).

**Çevrilen rehberler:** panel de aynı dilde kullanıldığı için düğme ve menü adları panelin o dildeki sözlüğünde geçtiği gibi yazılır
(`seferhane-fe/src/i18n/<dil>/`): `**Yeni sefer**` → `**New trip**`.

**Görüntü eklemek:** panelin iki kat çözünürlüklü görüntüsü her dil için ayrı alınır: `public/academy/<ad>.webp`, öteki dillerde
`public/academy/<dil>/<ad>.webp`. Ekrandaki (yarı) boyutları `src/content/academy/shots.ts` içindedir; ikisini de
`../academy-cekim/export.mjs` üretir. Rehberde `{ shot: "<ad>", alt: "…" }` ile kullanılır; başka bir sayfada `getShot(dil, "<ad>")`
okuyucunun dilindeki görüntüyü verir. Dosyası eksik görüntüyü `npm run check:i18n` bildirir. Görüntülerde gerçek müşteri verisi
bulunmaz; hepsi örnek "Academy" şirketinden alınmıştır.

**Panel değişince:** ilgili rehberin metnini bütün dillerde ve görüntüsünü yenileyin, `index.ts` içindeki `guidesUpdatedAt` tarihini güncelleyin.

Bir rehberin adresi değişirse eskisini `next.config.ts` içindeki yönlendirmelere ekleyin.
