# 3D kutubxona — Supermontaj uchun

Safir Muhammadning Reels montajlari uchun bepul 3D modellar to'plami. **Hammasi CC0** (jamoat mulki): istalgan videoda, tijoratda ham ishlatiladi, muallifni yozish shart emas.

Har bo'limning rasmli katalogi: `katalog/` papkasida (yashil ▶N belgisi = modelda N ta tayyor harakat bor). `katalog/index.json` — har model va harakatlar soni.

| Papka | Modellar | Harakatli |
|---|---|---|
| `buyumlar/` | 53 | — |
| `hayvonlar/` | 12 | 12 |
| `mashinalar/` | 7 | — |
| `odamlar/ayollar/` | 10 | — |
| `odamlar/erkaklar/` | 11 | — |
| `odamlar/manekenlar/` | 1 | — |
| `ovqat/` | 129 | — |
| `qishloq/binolar/` | 13 | — |
| `qishloq/ekinlar/` | 102 | — |
| `restoran/` | 144 | — |
| `shahar/bino-bloklari/` | 153 | — |
| `shahar/binolar/` | 35 | — |
| `shahar/kaykit/` | 41 | — |
| `shahar/kocha/` | 25 | — |
| `tabiat/` | 150 | — |
| `transport/` | 12 | — |
| `uy-mebel/interyer/` | 123 | — |
| `uy-mebel/kaykit/` | 53 | — |
| `realistik/` (ovqat, idish-tovoq, maishiy-texnika, elektronika, ofis, mebel, gullar, kitoblar) | 178 | — |
| `hdri/` — 22 ta osmon/ko'cha/studiya panoramasi (yorug'lik va fon uchun) | 22 | — |
| `animatsiyalar/` | UAL1 (120 harakat, erkak maneken bilan), UAL2 (134 harakat) | — |

## Muhim eslatmalar
- **odamlar/erkaklar, odamlar/ayollar** — skeletli, lekin o'zida harakat yo'q (T-poza). Harakat `animatsiyalar/` dagi Universal Animation Library'dan olinadi (yurish, gapirish, telefonda gaplashish, peshtaxtada berish/ko'rsatish, ichish, yeyish, yig'lash, xursand bo'lish, raqs, o'tirish va h.k.). Skelet nomlari boshqacha, shuning uchun three.js'da suyak nomlari moslab (retarget) ulanadi. UAL1 ichidagi maneken va `odamlar/manekenlar/Mannequin_F.glb` esa to'g'ridan-to'g'ri ishlaydi.
- **ovqat, mashinalar, transport, qishloq/binolar** — Quaternius USDA nusxasidan Blender orqali GLB ga o'girilgan; ba'zi modellarda ranglar oqarib qolgan (masalan Cake, Donut, ba'zi mashinalar) — sahnada material rangini kod bilan berish mumkin.
- `shahar/bino-bloklari`, `restoran`, `shahar/kaykit`, `uy-mebel/kaykit` — `.gltf` + `.bin` + umumiy tekstura PNG; papkadan ko'chirmasdan ishlating.

## Realistik modellar va HDRI
- `realistik/` — Poly Haven skan qilingan haqiqiy buyumlar (1k teksturalar). Har model o'z papkasida: `.gltf` + `.bin` + `textures/`.
- `hdri/` — 2k panoramalar: `scene.environment` (yorug'lik) va fon sifatida. Ro'yxati: `katalog/hdri.jpg`.

## Realistik kino sahna (bug'u darajasi)
- `realistik/hayvonlar/elk_wildmesh/` — WildMesh 3D, **CC BY 4.0** (videoda muallifni yozish shart: "3D model: WildMesh 3D, CC BY 4.0"), 53 harakat. Material spec-gloss'dan metal-rough'ga o'girilgan (aks holda three.js'da oq chiqadi).
- `asboblar/sahna_realistik_elk.html` — 4K HDRI (spruit_sunrise) + GroundedSkybox (hayvon HDRI yerida turadi), quyosh yo'nalishi HDRI'dan olingan, 140k o't tolasi (shamolda), changlar, DOF (fokus xiraligi), bloom, iliq rang ishlovi, vinyetka, don. ~1.6 s/kadr.

## Toon (multfilm) ko'rinish
- `asboblar/toon.html` + `toonshot.mjs` — modelni MeshToonMaterial + OutlineEffect (qalin jigarrang kontur) bilan render qiladi; oddiy va toon ko'rinishni solishtiradi.

## Manbalar (hammasi CC0 1.0)
- Quaternius — quaternius.com (modular odamlar, hayvonlar, interyer, ko'cha, binolar, tabiat, ekinlar, buyumlar, ovqat, mashinalar, transport, ferma binolari, Downtown City MegaKit (bepul versiya), Universal Animation Library 1–2). Ko'zgu nusxalar: github.com/trebeljahr/quaternius-showcase, github.com/tilakpatell/tilakverse-assets, github.com/chibifire-stages/quaternius-stage.
- Poly Haven — polyhaven.com (realistik modellar, HDRI).
- Kay Lousberg (KayKit) — kaylousberg.com: Restaurant Bits, City Builder Bits, Furniture Bits (github.com/KayKit-Game-Assets).

## asboblar/
- `sahna_namuna.html` + `shot.mjs` — three.js sahna (soyali quyosh, o't, osmon) va playwright + ffmpeg bilan 1080x1920 video render (sigir sinovi).
- `thumb.html` + `catalog.mjs` — katalog rasmlarini yasash. `usd2glb.py` — Blender (bpy) bilan USDA→GLB.
