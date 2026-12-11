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
   2. LAGU
      a) SONG_FILE  = lagu buat FILM (Memory Cinema)
      b) BACKSOUND  = lagu latar website, yang nyala lewat tombol 🎵 pojok kanan
      Dua-duanya udah terpasang di folder lagu/.
   --------------------------------------------------------------------------- */
const SONG_FILE  = "lagu/hannahmontana.mp3";
const SONG_TITLE = "Hannah Montana — Rex Orange County";

const BACKSOUND_FILE  = "lagu/hongkong.mp3";
const BACKSOUND_TITLE = "Hong Kong — The Weeknd";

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
   Kosongkan [] = dibagi rata otomatis mengikuti panjang lagunya.
   Mau atur sendiri biar pas ketukan? Isi 26 angka (detik), urut dari kecil.
   --------------------------------------------------------------------------- */
const SLIDE_TIMES = [];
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
  "Canana adalah <b>manusia putih</b> teryucu yang paling manis sedunia. 🌸",
  "Canana selalu kangen sama Cununus tiap hari, dan yapping ke Cununus <b>24/7</b>. 🗣️",
  "Canana selalu excited ke Cununus, <b>24/7</b>, nggak ada jeda. ✨",
  "Canana selalu sayang, ngerawat, dan perhatian ke Cununus, <b>24/7</b>. 💗",
  "Canana orangnya baik hati, dan senyumnya manis kayak <b>gulali</b>. 🍬",
  "Canana nggak suka marah-marah, dan nggak suka ngambekan. 😌",
  "Canana jadi manusia <b>teryucu sedunia</b> kalau lagi minta sesuatu ke Cununus. 🥺",
  "Canana itu satu-satunya orang yang bikin Cununus betah pulang, walaupun cuma lewat chat. 🏠",
  "Canana ngasih tenaga ke Cununus buat kerja. Tiap capek, inget kamu, terus lanjut lagi. ⚡",
  "Canana nggak pernah bosen nanyain Cununus udah makan apa belum. Itu <b>cinta</b>, bukan basa-basi. 🍜",
  "Canana itu <b>ohana</b> Cununus. Dan ohana artinya nggak ada yang ditinggalin. 👽",
  "Dari semua orang di dunia, Cununus tetep milih Canana. Sengaja. Tiap hari. 💙",
  "Canana, kamu bukan pilihan terbaik Cununus. Kamu satu-satunya. 💍"
];

/* ---------------------------------------------------------------------------
   8. LEDEKAN TOMBOL "NO" (tombolnya selalu kelihatan, tapi nggak bisa dipencet)
   --------------------------------------------------------------------------- */
const TEASES = [
  "eh, tombolnya gerak 😁","hmm, coba lagi 🙃","tombol itu nggak setuju sama kamu 😳",
  "yang satunya ada di situ lho 👀","serius mau pencet yang itu? 🥺",
  "dia takut sama kamu 😅","masih lari 😭","staminanya bagus juga 🏃",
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
  "Sayang, 💌",

  "Maafin aku yang kurang ngerti kamu, dan kurang bisa nyediain waktu buat kamu.",

  "Jujur, dari lubuk hatiku yang paling dalam, aku nggak pengen kita terus-terusan berantem. Beberapa hari ini aku ngerenungin diriku sendiri — aku yang dulu, pas awal pacaran sama kamu. Yang sabar, yang sayang banget, yang mau ngertiin kamu.",

  "Tapi balik jadi aku yang awal itu bukan jalan keluar terbaik. Kenapa? Karena waktu awal aku belum tau burukmu, belum tau egomu, belum tau segalanya tentang kamu — suka dukamu, kebiasaanmu, cara kamu mandang sesuatu. Begitu juga sebaliknya, pandangan kamu ke aku waktu awal ketemu sama sekarang itu beda. 🌸",

  "Yang bisa kita lakuin cuma satu: terus beradaptasi di setiap keadaan, dan nyoba jadi lebih baik. Bukan balik ke versi lama, tapi tumbuh jadi versi yang lebih ngerti.",

  "Makanya aku mohon, ayo kita udahan berantemnya. Aku nggak bisa hidup tanpa kamu. Aku kangen kamu tiap hari. Aku pengen rasanya kerja dengan kamu ada di sampingku, bisa meluk kamu buat ngilangin capekku. 🤗",

  "Aku minta maaf atas semua salahku — dari perkataanku, sampai tindakanku ke kamu. Harusnya aku lebih bisa ngertiin kamu pas kamu lagi sakit dan lagi masa pemulihan. Aku cuma lagi capek tiap hari, tapi bukan berarti aku stres dan ngerasa kepaksa kerja buat kamu.",

  "Justru sebaliknya. Karena ada kamu, motivasi di diriku itu nyala. Aku jadi pengen disiplin, pengen rajin, demi kamu dan keluarga kecil kita nanti. Aku cuma pengen ngasih yang terbaik. Aku pengen all out di semua hal yang bisa aku kerjain, biar bisa bikin kamu bahagia dan bisa memenuhi semua keinginanmu. 💪",

  "Maafin kalau dalam prosesnya, unek-unekku, rasa capekku, dan stresku kebawa ke kata-kata dan sikapku. Egoku bikin kamu nggak nyaman dan bikin kamu sedih. Itu bukan salahmu. Itu salahku.",

  "Jadi sekali lagi: aku minta maaf, dan aku minta perseteruan ini berakhir. Karena yang aku mau cuma bahagia bareng kamu. Dari semua rencana hidupku, kamu satu-satunya yang nggak bisa aku ganti. 💗",

  "I love you in every universe, my love. ❤️💘💞💓💗",

  "Pulang ya, Canana. Aku di sini, nungguin kamu. 💙"
];

/* ---------------------------------------------------------------------------
   10. PENUTUP (kotak putih paling bawah)
   --------------------------------------------------------------------------- */
const CLOSER_TITLE = "SATU JANJI KECIL 💙";
const CLOSER = [
  "Ini kecil. Tapi yang aku maksud di baliknya nggak kecil.",
  "Kamu ohana aku, Canana. Nobody gets left behind, nobody gets forgotten.",
  "Aku sayang kamu. Masih. Lebih. Selalu.",
  "I love you 1 billion, manusia putihku. 🌸"
];
const CLOSER_SIGN = "— dari aku, yang lagi minta maaf";
const SIGNATURE   = "— Cununus 💙";

/* ---------------------------------------------------------------------------
   11. TEKS-TEKS LAIN
   --------------------------------------------------------------------------- */
const TEKS = {
  lockBadge  : "🔒 KEKUNCI",
  lockTitle  : "MASUKIN KODE",
  lockSub    : "4 angka. Tanggal waktu kamu bilang <b>iya</b> ke aku.<br>(hari + bulan, didempetin aja)",
  lockStart  : "Ayo, aku tungguin. Santai, aku sabar kok. 😌",
  hint4      : "PSST — HARI SAMA BULAN, DIDEMPETIN",
  hint7      : "YAUDAH DEH: MULAI 2, AKHIRAN 6 🙄",

  hubBadge   : "💘 ACCESS GRANTED",
  hubTitle   : "PLAYER: CANANA",
  hubSub     : "Kamu udah mencintaiku selama persis segini:",
  sinceWord  : "jam kamu mencintaiku",
  xpName     : "LOVE LEVEL",

  /* kartu foto manusia putih di halaman awal */
  putihTag   : "★ MANUSIA PUTIH ★",
  putihCap   : "manusia putih teryucu sedunia",
  putihSub   : "ini dia orangnya. iya, kamu. 💗",

  heroTitle  : "US, THE MOVIE",
  heroDesc   : "Satu film pendek, 26 adegan, satu lagu. Isinya foto-foto yang aku pilih sendiri buat kamu. Pakai headset ya, biar lebih kerasa.",
  row1       : "ADEGAN DARI FILM KITA",

  reasonTitle: "ACHIEVEMENTS",
  reasonSub  : "Buka satu-satu ya. Nggak bakal cepet selesai, siap-siap aja.",

  envTitle   : "BUAT KAMU, CANANA",
  envSub     : "Aku nulis ini pas kamu lagi nggak mau ngomong sama aku.<br>Dibuka ya. Please. 🥺",
  bdCap      : "mereka aja baikan, masa kita enggak 🥺",

  bossName   : "FINAL BOSS — PERTANYAANNYA",
  askText    : "Kamu mau maafin aku, <em>Canana</em>?",
  askSub     : "Santai, dua tombolnya ada di kotak bawah ini, nggak ada yang ilang.<br>(cuma yang satu emang lari-larian di dalem kotak 😚)",
  yesLabel   : "YES, AKU MAAFIN 💗",
  noLabel    : "NO",

  winChip    : "🏆 TRUE ENDING KEBUKA"
};

/* ---------------------------------------------------------------------------
   12. KATA-KATA CINTA YANG MELAYANG DI SELURUH WEBSITE
   --------------------------------------------------------------------------- */
const LOVE_WORDS = [
  "I LOVE YOU","I MISS YOU","I LOVE YOU 1 BILLION","KANGEN KAMU",
  "SAYANG KAMU","I LOVE YOU 1 BILLION","MANUSIA PUTIHKU","MY LOVE",
  "I MISS YOU SO MUCH","CANANA ❤ CUNUNUS","PULANG YUK","I LOVE YOU"
];

/* kata-kata gede yang meledak tepat setelah sandi bener */
const LOVE_BURST = ["I","LOVE","YOU"];
const LOVE_BURST_SUB = "1 BILLION, CANANA 💗";

/* penutup film (Memory Cinema), urutannya:
   THE END  ->  kalimat 1  ->  kalimat 2  ->  baru hati muncul.
   Mulainya 22 detik sebelum lagu habis, jadi lagunya masih nyala. */
const END_TITLE = "THE END";
const END_LINE1 = "Once again,";
const END_LINE2 = "I love you in every universe";

/* ---------------------------------------------------------------------------
   13. EMOJI YANG MELAYANG DI LATAR
   --------------------------------------------------------------------------- */
const BG_ICONS = ["💙","🌺","🌴","🍍","🥥","⭐","🌊","💫","👽","🎮","💗"];
