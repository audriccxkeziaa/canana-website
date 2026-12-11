/* ============================================================================
   ★★★ CUMA FILE INI YANG PERLU KAMU EDIT ★★★
   Aturan main:
     - jangan hapus tanda petik "  " di sekitar teks
     - jangan hapus tanda koma , di akhir baris
     - mau pakai tanda petik di dalam kalimat? tulis \'  atau pakai 'kutip satu'
   Habis ngedit: simpan (Ctrl+S) lalu refresh browser (Ctrl+Shift+R).
   ============================================================================ */

/* ---------------------------------------------------------------------------
   1. KODE SANDI & TANGGAL JADIAN
   --------------------------------------------------------------------------- */
const PASSCODE    = "2606";
const ANNIVERSARY = "2025-06-26T00:00:00";   /* TAHUN-BULAN-TANGGAL */

/* ---------------------------------------------------------------------------
   2. LAGU — sudah terpasang: lagu/keepyousafe.mp3 (4 menit 21 detik)
   --------------------------------------------------------------------------- */
const SONG_FILE  = "lagu/keepyousafe.mp3";
const SONG_TITLE = "Keep You Safe — Yahya";

/* ---------------------------------------------------------------------------
   3. FOTO FILM — 26 foto, urut ak1 sampai ak26.
      Filenya ada di folder foto/ (ak1.jpg ... ak26.jpg).
      Urutan daftar di bawah = urutan munculnya di film.
      Judul & caption boleh kamu ganti semua. Yang penting jangan ubah
      bagian photo:"foto/akX.jpg" kecuali kamu mau menukar urutan fotonya.
   --------------------------------------------------------------------------- */
const MEMORIES = [
  { photo:"foto/ak1.jpg",  title:"AWAL SEMUANYA",       caption:"Hari semuanya mulai berubah." },
  { photo:"foto/ak2.jpg",  title:"SENYUM ITU",          caption:"Yang benerin hari terburukku." },
  { photo:"foto/ak3.jpg",  title:"KETAWA KAMU",         caption:"Suara favoritku di dunia." },
  { photo:"foto/ak4.jpg",  title:"PERTAMA KALI",        caption:"Aku inget semuanya, sedetail itu." },
  { photo:"foto/ak5.jpg",  title:"KAMU, APA ADANYA",    caption:"Versi ini yang paling aku suka." },
  { photo:"foto/ak6.jpg",  title:"JALAN BARENG",        caption:"Ke mana pun, asal sama kamu." },
  { photo:"foto/ak7.jpg",  title:"HARI BIASA",          caption:"Ternyata ini yang paling aku kangenin." },
  { photo:"foto/ak8.jpg",  title:"DIAM-DIAM AKU FOTO",  caption:"Maaf ya, kamu lucu banget soalnya." },
  { photo:"foto/ak9.jpg",  title:"MAKAN BARENG",        caption:"Kamu selalu nanya aku udah makan apa belum." },
  { photo:"foto/ak10.jpg", title:"MALAM PANJANG",       caption:"Ngobrol sampai lupa waktu." },
  { photo:"foto/ak11.jpg", title:"KAMU NGANTUK",        caption:"Suaramu pelan, dan aku nurut apa aja." },
  { photo:"foto/ak12.jpg", title:"KITA BERDUA",         caption:"Nggak butuh orang lain." },
  { photo:"foto/ak13.jpg", title:"KAMU LAGI CANTIK",    caption:"Padahal kamu bilang fotonya jelek." },
  { photo:"foto/ak14.jpg", title:"MASKERAN BARENG",     caption:"Muka kita jelek bareng-bareng. Dan aku suka." },
  { photo:"foto/ak15.jpg", title:"HAL KECIL",           caption:"Yang ternyata paling susah dilupain." },
  { photo:"foto/ak16.jpg", title:"RUMAH",               caption:"Bukan tempat. Kamu." },
  { photo:"foto/ak17.jpg", title:"KITA KETAWA LAGI",    caption:"Nggak ada alasan, dan itu yang bikin enak." },
  { photo:"foto/ak18.jpg", title:"HARI YANG BERAT",     caption:"Kamu tetap di sini. Itu cukup." },
  { photo:"foto/ak19.jpg", title:"KAMU MARAH",          caption:"Dan aku tetap nggak mau pergi." },
  { photo:"foto/ak20.jpg", title:"AKU YANG SALAH",      caption:"Aku tahu. Aku nggak nyari pembenaran." },
  { photo:"foto/ak21.jpg", title:"BAIKAN LAGI",         caption:"Kita selalu nemu jalan pulang." },
  { photo:"foto/ak22.jpg", title:"KAMU MASIH DI SINI",  caption:"Dan itu hal paling aku syukuri." },
  { photo:"foto/ak23.jpg", title:"SEMUA YANG KITA LEWATIN", caption:"Nggak ada yang mau aku tukar." },
  { photo:"foto/ak24.jpg", title:"SEKARANG",            caption:"Aku lagi minta maaf, lewat ini." },
  { photo:"foto/ak25.jpg", title:"KAMU DAN AKU",        caption:"Masih mau, kan?" },
  { photo:"foto/ak26.jpg", title:"SETERUSNYA",          caption:"Masih banyak bingkai kosong buat kita." }
];

/* ---------------------------------------------------------------------------
   4. WAKTU GANTI FOTO (detik, dihitung dari awal lagu)
   Kosongkan [] = dibagi rata otomatis mengikuti panjang lagu
   (4:21 dibagi 25 foto = sekitar 10 detik per foto).
   Mau atur sendiri biar pas ketukan? Isi 25 angka (detik), contoh:
   const SLIDE_TIMES = [0,10,20,30,40,50,60,70,80,90,100,110,120,
                        130,140,150,160,170,180,190,200,210,220,230,245];
   --------------------------------------------------------------------------- */
const SLIDE_TIMES = [];
const OUTRO_S     = 8;     /* sisa detik di akhir lagu buat foto terakhir */
const SLIDE_MS    = 8000;  /* cadangan, dipakai kalau lagunya gagal dimuat */

/* ---------------------------------------------------------------------------
   5. STIKER — sudah dipotong dari gambar yang kamu kirim, ada di folder aset/
      Mau tukar stiker? Tinggal ganti nama filenya di bawah.
      Pilihan yang tersedia:
        stitch-plead  stitch-wave   stitch-jump    stitch-thumbsup
        stitch-sorry  stitch-laugh  stitch-angry   stitch-shy
        stitch-sit    stitch-walk   stitch-silly   stitch-aaay
        bubu-kiss     bubu-hug      bubu-roll      bubu-backhug
   --------------------------------------------------------------------------- */
const STIKER = {
  lock       : "aset/stitch-plead.png",     /* layar kunci */
  lockWrong  : "aset/stitch-angry.png",     /* pas sandi salah */
  lockRight  : "aset/stitch-jump.png",      /* pas sandi benar */
  hub        : "aset/stitch-wave.png",      /* level select */
  reasons    : "aset/stitch-thumbsup.png",  /* achievements */
  reasonsDone: "aset/stitch-laugh.png",     /* pas semua achievement kebuka */
  ask        : "aset/stitch-sorry.png",     /* layar pertanyaan */
  askBeg     : "aset/stitch-plead.png",     /* pas tombol NO kabur terus */
  win        : "aset/stitch-laugh.png"      /* layar ending */
};

/* ---------------------------------------------------------------------------
   6. KALIMAT SAAT SANDI SALAH
   --------------------------------------------------------------------------- */
const WRONG = [
  "Salah. Coba lagi, cantik. 🤨",
  "Masih salah. Aku catat, ya. 📝",
  "Experiment 626 mulai curiga kamu bukan Canana. 👽",
  "Bukan itu. Coba inget bulan Juni. ☀️",
  "ERROR 404: tanggal yang benar nggak ketemu. 🙃",
  "Hatiku baik-baik aja. Perasaanku enggak. 💔",
  "Oke, bocoran: hari waktu kamu akhirnya bilang iya. 🥺",
  "Percobaan terakhir sebelum aku nangis dalam biner. 01110011 😭"
];
const CORRECT_MSG = "ACCESS GRANTED 💘 Ohana terdeteksi.";

/* ---------------------------------------------------------------------------
   7. ACHIEVEMENTS — alasan aku sayang kamu. Pakai <b>kata</b> buat menebalkan.
   --------------------------------------------------------------------------- */
const REASONS = [
  "Kamu ketawa duluan sebelum lelucon kamu selesai, dan itu suara terbaik sedunia.",
  "Kamu chat aku tiap lihat hal kecil yang konyol, kayak pendapatku penting banget.",
  "Kamu jadi <b>berisik</b> kalau lagi excited, dan kamu nggak sadar itu lucu banget.",
  "Kamu maafin aku lebih cepat dari yang aku pantas dapatkan. Tiap kali.",
  "Kamu inget hal-hal tentang aku yang aku sendiri lupa pernah bilang.",
  "Kalau kamu ngantuk suaramu jadi pelan, dan aku mau ngelakuin apa aja kalau diminta pakai suara itu.",
  "Kamu keras kepala, dan aku suka berdebat sama orang yang biasanya benar.",
  "Kamu bikin hari biasa jadi hari yang pengen diinget.",
  "Di dekat kamu, otakku akhirnya diem.",
  "Bahkan waktu lagi marah, kamu masih nanya aku udah makan apa belum.",
  "Kamu ngebiarin aku jadi versi paling bodoh dari diriku, dan kamu tetap milih aku.",
  "Kamu itu <b>ohana</b> aku. Dan ohana artinya nggak ada yang ditinggalin.",
  "Dari semua orang di dunia, aku terus milih kamu. Sengaja. Tiap hari."
];

/* ---------------------------------------------------------------------------
   8. LEDEKAN TOMBOL "NO" (tombolnya selalu kelihatan, tapi nggak bisa dipencet)
   --------------------------------------------------------------------------- */
const TEASES = [
  "eh, tombolnya gerak 😁","hmm, coba lagi 🙃","tombol itu nggak setuju sama kamu 😳",
  "yang satunya ada di situ lho 👀","serius mau pencet yang itu? 🥺",
  "dia takut sama kamu 🫠","masih lari 😭","staminanya bagus juga 🏃",
  "nggak bakal kekejar, dia lagi jatuh cinta ❤️","pencet yes aja, lebih gampang 💙",
  "tombolnya memilih kekerasan 😤","oke sekarang dia pamer ✨",
  "626 percobaan, tetap nggak ketangkep 👽","aku yang bikin dia gitu. maaf ya 😌",
  "yes. cuma itu jalan keluarnya 💗","dia nggak akan hilang, tapi juga nggak akan diem 😚"
];

/* ---------------------------------------------------------------------------
   9. ★ KATA-KATA SETELAH DIA PENCET "YES" ★
   Ini bagian paling penting. Ganti dengan kalimat kamu sendiri.
   Tiap baris diketik satu-satu di layar.
   --------------------------------------------------------------------------- */
const YES_TITLE = "I KNEW YOU WOULD FORGIVE ME";

const NOTE = [
  "Canana,",
  "Aku tahu aku kadang kebanyakan. Lambat ngerti, payah milih kata, dan jago bikin kamu nunggu lebih lama dari yang seharusnya.",
  "Jujur aku mirip Experiment 626: berisik, berantakan, salah rakitan, tapi entah kenapa masih cukup beruntung buat dipilih kamu.",
  "Dari semua hal yang aku nggak yakin di hidupku, cuma satu yang aku yakin: aku mau tetap di sebelah kamu.",
  "Bukan cuma di hari yang seru. Juga di hari capek, hari berantakan, dan hari waktu kamu kesel sama aku dan males ngomong.",
  "Makasih udah sayang sama aku selama ini. Makasih udah marah sama aku, karena itu artinya kamu masih peduli.",
  "Mulai hari ini aku belajar dengerin dulu, baru jawab. Aku janji. 💙"
];

/* ---------------------------------------------------------------------------
   10. PENUTUP (kotak putih paling bawah)
   --------------------------------------------------------------------------- */
const CLOSER_TITLE = "SATU JANJI KECIL 💙";
const CLOSER = [
  "Ini kecil. Tapi yang aku maksud di baliknya nggak kecil.",
  "Kamu ohana aku, Canana. Nobody gets left behind, nobody gets forgotten.",
  "Aku sayang kamu. Masih. Lebih. Selalu."
];
const CLOSER_SIGN = "— dari aku, yang lagi minta maaf";
const SIGNATURE   = "— Cununus 💙";

/* ---------------------------------------------------------------------------
   11. TEKS-TEKS LAIN
   --------------------------------------------------------------------------- */
const TEKS = {
  lockBadge  : "🔒 LOCKED",
  lockTitle  : "ENTER CODE",
  lockSub    : "4 angka. Tanggal waktu kamu bilang <b>iya</b> ke aku.<br>(hari + bulan, didempetin)",
  lockStart  : "Ayo, aku tungguin. Aku sabar kok. 😌",
  hint4      : "PSST — HARI DAN BULAN, DIDEMPETIN",
  hint7      : "YAUDAH: MULAI 2, AKHIRAN 6 🙄",

  hubBadge   : "💘 ACCESS GRANTED",
  hubTitle   : "PLAYER: CANANA",
  hubSub     : "Kamu udah mencintaiku selama persis segini:",
  sinceWord  : "jam kamu mencintaiku",
  xpName     : "LOVE LEVEL",

  heroTitle  : "US, THE MOVIE",
  heroDesc   : "Satu film pendek, 25 adegan, satu lagu. Isinya foto-foto yang aku pilih sendiri. Pakai headset ya, biar kerasa.",
  row1       : "ADEGAN DARI FILM KITA",

  reasonTitle: "ACHIEVEMENTS",
  reasonSub  : "Buka satu-satu. Nggak cepet selesai, siap-siap aja.",

  envTitle   : "BUAT KAMU, CANANA",
  envSub     : "Aku nulis ini waktu kamu lagi nggak mau ngomong sama aku.<br>Buka ya. Please.",
  bdCap      : "mereka aja baikan, masa kita enggak 🥺",

  bossName   : "FINAL BOSS — THE QUESTION",
  askText    : "Kamu mau maafin aku, <em>Canana</em>?",
  askSub     : "Santai aja. Dua tombolnya ada di kotak bawah ini, nggak ada yang hilang.<br>(cuma yang satu lari-larian di dalam kotak)",
  yesLabel   : "YES, AKU MAAFIN 💗",
  noLabel    : "NO",

  winChip    : "🏆 TRUE ENDING UNLOCKED"
};

/* ---------------------------------------------------------------------------
   12. EMOJI YANG MELAYANG DI LATAR
   --------------------------------------------------------------------------- */
const BG_ICONS = ["💙","🌺","🌴","🍍","🥥","⭐","🌊","🫧","👽","🎮","💗"];
