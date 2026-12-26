# 3D Karakter Modelleri (`.glb` / `.gltf`)

Bu klasöre koyacağınız Blender/3D `.glb` veya `.gltf` dosyaları uygulama tarafından **otomatik algılanır** ve ilgili hareketlerde 60 fps gerçek 3D kemik animasyonu olarak oynatılır (dosya olmayan hareketlerde mevcut PNG sistemi çalışmaya devam eder).

## Dosya Adlandırma Kuralları

### 1) Harekete Özel Model (Önerilen — İlk Deneme İçin En Kolay)
```
public/assets/models/female-shoulder_roll.glb
public/assets/models/male-shoulder_roll.glb
```
- Dosya içindeki ilk animasyon klibi (veya adı `shoulder_roll` olan klip) otomatik oynatılır.

### 2) Tek Dosyada Tüm Hareketler (Çoklu Klip Rig)
```
public/assets/models/female.glb
public/assets/models/male.glb
```
- Blender NLA / Action adlarını uygulamadaki `poseId` adlarıyla eşleştirin (`shoulder_roll`, `neck_side`, `neck_forward`, `standing_reach`, `cat_cow`, vb.).
- İstenen klip dosya içinde varsa 3D oynar, yoksa o hareket otomatik olarak video veya PNG'ye düşer.

## Önerilen Blender Export Ayarları (glTF 2.0)
- **Format:** `glTF Binary (.glb)`
- **Include:** Selected Objects / Visible Objects + Armature + Mesh + Tabure (oturmalı pozlarda)
- **Transform:** `+Y Up` işaretli
- **Geometry:** Apply Modifiers işaretli, UV & Normals açık
- **Animation:** Animation işaretli, Sampling Rate `30` veya `60` fps, Always Sample Animations işaretli
- **Hizalama:** Karakterin ayak tabanları / tabure ayakları `Z = 0` zemin düzleminde ve merkeze (`X = 0, Y = 0`) hizalı olsun. (Uygulama ayrıca otomatik taban hizalama ve kamera kadrajı uygular.)
