# Lighthouse Media GitHub Pages

Bu proje, `Lighthouse Media` için hazırlanmış statik site dosyalarını içerir ve `GitHub Pages` üzerinde doğrudan yayınlanmaya uygundur.

## Dosyalar

- `index.html`
- `styles.css`
- `script.js`
- `robots.txt`
- `sitemap.xml`
- `site.webmanifest`
- `.nojekyll`

## GitHub'a Yükleme

1. GitHub üzerinde yeni bir depo oluşturun.
2. Bu klasördeki tüm dosyaları o depoya yükleyin.
3. GitHub'da depo ayarlarına girin.
4. `Settings` > `Pages` bölümünü açın.
5. `Deploy from a branch` seçin.
6. Branch olarak `main`, klasör olarak `/ (root)` seçin.
7. Kaydedin.

## Yerel Git Komutları

```bash
git init
git add .
git commit -m "Initial Lighthouse Media site"
git branch -M main
git remote add origin REPO_URL
git push -u origin main
```

## Notlar

- Site varsayılan olarak Fransızca açılır.
- Dil seçenekleri: Fransızca, İngilizce, Türkçe
- Teklif kutusu kaldırılmıştır.
- Statik yapıdadır, ek sunucu gerektirmez.

## Yayın Sonrası

GitHub Pages aktif olduktan sonra site şu yapıda açılır:

`https://kullaniciadi.github.io/repo-adi/`

Özel alan adı kullanacaksanız ayrıca `CNAME` dosyası eklenebilir.
