// Asisten Cek Berita — logika respons lokal berbasis aturan (rule-based keyword matching).
// Tidak ada LLM/AI API sungguhan, tidak ada backend. Semua respons dihasilkan di klien.

export const BASE_STEPS = [
  {
    title: 'Cek sumber resmi',
    detail:
      'Pastikan informasi berasal dari kanal resmi seperti kemensos.go.id, kemenkes.go.id, situs instansi pemerintah (.go.id), atau media tepercaya (mis. Kompas, Tempo, Detik, Antara) — bukan akun pribadi atau grup tanpa verifikasi.',
  },
  {
    title: 'Periksa konteks waktu',
    detail:
      'Pastikan berita masih relevan dan terkini. Banyak pesan berantai memakai foto, kutipan, atau video lama yang sudah tidak berlaku; cek tanggal terbit dan konteks kejadian.',
  },
  {
    title: 'Teliti tautan (link)',
    detail:
      'Waspadai domain tiruan atau mencurigakan. Bandingkan ejaan domain, hindari mengklik link dari pengirim tak dikenal, dan pastikan situsnya benar-benar resmi (mis. akhiran .go.id untuk instansi pemerintah).',
  },
  {
    title: 'Kenali ciri klaim berlebihan',
    detail:
      'Waspadai iming-iming cepat kaya, kuota terbatas, "hari ini saja", pesan wajib diteruskan, klaim "obat ajaib", atau permintaan data pribadi seperti KTP, nomor rekening, OTP, atau PIN.',
  },
]

// Default percakapan awal (disimpan lokal).
export const INITIAL_MESSAGES = [
  {
    id: 'user-0',
    role: 'user',
    text: 'Apakah informasi pembagian bansos di link ini benar? https://bansos-resmi-id.com',
  },
  {
    id: 'bot-0',
    role: 'bot',
    intro:
      'Baik, pesan tentang bansos dengan tautan tidak dikenal perlu diperiksa dengan hati-hati. Berikut langkah verifikasi sederhana yang bisa kamu lakukan:',
    steps: BASE_STEPS,
  },
]

const KEYWORDS = {
  financial: [
    'bansos', 'dana', 'uang', 'transfer', 'rekening', 'ktp', 'kuota', 'hadiah', 'undian',
    'pinjaman', 'investasi', 'crypto', 'bitcoin', 'otp', 'password', 'pin', 'data pribadi',
    'diskon', 'cashback', 'pulsa', 'kuota gratis', 'pemenang', 'menang',
  ],
  health: [
    'vaksin', 'obat', 'sembuh', 'covid', 'corona', 'penyakit', 'virus', 'dokter', 'kanker',
    'kesehatan', 'darurat', 'imun', 'diabetes', 'hipertensi', 'tumor', 'obat ajaib', 'herbal',
  ],
  urgent: [
    'mendesak', 'segera', 'hari ini', 'terbatas', 'habis', 'jangan beritahu', 'rahasia',
    'wajib diteruskan', 'teruskan', 'forward', 'sebarkan', 'share', 'dalam hitungan', 'terakhir',
  ],
  security: [
    'pencuri', 'curi', 'penipu', 'scam', 'hack', 'peringatan', 'waspada', 'ancaman',
    'keamanan', 'polisi', 'kejahatan', 'berkeliling', 'pembobol', 'korban',
  ],
  disaster: ['bencana', 'banjir', 'gempa', 'longsor', 'tsunami', 'kebakaran', 'erupsi'],
}

const TRUSTED_DOMAINS = [
  '.go.id', '.sch.id', '.or.id', 'kompas.com', 'tempo.co', 'detik.com', 'antaranews.com',
  'cnnindonesia.com', 'republika.co.id', 'kumparan.com', 'bbc.com', 'theguardian.com', 'reuters.com',
]

function hasLink(text) {
  return /(https?:\/\/|www\.)\S+/.test(text)
}

function isTrustedLink(text) {
  return TRUSTED_DOMAINS.some((d) => text.includes(d))
}

function matches(text, list) {
  return list.some((k) => text.includes(k))
}

export function generateBotReply(rawText) {
  const text = String(rawText || '').toLowerCase()
  const linked = hasLink(text)
  const suspiciousDomain = linked && !isTrustedLink(text)

  const isFinancial = matches(text, KEYWORDS.financial)
  const isHealth = matches(text, KEYWORDS.health)
  const isUrgent = matches(text, KEYWORDS.urgent)
  const isSecurity = matches(text, KEYWORDS.security)
  const isDisaster = matches(text, KEYWORDS.disaster)

  const steps = BASE_STEPS.map((s) => ({ title: s.title, detail: s.detail }))

  // Sesuaikan detail langkah berdasarkan konteks pesan.
  if (isFinancial) {
    steps[0].detail =
      'Program bansos resmi pemerintah diumumkan lewat kanal resmi seperti kemensos.go.id dan media pemerintah. Tidak ada program yang mengharuskanmu mengirim KTP, nomor rekening, OTP, atau PIN ke pihak yang tidak dikenal.'
    steps[3].detail =
      'Waspadai iming-iming dana cepat, kuota terbatas, "hari ini saja", hadiah/undian, atau syarat verifikasi lewat data pribadi. Tawaran yang terdengar terlalu menggiurkan seringkali penipuan.'
  }

  if (isHealth) {
    steps[0].detail =
      'Informasi kesehatan sebaiknya dicek ke sumber resmi seperti kemenkes.go.id, situs rumah sakit/puskesmas tepercaya, atau konsultasikan langsung dengan tenaga medis profesional.'
    steps[3].detail =
      'Waspadai klaim "obat ajaib", "sembuh total", "menggantikan vaksin", atau "semua penyakit hilang" tanpa bukti ilmiah atau saran dari tenaga medis.'
  }

  if (isSecurity) {
    steps[1].detail =
      'Periksa apakah peringatan keamanan ini benar-benar dari sumber resmi (mis. polisi/instansi pemerintah) dan masih relevan. Banyak peringatan palsu dibuat untuk menakut-nakuti atau memancing data.'
    steps[3].detail =
      'Waspadai ancaman berlebihan, ajakan memberi data pribadi, atau ajakan berbuat buruk kepada orang lain. Laporkan ke pihak berwajib bila ada ancaman nyata.'
  }

  if (isDisaster) {
    steps[0].detail =
      'Informasi bencana sebaiknya dicek ke sumber resmi seperti BNPB (bnpb.go.id), BMKG (bmkg.go.id), atau dinas terkait daerah.'
    steps[1].detail =
      'Pastikan lokasi, waktu, dan status bencana masih berlaku. Pesan bencana lama yang disebar ulang bisa menimbulkan kepanikan.'
  }

  if (suspiciousDomain) {
    steps[2].detail =
      'Tautan yang kamu kirim tidak dikenal dan tidak tampak sebagai sumber resmi. Jangan klik atau beri data di situs tersebut sebelum kamu memastikan keasliannya; bandingkan ejaan domain dengan situs resmi.'
  }

  // Susun intro.
  let intro
  if (suspiciousDomain && isFinancial) {
    intro =
      'Pesan ini memuat tautan tidak resmi sekaligus menyebut bantuan/dana. Pola seperti ini kerap dipakai untuk penipuan (phishing). Jangan berbagi data pribadi atau mengklik link sebelum diverifikasi. Berikut langkah ceknya:'
  } else if (suspiciousDomain) {
    intro =
      'Pesan ini memuat tautan yang tidak tampak sebagai sumber resmi. Sebaiknya belum dipercaya dan belum disebar. Berikut langkah verifikasi yang bisa kamu lakukan:'
  } else if (isUrgent) {
    intro =
      'Pesan ini memakai bahasa mendesak dan memintamu meneruskan informasi. Bahasa seperti ini sering menjadi tanda hoaks. Tenang, belum perlu berbagi. Berikut langkah ceknya:'
  } else if (isHealth) {
    intro =
      'Untuk informasi kesehatan, jangan langsung percaya atau menyebar. Ikuti langkah verifikasi sederhana berikut dan konsultasikan dengan tenaga medis bila perlu:'
  } else if (isFinancial) {
    intro =
      'Pesan ini menyinggung bantuan/dana atau data pribadi. Waspadai penipuan. Berikut langkah verifikasi sederhana yang bisa kamu lakukan:'
  } else if (linked) {
    intro = 'Kamu menyertakan tautan. Berikut langkah verifikasi sederhana sebelum memercayai atau menyebar pesan ini:'
  } else {
    intro = 'Terima kasih! Berikut langkah verifikasi sederhana yang bisa kamu lakukan sebelum memercayai atau menyebar sebuah informasi:'
  }

  return { intro, steps }
}
