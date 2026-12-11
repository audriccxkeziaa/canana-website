# FOR CANANA 💙 — tema GAME + Stitch

Website satu halaman berbentuk game retro: 3 level, boss fight, XP,
achievement, dan satu "film" berisi 26 foto yang jalan barengan lagu.
Stiker Stitch dan Bubu-Dudu-nya dipotong dari gambar yang kamu kirim.

---

## 🚀 SEMUANYA SUDAH TERPASANG

> - **26 foto** di `foto/` (`ak1.jpg` … `ak26.jpg`), urut 1 → 26
> - **Foto "manusia putih"** `foto/manusiaputih.jpg` — dipajang di halaman
>   awal setelah sandi, dalam bingkai polaroid yang melayang
> - **Lagu film** `lagu/hannahmontana.mp3` (Hannah Montana — Rex Orange County)
> - **Backsound website** `lagu/hongkong.mp3` (Hong Kong — The Weeknd),
>   nyala lewat tombol speaker 🎵 di pojok kanan bawah
> - **Surat** kamu sudah masuk di `NOTE`
> - **Stiker** Stitch & Bubu Dudu di `aset/`

Mau ngubah kata-katanya? Semua ada di `js/config.js`.
Simpan (Ctrl+S) → refresh browser (Ctrl+Shift+R).

Mau menukar urutan foto, atau mengganti judul & caption tiap foto?
Semuanya ada di `js/config.js` bagian `MEMORIES` (nomor 3).

---

## ▶️ Cara buka di laptop

```powershell
cd untuk-canana
python -m http.server 8000
```
lalu buka <http://localhost:8000>

Klik dua kali `index.html` juga bisa, tapi lagunya kadang diblokir browser
di mode `file://`.

**Mau dipasang online + barcode?** Baca [DEPLOY.md](DEPLOY.md).

---

## 🎮 Alurnya

| Stage | Isi |
|---|---|
| **STAGE 00** | Layar kunci arcade. Kode: `2606`. Salah → Stitch marah & gemetar. Benar → Stitch lompat, lalu **"I LOVE YOU" meledak satu layar** + hujan hati. |
| **LEVEL SELECT** | Foto **manusia putih** dalam bingkai polaroid melayang (boleh diklik), 3 kartu level, penghitung detik sejak jadian, bar LOVE LEVEL. |
| **LEVEL 01 — MEMORY CINEMA** | Ala Netflix versi game, logonya **SHORT MOVIE FOR CANANA**. Tekan PUTAR FILMNYA → 26 foto jalan sendiri kayak video, **ganti fotonya disetir langsung sama lagunya**. |
| ↳ **Penutup film** | 22 detik terakhir lagu: layar menggelap → **THE END** → "Once again," → "I love you in every universe" → **baru hati muncul** (berdetak + confetti + hati melayang). Teksnya di `END_TITLE`, `END_LINE1`, `END_LINE2`. |
| **LEVEL 02 — ACHIEVEMENTS** | Alasan dibuka satu per satu + XP + notif achievement. |
| **FINAL STAGE — ENVELOPE** | Bubu & Dudu **guling-guling masuk layar (3 putaran)**, berdiri, lalu **ciuman** sambil hati meletup. |
| **FINAL BOSS** | "Kamu mau maafin aku?" Tombol **NO selalu kelihatan di layar tapi nggak bisa dipencet**. |
| **TRUE ENDING** | "I KNEW YOU WOULD FORGIVE ME" + surat kamu diketik huruf per huruf + Bubu Dudu pelukan. |

---

## 🧷 Stiker yang tersedia (folder `aset/`)

| File | Pose |
|---|---|
| `stitch-plead.png` | mata berbinar, tangan memohon |
| `stitch-wave.png` | nyengir sambil melambai |
| `stitch-jump.png` | lompat girang |
| `stitch-thumbsup.png` | jempol sambil ketawa |
| `stitch-sorry.png` | duduk murung sambil peluk Scrump |
| `stitch-laugh.png` | ngakak guling |
| `stitch-angry.png` | marah tarik telinga |
| `stitch-shy.png` | malu tutup mulut |
| `stitch-sit.png` | duduk kalem |
| `stitch-walk.png` | jalan |
| `stitch-silly.png` | handstand |
| `stitch-aaay.png` | "AAAY" |
| `bubu-kiss.png` | beruang nyium panda (berdiri) |
| `bubu-hug.png` | pelukan sambil cium pipi |
| `bubu-roll.png` | meringkuk jadi bola |
| `bubu-backhug.png` | peluk dari belakang |

Mau tukar stiker di layar tertentu? Ubah di `js/config.js` bagian
**nomor 5 (`STIKER`)**. Contoh: ganti `ask` jadi `"aset/stitch-shy.png"`.

---

## ✨ Animasi

**Stitch** (`css/style.css`): `skBob` melayang, `skBounce` mantul
squash-stretch, `skWiggle` goyang, `skPulse` denyut, `skRage` gemetar
marah, `skHop` lompat kalau diklik, `skPop` muncul saat ganti pose,
`skHula` mode joget (**klik 2x** stikernya), `skStep` + `roamWalk`
jalan-jalan di pinggir bawah layar.

**Bubu & Dudu**: `bdRoll` guling-guling masuk layar 3 putaran → `bdKiss`
berdiri dan ciuman → `bdHeart` hati meletup → `bdSway` pelukan tenang di
layar ending. Loop tiap 9 detik.

---

## ⚙️ Setelan di `js/config.js`

| Mau ganti | Bagian |
|---|---|
| Kode sandi | `PASSCODE` |
| Tanggal jadian | `ANNIVERSARY` |
| Lagu film | `SONG_FILE`, `SONG_TITLE` |
| Backsound website | `BACKSOUND_FILE`, `BACKSOUND_TITLE` |
| Foto manusia putih (tulisannya) | `TEKS.putihTag`, `putihCap`, `putihSub` |
| Kata cinta yang melayang | `LOVE_WORDS` |
| Tulisan gede setelah sandi bener | `LOVE_BURST`, `LOVE_BURST_SUB` |
| Judul & caption tiap foto | `MEMORIES` |
| **Atur sendiri detik ganti foto** | `SLIDE_TIMES` |
| Stiker tiap layar | `STIKER` |
| Kalimat waktu sandi salah | `WRONG` |
| Daftar achievement | `REASONS` |
| Ledekan tombol NO | `TEASES` |
| **Kata-kata setelah YES** | `YES_TITLE`, `NOTE` |
| Penutup | `CLOSER_TITLE`, `CLOSER`, `CLOSER_SIGN` |
| Emoji latar | `BG_ICONS` |

### Nyetel foto biar pas banget sama lagu
Default: 26 foto dibagi rata sepanjang lagunya, otomatis.
Mau foto tertentu muncul pas reff? Isi **26 angka detik**, urut dari kecil,
di `SLIDE_TIMES`.

---

## Catatan

- Tombol **NO** lari-larian **di dalam kotak arena** (garis putus-putus di
  bawah pertanyaan), bukan ke seluruh layar. Kotak itu pakai
  `overflow:hidden`, jadi tombolnya mustahil keluar. YES diam di tengah
  arena; setiap NO kabur, dia pindah ke titik terjauh dari kursor yang
  masih di dalam kotak dan tidak menutupi YES. Di laptop kabur saat kursor
  mendekat, di HP melompat tiap disentuh — tapi **tidak pernah hilang**.
- Di layar film: **spasi** = pause, **Esc** = keluar.
- Backsound website nyala sendiri begitu sandinya bener. Pas filmnya
  diputar, backsound otomatis berhenti biar nggak tabrakan, terus nyala
  lagi setelah filmnya kelar.
- Kata-kata cinta (`I LOVE YOU`, `I MISS YOU`, `I LOVE YOU 1 BILLION`, dll)
  melayang terus di latar semua halaman.
- Stiker Stitch & Bubu Dudu itu karya berhak cipta milik pemiliknya
  masing-masing. Ini dipakai untuk hadiah pribadi, jangan dijual.
- Kalau HP-nya pasang "kurangi animasi", semua animasi otomatis mati dan
  Bubu Dudu langsung tampil di pose ciuman.
