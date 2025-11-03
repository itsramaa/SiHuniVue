# SiHuni - Sistem Informasi Hunian

Sistem otomasi operasional dan keuangan berbasis web dan mobile yang dirancang khusus untuk pengelola properti hunian kecil-menengah (kos, kontrakan, apartemen kecil).

## 🚀 Fitur Utama

### Manajemen Properti
- ✅ Kelola multiple properti dalam satu dashboard
- ✅ Manajemen kamar dan unit
- ✅ Status occupancy real-time

### Manajemen Tenant
- ✅ Lifecycle penyewa lengkap dari onboarding hingga check-out
- ✅ Kontrak digital dengan tanda tangan elektronik
- ✅ Profil penyewa terlengkap

### Otomasi Pembayaran
- ✅ Sistem penagihan otomatis
- ✅ Invoice generation otomatis
- ✅ Reminder multi-channel (Email, SMS, WhatsApp)
- ✅ Rekonsiliasi bank statement

### Utility Billing
- ✅ Hitung tagihan listrik/air otomatis
- ✅ Deteksi anomali konsumsi
- ✅ Billing berdasarkan meteran atau flat rate

### Laporan Keuangan
- ✅ Laporan real-time dengan visualisasi grafis
- ✅ Tracking profitabilitas
- ✅ Export PDF & Excel

### Subscription & Billing
- ✅ Multiple subscription plans (Starter, Professional, Enterprise)
- ✅ Trial 14 hari gratis
- ✅ Payment gateway integration
- ✅ Invoice management

## 🛠️ Teknologi

### Frontend
- **Vue 3** - Progressive JavaScript Framework
- **TypeScript** - Type-safe JavaScript
- **Pinia** - State Management
- **VeeValidate + Zod** - Form Validation
- **Tailwind CSS** - Utility-first CSS
- **shadcn/vue** - UI Component Library
- **Unovis** - Chart Library
- **Lucide Vue Next** - Icon Library

### Backend
- **Laravel** - PHP Framework
- **MySQL/PostgreSQL** - Database
- **Sanctum** - API Authentication

## 📦 Instalasi

### Prerequisites
- Node.js >= 18.x
- npm atau yarn
- PHP >= 8.1
- Composer
- MySQL/PostgreSQL

### Frontend Setup

```bash
cd SiHuniVue
npm install
npm run dev
```

### Backend Setup

```bash
cd SiHuniLaravel
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan serve
```

## 🏗️ Arsitektur

### Frontend Structure
```
src/
├── components/       # Reusable components
│   ├── ui/          # UI components (shadcn/vue)
│   └── ...          # Custom components
├── views/           # Page components
│   ├── auth/        # Authentication pages
│   ├── dashboard/   # Dashboard pages
│   └── ...          # Public pages
├── stores/          # Pinia stores
├── services/        # API services
├── composables/     # Vue composables
├── types/           # TypeScript types
├── router/          # Vue Router
└── lib/             # Utilities
```

### Prinsip yang Diterapkan

- **DRY (Don't Repeat Yourself)** - Composables dan komponen reusable
- **SOLID Principles** - Single Responsibility, Open/Closed, dll
- **Clean Code** - Kode yang mudah dibaca dan dipelihara
- **Type Safety** - Full TypeScript coverage

## 🎨 Design System

### Components
- Base components: `BaseForm`, `BaseDetailView`, `BaseEntityList`
- UI components: Button, Card, Dialog, Form, Table, dll
- Chart components: Donut, Bar, Line, Area charts

### Styling
- Tailwind CSS dengan custom utilities
- Dark mode support
- Responsive design (mobile-first)
- Smooth animations & transitions

## 📱 Pages

### Public Pages
- `/` - Home
- `/about` - Tentang Kami
- `/faq` - FAQ
- `/contact` - Kontak
- `/privacy` - Kebijakan Privasi
- `/terms` - Syarat & Ketentuan

### Authentication
- `/auth/login` - Login
- `/auth/register` - Register

### Dashboard
- `/dashboard` - Overview Dashboard
- `/dashboard/merchants` - Manajemen Merchant
- `/dashboard/tenants` - Manajemen Tenant
- `/dashboard/properties` - Manajemen Properti
- `/dashboard/rooms` - Manajemen Kamar
- `/dashboard/contracts` - Manajemen Kontrak
- `/dashboard/invoices` - Manajemen Invoice
- `/dashboard/payments` - Manajemen Pembayaran

### Settings
- `/dashboard/settings/account` - Pengaturan Akun
- `/dashboard/settings/billing` - Billing & Subscription
- `/dashboard/settings/notifications` - Pengaturan Notifikasi

## 🔐 Authentication

Sistem menggunakan Laravel Sanctum untuk API authentication dengan token-based authentication.

## 💳 Subscription Plans

### Starter - Rp 99.000/bulan
- Hingga 5 properti
- Hingga 50 tenant
- Fitur dasar
- Email support
- Trial 14 hari

### Professional - Rp 249.000/bulan ⭐
- Hingga 20 properti
- Hingga 200 tenant
- Semua fitur Starter
- Otomasi pembayaran
- Utility billing
- Priority support
- API access
- Trial 14 hari

### Enterprise - Rp 499.000/bulan
- Properti unlimited
- Tenant unlimited
- Semua fitur Professional
- Multi-user management
- Custom integrations
- Dedicated support
- SLA guarantee
- Training & onboarding
- Trial 14 hari

## 🚦 Status Project

✅ **Frontend**: Selesai 100%
- ✅ Semua pages implemented
- ✅ CRUD operations untuk semua entities
- ✅ Authentication flow
- ✅ Billing & subscription
- ✅ Settings pages
- ✅ Public pages (Home, About, FAQ, Contact, Privacy, Terms)
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Error handling & loading states
- ✅ Toast notifications
- ✅ Form validation

✅ **Backend**: Selesai 100%
- ✅ API endpoints untuk semua entities
- ✅ Authentication dengan Sanctum
- ✅ Database migrations
- ✅ Models, Factories, Seeders
- ✅ Request validation

## 📝 Development

### Running Development Server

```bash
# Frontend
npm run dev

# Backend
php artisan serve
```

### Building for Production

```bash
npm run build
```

### Testing

```bash
npm run test
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Copyright © 2025 SiHuni. All rights reserved.

## 🙏 Acknowledgments

- [shadcn/vue](https://www.shadcn-vue.com/) - Beautiful UI components
- [vue-bits.dev](https://vue-bits.dev/) - Vue.js components & patterns
- Laravel Community
- Vue.js Community

---

**Made with ❤️ in Indonesia 🇮🇩**
