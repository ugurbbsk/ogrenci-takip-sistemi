# ÖĞRENCİ TAKİP SİSTEMİ — Uygulama Test Dokümantasyonu

**Proje Adı:** Öğrenci Ders, Sınav ve Not Takip Sistemi  
**Test Ortamı:** `http://localhost:5173` & Netlify Canlı Yayın  
**Test Aracı:** VS Code + Tarayıcı (Masaüstü & Mobil Uyumlu Görünüm)  

---

## Test Senaryoları ve Ekran Görüntüleri

### TC-01: Uygulama Açılış ve Giriş Ekranı
- **Amaç:** Uygulama ilk açıldığında kimlik doğrulama ekranının mobil uyumlu biçimde yüklenmesini ve mevcut kullanıcı giriş formunun görüntülenmesini doğrulamak.
- **İşlem / Adım:** Tarayıcı üzerinden uygulama ana dizinine (`/`) erişim sağlanmıştır.
- **Durum / Katman:** `AuthPage.jsx` — Başarılı Render
- **Gözlemlenen Sonuç:** Oturum açmış bir kullanıcı (`current_user`) bulunmadığı için giriş ekranı sorunsuz şekilde yüklenmiş, "Giriş Yap" ve "Kayıt Ol" geçiş alanları aktif olarak görüntülenmiştir.

| ![TC-01 Açılış Ekranı](./screnshots/acilisEkrani.png) | ![TC-01 Giriş Ekranı](./screnshots/girişEkranı.png) |

---

### TC-02: Yeni Kullanıcı Kayıt ve Oturum Açma (LocalStorage)
- **Amaç:** Ad Soyad ve Şifre bilgileriyle yeni öğrenci kaydı oluşturulmasını, verilerin `LocalStorage` üzerinde saklanmasını ve oturumun başlatılmasını test etmek.
- **İşlem / Adım:** "Kayıt Ol" sekmesine geçilerek kullanıcı bilgileri girilmiş ve kayıt butonuna tıklanmıştır.
- **Kaydedilen Veri Yapısı (`student_users`):**
```json
{
  "id": "1733668000000",
  "fullName": "Uğur Aydın",
  "password": "****"
}
```
- **Gözlemlenen Sonuç:** Kullanıcı kaydı `localStorage.setItem('student_users', ...)` ve aktif oturum `localStorage.setItem('current_user', ...)` anahtarlarıyla başarıyla kaydedilmiş ve ana panele yönlendirme gerçekleşmiştir.

![TC-02 Kullanıcı Kayıt ve Giriş Ekranı](./screnshots/girişEkranı.png)

---

### TC-03: Pop-up Üzerinden Yeni Ders Ekleme (Create)
- **Amaç:** "+ Ders Ekle" butonuna tıklandığında açılan pop-up penceresi (`CourseModal`) aracılığıyla yeni ders bilgilerinin girilip `LocalStorage`'a kaydedilmesini doğrulamak.
- **İşlem / Adım:** Derslerim ekranında "+ Ders Ekle" butonuna basılmış; Ders Adı, Ders Günü, Ders Saati ve Ders Sınıfı doldurularak "Ekle" butonuna tıklanmıştır.
- **Kaydedilen Veri Yapısı (`student_courses_<userId>`):**
```json
{
  "courseName": "Yönetim Bilişim Sistemleri",
  "day": "Pazartesi",
  "time": "10:00",
  "classroom": "B-204"
}
```
- **Gözlemlenen Sonuç:** Form doğrulamasından geçen ders bilgisi kullanıcıya özel `LocalStorage` dizisine eklenmiş ve pop-up otomatik olarak kapanmıştır.

![TC-03 Ders Ekleme Pop-up](./screnshots/dersEklemePopUp.png)

---

### TC-04: Eklenen Derslerin Listelenmesi ve CRUD Kontrolleri (Read / Update / Delete)
- **Amaç:** Kaydedilen tüm derslerin "Derslerim" ekranında kartlar halinde listelenmesini, sayfa yenilendiğinde verilerin korunmasını ve Düzenle / Sil butonlarının çalışmasını test etmek.
- **İşlem / Adım:** Birden fazla ders eklendikten sonra liste görünümü incelenmiş ve tarayıcı sayfası yenilenerek kalıcılık kontrol edilmiştir.
- **Durum / Katman:** `CoursesPage.jsx` — `LocalStorage` Veri Okuma
- **Gözlemlenen Sonuç:** Eklenen tüm dersler gün, saat ve sınıf bilgileriyle birlikte düzenli kartlar halinde listelenmiş; her kart üzerinde "Düzenle" ve "Sil" aksiyonlarının aktif olduğu doğrulanmıştır.

![TC-04 Eklenen Ders Listesi](./screnshots/eklenenDersListesi.png)

---

### TC-05: Sınav Bilgisi Ekranı ve Ders Seçimi
- **Amaç:** Üst menüdeki (Navbar) "Sınav Bilgisi" sekmesine geçildiğinde mevcut derslerin listelenmesini ve ders kartına tıklandığında sınav bilgi giriş pop-up'ının açılmasını test etmek.
- **İşlem / Adım:** Navbar üzerinden "Sınav Bilgisi" sekmesine tıklanmış ve ilgili ders kartı seçilmiştir.
- **Durum / Katman:** `ExamsPage.jsx` & `ExamInfoModal.jsx`
- **Gözlemlenen Sonuç:** Kullanıcının eklediği dersler sınav özeti kartları olarak listelenmiş, ders kartına tıklandığında Vize ve Final sınav bilgilerini düzenleme penceresi açılmıştır.

![TC-05 Dersin Sınav Ekleme Pop-up](./screnshots/dersinSınavEklemePopUp.png)

---

### TC-06: Vize ve Final Sınav Tarihi / Salon Bilgisi Güncelleme (Update)
- **Amaç:** Seçilen derse ait Vize ve Final sınav tarih, saat ve salon bilgilerinin kaydedilerek ders nesnesi üzerinde güncellenmesini doğrulamak.
- **İşlem / Adım:** Pop-up içerisindeki Vize ve Final tarih, saat ve salon alanları doldurularak "Sınav Bilgilerini Kaydet" butonuna basılmıştır.
- **Güncellenen Veri Yapısı (`exams`):**
```json
{
  "midtermDate": "2026-11-15",
  "midtermTime": "13:00",
  "midtermRoom": "Amfi-1",
  "finalDate": "2026-12-28",
  "finalTime": "10:00",
  "finalRoom": "B-204"
}
```
- **Gözlemlenen Sonuç:** Sınav tarih ve salon bilgileri `LocalStorage` üzerinde güncellenmiş ve ders kartındaki Vize / Final rozetlerinin altında anlık olarak görüntülenmiştir.

![TC-06 Sınav Tarihi ve Salon Ekleme](./screnshots/dersinSınavTarihiEklPopUp.png)

---

### TC-07: Sınav Notu Girişi, Harf Notu ve 4'lük Genel Ortalama Hesaplama
- **Amaç:** "Sınav Notu" sekmesinde 100'lük sisteme göre Vize (%40) ve Final (%60) notlarının girilmesini, derslerin yanında harf notunun (`AA`–`FF`) oluşmasını ve en sol üstte 4'lük genel ortalamanın renklendirilmesini doğrulamak.
- **İşlem / Adım:** Navbar üzerinden "Sınav Notu" alanına geçilmiş, ders kartlarına tıklanarak 0–100 aralığında Vize ve Final notları girilmiştir.
- **Hesaplama Kuralı (`gradeCalculator.js`):**
  - Ağırlıklı Ortalama: `(Vize × 0.40) + (Final × 0.60)`
  - 4'lük GNO Renk Durumu: `< 2.00` ise **Kırmızı**, `≥ 2.00` ise **Yeşil**
- **Gözlemlenen Sonuç:** Girilen notlara göre her dersin yanında ilgili harf notu (`AA`, `BA`, `BB` vb.) otomatik olarak hesaplanmış; ekranın en sol üstündeki büyük ortalama kartında 4'lük sistemdeki genel ortalama dinamik rengiyle birlikte doğru şekilde görüntülenmiştir.

![TC-07 Sınav Notu ve Ortalama Ekranı](./screnshots/sınavNotu.png)