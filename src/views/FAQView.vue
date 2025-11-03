<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import DarkModeToggle from '@/components/DarkModeToggle.vue'
import {
  Building2,
  ArrowLeft,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
} from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

const router = useRouter()

const faqCategories = [
  {
    id: 'getting-started',
    title: 'Mulai Menggunakan',
    icon: CheckCircle2,
  },
  {
    id: 'subscription',
    title: 'Subscription & Billing',
    icon: Building2,
  },
  {
    id: 'features',
    title: 'Fitur & Fungsi',
    icon: HelpCircle,
  },
  {
    id: 'troubleshooting',
    title: 'Pemecahan Masalah',
    icon: MessageCircle,
  },
]

const faqs = {
  'getting-started': [
    {
      question: 'Bagaimana cara mulai menggunakan SiHuni?',
      answer: 'Anda bisa mendaftar secara gratis dengan klik tombol "Mulai Gratis" di halaman utama. Setelah pendaftaran, Anda akan mendapatkan trial 14 hari untuk mencoba semua fitur Professional Plan.',
    },
    {
      question: 'Apakah ada batasan pada akun trial?',
      answer: 'Selama periode trial, Anda memiliki akses penuh ke semua fitur Professional Plan tanpa batasan apapun. Setelah trial berakhir, Anda perlu berlangganan untuk melanjutkan.',
    },
    {
      question: 'Berapa lama waktu yang dibutuhkan untuk setup?',
      answer: 'Setup awal sangat cepat! Anda bisa mulai menginput data properti dan tenant dalam beberapa menit. Sistem akan memandu Anda melalui proses setup step-by-step.',
    },
  ],
  'subscription': [
    {
      question: 'Apa saja pilihan paket yang tersedia?',
      answer: 'Kami menawarkan 3 paket: Starter (Rp 99.000/bulan) untuk properti kecil, Professional (Rp 249.000/bulan) untuk properti menengah, dan Enterprise (Rp 499.000/bulan) untuk properti besar dengan fitur unlimited.',
    },
    {
      question: 'Bagaimana cara upgrade atau downgrade paket?',
      answer: 'Anda bisa upgrade atau downgrade paket kapan saja dari halaman Billing Settings. Perubahan akan berlaku di periode billing berikutnya.',
    },
    {
      question: 'Apa metode pembayaran yang diterima?',
      answer: 'Kami menerima kartu kredit/debit (Visa, Mastercard), transfer bank, dan e-wallet (OVO, GoPay, DANA). Semua transaksi aman dan terenkripsi.',
    },
    {
      question: 'Apakah bisa membatalkan subscription kapan saja?',
      answer: 'Ya, Anda bisa membatalkan subscription kapan saja tanpa biaya tambahan. Akses akan tetap aktif hingga akhir periode billing yang sudah dibayar.',
    },
  ],
  'features': [
    {
      question: 'Apakah SiHuni bisa digunakan untuk multiple properti?',
      answer: 'Ya! SiHuni dirancang untuk mengelola multiple properti dalam satu dashboard. Setiap properti bisa memiliki banyak kamar dan tenant masing-masing.',
    },
    {
      question: 'Bagaimana sistem pembayaran otomatis bekerja?',
      answer: 'Sistem akan otomatis membuat invoice setiap bulan berdasarkan kontrak. Tenant akan menerima reminder via email, SMS, dan WhatsApp. Pembayaran bisa dilakukan melalui payment gateway terintegrasi.',
    },
    {
      question: 'Apakah ada fitur utility billing?',
      answer: 'Ya, SiHuni memiliki fitur utility billing yang bisa menghitung tagihan listrik dan air secara otomatis berdasarkan meteran atau flat rate. Sistem juga bisa mendeteksi anomali konsumsi.',
    },
    {
      question: 'Bagaimana cara export laporan keuangan?',
      answer: 'Anda bisa export laporan keuangan dalam format PDF atau Excel langsung dari dashboard. Laporan bisa difilter berdasarkan periode, properti, atau kategori transaksi.',
    },
  ],
  'troubleshooting': [
    {
      question: 'Lupa password, bagaimana cara reset?',
      answer: 'Klik "Lupa Password" di halaman login dan masukkan email Anda. Kami akan mengirimkan link reset password ke email Anda.',
    },
    {
      question: 'Mengapa invoice tidak terkirim ke tenant?',
      answer: 'Pastikan email tenant sudah benar di sistem. Periksa juga folder spam. Jika masalah tetap ada, hubungi support kami untuk bantuan lebih lanjut.',
    },
    {
      question: 'Bagaimana cara sinkronisasi data dengan aplikasi mobile?',
      answer: 'Data otomatis tersinkronisasi secara real-time antara web dan mobile app. Pastikan Anda menggunakan akun yang sama dan memiliki koneksi internet aktif.',
    },
  ],
}

// SEO Meta Tags with Structured Data (FAQPage Schema)
// Create structured data after faqs is defined
const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: Object.values(faqs).flat().map((faq: any) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

useSEO({
  title: 'FAQ - Pertanyaan yang Sering Diajukan',
  description: 'Temukan jawaban untuk pertanyaan yang sering diajukan tentang SiHuni, sistem manajemen properti untuk pengelola kos, kontrakan, dan apartemen.',
  keywords: ['FAQ sihuni', 'pertanyaan sihuni', 'bantuan sihuni', 'help sihuni', 'property management FAQ'],
  url: '/faq',
  structuredData: faqStructuredData,
})

const activeCategory = ref('getting-started')
const openFaqs = ref<Set<number>>(new Set())

const toggleFaq = (index: number) => {
  if (openFaqs.value.has(index)) {
    openFaqs.value.delete(index)
  } else {
    openFaqs.value.add(index)
  }
}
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
          
          <div class="hidden md:flex items-center space-x-4">
            <Button variant="ghost" @click="router.push('/')">Beranda</Button>
            <Button variant="ghost" @click="router.push('/about')">Tentang</Button>
            <DarkModeToggle />
            <Button variant="ghost" @click="router.push('/auth/login')">Masuk</Button>
            <Button @click="router.push('/auth/register')">Mulai Gratis</Button>
          </div>
        </div>
      </div>
    </nav>

    <!-- FAQ Content -->
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-12">
          <Badge variant="outline" class="mb-4">
            <HelpCircle class="mr-2 h-3 w-3" />
            Frequently Asked Questions
          </Badge>
          <h1 class="text-4xl font-bold tracking-tight mb-4">
            Pertanyaan yang Sering Diajukan
          </h1>
          <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
            Temukan jawaban untuk pertanyaan umum tentang SiHuni. Jika Anda tidak menemukan jawaban yang dicari, hubungi tim support kami.
          </p>
        </div>

        <!-- Category Tabs -->
        <div class="flex flex-wrap gap-2 mb-8 justify-center">
          <Button
            v-for="category in faqCategories"
            :key="category.id"
            :variant="activeCategory === category.id ? 'default' : 'outline'"
            @click="activeCategory = category.id"
            class="flex items-center gap-2"
          >
            <component :is="category.icon" class="h-4 w-4" />
            {{ category.title }}
          </Button>
        </div>

        <!-- FAQ List -->
        <div class="space-y-4">
          <Card
            v-for="(faq, index) in faqs[activeCategory as keyof typeof faqs]"
            :key="index"
            class="cursor-pointer transition-all hover:shadow-md"
            @click="toggleFaq(index)"
          >
            <CardHeader class="pb-3">
              <div class="flex items-start justify-between">
                <CardTitle class="text-base font-medium pr-4">
                  {{ faq.question }}
                </CardTitle>
              <ChevronDown
                :class="[
                  'h-5 w-5 text-muted-foreground transition-transform',
                  openFaqs.has(index) ? 'rotate-180' : '',
                ]"
              />
              </div>
            </CardHeader>
            <CardContent
              v-if="openFaqs.has(index)"
              class="pt-0 pb-4 fade-in"
            >
              <p class="text-muted-foreground leading-relaxed">
                {{ faq.answer }}
              </p>
            </CardContent>
          </Card>
        </div>

        <!-- Contact Support -->
        <Card class="mt-12 bg-primary/5 border-primary/20">
          <CardContent class="pt-6">
            <div class="text-center space-y-4">
              <HelpCircle class="h-12 w-12 mx-auto text-primary" />
              <div>
                <h3 class="text-xl font-semibold mb-2">Masih Punya Pertanyaan?</h3>
                <p class="text-muted-foreground mb-6">
                  Tim support kami siap membantu Anda. Hubungi kami melalui berbagai channel berikut.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" @click="router.push('/contact')">
                    <Mail class="mr-2 h-4 w-4" />
                    Email Support
                  </Button>
                  <Button variant="outline" @click="router.push('/contact')">
                    <Phone class="mr-2 h-4 w-4" />
                    Telepon
                  </Button>
                  <Button @click="router.push('/contact')">
                    <MessageCircle class="mr-2 h-4 w-4" />
                    Live Chat
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Back Button -->
        <div class="mt-8 text-center">
          <Button variant="ghost" @click="router.push('/')">
            <ArrowLeft class="mr-2 h-4 w-4" />
            Kembali ke Beranda
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

