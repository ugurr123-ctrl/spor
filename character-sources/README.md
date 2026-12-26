# Karakter Kaynak İncelemesi ve Oturarak Omuz Çevirme (`shoulder_roll`) Dosya Envanteri

Bu belge, uygulamadaki mevcut kadın ve erkek egzersiz karakterlerinin hangi kaynak formatında bulunduğunu, nasıl oluşturulduğunu ve **oturarak omuz çevirme (`shoulder_roll`)** hareketi için kullanılan tüm görsel dosyaların doğru oynatma sırasını proje kaynaklarına birebir dayanarak belgeler.

---

## 1. Kaynak Türü Özeti (3D / Katmanlı 2D Kontrolü)

**Bu projede ve erişilebilen proje kaynaklarında yalnızca düz raster PNG dosyaları bulunmaktadır.**

Aşağıdaki düzenlenebilir kaynak türlerinin **hiçbiri projede yoktur**:
- **3D model dosyaları** (`.blend`, `.glb`, `.gltf`, `.fbx`, `.obj`, `.dae`, `.stl`, `.usd`): **Yok**
- **Kemik iskeleti / Rig / Armature dosyası**: **Yok**
- **Ayrı 3D doku (texture / PBR map) dosyaları**: **Yok**
- **Ayrı ahşap tabure 3D modeli**: **Yok** (tabure, oturma pozlarının PNG görsellerinin içine gömülü raster piksel olarak dahildir)
- **Katmanlı 2D kaynak dosyaları** (`.psd`, `.ai`, `.xcf`, `.kra`, `.svg`, `.fig`, `.afdesign`): **Yok**

Çalışma alanındaki mevcut görsel kaynaklar yalnızca aşağıdaki dizinlerdeki düz PNG dosyalarıdır:
- `public/assets/aistudio/` — 8 açılı karakter referans paftaları ve tasarım ekran panoları (PNG) + tasarım notları (`.md`, `.txt`)
- `public/assets/characters/` — 8 adet kırpılmış şeffaf RGBA karakter referans/avatar PNG'si
- `public/assets/poses/` — 690 adet şeffaf RGBA egzersiz anahtar kare ve ara kare (`mci_*`) PNG'si

---

## 2. Karakterlerin Nasıl Oluşturulduğu (Proje Kaynaklarından Bulgular)

Proje dosyalarından doğrulanan üretim zinciri şu şekildedir:

1. **Tasarım ve 8 Açılı 3D İllüstrasyon Referans Paftaları**
   - `public/assets/aistudio/PROJE-KARARLARI_10a7e87e.md` (madde 2, 3, 6):
     - *"06’nın 3D illüstrasyonu... Kadın karakter korundu ve eş stilde erkek karakter eklendi."*
     - *"Kadın ve erkek için sekiz açılı referans paftaları üretildi. Hareket görselleri aynı karakter referanslarından üretilecek."*
   - `public/assets/aistudio/GORSEL-BAGLANTILARI_6bc65373.md` (madde 6–7):
     - Orijinal 8 açılı karakter paftalarının ChatGPT görsel kütüphanesi bağlantıları kayıtlıdır:
       - Kadın paftası: `public/assets/aistudio/Sekiz_a__dan_egzersiz_karakteri_model_sayfas__1d086801.png` (`1536×1024`, RGB PNG) — arşiv bağlantısı: `https://chatgpt.com/library?file_id=libfile_54047212f4fc8191a0e0fec3bc5c2a52&account_id=personal`
       - Erkek paftası: `public/assets/aistudio/Sekiz_a__l__egzersiz_karakteri_d_n____1e2336e7.png` (`1536×1024`, RGB PNG) — arşiv bağlantısı: `https://chatgpt.com/library?file_id=libfile_a8a82827a3c48191805c9cf35e06863d&account_id=personal`
2. **Standart Açı ve Avatar Kırpmaları**
   - `public/assets/characters/` altında her iki karakter için `0°`, `45°`, `315°` açıları ve profil avatarı şeffaf RGBA PNG olarak saklanır:
     - `public/assets/characters/female-0.png` (`240×441`, RGBA)
     - `public/assets/characters/female-45.png` (`210×436`, RGBA)
     - `public/assets/characters/female-315.png` (`203×440`, RGBA)
     - `public/assets/characters/female-avatar.png` (`200×231`, RGBA)
     - `public/assets/characters/male-0.png` (`230×438`, RGBA)
     - `public/assets/characters/male-45.png` (`207×438`, RGBA)
     - `public/assets/characters/male-315.png` (`202×441`, RGBA)
     - `public/assets/characters/male-avatar.png` (`196×233`, RGBA)
3. **Temel Egzersiz Anahtar Kare PNG'leri (`seated_neutral`, `sr_1` … `sr_4_1` vb.)**
   - `public/assets/poses/` içindeki anahtar kare PNG'leri şeffaf arka planlı (8-bit RGBA) raster görsellerdir.
   - Bu PNG dosyalarının `zTXt` (`Raw profile type app11`) üstverisinde gömülü C2PA içerik kimliği (`urn:c2pa:...`, `Google C2PA Media Services` / `Google LLC`) ve `tEXt` (`date:create`, `date:modify`) alanları yer alır. Yani bunlar bir 3D sahneden doğrudan render edilmiş düzenlenebilir Blender/FBX çıktıları değil, yapay zeka görsel üretimi + arka plan kaldırma/kırpma ile hazırlanmış düz PNG kareleridir. PNG üstverisinde metin promptu saklı değildir.
4. **Ara Kare PNG'leri (`mci_*`) ve Uygulama İçi Oynatma**
   - `src/data/inbetweenManifest.ts` (satır 11–15): `mci_*` ara karelerinin, temel anahtar kare PNG'lerinden optik akış ve eklemli yay enterpolasyonu (`optical-flow & articulated-arc sub-frames`) ile türetildiği belgelenir. Bu PNG'lerde C2PA üstverisi yoktur.
   - `src/components/CharacterPose.tsx`: Bu PNG karelerini HTML5 `<canvas>` üzerinde ardışık karıştırma (linear RGBA cross-fade) ile oynatır; 3D motor veya iskelet animasyonu kullanılmaz.

---

## 3. Referans Görseller, Orijinal Promptlar, Kamera Açısı ve Kadraj Bilgileri

### 3.1. Kaynaklarda Bulunan Referans Görseller
- **Kadın 8 açılı model paftası (`0°`, `45°`, `90°`, `135°`, `180°`, `225°`, `270°`, `315°`):**
  `public/assets/aistudio/Sekiz_a__dan_egzersiz_karakteri_model_sayfas__1d086801.png` (`1536×1024`, RGB)
- **Erkek 8 açılı dönüş paftası (`0°`, `45°`, `90°`, `135°`, `180°`, `225°`, `270°`, `315°`):**
  `public/assets/aistudio/Sekiz_a__l__egzersiz_karakteri_d_n____1e2336e7.png` (`1536×1024`, RGB)
- **Kırpılmış karakter referansları:**
  `public/assets/characters/female-0.png`, `female-45.png`, `female-315.png`, `female-avatar.png`
  `public/assets/characters/male-0.png`, `male-45.png`, `male-315.png`, `male-avatar.png`
- **Orijinal arşiv bağlantı listesi:**
  `public/assets/aistudio/GORSEL-BAGLANTILARI_6bc65373.md`

### 3.2. Kaynaklarda Bulunan Metin Tarifi / Prompt
- **Bireysel karakter paftası veya tek tek egzersiz poz PNG'lerinin üretim promptları proje kaynaklarında bulunmamaktadır.**
- Proje içinde bulunan tek prompt dosyası, uygulama arayüz aktarımı için yazılmış `public/assets/aistudio/STITCH-PROMPT_307f0b95.txt` dosyasıdır. Bu dosyadaki karakter görünüm tanımı (satır 8) birebir şöyledir:
  > *"Sekiz açılı paftalardaki kadın ve erkek 3D karakteri koru. Kadın topuzlu, krem spor üstlü ve terracotta taytlı. Erkek kısa dalgalı saçlı, petrol yeşili kollu krem tişörtlü ve terracotta spor pantolonlu. Her ikisi aynı hareketi aynı kamera açısından gösterir. Sabit esnemede uygulama pozu, tekrarlı harekette kısa döngü kullan. Seçilen karakter seans boyunca sabit kalır."*
- Egzersizin uygulama içi tanımı `src/data/exercises.ts` (satır 157–181) içindedir:
  - `id: 'shoulder-roll'`, `name: 'Omuz Yuvarlama'`, `poseId: 'shoulder_roll'`, `mode: 'reps'`, `defaultDurationSec: 50`, `defaultReps: 4`, `bilateral: false`, `seated: true`
  - `setupText`: *"Sırtın dik otur, parmak uçlarını hafifçe omuz başlarının üzerine yerleştir."*
  - `prepSteps`:
    1. *"Nefes alırken dirseklerinle önden yukarı doğru geniş ve akıcı bir yay çiz."*
    2. *"Nefes verirken omuzlarını geriye açıp kürek kemiklerini aşağı kaydırarak daireyi tamamla."*

### 3.3. Kamera Açısı ve Kadraj Bilgileri
- **8 açılı referans paftalarındaki etiketli açılar:** `0°`, `45°`, `90°`, `135°`, `180°`, `225°`, `270°`, `315°` (pafta görsellerinin altında yazılıdır).
- **Mevcut `seated_neutral` ve `shoulder_roll` PNG'lerindeki görsel açı farkı (dosyaların doğrudan incelenmesiyle):**
  - `public/assets/aistudio/STITCH-PROMPT_307f0b95.txt` belgesinde *"Her ikisi aynı hareketi aynı kamera açısından gösterir"* yazılı olsa da, mevcut PNG dosyaları arasında açı farkı vardır:
    - **Kadın (`female-seated_neutral.png`, `female-sr_2.png`):** Yuvarlak dört ayaklı ahşap tabure üzerinde **hafif çapraz (3/4 ön-sağ)** bakış açısından çizilmiştir.
    - **Erkek (`male-seated_neutral.png`, `male-sr_2.png`):** Dört ayaklı ahşap tabure üzerinde **doğrudan karşıdan (0° ön)** bakış açısından çizilmiştir.
- **Uygulama içi sahne ve kadraj yerleşimi (`src/components/CharacterPose.tsx` & `src/data/inbetweenManifest.ts`):**
  - Sahne boyut sınıfları (`src/components/CharacterPose.tsx`, satır 2075–2080):
    - `thumb`: `w-12 h-12` (`48×48px`)
    - `card`: `w-24 h-24` (`96×96px`)
    - `hero`: `w-56 h-56 sm:w-64 sm:h-64` (`224×224px` / `256×256px`)
    - `workout`: `w-72 h-72 sm:w-80 sm:h-80` (`288×288px` / `320×320px`)
  - Canvas genişliği sahnenin `%140`'ı (`w-[140%] h-full`), hizalama alt kenara sabitli (`bottom-0`, yatay merkezli `left-1/2 -translate-x-1/2`).
  - `shoulder_roll` karelerinin kalibre edilmiş yükseklik oranı (`heightPct`) anahtar karelerde `%89` (fallback `FRAME_HEIGHT_PCT`: `%90`), ara karelerde `%89.52–%89.83` aralığındadır; her karenin yatay kaydırması (`offsetX`) aşağıdaki oynatma tablolarında verilmiştir.
  - Tüm `seated_neutral` ve `sr_*` PNG dosyaları karakter + tabure dış sınırına sıkı kırpılmış (tightly cropped) şeffaf RGBA görsellerdir; arka plan yoktur.

### 3.4. Kaynaklarda Bulunmayan Bilgiler (Tahmin Edilmemiştir)
Aşağıdaki teknik bilgiler proje dosyalarında ve görsel üstverilerinde **yer almamaktadır**:
- Orijinal 8 açılı karakter paftalarını veya poz PNG'lerini üreten bireysel görsel üretim promptları ve seed değerleri
- Kamera odak uzaklığı (mm), görüş açısı (FOV), sensör boyutu, kamera yüksekliği ve kameranın karaktere uzaklığı
- Işık kurulumu, HDRI, malzeme/shader parametreleri ve render motoru ayarları
- Ahşap taburenin ölçüleri veya ayrı model/referans dosyası

---

## 4. Kadın Karakter — Nötr Oturma ve Oturarak Omuz Çevirme (`shoulder_roll`) Dosya Yolları

### 4.1. Nötr Oturma Pozu ve Hazırlık Kullanımı
- **Nötr oturma pozu dosyası:** `public/assets/poses/female-seated_neutral.png` (`214×459`, RGBA)
- **Kullanım notu (`src/components/CharacterPose.tsx`, satır 715–725 & 383–392):**
  - Hazırlık ekranında `getPrepPoseForExercise('shoulder_roll', true)` fonksiyonu `seated_neutral` yani `public/assets/poses/female-seated_neutral.png` dosyasını döndürür.
  - Ancak hareketin kendi oynatma dizisinde (`KEYFRAME_SEQUENCES.shoulder_roll.stepsFemale`, satır 383–392) kadın karakter giriş karesi olarak `seated_neutral` yerine `sr_4_1` (`public/assets/poses/female-sr_4_1.png`) ile başlar.

### 4.2. Anahtar Kare (Keyframe) Oynatma Sırası — Kadın
Kaynak: `src/components/CharacterPose.tsx` (`KEYFRAME_SEQUENCES.shoulder_roll.stepsFemale`, satır 383–392, `loopStartIndex: 1`)

1. **[Giriş — 1 kez]** `public/assets/poses/female-sr_4_1.png` (`351×726`, RGBA) — *"Ellerini omuzlarına yerleştirip hazırlan"*
2. **[Döngü başlangıcı — `loopStartIndex: 1`]** `public/assets/poses/female-sr_1.png` (`239×466`, RGBA) — *"Dirsekleri öne ve yukarı kaldır"*
3. `public/assets/poses/female-sr_1_2.png` (`238×469`, RGBA) — *"Dirsekleri öne ve yukarı kaldır"*
4. `public/assets/poses/female-sr_2.png` (`253×461`, RGBA) — *"Dirsekleri öne ve yukarı kaldır"* *(ayrıca `POSE_ASSET_MAP.shoulder_roll = 'sr_2'` statik önizleme karesi)*
5. `public/assets/poses/female-sr_2_3.png` (`244×468`, RGBA) — *"Omuzları geriye açıp aşağı indir"*
6. `public/assets/poses/female-sr_3.png` (`254×468`, RGBA) — *"Omuzları geriye açıp aşağı indir"*
7. `public/assets/poses/female-sr_3_4.png` (`235×460`, RGBA) — *"Omuzları geriye açıp aşağı indir"*
8. `public/assets/poses/female-sr_4_1.png` (`351×726`, RGBA) — *"Omuzları geriye açıp aşağı indir"* → *(sonraki tekrarda 2. adıma `female-sr_1.png` döner)*

### 4.3. Tam Genişletilmiş (Ara Kareler Dahil) Oynatma Sırası — Kadın (31 Kare)
Kaynak: `src/components/CharacterPose.tsx` (`expandSequenceWithInbetweens`) + `src/data/inbetweenManifest.ts` (`TRANSITION_CHAINS.female`).
Giriş (`00–03`) bir kez oynatılır; ardından her tekrar için `04–30` (`expandedLoopStart: 4`) döngü halinde tekrarlanır (`30` numaralı kareden sonra tekrar `04` numaralı `female-sr_1.png` karesine geçer).

| Sıra | Tür | Dosya Yolu | Boyut (px) | `heightPct` | `offsetX` | Tasarım Süresi (`holdMs` + `blendMs`) |
|---:|---|---|---|---:|---:|---|
| 00 | Giriş Anahtar Kare | `public/assets/poses/female-sr_4_1.png` | 351×726 | 89 | 0 | 542 + 187 ms |
| 01 | Ara Kare (`sr_4_1→sr_1`) | `public/assets/poses/female-mci_sr_4_1__sr_1_f1.png` | 162×326 | 89.83 | -1 | 0 + 187 ms |
| 02 | Ara Kare (`sr_4_1→sr_1`) | `public/assets/poses/female-mci_sr_4_1__sr_1_f2.png` | 164×326 | 89.83 | -2.24 | 0 + 187 ms |
| 03 | Ara Kare (`sr_4_1→sr_1`) | `public/assets/poses/female-mci_sr_4_1__sr_1_f3.png` | 167×326 | 89.83 | -2.73 | 0 + 187 ms |
| 04 | **Döngü Başlangıcı** | `public/assets/poses/female-sr_1.png` | 239×466 | 89 | -3.09 | 0 + 250 ms |
| 05 | Ara Kare (`sr_1→sr_1_2`) | `public/assets/poses/female-mci_sr_1__sr_1_2_f1.png` | 168×325 | 89.55 | -3.32 | 0 + 250 ms |
| 06 | Ara Kare (`sr_1→sr_1_2`) | `public/assets/poses/female-mci_sr_1__sr_1_2_f2.png` | 168×325 | 89.55 | -3.49 | 0 + 250 ms |
| 07 | Ara Kare (`sr_1→sr_1_2`) | `public/assets/poses/female-mci_sr_1__sr_1_2_f3.png` | 167×325 | 89.55 | -3.07 | 0 + 250 ms |
| 08 | Anahtar Kare | `public/assets/poses/female-sr_1_2.png` | 238×469 | 89 | -2.72 | 0 + 245 ms |
| 09 | Ara Kare (`sr_1_2→sr_2`) | `public/assets/poses/female-mci_sr_1_2__sr_2_f1.png` | 169×326 | 89.83 | -3.31 | 0 + 245 ms |
| 10 | Ara Kare (`sr_1_2→sr_2`) | `public/assets/poses/female-mci_sr_1_2__sr_2_f2.png` | 173×326 | 89.83 | -4.07 | 0 + 245 ms |
| 11 | Ara Kare (`sr_1_2→sr_2`) | `public/assets/poses/female-mci_sr_1_2__sr_2_f3.png` | 176×326 | 89.83 | -4.23 | 0 + 245 ms |
| 12 | Anahtar Kare | `public/assets/poses/female-sr_2.png` | 253×461 | 89 | -4.43 | 0 + 265 ms |
| 13 | Ara Kare (`sr_2→sr_2_3`) | `public/assets/poses/female-mci_sr_2__sr_2_3_f1.png` | 177×326 | 89.83 | -4.65 | 0 + 265 ms |
| 14 | Ara Kare (`sr_2→sr_2_3`) | `public/assets/poses/female-mci_sr_2__sr_2_3_f2.png` | 175×326 | 89.83 | -4.73 | 0 + 265 ms |
| 15 | Ara Kare (`sr_2→sr_2_3`) | `public/assets/poses/female-mci_sr_2__sr_2_3_f3.png` | 173×325 | 89.55 | -4.75 | 0 + 265 ms |
| 16 | Anahtar Kare | `public/assets/poses/female-sr_2_3.png` | 244×468 | 89 | -4.54 | 0 + 333 ms |
| 17 | Ara Kare (`sr_2_3→sr_3`) | `public/assets/poses/female-mci_sr_2_3__sr_3_f1.png` | 188×344 | 89.52 | -5.11 | 0 + 333 ms |
| 18 | Ara Kare (`sr_2_3→sr_3`) | `public/assets/poses/female-mci_sr_2_3__sr_3_f2.png` | 189×344 | 89.52 | -5.39 | 0 + 334 ms |
| 19 | Anahtar Kare | `public/assets/poses/female-sr_3.png` | 254×468 | 89 | -4.86 | 0 + 265 ms |
| 20 | Ara Kare (`sr_3→sr_3_4`) | `public/assets/poses/female-mci_sr_3__sr_3_4_f1.png` | 175×326 | 89.83 | -4.98 | 0 + 265 ms |
| 21 | Ara Kare (`sr_3→sr_3_4`) | `public/assets/poses/female-mci_sr_3__sr_3_4_f2.png` | 174×326 | 89.83 | -4.9 | 0 + 265 ms |
| 22 | Ara Kare (`sr_3→sr_3_4`) | `public/assets/poses/female-mci_sr_3__sr_3_4_f3.png` | 171×326 | 89.83 | -4.67 | 0 + 265 ms |
| 23 | Anahtar Kare | `public/assets/poses/female-sr_3_4.png` | 235×460 | 89 | -4.48 | 0 + 250 ms |
| 24 | Ara Kare (`sr_3_4→sr_4_1`) | `public/assets/poses/female-mci_sr_3_4__sr_4_1_f1.png` | 166×325 | 89.55 | -3.77 | 0 + 250 ms |
| 25 | Ara Kare (`sr_3_4→sr_4_1`) | `public/assets/poses/female-mci_sr_3_4__sr_4_1_f2.png` | 164×326 | 89.83 | -3.16 | 0 + 250 ms |
| 26 | Ara Kare (`sr_3_4→sr_4_1`) | `public/assets/poses/female-mci_sr_3_4__sr_4_1_f3.png` | 162×325 | 89.55 | -1.46 | 0 + 250 ms |
| 27 | Anahtar Kare | `public/assets/poses/female-sr_4_1.png` | 351×726 | 89 | 0 | 0 + 260 ms |
| 28 | Ara Kare (`sr_4_1→sr_1` döngü kapanışı) | `public/assets/poses/female-mci_sr_4_1__sr_1_f1.png` | 162×326 | 89.83 | -1 | 0 + 260 ms |
| 29 | Ara Kare (`sr_4_1→sr_1` döngü kapanışı) | `public/assets/poses/female-mci_sr_4_1__sr_1_f2.png` | 164×326 | 89.83 | -2.24 | 0 + 260 ms |
| 30 | Ara Kare (`sr_4_1→sr_1` döngü kapanışı) | `public/assets/poses/female-mci_sr_4_1__sr_1_f3.png` | 167×326 | 89.83 | -2.73 | 0 + 260 ms |

### 4.4. Diskte Mevcut Olup Aktif `shoulder_roll` Dizisinde Kullanılmayan Kadın PNG'leri
- `public/assets/poses/female-sr_4.png` (`231×468`, RGBA) — `stepsFemale` içinde yer almaz (`sr_3_4` doğrudan `sr_4_1` karesine geçer).
- `public/assets/poses/female-shoulder_roll.png` (`259×456`, RGBA) — `POSE_ASSET_MAP.shoulder_roll` değeri `'sr_2'` olduğundan çalışma zamanında referans verilmez.

---

## 5. Erkek Karakter — Nötr Oturma ve Oturarak Omuz Çevirme (`shoulder_roll`) Dosya Yolları

### 5.1. Nötr Oturma Pozu ve Hazırlık Kullanımı
- **Nötr oturma pozu dosyası:** `public/assets/poses/male-seated_neutral.png` (`190×462`, RGBA)
- **Kullanım notu (`src/components/CharacterPose.tsx`, satır 715–725 & 373–382):**
  - Hem hazırlık ekranında (`getPrepPoseForExercise('shoulder_roll', true)`) hem de erkek oynatma dizisinin ilk karesinde (`steps[0]`) kullanılır.

### 5.2. Anahtar Kare (Keyframe) Oynatma Sırası — Erkek
Kaynak: `src/components/CharacterPose.tsx` (`KEYFRAME_SEQUENCES.shoulder_roll.steps`, satır 373–382, `loopStartIndex: 1`)

1. **[Giriş — 1 kez]** `public/assets/poses/male-seated_neutral.png` (`190×462`, RGBA) — *"Ellerini omuzlarına almaya hazırlan"*
2. **[Döngü başlangıcı — `loopStartIndex: 1`]** `public/assets/poses/male-sr_1.png` (`229×457`, RGBA) — *"Dirsekleri öne ve yukarı kaldır"*
3. `public/assets/poses/male-sr_1_2.png` (`248×458`, RGBA) — *"Dirsekleri öne ve yukarı kaldır"*
4. `public/assets/poses/male-sr_2.png` (`280×457`, RGBA) — *"Dirsekleri öne ve yukarı kaldır"* *(ayrıca `POSE_ASSET_MAP.shoulder_roll = 'sr_2'` statik önizleme karesi)*
5. `public/assets/poses/male-sr_2_3.png` (`272×458`, RGBA) — *"Omuzları geriye açıp aşağı indir"*
6. `public/assets/poses/male-sr_3.png` (`275×459`, RGBA) — *"Omuzları geriye açıp aşağı indir"*
7. `public/assets/poses/male-sr_3_4.png` (`258×459`, RGBA) — *"Omuzları geriye açıp aşağı indir"*
8. `public/assets/poses/male-sr_4_1.png` (`369×718`, RGBA) — *"Omuzları geriye açıp aşağı indir"* → *(sonraki tekrarda 2. adıma `male-sr_1.png` döner)*

### 5.3. Tam Genişletilmiş (Ara Kareler Dahil) Oynatma Sırası — Erkek (30 Adım / Diskte 27 Dosya)
Kaynak: `src/components/CharacterPose.tsx` (`expandSequenceWithInbetweens`) + `src/data/inbetweenManifest.ts` (`TRANSITION_CHAINS.male`).
Giriş (`00–03`) bir kez oynatılır; ardından her tekrar için `04–29` (`expandedLoopStart: 4`) döngü halinde tekrarlanır (`29` numaralı kareden sonra tekrar `04` numaralı `male-sr_1.png` karesine geçer).

> **Önemli disk uyumu notu:** `src/data/inbetweenManifest.ts` (satır 4396–4412) dosyasında `seated_neutral|sr_1` geçişi için tanımlanan 3 ara kare (`male-mci_seated_neutral__sr_1_f1.png`, `f2.png`, `f3.png`) **`public/assets/poses/` dizininde fiziksel olarak mevcut değildir**. Aşağıdaki tabloda disk durumu açıkça işaretlenmiştir.

| Sıra | Tür | Dosya Yolu | Boyut (px) / Disk Durumu | `heightPct` | `offsetX` | Tasarım Süresi (`holdMs` + `blendMs`) |
|---:|---|---|---|---:|---:|---|
| 00 | Giriş Anahtar Kare | `public/assets/poses/male-seated_neutral.png` | 190×462 | 89 | 0 | 563 + 194 ms |
| 01 | Ara Kare (`seated_neutral→sr_1`) | `public/assets/poses/male-mci_seated_neutral__sr_1_f1.png` | **Diskte yok** (manifestte tanımlı) | 89.55 | 0.05 | 0 + 194 ms |
| 02 | Ara Kare (`seated_neutral→sr_1`) | `public/assets/poses/male-mci_seated_neutral__sr_1_f2.png` | **Diskte yok** (manifestte tanımlı) | 89.83 | -0.06 | 0 + 194 ms |
| 03 | Ara Kare (`seated_neutral→sr_1`) | `public/assets/poses/male-mci_seated_neutral__sr_1_f3.png` | **Diskte yok** (manifestte tanımlı) | 89.55 | -0.01 | 0 + 195 ms |
| 04 | **Döngü Başlangıcı** | `public/assets/poses/male-sr_1.png` | 229×457 | 89 | 0 | 0 + 250 ms |
| 05 | Ara Kare (`sr_1→sr_1_2`) | `public/assets/poses/male-mci_sr_1__sr_1_2_f1.png` | 179×344 | 89.52 | 0.02 | 0 + 250 ms |
| 06 | Ara Kare (`sr_1→sr_1_2`) | `public/assets/poses/male-mci_sr_1__sr_1_2_f2.png` | 183×344 | 89.52 | 0.04 | 0 + 250 ms |
| 07 | Ara Kare (`sr_1→sr_1_2`) | `public/assets/poses/male-mci_sr_1__sr_1_2_f3.png` | 187×344 | 89.52 | 0.04 | 0 + 250 ms |
| 08 | Anahtar Kare | `public/assets/poses/male-sr_1_2.png` | 248×458 | 89 | 0 | 0 + 327 ms |
| 09 | Ara Kare (`sr_1_2→sr_2`) | `public/assets/poses/male-mci_sr_1_2__sr_2_f1.png` | 209×344 | 89.52 | -1.18 | 0 + 327 ms |
| 10 | Ara Kare (`sr_1_2→sr_2`) | `public/assets/poses/male-mci_sr_1_2__sr_2_f2.png` | 212×344 | 89.52 | -0.57 | 0 + 326 ms |
| 11 | Anahtar Kare | `public/assets/poses/male-sr_2.png` | 280×457 | 89 | 0 | 0 + 265 ms |
| 12 | Ara Kare (`sr_2→sr_2_3`) | `public/assets/poses/male-mci_sr_2__sr_2_3_f1.png` | 213×344 | 89.52 | 0.07 | 0 + 265 ms |
| 13 | Ara Kare (`sr_2→sr_2_3`) | `public/assets/poses/male-mci_sr_2__sr_2_3_f2.png` | 211×344 | 89.52 | 0.1 | 0 + 265 ms |
| 14 | Ara Kare (`sr_2→sr_2_3`) | `public/assets/poses/male-mci_sr_2__sr_2_3_f3.png` | 209×344 | 89.52 | 0.09 | 0 + 265 ms |
| 15 | Anahtar Kare | `public/assets/poses/male-sr_2_3.png` | 272×458 | 89 | 0 | 0 + 250 ms |
| 16 | Ara Kare (`sr_2_3→sr_3`) | `public/assets/poses/male-mci_sr_2_3__sr_3_f1.png` | 209×344 | 89.52 | 0 | 0 + 250 ms |
| 17 | Ara Kare (`sr_2_3→sr_3`) | `public/assets/poses/male-mci_sr_2_3__sr_3_f2.png` | 209×344 | 89.52 | 0.04 | 0 + 250 ms |
| 18 | Ara Kare (`sr_2_3→sr_3`) | `public/assets/poses/male-mci_sr_2_3__sr_3_f3.png` | 209×344 | 89.52 | 0.05 | 0 + 250 ms |
| 19 | Anahtar Kare | `public/assets/poses/male-sr_3.png` | 275×459 | 89 | 0 | 0 + 265 ms |
| 20 | Ara Kare (`sr_3→sr_3_4`) | `public/assets/poses/male-mci_sr_3__sr_3_4_f1.png` | 207×344 | 89.52 | 0.08 | 0 + 265 ms |
| 21 | Ara Kare (`sr_3→sr_3_4`) | `public/assets/poses/male-mci_sr_3__sr_3_4_f2.png` | 203×344 | 89.52 | 0.09 | 0 + 265 ms |
| 22 | Ara Kare (`sr_3→sr_3_4`) | `public/assets/poses/male-mci_sr_3__sr_3_4_f3.png` | 201×344 | 89.52 | 0.11 | 0 + 265 ms |
| 23 | Anahtar Kare | `public/assets/poses/male-sr_3_4.png` | 258×459 | 89 | 0 | 0 + 333 ms |
| 24 | Ara Kare (`sr_3_4→sr_4_1`) | `public/assets/poses/male-mci_sr_3_4__sr_4_1_f1.png` | 192×344 | 89.52 | 0.05 | 0 + 333 ms |
| 25 | Ara Kare (`sr_3_4→sr_4_1`) | `public/assets/poses/male-mci_sr_3_4__sr_4_1_f2.png` | 186×344 | 89.52 | 0.08 | 0 + 334 ms |
| 26 | Anahtar Kare | `public/assets/poses/male-sr_4_1.png` | 369×718 | 89 | 0 | 0 + 260 ms |
| 27 | Ara Kare (`sr_4_1→sr_1` döngü kapanışı) | `public/assets/poses/male-mci_sr_4_1__sr_1_f1.png` | 180×344 | 89.52 | 0 | 0 + 260 ms |
| 28 | Ara Kare (`sr_4_1→sr_1` döngü kapanışı) | `public/assets/poses/male-mci_sr_4_1__sr_1_f2.png` | 179×344 | 89.52 | 0.34 | 0 + 260 ms |
| 29 | Ara Kare (`sr_4_1→sr_1` döngü kapanışı) | `public/assets/poses/male-mci_sr_4_1__sr_1_f3.png` | 179×344 | 89.52 | 0.1 | 0 + 260 ms |

### 5.4. Diskte Mevcut Olup Aktif `shoulder_roll` Dizisinde Kullanılmayan Erkek PNG'leri
- `public/assets/poses/male-sr_4.png` (`229×459`, RGBA) — `steps` içinde yer almaz (`sr_3_4` doğrudan `sr_4_1` karesine geçer).
- `public/assets/poses/male-shoulder_roll.png` (`247×449`, RGBA) — `POSE_ASSET_MAP.shoulder_roll` değeri `'sr_2'` olduğundan çalışma zamanında referans verilmez.

---

## 6. İncelenen Proje Kaynak Dosyaları
- `public/assets/aistudio/PROJE-KARARLARI_10a7e87e.md`
- `public/assets/aistudio/GORSEL-BAGLANTILARI_6bc65373.md`
- `public/assets/aistudio/STITCH-PROMPT_307f0b95.txt`
- `public/assets/aistudio/Sekiz_a__dan_egzersiz_karakteri_model_sayfas__1d086801.png`
- `public/assets/aistudio/Sekiz_a__l__egzersiz_karakteri_d_n____1e2336e7.png`
- `public/assets/characters/` (8 PNG dosyası)
- `public/assets/poses/` (690 PNG dosyası)
- `src/components/CharacterPose.tsx`
- `src/data/inbetweenManifest.ts`
- `src/data/exercises.ts`

---

## 7. Git / GitHub Senkronizasyon Durumu

Bu çalışma ortamında `.git` deposu, uzak GitHub bağlantısı (`remote`) veya `gh` CLI bulunmamaktadır (`git rev-parse --show-toplevel` → `fatal: not a git repository`). Bu nedenle `character-sources/README.md` dosyası proje köküne eklenmiş ancak bu ortamdan doğrudan bir GitHub commit/push işlemi yapılamamıştır. Dosyanın GitHub deposuna aktarılması için AI Studio'nun GitHub'a aktarma/senkronizasyon (Export / Sync to GitHub) adımı kullanılmalıdır.
