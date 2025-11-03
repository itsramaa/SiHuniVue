<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Building2,
  Users,
  CreditCard,
  Clock,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Zap,
  Shield,
  BarChart3,
  Bell,
  Receipt,
  AlertCircle,
  Sparkles,
  Timer,
  DollarSign,
  Activity,
} from 'lucide-vue-next'
import DarkModeToggle from '@/components/DarkModeToggle.vue'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags with Structured Data (Organization & WebSite Schema)
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SiHuni',
  description: 'Sistem Informasi Hunian - Property Management System',
  url: 'https://sihuni.com',
  logo: 'https://sihuni.com/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Support',
    email: 'support@sihuni.com',
  },
  sameAs: [
    // Add social media links if available
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'SiHuni',
  url: 'https://sihuni.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://sihuni.com/search?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
}

useSEO({
  title: 'SiHuni - Sistem Informasi Hunian',
  description: 'Sistem otomasi operasional dan keuangan berbasis web dan mobile yang dirancang khusus untuk pengelola properti hunian kecil-menengah (kos, kontrakan, apartemen kecil)',
  keywords: ['property management', 'tenant management', 'property rental', 'sistem hunian', 'manajemen properti', 'kos management', 'apartemen management'],
  url: '/',
  structuredData: organizationSchema, // Organization schema for homepage
})

const router = useRouter()
const mobileMenuOpen = ref(false)

const features = [
  {
    icon: Building2,
    title: 'Manajemen Properti',
    description: 'Kelola multiple properti, kamar, dan penyewa dalam satu dashboard terpadu',
  },
  {
    icon: Users,
    title: 'Manajemen Tenant',
    description: 'Otomatiskan lifecycle penyewa dari onboarding hingga check-out dengan kontrak digital',
  },
  {
    icon: CreditCard,
    title: 'Otomasi Pembayaran',
    description: 'Sistem penagihan otomatis, rekonsiliasi bank statement, dan reminder multi-channel',
  },
  {
    icon: Receipt,
    title: 'Utility Billing',
    description: 'Hitung tagihan listrik/air otomatis dengan deteksi anomali konsumsi',
  },
  {
    icon: BarChart3,
    title: 'Laporan Keuangan',
    description: 'Laporan real-time dengan visualisasi grafis untuk tracking profitabilitas',
  },
  {
    icon: Bell,
    title: 'Notifikasi Smart',
    description: 'Reminder otomatis pembayaran, kontrak renewal, dan maintenance ticket',
  },
]

const benefits = [
  {
    icon: Timer,
    title: 'Hemat Waktu 60%',
    description: 'Waktu administrasi bulanan turun dari 20 jam menjadi 8 jam',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    icon: CheckCircle2,
    title: 'Akurasi 90%',
    description: 'Kesalahan pencatatan manual berkurang drastis dengan otomasi',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    icon: DollarSign,
    title: 'Pembayaran Tepat Waktu 80%',
    description: 'Kepastian pembayaran meningkat dengan sistem pengingat otomatis',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    icon: Activity,
    title: 'Respons Cepat 50%',
    description: 'Waktu respons keluhan penyewa lebih cepat dengan sistem tiket otomatis',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
]

const steps = [
  {
    number: '01',
    title: 'Daftar & Setup Properti',
    description: 'Buat akun dan tambahkan properti pertama Anda dalam hitungan menit',
  },
  {
    number: '02',
    title: 'Tambahkan Tenant & Kontrak',
    description: 'Input data penyewa dan generate kontrak digital otomatis',
  },
  {
    number: '03',
    title: 'Otomasi Berjalan',
    description: 'Sistem mulai mengirim reminder, generate invoice, dan tracking pembayaran otomatis',
  },
]

const testimonials = [
  {
    name: 'Budi Santoso',
    role: 'Pemilik Kos • Jakarta',
    initials: 'BS',
    text: 'SiHuni benar-benar mengubah cara saya mengelola kos. Waktu yang biasa habis untuk administrasi sekarang bisa dipakai fokus ke pengembangan properti. Otomasi pembayaran membuat cash flow lebih lancar.',
  },
  {
    name: 'Sari Dewi',
    role: 'Pemilik Kontrakan • Bandung',
    initials: 'SD',
    text: 'Sebagai pemilik yang mengelola 3 unit kontrakan, SiHuni sangat membantu. Reminder otomatis membuat saya tidak perlu lagi telpon satu-satu untuk tagihan. Laporan keuangan real-time juga sangat membantu decision making.',
  },
  {
    name: 'Ahmad Rizki',
    role: 'Pengelola Apartemen • Surabaya',
    initials: 'AR',
    text: 'Fitur utility billing otomatis sangat membantu. Sistem bisa detect kalau ada konsumsi listrik tidak normal, langsung alert ke saya. Response time untuk maintenance juga jadi lebih cepat dengan sistem tiket.',
  },
  {
    name: 'Maya Putri',
    role: 'Investor Properti • Yogyakarta',
    initials: 'MP',
    text: 'Saya punya properti di beberapa kota. Dengan SiHuni, saya bisa monitor semua properti dari satu dashboard. ROI tracking per properti jadi jelas, memudahkan saya untuk scaling bisnis.',
  },
]

const faqs = [
  {
    question: 'Apa saja fitur utama SiHuni?',
    answer: 'SiHuni menyediakan manajemen properti lengkap, mulai dari tenant management, otomasi pembayaran, utility billing, financial reporting, hingga maintenance ticket system dengan notifikasi smart multi-channel.',
  },
  {
    question: 'Bagaimana cara kerja otomasi pembayaran?',
    answer: 'Sistem secara otomatis generate invoice setiap bulan, mengirim reminder pembayaran H-3, H-1, dan H+0 via WhatsApp/Email/SMS. Pembayaran via payment gateway langsung ter-rekonsiliasi dan update status real-time.',
  },
  {
    question: 'Apakah data saya aman?',
    answer: 'Sangat aman. SiHuni menggunakan enkripsi SSL, database terpisah per tenant, backup otomatis harian, dan compliance dengan standar keamanan data. Kami tidak pernah membagikan data ke pihak ketiga.',
  },
  {
    question: 'Bisakah digunakan untuk multiple properti?',
    answer: 'Ya, SiHuni didesain untuk mengelola multiple properti dalam satu akun. Anda bisa melihat dashboard terpisah per properti atau agregat untuk melihat performa seluruh portfolio.',
  },
  {
    question: 'Bagaimana cara menghitung utility billing otomatis?',
    answer: 'Tenant input meteran listrik/air via mobile app, sistem otomatis hitung konsumsi dan generate tagihan berdasarkan tarif yang Anda set. Sistem juga bisa detect anomali konsumsi dan alert jika ada yang tidak normal.',
  },
  {
    question: 'Berapa biaya berlangganan SiHuni?',
    answer: 'Kami menyediakan paket mulai dari gratis untuk 1 properti dengan fitur dasar, hingga paket enterprise untuk unlimited properti dengan fitur lengkap. Silakan hubungi kami untuk detail pricing.',
  },
]

const stats = [
  { value: '60%', label: 'Penghematan Waktu', icon: Timer },
  { value: '90%', label: 'Penurunan Kesalahan', icon: CheckCircle2 },
  { value: '80%', label: 'Kepastian Pembayaran', icon: DollarSign },
  { value: '50%', label: 'Peningkatan Respons', icon: Activity },
]

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Cocok untuk pemula yang baru mulai',
    price: 'Gratis',
    period: '',
    popular: false,
    features: [
      '1 Properti',
      'Hingga 10 Tenant',
      '20 Ruangan',
      'Manajemen Dasar',
      'Notifikasi Email',
      'Laporan Bulanan',
      'Support Email',
    ],
    ctaText: 'Mulai Gratis',
    ctaVariant: 'outline' as const,
  },
  {
    name: 'Professional',
    description: 'Untuk pengelola properti yang serius',
    price: 'Rp 149.000',
    period: '/bulan',
    popular: true,
    features: [
      'Hingga 5 Properti',
      'Hingga 100 Tenant',
      'Unlimited Ruangan',
      'Semua Fitur Starter',
      'Notifikasi Multi-Channel',
      'Laporan Real-time',
      'Payment Gateway Integration',
      'Utility Billing Otomatis',
      'Support Priority',
    ],
    ctaText: 'Mulai Sekarang',
    ctaVariant: 'default' as const,
  },
  {
    name: 'Enterprise',
    description: 'Untuk investor dengan multiple properti',
    price: 'Rp 499.000',
    period: '/bulan',
    popular: false,
    features: [
      'Unlimited Properti',
      'Unlimited Tenant',
      'Unlimited Ruangan',
      'Semua Fitur Professional',
      'Analytics & Forecasting',
      'Custom Reporting',
      'API Access',
      'White-label Option',
      'Dedicated Support',
      'Custom Integration',
    ],
    ctaText: 'Hubungi Sales',
    ctaVariant: 'outline' as const,
  },
]
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Navigation -->
    <nav class="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="flex items-center space-x-2">
            <Building2 class="h-8 w-8 text-primary" />
            <span class="text-xl font-bold">SiHuni</span>
          </div>
          
          <!-- Desktop Menu -->
          <div class="hidden md:flex items-center space-x-4">
            <a href="#features" class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Fitur</a>
            <a href="#benefits" class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Manfaat</a>
            <a href="#pricing" class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Harga</a>
            <a href="#testimonials" class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Testimoni</a>
            <Button variant="ghost" @click="router.push('/faq')" class="text-sm">FAQ</Button>
            <Button variant="ghost" @click="router.push('/contact')" class="text-sm">Kontak</Button>
            <DarkModeToggle />
            <Button variant="ghost" @click="router.push('/auth/login')">Masuk</Button>
            <Button @click="router.push('/auth/register')">Mulai Gratis</Button>
          </div>

          <!-- Mobile Menu Button -->
          <Button
            variant="ghost"
            size="icon"
            class="md:hidden"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <Menu v-if="!mobileMenuOpen" class="h-6 w-6" />
            <X v-else class="h-6 w-6" />
          </Button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="mobileMenuOpen"
        class="md:hidden border-t bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60"
      >
        <div class="container mx-auto px-4 py-4 space-y-3">
          <a
            href="#features"
            class="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
            @click="mobileMenuOpen = false"
          >
            Fitur
          </a>
          <a
            href="#benefits"
            class="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
            @click="mobileMenuOpen = false"
          >
            Manfaat
          </a>
          <a
            href="#pricing"
            class="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
            @click="mobileMenuOpen = false"
          >
            Harga
          </a>
          <a
            href="#testimonials"
            class="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
            @click="mobileMenuOpen = false"
          >
            Testimoni
          </a>
          <Button variant="ghost" class="w-full justify-start" @click="router.push('/faq'); mobileMenuOpen = false">
            FAQ
          </Button>
          <Button variant="ghost" class="w-full justify-start" @click="router.push('/contact'); mobileMenuOpen = false">
            Kontak
          </Button>
          <div class="flex items-center justify-between pt-2 border-t">
            <span class="text-sm text-muted-foreground">Tema</span>
            <DarkModeToggle />
          </div>
          <div class="flex gap-2 pt-2">
            <Button variant="outline" class="flex-1" @click="router.push('/auth/login'); mobileMenuOpen = false">
              Masuk
            </Button>
            <Button class="flex-1" @click="router.push('/auth/register'); mobileMenuOpen = false">
              Mulai Gratis
            </Button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative overflow-hidden py-20 sm:py-32">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <Badge variant="outline" class="mb-6">
            <Sparkles class="mr-2 h-3 w-3" />
            Otomasi Operasional & Keuangan
          </Badge>
          <h1 class="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
            Pakai SiHuni,<br />
            <span class="text-primary">Operasional Lancar,</span><br />
            Hidup Tenang
          </h1>
          <p class="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Sistem otomasi operasional dan keuangan berbasis web dan mobile yang dirancang khusus untuk pengelola properti hunian kecil-menengah (kos, kontrakan, apartemen kecil).
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" class="text-lg px-8" @click="router.push('/auth/register')">
              Mulai Sekarang
              <ArrowRight class="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" class="text-lg px-8" @click="router.push('/auth/login')">
              Masuk ke Dashboard
            </Button>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <Card v-for="stat in stats" :key="stat.label" class="text-center">
            <CardContent class="pt-6">
              <component :is="stat.icon" class="h-8 w-8 mx-auto mb-2 text-primary" />
              <div class="text-2xl font-bold">{{ stat.value }}</div>
              <p class="text-sm text-muted-foreground mt-1">{{ stat.label }}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Problem Section -->
    <section class="py-20 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">Mengapa Manajemen Properti Berbeda?</h2>
          <p class="text-lg text-muted-foreground">Operasional manual punya risiko tinggi dan konsekuensi nyata</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card class="border-red-200">
            <CardHeader>
              <AlertCircle class="h-10 w-10 text-red-600 mb-4" />
              <CardTitle>Tunggakan Pembayaran</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">Pengingat manual sering terlewat, tagihan tertunda, cash flow terganggu</p>
            </CardContent>
          </Card>

          <Card class="border-orange-200">
            <CardHeader>
              <AlertCircle class="h-10 w-10 text-orange-600 mb-4" />
              <CardTitle>Kesalahan Pencatatan</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">Input manual rawan error, rekonsiliasi pembayaran memakan waktu lama</p>
            </CardContent>
          </Card>

          <Card class="border-yellow-200">
            <CardHeader>
              <AlertCircle class="h-10 w-10 text-yellow-600 mb-4" />
              <CardTitle>Visibilitas Keuangan Terbatas</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">Sulit track profitabilitas real-time, keputusan finansial kurang data-driven</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Solution Section -->
    <section id="features" class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">Solusi SiHuni</h2>
          <p class="text-lg text-muted-foreground">Bukan sekadar aplikasi biasa - otomasi end-to-end untuk operasional properti</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card v-for="feature in features" :key="feature.title" class="hover:shadow-lg transition-shadow">
            <CardHeader>
              <component :is="feature.icon" class="h-10 w-10 text-primary mb-4" />
              <CardTitle>{{ feature.title }}</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">{{ feature.description }}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Benefits Section -->
    <section id="benefits" class="py-20 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">Nilai Bisnis Utama</h2>
          <p class="text-lg text-muted-foreground">Hasil nyata yang dirasakan pengguna SiHuni</p>
        </div>

        <div class="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card v-for="benefit in benefits" :key="benefit.title" class="relative overflow-hidden">
            <div :class="`absolute top-0 right-0 w-32 h-32 ${benefit.bgColor} rounded-full -mr-16 -mt-16 opacity-20`"></div>
            <CardHeader>
              <div class="flex items-center space-x-4">
                <div :class="`p-3 rounded-lg ${benefit.bgColor}`">
                  <component :is="benefit.icon" :class="`h-6 w-6 ${benefit.color}`" />
                </div>
                <div>
                  <CardTitle>{{ benefit.title }}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">{{ benefit.description }}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">Bagaimana SiHuni Bekerja untuk Anda</h2>
          <p class="text-lg text-muted-foreground">Proses sederhana dengan teknologi canggih di baliknya</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div v-for="step in steps" :key="step.number" class="relative">
            <div class="text-6xl font-bold text-muted-foreground/20 mb-4">{{ step.number }}</div>
            <h3 class="text-xl font-semibold mb-2">{{ step.title }}</h3>
            <p class="text-muted-foreground">{{ step.description }}</p>
            <div v-if="step.number !== '03'" class="hidden md:block absolute top-0 right-0 -mr-12">
              <ArrowRight class="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section id="testimonials" class="py-20 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">Apa Kata Pengguna SiHuni?</h2>
          <p class="text-lg text-muted-foreground">Pengguna telah merasakan manfaat SiHuni dalam mengelola properti mereka</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card v-for="testimonial in testimonials" :key="testimonial.name" class="flex flex-col">
            <CardHeader>
              <div class="flex items-center space-x-4 mb-4">
                <div class="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span class="font-semibold text-primary">{{ testimonial.initials }}</span>
                </div>
                <div>
                  <CardTitle class="text-base">{{ testimonial.name }}</CardTitle>
                  <CardDescription class="text-xs">{{ testimonial.role }}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent class="flex-1">
              <p class="text-sm text-muted-foreground italic">"{{ testimonial.text }}"</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
          <div>
            <div class="text-4xl font-bold text-primary mb-2">10,000+</div>
            <p class="text-muted-foreground">Pengguna Aktif</p>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary mb-2">50,000+</div>
            <p class="text-muted-foreground">Properti Dikelola</p>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary mb-2">99.9%</div>
            <p class="text-muted-foreground">Uptime</p>
          </div>
          <div>
            <div class="text-4xl font-bold text-primary mb-2">4.9/5</div>
            <p class="text-muted-foreground">Rating Pengguna</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section id="pricing" class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">Harga & Paket</h2>
          <p class="text-lg text-muted-foreground">Pilih paket yang sesuai dengan kebutuhan Anda</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card
            v-for="plan in pricingPlans"
            :key="plan.name"
            :class="[
              'relative flex flex-col',
              plan.popular ? 'border-primary border-2 shadow-lg scale-105' : ''
            ]"
          >
            <CardHeader class="text-center pb-8">
              <div v-if="plan.popular" class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Badge class="bg-primary text-primary-foreground px-3 py-1">
                  Paling Populer
                </Badge>
              </div>
              <CardTitle class="text-2xl mb-2">{{ plan.name }}</CardTitle>
              <CardDescription class="text-base">{{ plan.description }}</CardDescription>
              <div class="mt-6">
                <div class="flex items-baseline justify-center">
                  <span class="text-4xl font-bold">{{ plan.price }}</span>
                  <span v-if="plan.period" class="text-muted-foreground ml-2">{{ plan.period }}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent class="flex-1 space-y-4">
              <ul class="space-y-3">
                <li v-for="feature in plan.features" :key="feature" class="flex items-start">
                  <CheckCircle2 class="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0" />
                  <span class="text-sm text-muted-foreground">{{ feature }}</span>
                </li>
              </ul>
            </CardContent>
            <CardContent class="pt-6">
              <Button
                :variant="plan.ctaVariant"
                :class="[
                  'w-full',
                  plan.popular ? 'bg-primary hover:bg-primary/90' : ''
                ]"
                size="lg"
                @click="router.push('/auth/register')"
              >
                {{ plan.ctaText }}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div class="mt-12 text-center">
          <p class="text-sm text-muted-foreground mb-4">
            Semua paket termasuk free trial 14 hari tanpa kartu kredit
          </p>
          <p class="text-sm text-muted-foreground">
            Butuh paket khusus? <a href="#" class="text-primary hover:underline cursor-pointer" @click.prevent="router.push('/about')">Hubungi kami</a>
          </p>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="py-20 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold mb-4">Pertanyaan Umum</h2>
            <p class="text-lg text-muted-foreground">Temukan jawaban untuk pertanyaan umum tentang SiHuni</p>
          </div>

          <div class="space-y-4">
            <Card v-for="faq in faqs" :key="faq.question">
              <CardHeader>
                <CardTitle class="text-lg">{{ faq.question }}</CardTitle>
              </CardHeader>
              <CardContent>
                <p class="text-muted-foreground">{{ faq.answer }}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card class="max-w-4xl mx-auto bg-primary text-primary-foreground">
          <CardHeader class="text-center">
            <CardTitle class="text-3xl mb-4">Siap untuk operasional lancar tanpa ribet?</CardTitle>
            <CardDescription class="text-primary-foreground/80 text-lg">
              Bergabung dengan ribuan pengguna yang sudah merasakan kemudahan dengan SiHuni. Mulai gratis hari ini!
            </CardDescription>
          </CardHeader>
          <CardContent class="text-center space-y-4">
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" class="text-lg" @click="router.push('/auth/register')">
                Mulai Gratis Sekarang
              </Button>
              <Button size="lg" variant="outline" class="text-lg border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10" @click="router.push('/auth/login')">
                Coba Demo
              </Button>
            </div>
            <div class="flex items-center justify-center gap-6 text-sm text-primary-foreground/80 pt-4">
              <div class="flex items-center gap-2">
                <Zap class="h-4 w-4" />
                Mudah digunakan
              </div>
              <div class="flex items-center gap-2">
                <Shield class="h-4 w-4" />
                Data aman terjamin
              </div>
              <div class="flex items-center gap-2">
                <Clock class="h-4 w-4" />
                Setup dalam 2 menit
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t py-12 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-8">
          <div>
            <div class="flex items-center space-x-2 mb-4">
              <Building2 class="h-6 w-6 text-primary" />
              <span class="font-bold">SiHuni</span>
            </div>
            <p class="text-sm text-muted-foreground">
              Sistem otomasi operasional dan keuangan untuk pengelola properti hunian kecil-menengah.
            </p>
          </div>

          <div>
            <h4 class="font-semibold mb-4">Halaman</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="text-muted-foreground hover:text-foreground cursor-pointer" @click="router.push('/about')">Tentang</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground cursor-pointer" @click="router.push('/faq')">FAQ</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground cursor-pointer" @click="router.push('/contact')">Kontak</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground cursor-pointer" @click="router.push('/privacy')">Privasi</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground cursor-pointer" @click="router.push('/terms')">Syarat</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-semibold mb-4">Fitur</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="text-muted-foreground hover:text-foreground">Manajemen Properti</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground">Otomasi Pembayaran</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground">Utility Billing</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground">Laporan Keuangan</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-semibold mb-4">Teknologi</h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="text-muted-foreground hover:text-foreground">Cloud-Based</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground">Real-time Sync</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground">Multi-Channel Notifications</a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground">Secure Storage</a></li>
            </ul>
          </div>
        </div>

        <div class="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-between items-center">
          <p class="text-sm text-muted-foreground">
            © 2025 SiHuni. All rights reserved.
          </p>
          <div class="flex items-center gap-2 text-sm text-muted-foreground mt-4 sm:mt-0">
            <span>🇮🇩</span>
            <span>Made in Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Smooth scroll behavior */
html {
  scroll-behavior: smooth;
}
</style>

