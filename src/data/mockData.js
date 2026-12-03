// Data mock/dummy lokal — aplikasi ini murni frontend-only.
// Tidak ada backend, database, API eksternal, atau LLM sungguhan.

export const APP_NAME = 'Cek Dulu Baru Sebar'

// ---------- Skenario cepat di Beranda ----------

export const BANSOS_PALSU_MESSAGE = `📢 INFO TERBARU! Pemerintah buka bansos tambahan Rp2.000.000 untuk warga RT 05. Segera daftarkan diri Anda dan keluarga HARI INI. Klik link resmi di bawah untuk verifikasi:

https://bansos-resmi-id.com

Kirim KTP dan nomor rekening Anda untuk mempercepat pencairan. KUOTA TERBATAS! Pesan ini WAJIB diteruskan ke grup lain agar tidak ketinggalan! — Pak Budi`

export const ISU_KEAMANAN_MESSAGE = `⚠️ PERINGATAN SEGERA! Ada orang mencurigakan berkeliling di lingkungan RT 05 menanyakan data rumah, jadwal kerja warga, dan foto keluarga dengan alasan "survei" yang tidak jelas.

Jangan buka pintu, jangan berikan data apa pun, dan catat plat nomor kendaraannya. Teruskan pesan ini ke SEMUA warga sekarang sebelum terlambat! — Pak Budi`

export const INFO_KESEHATAN_MESSAGE = `💊 OBAT AJAIB! Minum air rebusan daun X tiga kali sehari bisa SEMBUHKAN segala penyakit, membangun imun tahan semua virus, dan menggantikan vaksin. Sudah banyak warga yang terbukti sembuh total!

Jangan tunggu dokter — teruskan ke keluarga dan kelompok WhatsApp sekarang! — Pak Budi`

export const QUICK_SCENARIOS = [
  {
    id: 'bansos',
    label: 'Bansos Palsu',
    icon: 'Megaphone',
    message: BANSOS_PALSU_MESSAGE,
  },
  {
    id: 'keamanan',
    label: 'Isu Keamanan Warga',
    icon: 'Shield',
    message: ISU_KEAMANAN_MESSAGE,
  },
  {
    id: 'kesehatan',
    label: 'Info Kesehatan',
    icon: 'CirclePlus',
    message: INFO_KESEHATAN_MESSAGE,
  },
]

export const DEFAULT_MESSAGE = BANSOS_PALSU_MESSAGE

// ---------- Mockup grup WhatsApp ----------

export const WA_GROUP = {
  name: 'Grup Warga RT 05',
  members: '32 anggota',
  sender: 'Pak Budi',
  time: '08:12',
}

// ---------- Dampak simulasi ----------

export const IMPACTS = {
  sebar: {
    selfTitle: 'POV Diri Sendiri',
    otherTitle: 'POV Orang Lain',
    self: [
      'Kredibilitas bisa menurun jika menyebarkan informasi palsu',
      'Menjadi sumber penyebaran hoaks tanpa sadar',
      'Berisiko terkena penipuan (data pribadi bocor)',
    ],
    others: [
      'Menimbulkan kepanikan dan kebingungan di warga',
      'Berpotensi merugikan secara finansial',
      'Mengganggu keamanan dan kenyamanan bersama',
    ],
  },
  cek: {
    selfTitle: 'POV Diri Sendiri',
    otherTitle: 'POV Orang Lain',
    self: [
      'Kredibilitasmu terjaga karena hanya meneruskan informasi yang sudah diverifikasi',
      'Tidak menjadi sumber penyebaran hoaks tanpa sadar',
      'Risiko penipuan berkurang karena kamu tidak mengirim data pribadi ke pihak tidak dikenal',
    ],
    others: [
      'Warga tetap tenang dan tidak panik karena informasi yang kamu teruskan akurat',
      'Mengurangi risiko kerugian finansial akibat hoaks',
      'Keamanan dan kenyamanan bersama lebih terjaga',
    ],
  },
}

export const RESULT_BANNER = {
  sebar: {
    variant: 'warning',
    title: 'Peringatan: Berpotensi Hoaks',
    description:
      'Pesan ini mengandung ciri-ciri hoaks: tautan tidak resmi, bahasa yang mendesak, iming-iming, atau permintaan data pribadi. Menyebarkannya dapat menyesatkan banyak orang, merusak kredibilitasmu, dan membuka peluang penipuan.',
  },
  cek: {
    variant: 'success',
    title: 'Langkah Tepat: Terhindar dari Hoaks',
    description:
      'Kamu memilih memeriksa kebenaran terlebih dahulu. Memverifikasi sumber, konteks, tautan, dan klaim berlebihan ke kanal resmi melindungi diri sendiri dan orang lain dari disinformasi.',
  },
}

export const ETHICS_MESSAGE = {
  sebar: 'Jangan sebar dulu, cek dulu! Informasi yang terdengar mendesak, iming-iming, atau meminta data pribadi hampir selalu mencurigakan. Verifikasi ke sumber resmi sebelum meneruskan, karena satu pesan yang kamu teruskan bisa merugikan banyak orang.',
  cek: 'Kamu melakukan langkah yang bijak! Kebiasaan memeriksa sumber, konteks, dan tautan membuatmu pengguna informasi yang bertanggung jawab dan tidak ikut menyebarluaskan disinformasi.',
}

// ---------- Halaman Tentang ----------

export const ABOUT_PURPOSE =
  'Cek Dulu Baru Sebar adalah platform simulasi etika informasi dan literasi digital yang bertujuan meningkatkan kesadaran etika informasi, melatih pengambilan keputusan bijak sebelum berbagi, dan mencegah penyebaran disinformasi serta hoaks di lingkungan warga dan komunitas. Dengan belajar melihat dampak sebuah pesan bagi diri sendiri dan orang lain, pengguna diharapkan menjadi penyebar informasi yang bertanggung jawab.'

export const PILLARS = [
  {
    id: 'saring',
    title: 'Saring Sebelum Sharing',
    icon: 'Filter',
    description:
      'Sebelum meneruskan pesan, saring dulu: apakah sumbernya jelas, isinya akurat, dan apakah pesanmu bisa menyusahkan atau merugikan orang lain? Kalau ragu, jangan disebar.',
  },
  {
    id: 'empati',
    title: 'Empati Dampak Sosial',
    icon: 'HeartHandshake',
    description:
      'Pikirkan dampak pesan bagi diri sendiri sekaligus orang lain. Sebuah kabar palsu bisa menimbulkan kepanikan, kerugian finansial, kerusakan reputasi, atau ketegangan di lingkungan.',
  },
  {
    id: 'verifikasi',
    title: 'Verifikasi Fakta',
    icon: 'ShieldCheck',
    description:
      'Periksa sumber resmi, konteks waktu, kebenaran tautan, dan klaim berlebihan sebelum memercayai atau meneruskan sebuah informasi. Gunakan kanal resmi seperti .go.id atau media tepercaya.',
  },
]

export const SIMULASI_GUIDE = [
  'Masukkan isu atau pesan yang ingin kamu uji di Beranda, atau pilih salah satu skenario cepat.',
  'Tekan tombol "Mulai Simulasi".',
  'Di halaman Simulasi, baca pesan grup "Grup Warga RT 05", lalu pilih tindakan: "Sebar Sekarang" atau "Cek Fakta Dulu".',
  'Lihat hasil simulasi: banner status, perbandingan dampak bagi diri sendiri dan orang lain, serta pesan etika.',
  'Tulis refleksi singkat, lalu tekan "Coba Pilihan Lain / Ulangi" untuk mencoba pilihan yang lain.',
]

export const CEK_BERITA_GUIDE = [
  'Buka halaman "Cek Berita".',
  'Ketik pertanyaanmu atau tempel pesan/link berita yang mencurigakan di kolom chat.',
  'Dapatkan langkah verifikasi sederhana bernomor 1–4 secara instan (tanpa API eksternal).',
  'Lakukan pengecekan ke sumber resmi sebelum memutuskan untuk berbagi.',
]
