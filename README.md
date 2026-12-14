# AutoCare – Araç Bakım Takip Sistemi

React ile geliştirilmiş basit bir araç bakım takip uygulamasıdır. Bakım kayıtları eklenebilir, listelenebilir, güncellenebilir ve silinebilir. Kayıtlar tarayıcının LocalStorage alanında saklanır.

## Kurulum

Proje klasöründe terminal açın:

```bash
npm install
npm run dev
```

Terminalde gösterilen yerel adresi tarayıcıda açın.

## Teknolojiler

React, Vite, JavaScript, HTML ve CSS.

## Yayına hazırlama

`npm run build` komutu ile `dist` klasörü oluşturulur. Netlify için build komutu `npm run build`, yayın klasörü `dist` olarak seçilebilir.

## Dosya yapısı

- `src/App.jsx`: Kayıt yönetimi ve LocalStorage işlemleri.
- `src/components/MaintenanceForm.jsx`: Ekleme ve güncelleme formu.
- `src/components/MaintenanceList.jsx`: Listeleme ve silme işlemleri.
- `src/style.css`: Arayüz tasarımı.

## Uygulama özellikleri

- Bakım kaydı ekleme, listeleme, güncelleme ve onaylı silme (CRUD).
- Toplam, tamamlanan ve bekleyen bakım sayıları.
- 26 araç markası için yerel amblem dosyaları (`public/logos`).
- Saf CSS ile mobil ekranlara uyumlu arayüz.
- LocalStorage ile aynı tarayıcıda kayıtların korunması.

## Ekran görüntüsü

![AutoCare uygulaması](screenshots/autocare.png)

## Teslim

GitHub deposu herkese açık olmalı ve Netlify yayın bağlantısı teslim formunda paylaşılmalıdır.
