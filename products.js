/**
 * Data Toko & Katalog Produk Toko Hilma Jaya 2 – Warung Sembako
 * Diedit sesuai data survei warung (foto produk asli lokal)
 */

const STORE_CONFIG = {
  name: "Toko Hilma Jaya 2",
  tagline: "Warung Sembako Lengkap, Murah & Terdekat",
  ownerName: "Keluarga Toko Hilma Jaya 2",
  whatsappNumber: "6285769572254", // Format internasional tanpa + atau 0 di depan
  whatsappDisplay: "085769572254",
  address: "Kali Dadi, Kec. Kalirejo, Kabupaten Lampung Tengah, Lampung 34174",
  mapsUrl: "https://maps.app.goo.gl/Gyh2BmVfNdVZiNw38",
  deliveryInfo: "Melayani antar belanjaan area Kali Dadi, Kalirejo & sekitarnya",
  openHours: [
    { day: "Senin - Jumat", time: "06.00 - 21.00 WIB", isOpen: true },
    { day: "Sabtu", time: "06.00 - 21.30 WIB", isOpen: true },
    { day: "Minggu & Hari Libur", time: "07.00 - 20.00 WIB", isOpen: true }
  ],
  scheduleNumeric: {
    weekday: { open: 6, close: 21 },
    saturday: { open: 6, close: 21.5 },
    sunday: { open: 7, close: 20 }
  }
};

const CATEGORIES = [
  { id: "semua", name: "Semua Produk", icon: "🛒" },
  { id: "beras", name: "Beras & Pokok", icon: "🌾" },
  { id: "minyak", name: "Minyak & Mentega", icon: "🫗" },
  { id: "gula-garam", name: "Gula, Garam & Tepung", icon: "🧂" },
  { id: "telur-protein", name: "Telur & Bahan Segar", icon: "🥚" },
  { id: "mie-instan", name: "Mie & Makanan Instan", icon: "🍜" },
  { id: "minuman", name: "Kopi, Teh & Susu", icon: "☕" },
  { id: "bumbu", name: "Bumbu & Kecap", icon: "🌶️" },
  { id: "rumah-tangga", name: "Sabun & Rumah Tangga", icon: "🧼" }
];

const PRODUCTS = [
  // Beras & Pokok
  {
    id: "beras-pandan-5kg",
    name: "Beras Pandan Wangi Premium",
    category: "beras",
    unit: "5 kg",
    price: 74000,
    oldPrice: 78000,
    stock: "Tersedia",
    badge: "Terlaris",
    image: "assets/images/products/beras-ramos.jpg",
    emoji: "🌾",
    bgTint: "#f8fafc",
    description: "Nasi pulen, wangi alami, bersih tanpa pemutih."
  },
  {
    id: "beras-ramos-5kg",
    name: "Beras Ramos Setra",
    category: "beras",
    unit: "5 kg",
    price: 68000,
    oldPrice: null,
    stock: "Tersedia",
    badge: "Hemat",
    image: "assets/images/products/beras-ramos.jpg",
    emoji: "🍚",
    bgTint: "#f8fafc",
    description: "Cocok untuk masakan harian keluarga, pulen sedang."
  },
  {
    id: "beras-eceran-1kg",
    name: "Beras Putih Eceran",
    category: "beras",
    unit: "1 kg",
    price: 14500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/beras-putih.jpg",
    emoji: "🌾",
    bgTint: "#f8fafc",
    description: "Kemasan timbang 1 kg praktis untuk kebutuhan harian."
  },

  // Minyak & Mentega
  {
    id: "minyak-bimoli-2l",
    name: "Minyak Goreng Bimoli Pouch",
    category: "minyak",
    unit: "2 Liter",
    price: 36500,
    oldPrice: 39000,
    stock: "Tersedia",
    badge: "Promo",
    image: "assets/images/products/minyak-bimoli.jpg",
    emoji: "🫗",
    bgTint: "#ffffff",
    description: "Minyak goreng kelapa sawit jernih, hasil gorengan renyah."
  },
  {
    id: "minyak-sunco-1l",
    name: "Minyak Goreng SunCo Refill",
    category: "minyak",
    unit: "1 Liter",
    price: 19500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/minyak-sunco.webp",
    emoji: "🫗",
    bgTint: "#ffffff",
    description: "Minyak goreng 2x penyaringan, tidak mudah menghitam."
  },
  {
    id: "minyakita-1l",
    name: "Minyakita Kemasan",
    category: "minyak",
    unit: "1 Liter",
    price: 16500,
    oldPrice: null,
    stock: "Stok Terbatas",
    badge: "Favorit",
    image: "assets/images/products/minyakita.jpg",
    emoji: "🧴",
    bgTint: "#f8fafc",
    description: "Minyak goreng kemasan ekonomis harga terjangkau."
  },
  {
    id: "blueband-200g",
    name: "Margarin Blue Band Serbaguna",
    category: "minyak",
    unit: "200 gr",
    price: 10500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/blueband-serbaguna.png",
    emoji: "🧈",
    bgTint: "#ffffff",
    description: "Margarin gurih untuk olesan roti, tumisan, dan kue."
  },

  // Gula, Garam & Tepung
  {
    id: "gulaku-1kg",
    name: "Gula Pasir Putih",
    category: "gula-garam",
    unit: "1 kg",
    price: 17500,
    oldPrice: 18500,
    stock: "Tersedia",
    badge: "Terlaris",
    image: "assets/images/products/gula-pasir.jpg",
    emoji: "🍬",
    bgTint: "#f8fafc",
    description: "Gula tebu murni kristal putih bersih dan manis alami."
  },
  {
    id: "gula-merah-500g",
    name: "Gula Merah / Gula Jawa",
    category: "gula-garam",
    unit: "500 gr",
    price: 12000,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/gula-merah.jpg",
    emoji: "🟤",
    bgTint: "#f8fafc",
    description: "Gula kelapa asli untuk kolak, sambal, dan masakan tradisional."
  },
  {
    id: "garam-refina-250g",
    name: "Garam Beryodium Halus",
    category: "gula-garam",
    unit: "250 gr",
    price: 3500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/garam-halus.jpg",
    emoji: "🧂",
    bgTint: "#f8fafc",
    description: "Garam dapur halus beryodium higienis."
  },
  {
    id: "tepung-segitiga-1kg",
    name: "Tepung Terigu Segitiga Biru",
    category: "gula-garam",
    unit: "1 kg",
    price: 13000,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/tepung-segitiga.jpg",
    emoji: "🌾",
    bgTint: "#ffffff",
    description: "Tepung terigu serbaguna untuk gorengan, kue, dan roti."
  },

  // Telur & Bahan Segar
  {
    id: "telur-ayam-1kg",
    name: "Telur Ayam Negeri Segar",
    category: "telur-protein",
    unit: "1 kg (±15-16 butir)",
    price: 28500,
    oldPrice: 30000,
    stock: "Tersedia",
    badge: "Segar",
    image: "assets/images/products/telur-ayam.jpg",
    emoji: "🥚",
    bgTint: "#f8fafc",
    description: "Telur ayam negeri pilihan baru datang setiap pagi."
  },
  {
    id: "telur-setengah-kg",
    name: "Telur Ayam Negeri",
    category: "telur-protein",
    unit: "1/2 kg (±8 butir)",
    price: 14500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/telur-ayam.jpg",
    emoji: "🥚",
    bgTint: "#f8fafc",
    description: "Paket hemat setengah kilo untuk kebutuhan dapur."
  },
  {
    id: "sarden-abc-155g",
    name: "Sarden ABC Saus Cabai / Tomat",
    category: "telur-protein",
    unit: "155 gr",
    price: 11500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/sarden-abc.jpg",
    emoji: "🐟",
    bgTint: "#f8fafc",
    description: "Ikan sarden siap saji dengan bumbu saus lezat."
  },

  // Mie & Makanan Instan
  {
    id: "indomie-goreng",
    name: "Indomie Mi Goreng Original",
    category: "mie-instan",
    unit: "1 pcs (85 gr)",
    price: 3200,
    oldPrice: null,
    stock: "Tersedia",
    badge: "Terlaris",
    image: "assets/images/products/indomie-goreng.jpg",
    emoji: "🍜",
    bgTint: "#ffffff",
    description: "Mi goreng favorit keluarga dengan bumbu lengkap."
  },
  {
    id: "indomie-goreng-dus",
    name: "Indomie Mi Goreng (1 Dus)",
    category: "mie-instan",
    unit: "1 Dus (40 pcs)",
    price: 118000,
    oldPrice: 124000,
    stock: "Tersedia",
    badge: "Hemat",
    image: "assets/images/products/indomie-goreng-alt.jpg",
    emoji: "📦",
    bgTint: "#f8fafc",
    description: "Harga grosir lebih hemat untuk stok rumah atau acara."
  },
  {
    id: "indomie-soto",
    name: "Indomie Rasa Soto Mie",
    category: "mie-instan",
    unit: "1 pcs (70 gr)",
    price: 3100,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/indomie-soto.jpg",
    emoji: "🍲",
    bgTint: "#f8fafc",
    description: "Mi kuah hangat rasa soto khas dengan koya gurih."
  },

  // Minuman
  {
    id: "kapal-api-165g",
    name: "Kopi Kapal Api",
    category: "minuman",
    unit: "165 gr",
    price: 16000,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/kapal-api.png",
    emoji: "☕",
    bgTint: "#ffffff",
    description: "Kopi bubuk hitam murni beraroma mantap."
  },
  {
    id: "teh-sariwangi-25",
    name: "Teh Celup Asli",
    category: "minuman",
    unit: "Kotak (25 kantong)",
    price: 7500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/teh-celup.jpg",
    emoji: "🍵",
    bgTint: "#f8fafc",
    description: "Teh celup pilihan rasa segar dan harum."
  },
  {
    id: "skm-frisian-kaleng",
    name: "Kental Manis Frisian Flag",
    category: "minuman",
    unit: "Kaleng (370 gr)",
    price: 13500,
    oldPrice: 14500,
    stock: "Tersedia",
    badge: "Promo",
    image: "assets/images/products/frisian-flag.jpg",
    emoji: "🥛",
    bgTint: "#f8fafc",
    description: "Susu kental manis untuk minuman, kopi, dan camilan."
  },
  {
    id: "galon-aqua-isiulang",
    name: "Air Mineral Aqua (Isi Ulang / Botol)",
    category: "minuman",
    unit: "19 Liter",
    price: 21000,
    oldPrice: null,
    stock: "Tersedia",
    badge: "Antar Gratis",
    image: "assets/images/products/aqua.jpg",
    emoji: "💧",
    bgTint: "#f8fafc",
    description: "Air mineral Aqua resmi, bisa tukar galon & diantar ke rumah."
  },

  // Bumbu
  {
    id: "kecap-bango-520ml",
    name: "Kecap Manis Bango",
    category: "bumbu",
    unit: "520 ml",
    price: 22500,
    oldPrice: 24500,
    stock: "Tersedia",
    badge: "Favorit",
    image: "assets/images/products/kecap-bango.jpg",
    emoji: "🍾",
    bgTint: "#f8fafc",
    description: "Kecap manis kedelai hitam Mallika kental dan gurih."
  },
  {
    id: "royco-ayam-renceng",
    name: "Royco Kaldu Penyedap (1 Renceng)",
    category: "bumbu",
    unit: "12 sachet",
    price: 5500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/royco-ayam.jpg",
    emoji: "🥣",
    bgTint: "#f8fafc",
    description: "Penyedap rasa kaldu gurih untuk aneka masakan."
  },
  {
    id: "sambal-abc-335ml",
    name: "Saus Sambal ABC Asli",
    category: "bumbu",
    unit: "Botol 335 ml",
    price: 15500,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/sambal-abc.jpg",
    emoji: "🌶️",
    bgTint: "#ffffff",
    description: "Saus sambal pedas mantap dari cabai pilihan."
  },

  // Rumah Tangga
  {
    id: "sunlight-650ml",
    name: "Sunlight Jeruk Nipis Refill",
    category: "rumah-tangga",
    unit: "650 ml",
    price: 13500,
    oldPrice: 15000,
    stock: "Tersedia",
    badge: "Promo",
    image: "assets/images/products/sunlight-jeruk-nipis.jpg",
    emoji: "🍋",
    bgTint: "#ffffff",
    description: "Cairan pencuci piring ampuh angkat lemak membandel."
  },
  {
    id: "rinso-770g",
    name: "Deterjen Rinso Anti Noda",
    category: "rumah-tangga",
    unit: "770 gr",
    price: 21000,
    oldPrice: null,
    stock: "Tersedia",
    badge: null,
    image: "assets/images/products/rinso.jpg",
    emoji: "🫧",
    bgTint: "#f8fafc",
    description: "Deterjen bubuk wangi segar, bersihkan noda membandel."
  },
  {
    id: "gas-lpg-3kg",
    name: "Gas LPG 3 kg (Isi Ulang)",
    category: "rumah-tangga",
    unit: "Tabung 3 kg",
    price: 21000,
    oldPrice: null,
    stock: "Tersedia",
    badge: "Wajib Tukar",
    image: "assets/images/products/gas-lpg-3kg.jpg",
    emoji: "🔥",
    bgTint: "#f8fafc",
    description: "Tukar tabung kosong di warung atau antar area terdekat."
  }
];
