import {
  UserProfile,
  Customer,
  BroadcastTemplate,
  BroadcastHistoryItem,
  ScheduledJob,
  AutoReplyRule,
  ChatMessage,
  WorkerStatus,
  NotificationItem
} from '../types';

export const initialUserProfile: UserProfile = {
  name: 'MISBAH ADDIN YASIR',
  email: 'addinyas@gmail.com',
  gender: 'Laki-laki',
  role: 'MCE (Marketing Credit Executive)',
  npoId: 'S00092079',
  nickname: 'ADDIN',
  phone: '085526262970',
  kios: 'PASAR TELO (40272)',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
};

export const currentUser = initialUserProfile;

export const mockWorkerMetrics = {
  status: 'ONLINE',
  uptime: '14 jam 32 menit',
  activeJobs: 0,
  pendingJobs: 0,
  completedJobs: 620,
  failedJobs: 50,
  rateLimitRemaining: 114,
  memoryUsageMb: 148,
  lastActivity: '1 detik yang lalu'
};

export const mockCustomers: Customer[] = [
  {
    id: 'c1',
    contractNo: '402001236224',
    name: 'DESI KARTIKA',
    type: 'NMC',
    motorType: 'SUPRA X 125 CW',
    vCode: 'GF5',
    motorYear: 2024,
    otrPrice: 14700000,
    plafon: 11000000,
    cori: 'MEDIUM',
    phone: '088233024212',
    remainingInstallments: 6,
    monthlyInstallment: 485000,
    overdueDays: 0,
    lastContactDate: '10 Agu 2026, 17:30',
    isOwner: true,
    notes: 'Konsumen lancar, prospek top-up dana tunai jaminan BPKB'
  },
  {
    id: 'c2',
    contractNo: '402001233424',
    name: 'NITA SITI FATIMAH',
    type: 'NMC',
    motorType: 'PCX 160 ABS',
    vCode: 'LS1',
    motorYear: 2024,
    otrPrice: 27400000,
    plafon: 20550000,
    cori: 'MEDIUM',
    phone: '081219722609',
    remainingInstallments: 6,
    monthlyInstallment: 890000,
    overdueDays: 0,
    lastContactDate: '10 Agu 2026, 17:30',
    isOwner: true,
    notes: 'Minat upgrade motor baru atau pinjaman modal usaha'
  },
  {
    id: 'c3',
    contractNo: '402900249625',
    name: 'TRI MULYANI',
    type: 'REFI',
    motorType: 'BEAT SPORTY CW',
    vCode: 'HM3',
    motorYear: 2018,
    otrPrice: 11450000,
    plafon: 8550000,
    cori: 'MEDIUM',
    phone: '083145632247',
    remainingInstallments: 6,
    monthlyInstallment: 380000,
    overdueDays: 0,
    lastContactDate: '10 Agu 2026, 17:30',
    isOwner: true
  },
  {
    id: 'c4',
    contractNo: '402901073925',
    name: 'SARIMIN',
    type: 'REFI',
    motorType: 'SCOOPY PRESTIGE',
    vCode: 'LP2',
    motorYear: 2023,
    otrPrice: 19700000,
    plafon: 14750000,
    cori: 'MEDIUM',
    phone: '081542980368',
    remainingInstallments: 6,
    monthlyInstallment: 640000,
    overdueDays: 0,
    lastContactDate: '10 Agu 2026, 17:30',
    isOwner: true
  },
  {
    id: 'c5',
    contractNo: '402001231324',
    name: 'SURATIMAN',
    type: 'NMC',
    motorType: 'VARIO 160 CBS PLUS',
    vCode: 'LV1',
    motorYear: 2024,
    otrPrice: 21650000,
    plafon: 16200000,
    cori: 'MEDIUM',
    phone: '089675920703',
    remainingInstallments: 4,
    monthlyInstallment: 720000,
    overdueDays: 0,
    lastContactDate: '10 Agu 2026, 17:30',
    isOwner: true
  },
  {
    id: 'c6',
    contractNo: '402001163324',
    name: 'KHOLIDATUL MAGFIROH',
    type: 'NMC',
    motorType: 'BEAT SPORTY CBS ISS DELUXE',
    vCode: 'LK2',
    motorYear: 2024,
    otrPrice: 15650000,
    plafon: 11700000,
    cori: 'MEDIUM',
    phone: '089674627132',
    remainingInstallments: 5,
    monthlyInstallment: 510000,
    overdueDays: 0,
    lastContactDate: '10 Agu 2026, 17:30',
    isOwner: true
  },
  {
    id: 'c7',
    contractNo: '402000529425',
    name: 'SITI MARMI KARTIRAWATI',
    type: 'NMC',
    motorType: 'SCOOPY PRESTIGE',
    vCode: 'MSO',
    motorYear: 2025,
    otrPrice: 20900000,
    plafon: 15650000,
    cori: 'MEDIUM',
    phone: '088221473908',
    remainingInstallments: 8,
    monthlyInstallment: 680000,
    overdueDays: 0,
    lastContactDate: '09 Agu 2026, 14:15',
    isOwner: true
  },
  {
    id: 'c8',
    contractNo: '402901087925',
    name: 'DEWI NOVITA SARI',
    type: 'REFI',
    motorType: 'ALL NEW BEAT CBS',
    vCode: 'HK0',
    motorYear: 2019,
    otrPrice: 11950000,
    plafon: 8950000,
    cori: 'MEDIUM',
    phone: '085291954433',
    remainingInstallments: 3,
    monthlyInstallment: 395000,
    overdueDays: 0,
    lastContactDate: '09 Agu 2026, 11:20',
    isOwner: true
  },
  {
    id: 'c9',
    contractNo: '402001213424',
    name: 'DESIYANTO',
    type: 'NMC',
    motorType: 'SUPRA X 125 CW',
    vCode: 'GF5',
    motorYear: 2024,
    otrPrice: 14700000,
    plafon: 11000000,
    cori: 'MEDIUM',
    phone: '083812693869',
    remainingInstallments: 7,
    monthlyInstallment: 490000,
    overdueDays: 0,
    lastContactDate: '08 Agu 2026, 16:40',
    isOwner: true
  },
  {
    id: 'c10',
    contractNo: '402001099812',
    name: 'SRI UNTUNG',
    type: 'NMC',
    motorType: 'VARIO 125 CBS',
    vCode: 'VR2',
    motorYear: 2023,
    otrPrice: 18500000,
    plafon: 13500000,
    cori: 'HIGH',
    phone: '081234567890',
    remainingInstallments: 2,
    monthlyInstallment: 590000,
    overdueDays: 0,
    lastContactDate: '10 Agu 2026, 17:30',
    isOwner: true
  }
];

export const mockTemplates: BroadcastTemplate[] = [
  {
    id: 't1',
    name: 'Penawaran Top Up Dana Tunai Spektakuler',
    category: 'promo',
    isDefault: true,
    createdDate: '2026-08-01',
    content: `Halo Bpk/Ibu *#nama*,

Kabar gembira dari *Layanan Pembiayaan Kios Pasar Telo*! 🎉
Sebagai nasabah setia motor *#tipe_motor* (#tahun_motor), kami berikan penawaran spesial *Plafon Dana Tunai Cair hingga Rp #plafon* dengan proses cepat, BPKB aman, dan bunga ringan mulai 0.7%!

📌 Sisa angsuran Anda tinggal *#sisa_angsuran bulan*, bisa langsung pelunasan & terima sisa dana bersih di hari yang sama.

Butuh simulasi atau mau tanya-tanya? Cukup balas pesan ini:
*1. MAU DANA*
*2. TANYA ANGSURAN*

Hubungi saya:
*#nama_petugas* (#no_wa_petugas)
_Layanan Resmi Terdaftar & Diawasi oleh OJK_`
  },
  {
    id: 't2',
    name: 'Reminder Sisa Angsuran & Hadiah Loyalitas',
    category: 'reminder',
    createdDate: '2026-08-05',
    content: `Yth. Bpk/Ibu *#nama*,
Nomor Kontrak: *#no_kontrak*

Terima kasih atas kedisiplinan pembayaran angsuran motor *#tipe_motor* Anda. Sisa angsuran Anda saat ini tersisa *#sisa_angsuran kali*.

Dapatkan voucher belanja Rp 100.000 + Fasilitas Pinjaman Tambahan tanpa survey ulang khusus bulan ini! 

Info lengkap hubungi WhatsApp *#nama_petugas* di *#no_wa_petugas*.`
  },
  {
    id: 't3',
    name: 'Simulasi Pelunasan Diskon Denda & Tambah Plafon',
    category: 'renewal',
    createdDate: '2026-08-10',
    content: `Selamat Siang Bpk/Ibu *#nama*,

Kami dari Kantor Pasar Telo ingin menginfokan bahwa unit *#tipe_motor* Anda memiliki estimasi dana cair *Rp #plafon*.

Bila ingin tutup kontrak lama dan ambil sisa dana segar untuk kebutuhan mendesak / usaha, kami bantu proses dalam 30 menit cair.

Ketik *MINAT* untuk rincian tabel angsurannya ya pak/bu! Terima kasih.`
  }
];

export const mockBroadcastHistory: BroadcastHistoryItem[] = [
  {
    id: 'h1',
    contractNo: '402001099812',
    customerName: 'SRI UNTUNG',
    motorType: 'VARIO 125 CBS',
    phone: '081234567890',
    message: 'Halo Bpk SRI UNTUNG, Kabar gembira dari Kantor Layanan Pasar Telo...',
    status: 'FAILED',
    sentAt: '10 Agu 2026, 17:30',
    failureReason: 'WhatsApp number disconnected or invalid session',
    retryCount: 1
  },
  {
    id: 'h2',
    contractNo: '402001163324',
    customerName: 'ANJAR SURDIYANI',
    motorType: 'BEAT SPORTY CW',
    phone: '087788991122',
    message: 'Halo Ibu ANJAR SURDIYANI, Kabar gembira dari Kantor Layanan Pasar Telo...',
    status: 'FAILED',
    sentAt: '10 Agu 2026, 17:30',
    failureReason: 'Rate limit cooldown triggered by WhatsApp Anti-spam',
    retryCount: 1
  },
  {
    id: 'h3',
    contractNo: '402901073925',
    customerName: 'TRIYANA',
    motorType: 'SCOOPY PRESTIGE',
    phone: '081299887766',
    message: 'Halo Bpk TRIYANA, Penawaran dana tunai Plafon Rp 14.750.000...',
    status: 'FAILED',
    sentAt: '10 Agu 2026, 17:30',
    failureReason: 'Worker queue timeout',
    retryCount: 2
  },
  {
    id: 'h4',
    contractNo: '402001231324',
    customerName: 'ERWAN CEMPOKO PUTRO',
    motorType: 'VARIO 160 CBS',
    phone: '085611223344',
    message: 'Halo Bpk ERWAN CEMPOKO PUTRO, sisa angsuran Anda tinggal 4 bulan...',
    status: 'FAILED',
    sentAt: '10 Agu 2026, 17:30',
    failureReason: 'Phone number not registered on WhatsApp',
    retryCount: 0
  },
  {
    id: 'h5',
    contractNo: '402001236224',
    customerName: 'ANI WULANDARI',
    motorType: 'SUPRA X 125 CW',
    phone: '088211445566',
    message: 'Halo Ibu ANI WULANDARI, dapatkan promo cashback angsuran...',
    status: 'FAILED',
    sentAt: '10 Agu 2026, 17:30',
    failureReason: 'Connection dropped during send handshake',
    retryCount: 1
  },
  {
    id: 'h6',
    contractNo: '402001236224',
    customerName: 'DESI KARTIKA',
    motorType: 'SUPRA X 125 CW',
    phone: '088233024212',
    message: 'Halo Ibu DESI KARTIKA, penawaran plafon Rp 11.000.000 siap cair...',
    status: 'DELIVERED',
    sentAt: '10 Agu 2026, 16:15'
  },
  {
    id: 'h7',
    contractNo: '402001233424',
    customerName: 'NITA SITI FATIMAH',
    motorType: 'PCX 160 ABS',
    phone: '081219722609',
    message: 'Yth. Ibu NITA SITI FATIMAH, promo bunga ringan angsuran...',
    status: 'DELIVERED',
    sentAt: '10 Agu 2026, 16:10'
  }
];

export const mockScheduledJobs: ScheduledJob[] = [
  {
    id: 'sch-1',
    title: 'Broadcast Pagi - Nasabah Sisa Angsuran <= 6 Bulan',
    time: '09:00 WIB',
    repeat: 'Harian',
    status: 'ACTIVE',
    templateIds: ['t1', 't2', 't3'],
    totalTarget: 874,
    completedCount: 350,
    failedCount: 12,
    category: 'Top Up Dana Tunai'
  },
  {
    id: 'sch-2',
    title: 'Reminder Jatuh Tempo Weekend & Diskon Angsuran',
    time: '14:30 WIB',
    repeat: 'Hari Kerja',
    status: 'PAUSED',
    templateIds: ['t2'],
    totalTarget: 240,
    completedCount: 0,
    failedCount: 0,
    category: 'Billing Reminder'
  }
];

export const mockAutoReplyRules: AutoReplyRule[] = [
  {
    id: 'ar-1',
    keyword: 'MAU DANA',
    matchType: 'contains',
    replyMessage: 'Terima kasih atas minatnya Bpk/Ibu! Petugas Marketing kami (Misbah Addin Yasir) akan segera menghitungkan simulasi pencairan tertinggi untuk motor Anda. Mohon konfirmasi foto STNK & KTP ya pak/bu.',
    isActive: true,
    triggerCount: 42
  },
  {
    id: 'ar-2',
    keyword: 'TANYA ANGSURAN',
    matchType: 'contains',
    replyMessage: 'Baik Bpk/Ibu, untuk pengecekan sisa angsuran dan denda, mohon kirimkan Nomor Kontrak atau Nopol kendaraan Anda. Kami cekkan di sistem layanan.',
    isActive: true,
    triggerCount: 89
  },
  {
    id: 'ar-3',
    keyword: 'MINAT',
    matchType: 'exact',
    replyMessage: 'Siap Bpk/Ibu, kami prioritaskan pengajuan Anda hari ini. Ada tenor 12, 18, 24, hingga 36 bulan dengan cicilan sangat terjangkau. Boleh kami telepon sebentar?',
    isActive: true,
    triggerCount: 115
  }
];

export const mockChatMessages: Record<string, ChatMessage[]> = {
  'c1': [
    {
      id: 'm1',
      customerId: 'c1',
      sender: 'agent',
      text: 'Halo Ibu Desi Kartika, selamat siang dari Layanan Pasar Telo. Penawaran dana tunai Plafon Rp 11.000.000 untuk Supra X 125 siap dicairkan dengan bunga promo.',
      timestamp: '10 Agu 2026, 16:15',
      status: 'read'
    },
    {
      id: 'm2',
      customerId: 'c1',
      sender: 'customer',
      text: 'Siang Mas Addin, kalau ambil Rp 8 juta cicilan 18 bulannya kena berapa ya? Terus sisa angsuran saya yang 6 bulan dipotong langsung?',
      timestamp: '10 Agu 2026, 16:20',
      status: 'read'
    },
    {
      id: 'm3',
      customerId: 'c1',
      sender: 'ai',
      text: 'Saran Balasan AI: "Bisa banget Bu Desi! Untuk pinjaman Rp 8.000.000 tenor 18x cicilannya sekitar Rp 580.000/bln. Sisa angsuran lama langsung dipotong bersih saat pencairan, jadi ibu langsung terima sisa dananya tanpa perlu nombok dulu."',
      timestamp: '10 Agu 2026, 16:21',
      status: 'read',
      aiSuggested: true
    }
  ],
  'c2': [
    {
      id: 'm4',
      customerId: 'c2',
      sender: 'agent',
      text: 'Yth. Ibu Nita Siti Fatimah, motor PCX 160 ABS Anda berkesempatan mendapatkan dana tunai hingga Rp 20.550.000.',
      timestamp: '10 Agu 2026, 16:10',
      status: 'read'
    },
    {
      id: 'm5',
      customerId: 'c2',
      sender: 'customer',
      text: 'Bisa minta tabel angsuran lengkapnya mas?',
      timestamp: '10 Agu 2026, 16:35',
      status: 'read'
    }
  ]
};

export const mockWorkerStatus: WorkerStatus = {
  id: 'worker-node-01',
  name: 'WA Engine Baileys Worker #1',
  status: 'ACTIVE',
  queueWaiting: 0,
  queueProcessing: 0,
  sentToday: 620,
  failedToday: 50,
  ratePerMinute: 24,
  uptime: '14 jam 32 menit',
  lastActivity: '1 detik yang lalu'
};

export const mockNotifications: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Broadcast Gagal (50 Pesan)',
    message: 'Sebagian pesan broadcast mengalami kendala timeout atau nomor tidak terdaftar.',
    type: 'warning',
    timestamp: '10 Agu 2026, 17:30',
    read: false
  },
  {
    id: 'n2',
    title: '921 Data Dipinjam',
    message: 'Data dipinjam dari PUTRI YUNIATI & FIRTA DWI ANGGRAENI siap diproses.',
    type: 'info',
    timestamp: '10 Agu 2026, 14:00',
    read: false
  },
  {
    id: 'n3',
    title: 'WhatsApp Web Terhubung',
    message: 'Koneksi nomor 085526262970 aktif dan siap mengirim pesan.',
    type: 'success',
    timestamp: '10 Agu 2026, 08:00',
    read: true
  }
];

export interface DesignArchetypeConfig {
  id: 'slate-precision' | 'obsidian-fintech' | 'nordic-minimal';
  title: string;
  badge: string;
  description: string;
  aesthetic: string;
  paletteNotes: string;
  cardClass: string;
  headerGradient: string;
  accentColor: string;
  accentBg: string;
  borderTone: string;
  bgMainDark: string;
  bgMainLight: string;
  textHeadingDark: string;
  textHeadingLight: string;
}

export const designArchetypes: DesignArchetypeConfig[] = [
  {
    id: 'slate-precision',
    title: '1. Enterprise Precision Slate',
    badge: 'Modern Executive Standard',
    description: 'Tata letak ultra-bersih dengan kontras tajam, micro-borders presisi, tipografi Plus Jakarta Sans terstruktur, dan aksen Indigo-Blue korporat.',
    aesthetic: 'Apple & Linear aesthetic, zero eye-strain, visual hierarchy matematis.',
    paletteNotes: 'Slate-900 / Indigo-600 / Cool Zinc 50-900',
    cardClass: 'border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-xs backdrop-blur-md',
    headerGradient: 'from-blue-600 via-indigo-600 to-sky-500',
    accentColor: 'text-indigo-600 dark:text-indigo-400',
    accentBg: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    borderTone: 'border-slate-200 dark:border-slate-800',
    bgMainDark: 'bg-[#0b0f19]',
    bgMainLight: 'bg-[#f8fafc]',
    textHeadingDark: 'text-slate-100',
    textHeadingLight: 'text-slate-900'
  },
  {
    id: 'obsidian-fintech',
    title: '2. Obsidian & Emerald FinTech',
    badge: 'High-Tech Financial Dark',
    description: 'Evolusi gelap premium tanpa "purple slop", mengusung hitam obsidian pekat, emerald trading indicators, dan visual data card bernuansa Bloomberg/Stripe.',
    aesthetic: 'Deep luxury dark mode, high dynamic contrast, zero eye fatigue for night shifts.',
    paletteNotes: 'Obsidian #090d16 / Emerald #10b981 / Sky #0ea5e9 / Amber #f59e0b',
    cardClass: 'border border-zinc-800/90 bg-[#101726]/90 shadow-sm backdrop-blur-md',
    headerGradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    accentColor: 'text-emerald-500 dark:text-emerald-400',
    accentBg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    borderTone: 'border-zinc-800',
    bgMainDark: 'bg-[#080c14]',
    bgMainLight: 'bg-[#f4f6f8]',
    textHeadingDark: 'text-zinc-100',
    textHeadingLight: 'text-zinc-900'
  },
  {
    id: 'nordic-minimal',
    title: '3. Nordic Warm Titanium',
    badge: 'Clean Minimalist Pro',
    description: 'Gaya Skandinavia minimalis berfokus pada kecepatan baca petugas lapangan (MCE/NPO), tombol aksi tegas, dan separasi data berkepadatan optimal.',
    aesthetic: 'Warm neutral base, crisp micro-lines, zero clutter, high accessibility WCAG AAA.',
    paletteNotes: 'Titanium Warm Gray #18181b / Warm Amber #d97706 / Pure Contrast',
    cardClass: 'border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#141416] shadow-2xs',
    headerGradient: 'from-stone-900 via-neutral-800 to-zinc-700 dark:from-stone-800 dark:to-neutral-900',
    accentColor: 'text-amber-600 dark:text-amber-400',
    accentBg: 'bg-amber-600 hover:bg-amber-700 text-white',
    borderTone: 'border-stone-200 dark:border-stone-800',
    bgMainDark: 'bg-[#0f0f11]',
    bgMainLight: 'bg-[#fbfbf9]',
    textHeadingDark: 'text-stone-100',
    textHeadingLight: 'text-stone-900'
  }
];
