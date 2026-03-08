/**
 * HOMIO — Mock API Service
 * Realistic Indonesian provider data with simulated async loading
 */
import {
    Booking,
    ChatConversation,
    MitraEarnings,
    MitraOrder,
    Promo,
    Provider,
    ServiceCategory,
    User,
} from './types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ─── Service Categories (using Feather icon names) ────────
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'cleaning', name: 'Cleaning', icon: 'droplet', color: '#F5F4F2' },
  { id: 'plumber', name: 'Plumber', icon: 'tool', color: '#F5F4F2' },
  { id: 'electrician', name: 'Electrician', icon: 'zap', color: '#F5F4F2' },
  { id: 'ac', name: 'AC Service', icon: 'wind', color: '#F5F4F2' },
  { id: 'handyman', name: 'Handyman', icon: 'settings', color: '#F5F4F2' },
  { id: 'haircut', name: 'Haircut', icon: 'scissors', color: '#F5F4F2' },
  { id: 'laundry', name: 'Laundry', icon: 'refresh-cw', color: '#F5F4F2' },
  { id: 'massage', name: 'Massage', icon: 'heart', color: '#F5F4F2' },
  { id: 'pest', name: 'Pest Control', icon: 'shield', color: '#F5F4F2' },
  { id: 'moving', name: 'Moving', icon: 'package', color: '#F5F4F2' },
];

const PROVIDER_PHOTOS = [
  'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=200&h=200&fit=crop&crop=face', // Asian man (Pak Agus)
  'https://images.unsplash.com/photo-1558898479-33c0057a5d12?w=200&h=200&fit=crop&crop=face', // Asian woman (Ibu Ratna)
  'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=200&h=200&fit=crop&crop=face', // Asian man (Bambang)
  'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=200&h=200&fit=crop&crop=face', // Asian woman (Rina)
  'https://images.unsplash.com/photo-1615109398623-88346a601842?w=200&h=200&fit=crop&crop=face', // Asian man (Pak Suryadi)
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face', // Asian woman (Mbak Yuni)
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face', // Asian man (Joko)
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face', // Asian woman (Ibu Kartini)
];

const USER_PHOTOS = [
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=100&h=100&fit=crop&crop=face', // Asian woman
  'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=100&h=100&fit=crop&crop=face', // Asian man
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face', // Asian man
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', // Asian woman
];

const MOCK_PROVIDERS: Provider[] = [
  {
    id: '1', name: 'Pak Agus Prasetyo', photo: PROVIDER_PHOTOS[0],
    serviceType: 'AC Service & Repair', serviceCategory: SERVICE_CATEGORIES[3],
    rating: 4.9, reviewCount: 328, distance: '1.2 km',
    priceRange: 'Rp 150.000 - 350.000', pricePerHour: 150000,
    isVerified: true, isTopProvider: true, isNew: false,
    bio: 'Teknisi AC berpengalaman 12 tahun. Spesialis semua merek AC split, cassette, dan standing. Bergaransi.',
    location: 'Kebayoran Baru, Jakarta Selatan',
    servicesOffered: ['Cuci AC', 'Isi Freon', 'Pasang AC Baru', 'Perbaikan Kompresor', 'Service Rutin'],
    availability: [
      { day: 'Sen', slots: ['08:00', '10:00', '13:00', '15:00'] },
      { day: 'Sel', slots: ['08:00', '10:00', '13:00'] },
      { day: 'Rab', slots: ['08:00', '10:00', '13:00', '15:00'] },
      { day: 'Kam', slots: ['10:00', '13:00', '15:00'] },
      { day: 'Jum', slots: ['08:00', '10:00'] },
      { day: 'Sab', slots: ['08:00', '10:00', '13:00'] },
      { day: 'Min', slots: [] },
    ],
    reviews: [
      { id: 'r1', userName: 'Dewi Anggraini', userPhoto: USER_PHOTOS[1], rating: 5, comment: 'Pak Agus sangat profesional! AC saya langsung dingin lagi setelah di-service.', date: '2 hari lalu' },
      { id: 'r2', userName: 'Reza Firmansyah', userPhoto: USER_PHOTOS[2], rating: 5, comment: 'Datang tepat waktu, kerja rapi, harga sesuai.', date: '1 minggu lalu' },
      { id: 'r3', userName: 'Siti Nurhaliza', userPhoto: USER_PHOTOS[0], rating: 4, comment: 'Bagus servicenya, cuma agak lama nunggu antrian.', date: '2 minggu lalu' },
    ],
    joinedDate: 'Januari 2020', completedJobs: 1247,
  },
  {
    id: '2', name: 'Ibu Ratna Sari', photo: PROVIDER_PHOTOS[1],
    serviceType: 'Home Cleaning', serviceCategory: SERVICE_CATEGORIES[0],
    rating: 4.8, reviewCount: 512, distance: '0.8 km',
    priceRange: 'Rp 100.000 - 250.000', pricePerHour: 100000,
    isVerified: true, isTopProvider: true, isNew: false,
    bio: 'Jasa bersih rumah profesional. Tim terlatih, peralatan lengkap, hasil dijamin bersih.',
    location: 'Pondok Indah, Jakarta Selatan',
    servicesOffered: ['Regular Cleaning', 'Deep Cleaning', 'Post-Renovation', 'Disinfeksi', 'Laundry'],
    availability: [
      { day: 'Sen', slots: ['07:00', '09:00', '11:00', '14:00'] },
      { day: 'Sel', slots: ['07:00', '09:00', '11:00', '14:00'] },
      { day: 'Rab', slots: ['07:00', '09:00', '11:00'] },
      { day: 'Kam', slots: ['07:00', '09:00', '11:00', '14:00'] },
      { day: 'Jum', slots: ['07:00', '09:00'] },
      { day: 'Sab', slots: ['07:00', '09:00', '11:00', '14:00'] },
      { day: 'Min', slots: ['09:00', '11:00'] },
    ],
    reviews: [
      { id: 'r4', userName: 'Andi Wijaya', userPhoto: USER_PHOTOS[3], rating: 5, comment: 'Rumah jadi kinclong! Bu Ratna dan timnya sangat teliti.', date: '3 hari lalu' },
      { id: 'r5', userName: 'Maya Putri', userPhoto: USER_PHOTOS[0], rating: 5, comment: 'Deep cleaning terbaik! Bagian yang biasa terlewat pun dibersihkan.', date: '5 hari lalu' },
    ],
    joinedDate: 'Maret 2019', completedJobs: 2103,
  },
  {
    id: '3', name: 'Bambang Hermawan', photo: PROVIDER_PHOTOS[2],
    serviceType: 'Plumber', serviceCategory: SERVICE_CATEGORIES[1],
    rating: 4.7, reviewCount: 189, distance: '2.1 km',
    priceRange: 'Rp 120.000 - 500.000', pricePerHour: 120000,
    isVerified: true, isTopProvider: false, isNew: false,
    bio: 'Tukang ledeng berpengalaman 8 tahun. Perbaikan pipa, keran, toilet, water heater.',
    location: 'Cilandak, Jakarta Selatan',
    servicesOffered: ['Perbaikan Pipa', 'Pasang Keran', 'Toilet Repair', 'Water Heater', 'Pompa Air'],
    availability: [
      { day: 'Sen', slots: ['08:00', '10:00', '14:00', '16:00'] },
      { day: 'Sel', slots: ['08:00', '10:00', '14:00'] },
      { day: 'Rab', slots: ['08:00', '10:00', '14:00', '16:00'] },
      { day: 'Kam', slots: ['08:00', '14:00', '16:00'] },
      { day: 'Jum', slots: ['08:00', '10:00'] },
      { day: 'Sab', slots: ['08:00', '10:00', '14:00'] },
      { day: 'Min', slots: [] },
    ],
    reviews: [
      { id: 'r6', userName: 'Hendra Kusuma', userPhoto: USER_PHOTOS[2], rating: 5, comment: 'Pipa yang bocor langsung ditangani dengan cepat. Harga fair.', date: '1 hari lalu' },
    ],
    joinedDate: 'Juni 2021', completedJobs: 634,
  },
  {
    id: '4', name: 'Rina Wulandari', photo: PROVIDER_PHOTOS[3],
    serviceType: 'Haircut & Styling', serviceCategory: SERVICE_CATEGORIES[5],
    rating: 4.9, reviewCount: 445, distance: '1.5 km',
    priceRange: 'Rp 80.000 - 300.000', pricePerHour: 80000,
    isVerified: true, isTopProvider: true, isNew: false,
    bio: 'Hair stylist profesional, bisa datang ke rumah. Spesialis potong rambut, coloring, dan treatment.',
    location: 'Kemang, Jakarta Selatan',
    servicesOffered: ['Potong Rambut', 'Coloring', 'Keratin Treatment', 'Hair Spa', 'Blow Dry'],
    availability: [
      { day: 'Sen', slots: ['09:00', '11:00', '14:00', '16:00'] },
      { day: 'Sel', slots: ['09:00', '11:00', '14:00', '16:00'] },
      { day: 'Rab', slots: ['09:00', '11:00', '14:00'] },
      { day: 'Kam', slots: ['09:00', '11:00', '14:00', '16:00'] },
      { day: 'Jum', slots: [] },
      { day: 'Sab', slots: ['09:00', '11:00', '14:00', '16:00'] },
      { day: 'Min', slots: ['10:00', '13:00'] },
    ],
    reviews: [
      { id: 'r7', userName: 'Lisa Permata', userPhoto: USER_PHOTOS[1], rating: 5, comment: 'Mbak Rina potong rambutnya bagus banget! Sesuai request.', date: '4 hari lalu' },
      { id: 'r8', userName: 'Dian Prasetyo', userPhoto: USER_PHOTOS[3], rating: 5, comment: 'Coloring hasilnya amazing, tahan lama. Worth every penny!', date: '1 minggu lalu' },
    ],
    joinedDate: 'Februari 2020', completedJobs: 1890,
  },
  {
    id: '5', name: 'Pak Suryadi', photo: PROVIDER_PHOTOS[4],
    serviceType: 'Electrician', serviceCategory: SERVICE_CATEGORIES[2],
    rating: 4.6, reviewCount: 156, distance: '3.0 km',
    priceRange: 'Rp 100.000 - 400.000', pricePerHour: 100000,
    isVerified: true, isTopProvider: false, isNew: false,
    bio: 'Ahli listrik rumah dan gedung. Instalasi, perbaikan, dan konsultasi kelistrikan.',
    location: 'Tebet, Jakarta Selatan',
    servicesOffered: ['Instalasi Listrik', 'Perbaikan', 'Pasang Lampu', 'Panel Listrik', 'Grounding'],
    availability: [
      { day: 'Sen', slots: ['08:00', '10:00', '13:00'] },
      { day: 'Sel', slots: ['08:00', '10:00', '13:00', '15:00'] },
      { day: 'Rab', slots: ['08:00', '10:00'] },
      { day: 'Kam', slots: ['08:00', '10:00', '13:00', '15:00'] },
      { day: 'Jum', slots: ['08:00', '10:00'] },
      { day: 'Sab', slots: ['08:00', '10:00', '13:00'] },
      { day: 'Min', slots: [] },
    ],
    reviews: [
      { id: 'r9', userName: 'Fajar Hidayat', userPhoto: USER_PHOTOS[2], rating: 5, comment: 'Pak Suryadi orangnya ramah dan professional.', date: '6 hari lalu' },
    ],
    joinedDate: 'Agustus 2021', completedJobs: 489,
  },
  {
    id: '6', name: 'Mbak Yuni', photo: PROVIDER_PHOTOS[5],
    serviceType: 'Laundry Service', serviceCategory: SERVICE_CATEGORIES[6],
    rating: 4.8, reviewCount: 278, distance: '0.5 km',
    priceRange: 'Rp 7.000/kg', pricePerHour: 50000,
    isVerified: true, isTopProvider: false, isNew: false,
    bio: 'Layanan laundry premium. Cuci, setrika, dry cleaning. Antar jemput gratis area Jaksel.',
    location: 'Gandaria, Jakarta Selatan',
    servicesOffered: ['Cuci Reguler', 'Dry Cleaning', 'Setrika', 'Express 1 Hari', 'Cuci Sepatu'],
    availability: [
      { day: 'Sen', slots: ['07:00', '09:00', '14:00'] },
      { day: 'Sel', slots: ['07:00', '09:00', '14:00'] },
      { day: 'Rab', slots: ['07:00', '09:00', '14:00'] },
      { day: 'Kam', slots: ['07:00', '09:00', '14:00'] },
      { day: 'Jum', slots: ['07:00', '09:00'] },
      { day: 'Sab', slots: ['07:00', '09:00', '14:00'] },
      { day: 'Min', slots: [] },
    ],
    reviews: [
      { id: 'r10', userName: 'Ayu Lestari', userPhoto: USER_PHOTOS[0], rating: 5, comment: 'Baju bersih, wangi, dan setrikaannya rapi banget.', date: '2 hari lalu' },
    ],
    joinedDate: 'April 2022', completedJobs: 892,
  },
  {
    id: '7', name: 'Joko Handyman', photo: PROVIDER_PHOTOS[6],
    serviceType: 'Handyman', serviceCategory: SERVICE_CATEGORIES[4],
    rating: 4.5, reviewCount: 98, distance: '2.8 km',
    priceRange: 'Rp 100.000 - 300.000', pricePerHour: 100000,
    isVerified: false, isTopProvider: false, isNew: true,
    bio: 'Tukang serba bisa — ganti engsel, pasang rak, cat tembok, perbaikan furniture.',
    location: 'Pancoran, Jakarta Selatan',
    servicesOffered: ['Perbaikan Furniture', 'Cat Tembok', 'Pasang Rak', 'Ganti Engsel', 'Sealant'],
    availability: [
      { day: 'Sen', slots: ['09:00', '11:00', '14:00'] },
      { day: 'Sel', slots: ['09:00', '11:00', '14:00'] },
      { day: 'Rab', slots: ['09:00', '11:00'] },
      { day: 'Kam', slots: ['09:00', '11:00', '14:00'] },
      { day: 'Jum', slots: ['09:00'] },
      { day: 'Sab', slots: ['09:00', '11:00', '14:00'] },
      { day: 'Min', slots: [] },
    ],
    reviews: [
      { id: 'r11', userName: 'Tono Wijaya', userPhoto: USER_PHOTOS[3], rating: 4, comment: 'Kerja bagus, overall puas!', date: '3 hari lalu' },
    ],
    joinedDate: 'Desember 2025', completedJobs: 47,
  },
  {
    id: '8', name: 'Ibu Kartini', photo: PROVIDER_PHOTOS[7],
    serviceType: 'Massage & Spa', serviceCategory: SERVICE_CATEGORIES[7],
    rating: 4.9, reviewCount: 367, distance: '1.8 km',
    priceRange: 'Rp 200.000 - 500.000', pricePerHour: 200000,
    isVerified: true, isTopProvider: true, isNew: false,
    bio: 'Terapis pijat profesional bersertifikat. Pijat tradisional, refleksi, dan body spa.',
    location: 'Fatmawati, Jakarta Selatan',
    servicesOffered: ['Pijat Tradisional', 'Refleksi', 'Body Scrub', 'Aromatherapy', 'Prenatal Massage'],
    availability: [
      { day: 'Sen', slots: ['09:00', '11:00', '14:00', '17:00'] },
      { day: 'Sel', slots: ['09:00', '11:00', '14:00', '17:00'] },
      { day: 'Rab', slots: ['09:00', '14:00', '17:00'] },
      { day: 'Kam', slots: ['09:00', '11:00', '14:00', '17:00'] },
      { day: 'Jum', slots: ['09:00', '11:00'] },
      { day: 'Sab', slots: ['09:00', '11:00', '14:00', '17:00'] },
      { day: 'Min', slots: ['10:00', '14:00'] },
    ],
    reviews: [
      { id: 'r12', userName: 'Nurul Aini', userPhoto: USER_PHOTOS[1], rating: 5, comment: 'Pijatnya enak banget, badan langsung segar.', date: '1 hari lalu' },
      { id: 'r13', userName: 'Budi Santoso', userPhoto: USER_PHOTOS[2], rating: 5, comment: 'Sangat profesional dan ramah. Highly recommended!', date: '4 hari lalu' },
    ],
    joinedDate: 'Mei 2019', completedJobs: 1556,
  },
];

const MOCK_PROMOS: Promo[] = [
  { id: 'p1', title: 'Diskon 30% Cleaning', description: 'Untuk pengguna baru! Nikmati diskon 30% untuk jasa home cleaning pertama kamu.', discount: '30%', code: 'BERSIH30', validUntil: '31 Mar 2026', bgColor: '#111111' },
  { id: 'p2', title: 'Gratis Isi Freon AC', description: 'Service AC + gratis isi freon R32. Minimal booking 2 unit AC.', discount: 'FREE', code: 'ACDINGIN', validUntil: '15 Mar 2026', bgColor: '#1E2A32' },
  { id: 'p3', title: 'Cashback Rp 50.000', description: 'Bayar pakai GoPay atau OVO, dapatkan cashback hingga Rp 50.000.', discount: 'Rp 50K', code: 'GOPAY50K', validUntil: '20 Mar 2026', bgColor: '#374151' },
];

const MOCK_CHATS: ChatConversation[] = [
  { id: 'c1', providerName: 'Pak Agus Prasetyo', providerPhoto: PROVIDER_PHOTOS[0], lastMessage: 'Baik pak, saya akan tiba sekitar 15 menit lagi', timestamp: '10:32', unreadCount: 2 },
  { id: 'c2', providerName: 'Ibu Ratna Sari', providerPhoto: PROVIDER_PHOTOS[1], lastMessage: 'Terima kasih pak, sudah selesai semua ya.', timestamp: 'Kemarin', unreadCount: 0 },
  { id: 'c3', providerName: 'Rina Wulandari', providerPhoto: PROVIDER_PHOTOS[3], lastMessage: 'Untuk coloring, saya sarankan warna ash brown ya kak', timestamp: 'Kemarin', unreadCount: 0 },
];

const MOCK_BOOKINGS: Booking[] = [
  { id: 'b1', provider: MOCK_PROVIDERS[0], service: 'Cuci AC + Isi Freon', date: 'Minggu, 9 Mar 2026', time: '10:00', address: 'Jl. Wijaya 2 No. 15, Kebayoran Baru, Jakarta Selatan', notes: 'AC kamar tidur utama, merek Daikin 1 PK', status: 'provider_on_way', totalPrice: 250000, platformFee: 10000, paymentMethod: 'GoPay' },
  { id: 'b2', provider: MOCK_PROVIDERS[1], service: 'Deep Cleaning - 3 Kamar', date: 'Senin, 10 Mar 2026', time: '09:00', address: 'Jl. Wijaya 2 No. 15, Kebayoran Baru, Jakarta Selatan', notes: 'Tolong bawa vacuum cleaner sendiri ya', status: 'confirmed', totalPrice: 350000, platformFee: 15000, paymentMethod: 'OVO' },
  { id: 'b3', provider: MOCK_PROVIDERS[3], service: 'Potong Rambut + Blow Dry', date: 'Sabtu, 1 Mar 2026', time: '14:00', address: 'Jl. Wijaya 2 No. 15, Kebayoran Baru, Jakarta Selatan', notes: '', status: 'completed', totalPrice: 150000, platformFee: 5000, paymentMethod: 'Dana' },
];

const MOCK_MITRA_ORDERS: MitraOrder[] = [
  { id: 'mo1', userName: 'Budi Santoso', userPhoto: USER_PHOTOS[2], service: 'Cuci AC 1 Unit', location: 'Jl. Kemang Raya No. 8', date: 'Hari ini', time: '14:00', price: 150000, status: 'new' },
  { id: 'mo2', userName: 'Dewi Lestari', userPhoto: USER_PHOTOS[1], service: 'Service AC + Isi Freon', location: 'Jl. Cipete 3 No. 22', date: 'Hari ini', time: '16:00', price: 250000, status: 'new' },
  { id: 'mo3', userName: 'Andi Prasetya', userPhoto: USER_PHOTOS[3], service: 'Perbaikan Kompresor', location: 'Jl. Wolter Monginsidi No. 5', date: 'Hari ini', time: '10:00', price: 350000, status: 'ongoing' },
  { id: 'mo4', userName: 'Maya Sari', userPhoto: USER_PHOTOS[0], service: 'Cuci AC 2 Unit', location: 'Jl. Gandaria Tengah No. 11', date: 'Kemarin', time: '09:00', price: 280000, status: 'completed' },
];

const MOCK_MITRA_EARNINGS: MitraEarnings = { today: 650000, thisWeek: 3200000, thisMonth: 12500000, totalJobs: 1247, completionRate: 98.5 };

const MOCK_USER: User = { id: 'u1', name: 'Budi Santoso', email: 'budi@email.com', phone: '+62 812-3456-7890', photo: USER_PHOTOS[2], location: 'Jakarta Selatan', savedProviders: ['1', '2', '4'], vouchers: MOCK_PROMOS };

// ─── API Functions ────────────────────────────────────────
export async function getProviders(categoryId?: string): Promise<Provider[]> {
  await delay(800);
  if (categoryId) return MOCK_PROVIDERS.filter(p => p.serviceCategory.id === categoryId);
  return MOCK_PROVIDERS;
}
export async function getProviderById(id: string): Promise<Provider | undefined> { await delay(500); return MOCK_PROVIDERS.find(p => p.id === id); }
export async function getTopProviders(): Promise<Provider[]> { await delay(600); return MOCK_PROVIDERS.filter(p => p.isTopProvider); }
export async function getNearbyProviders(): Promise<Provider[]> { await delay(700); return [...MOCK_PROVIDERS].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance)).slice(0, 5); }
export async function getCategories(): Promise<ServiceCategory[]> { await delay(300); return SERVICE_CATEGORIES; }
export async function getPromos(): Promise<Promo[]> { await delay(400); return MOCK_PROMOS; }
export async function getChats(): Promise<ChatConversation[]> { await delay(500); return MOCK_CHATS; }
export async function getBookings(): Promise<Booking[]> { await delay(600); return MOCK_BOOKINGS; }
export async function getActiveBooking(): Promise<Booking | undefined> { await delay(500); return MOCK_BOOKINGS.find(b => b.status !== 'completed' && b.status !== 'cancelled'); }
export async function getCurrentUser(): Promise<User> { await delay(300); return MOCK_USER; }
export async function getMitraOrders(): Promise<MitraOrder[]> { await delay(600); return MOCK_MITRA_ORDERS; }
export async function getMitraEarnings(): Promise<MitraEarnings> { await delay(400); return MOCK_MITRA_EARNINGS; }
export async function searchProviders(query: string): Promise<Provider[]> {
  await delay(500);
  const q = query.toLowerCase();
  return MOCK_PROVIDERS.filter(p => p.name.toLowerCase().includes(q) || p.serviceType.toLowerCase().includes(q) || p.servicesOffered.some(s => s.toLowerCase().includes(q)));
}
export function formatCurrency(amount: number): string { return `Rp ${amount.toLocaleString('id-ID')}`; }
export function formatRating(rating: number): string { return rating.toFixed(1); }
