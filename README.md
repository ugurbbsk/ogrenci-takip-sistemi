# Öğrenci Ders, Sınav ve Not Takip Sistemi

Modern web geliştirme proje yönergesine uygun olarak **ReactJS**, **Pure CSS** ve **LocalStorage** kullanılarak geliştirilmiş mobil uyumlu öğrenci takip uygulamasıdır.

## Özellikler
- **Kullanıcı Kayıt & Giriş Sistemi:** Ad Soyad ve Şifre ile `LocalStorage` tabanlı kayıt olma ve giriş yapma.
- **Ders Yönetimi (CRUD):** Pop-up penceresi üzerinden Ders Adı, Ders Günü, Ders Saati ve Ders Sınıfı ekleme, listeleme, düzenleme ve silme.
- **Sınav Bilgileri:** Eklenen derslere tıklayarak Vize ve Final sınav tarih, saat ve salon bilgilerini kaydetme.
- **Sınav Notları & Otomatik Ortalama:** 100'lük sisteme göre Vize (%40) ve Final (%60) notu girme, her dersin yanında harf notunu (`AA`, `BA`, `BB`, `CB`, `CC`, `DC`, `DD`, `FF`) görme ve sol üstte 4'lük sisteme göre genel ortalamayı (düşükse kırmızı, yüksekse yeşil) anlık takip etme.

## Kurulum ve Çalıştırma
```bash
npm install
npm run dev
```

## Canlı Yayın (Build)
```bash
npm run build
```
Oluşan `dist` klasörü Netlify üzerinden doğrudan yayına alınabilir.
