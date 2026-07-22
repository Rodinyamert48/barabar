# Bar a Bar — Spor Bar Web Sitesi (Demo)

> ⚠️ **Bu bir demo projesidir.** Sitedeki tüm içerikler, görseller, fiyatlar, etkinlik bilgileri ve kişi verileri yalnızca tanıtım amaçlıdır. Gerçek bir işletmeyi temsil etmez.

**Bar a Bar**, bir spor bar konsepti için hazırlanmış, çok sayfalı, demo amaçlı bir web sitesidir. HTML, Tailwind CSS, Vue 3 ve saf JavaScript kullanılarak geliştirilmiştir. Herhangi bir derleme aracı veya sunucu gerektirmez — tarayıcıda doğrudan açılır.

---

## Sayfalar

### 🏠 Ana Sayfa (`index.html`)
- Tam ekran hero bölümü (animasyonlu arka plan efekti)
- "Neden Bar a Bar?" öne çıkan özellikler (dev ekranlar, 50+ bira, canlı müzik)
- Haftanın etkinliği vitrini
- Galeri önizleme (Vue lightbox ile)
- Rezervasyon çağrı butonu

### 🍽️ Menü (`menu.html`)
- 5 kategoride toplam 25+ ürün: Biralar, Kokteyller, Shotlar, Atıştırmalıklar, Ana Yemekler
- Vue ile kategorilere göre filtreleme (buton tabanlı)
- Her ürün: ad, açıklama, fiyat

### 📅 Etkinlikler (`events.html`)
- Maç yayınları ve canlı müzik etkinlik takvimi
- Canlı / Yaklaşan filtreleme
- Aktif yayında olan etkinlikler için animasyonlu "CANLI" etiketi

### 📞 Rezervasyon (`reservation.html`)
- Vue 3 ile yönetilen rezervasyon formu
- Ad, telefon, tarih, saat, kişi sayısı, etkinlik seçimi ve özel istek alanları
- Anlık doğrulama, başarılı gönderim sonrası geri bildirim
- İletişim bilgileri kartı

### 👥 Hakkımızda (`about.html`)
- Barın hikayesi (kuruluş, vizyon)
- Ekip üyeleri profilleri (avatar, isim, rol)

### 🖼️ Galeri (`gallery.html`)
- 9 adet demo görselden oluşan grid galeri
- Vue lightbox: resme tıklayınca tam ekran önizleme
- ESC tuşu ile kapatma desteği

---

## Kullanılan Teknolojiler

| Teknoloji | Amaç |
|-----------|------|
| **HTML5** | Sayfa yapısı ve semantik işaretleme |
| **Tailwind CSS** (Play CDN) | Utility-first stil sistemi, responsive tasarım |
| **Vue 3** (CDN — production build) | Reaktif bileşenler, filtreleme, form yönetimi, lightbox |
| **CSS** (`style.css`) | Özel tema (amber/slate paleti), animasyonlar, tipografi (Bebas Neue + Inter) |
| **JavaScript** (`app.js`) | Vue bileşenleri (HeaderComponent, FooterComponent), sabit veri (menü, etkinlik, galeri) |

---

## Çalıştırma

Herhangi bir kurulum gerektirmez. `hack/` klasöründeki `.html` dosyalarından herhangi birini tarayıcıda açmanız yeterlidir.

```bash
# İsterseniz basit bir statik sunucu ile de çalıştırabilirsiniz:
npx serve .
```

Tüm sayfalar arasında gezinmek için üst navigasyon menüsünü kullanabilirsiniz.

---

## Tasarım Kararları

- **Renk paleti:** Amber (#F59E0B) — enerji ve sıcaklık; Emerald (#10B981) — tazelik ve kontrast; Slate tonları — karanlık, sportif bir atmosfer.
- **Tipografi:** Başlıklarda Bebas Neue (etkileyici, bold, sporcu), gövde metinlerinde Inter (okunabilir, modern).
- **Karanlık tema:** Spor barlarının loş ışıklı atmosferini yansıtmak için koyu slate zemin, açık metin ve amber vurgular.
- **Vue kullanımı:** Menü filtresi, etkinlik filtresi, rezervasyon formu ve lightbox gibi interaktif öğelerde reaktiflik sağlamak için.
- **Tailwind CSS:** Hızlı stil verimi ve responsive tasarım için utility-first yaklaşım.
- **Alt klasör yok:** Tüm dosyalar doğrudan proje kökünde, basitlik ve taşınabilirlik için.
