# Akıcı Egzersiz Videoları (`.webm` / `.mov` / `.mp4`)

Bu klasöre koyacağınız egzersiz videoları uygulama tarafından **otomatik algılanır** ve ilgili hareketlerde 60 fps `<video>` oynatıcısı ile akıcı biçimde gösterilir (henüz videosu olmayan hareketlerde mevcut PNG sistemi çalışmaya devam eder).

## Dosya Adlandırma Kuralları

Biçim: `{gender}-{poseId}.{ext}`

### İlk Hareket (Oturarak Omuz Çevirme) Örnekleri:
- **En iyi kalite (şeffaf arka planlı WebM VP9):**
  - `public/assets/videos/female-shoulder_roll.webm`
  - `public/assets/videos/male-shoulder_roll.webm`
- **Safari / iOS şeffaf arka plan desteği (opsiyonel, WebM ile yan yana):**
  - `public/assets/videos/female-shoulder_roll.mov` (HEVC with Alpha)
  - `public/assets/videos/male-shoulder_roll.mov`
- **Standart MP4 (beyaz fon — otomatik arka plan şeffaflaştırma destekli):**
  - `public/assets/videos/female-shoulder_roll.mp4`
  - `public/assets/videos/male-shoulder_roll.mp4`
- **Yeşil perde (green screen) MP4 (opsiyonel):**
  - `public/assets/videos/female-shoulder_roll__green.mp4`
  - `public/assets/videos/male-shoulder_roll__green.mp4`

## Önerilen Video Özellikleri
- **Çözünürlük:** Dikey veya kare `720×720` – `1080×1080`
- **Kare hızı:** `30 fps` veya `60 fps`
- **Döngü (loop):** `shoulder_roll`, `cat_cow`, `ankle_circle` gibi tekrarlı hareketlerde ilk kare ile son karenin eşleşmesi kesintisiz sonsuz döngü sağlar.
- **Arka plan:** Mümkünse şeffaf (`.webm` VP9 Alpha) veya tam düz beyaz (`#FFFFFF`) / düz yeşil (`#00FF00`) arka plan kullanın.
