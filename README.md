# Siber Rota — Öğrenme Panosu

Siber güvenlik, yazılım ve yapay zeka eğitimlerini planlayıp takip etmeye yarayan bir React uygulaması.

![Siber Rota ekran görüntüsü](docs/ekran-goruntusu.png)

**Canlı demo:** _(yayına aldıktan sonra bağlantıyı buraya ekleyin)_

## Özellikler
- Eğitim ekleme (ad, kaynak, kategori, süre) ve form doğrulama
- Planlandı / Devam Ediyor / Tamamlandı sütunları arasında taşıma
- Onaylı silme, arama ve kategori filtresi
- Özet kartları ve ilerleme çubuğu
- LocalStorage ile kalıcı kayıt
- Mobil uyumlu tasarım

## Kullanılan Teknolojiler
React 19, Vite, JavaScript, HTML, saf CSS, LocalStorage, oxlint

## Kurulum
Node.js 22 veya üzeri önerilir.

```bash
npm install
npm run dev      # geliştirme sunucusu: http://localhost:5173
npm run build    # yayın çıktısı: dist/
npm run preview  # yayın çıktısını yerelde dene
```

## Proje Yapısı
```
src/
  components/  Summary, ItemForm, Card
  hooks/       useLocalStorage
  data.js      kategoriler, durumlar, örnek veriler
  App.jsx      durum yönetimi ve pano
```

## Veri Modeli
`{ id, title, source, category, hours, status }`

## Yapay Zekanın Kullanımı
Yapay zeka asistanı olarak **Claude** kullanıldı.

| Aşama | Claude'un katkısı |
|---|---|
| Planlama | Uygulama fikri, ekranlar ve veri modeli önerisi |
| Geliştirme | React bileşenleri, LocalStorage hook'u ve CSS kodu |
| Doğrulama | Derleme, lint ve tarayıcı testi: form uyarısı, ekleme, taşıma, yenileme sonrası kayıt, arama, silme, 375 px görünüm |
| Dokümantasyon | README taslağı ve ekran görüntüsü |

Örnek istem: "Proje yönergesine uygun bir web uygulaması projesi hazırla."

Ekrandaki ilk üç kayıt örnek veridir.
