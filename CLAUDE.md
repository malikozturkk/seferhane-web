@AGENTS.md

# Zorunlu kural: Akademi kontrol edilmeden push yok

Hangi değişiklik olursa olsun, push'tan önce seferhane.com/academy kontrol edilir. Değişiklik oradaki bir görüntüyü veya
metni eskitiyorsa Akademi de güncellenir; güncellenmeden hiçbir şey push'lanmaz. Küçük düzeltmeler için de geçerlidir.

1. Değişen ekranı, düğmeyi, alanı, sekmeyi, kuralı veya metni rehberlerde arayın: `src/content/academy/<dil>/`
   (görüntüler `public/academy/`, öteki dillerde `public/academy/<dil>/`; hangi rehberde kullanıldıkları `shot: "<ad>"`).
2. Etkilenen rehber metnini ve görüntüyü **bütün dillerde** yenileyin, `src/content/academy/index.ts`
   içindeki `guidesUpdatedAt` tarihini güncelleyin, `npm run check:i18n` çalıştırın. Görüntü çekimi: `../academy-cekim/OKU.md`.
3. Kontrolün sonucunu yazın (ne güncellendi ya da neden etkilenmedi), sonra push'layın.
