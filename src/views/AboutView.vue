<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Building2,
  ArrowLeft,
  Zap,
  Shield,
  Clock,
  CheckCircle2,
  BarChart3,
  Bell,
  Cloud,
  Lock,
  TrendingUp,
} from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Tentang Kami',
  description: 'Pelajari lebih lanjut tentang SiHuni - Sistem Informasi Hunian yang membantu Anda mengelola properti dengan mudah dan efisien.',
  keywords: ['tentang sihuni', 'about sihuni', 'company info', 'property management software'],
  url: '/about',
})

const router = useRouter()

const architecture = [
  {
    title: 'Core Monolith Layer',
    description: 'Backend Go untuk performa tinggi dan efisiensi resource',
    features: [
      'Property Management Module',
      'Tenant Management Module',
      'Payment Module',
      'Utility Billing Module',
      'Financial Reporting Module',
    ],
    icon: Building2,
  },
  {
    title: 'Shared Microservices',
    description: 'Services yang memerlukan skalabilitas independen',
    features: [
      'Notification Service (Node.js)',
      'Payment Gateway Service (Go)',
      'Authentication Service (Go)',
      'Analytics Service (Python)',
      'Document Generation Service (Java)',
    ],
    icon: Cloud,
  },
  {
    title: 'Client Layer',
    description: 'Multi-platform untuk akses fleksibel',
    features: [
      'Web Application (Vue.js)',
      'Mobile Application (React Native)',
      'Progressive Web App (PWA)',
    ],
    icon: Zap,
  },
]

const automation = [
  {
    title: 'Otomasi Pembayaran',
    description: 'Ketika penyewa melakukan pembayaran via payment gateway, sistem otomatis validasi, update status, kirim receipt, dan update dashboard real-time.',
    icon: TrendingUp,
  },
  {
    title: 'Utility Billing Otomatis',
    description: 'Setiap tanggal 1, sistem generate tagihan berdasarkan meteran, create invoice, dan kirim reminder bertingkat dengan eskalasi tone message.',
    icon: BarChart3,
  },
  {
    title: 'Kontrak Renewal',
    description: 'Saat kontrak akan expired dalam 30 hari, sistem trigger reminder ke penyewa dan pemilik, dengan follow-up otomatis jika tidak ada respon.',
    icon: Bell,
  },
  {
    title: 'Maintenance Ticket',
    description: 'Penyewa submit ticket via QR code dengan geolocation dan photo, sistem auto-assign berdasarkan kategori, tracking hingga resolved, dan survey otomatis.',
    icon: CheckCircle2,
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
          <Button variant="ghost" @click="router.push('/')">
            <ArrowLeft class="mr-2 h-4 w-4" />
            Kembali
          </Button>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl">
          <Badge variant="outline" class="mb-6">Tentang SiHuni</Badge>
          <h1 class="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
            Sistem Otomasi Operasional & Keuangan untuk Properti Hunian
          </h1>
          <p class="text-lg text-muted-foreground mb-8">
            SiHuni adalah sistem otomasi operasional dan keuangan berbasis web dan mobile yang dirancang khusus untuk pengelola properti hunian kecil-menengah (kos, kontrakan, apartemen kecil).
          </p>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="py-20 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl">
          <h2 class="text-3xl font-bold mb-8">Misi Kami</h2>
          <Card class="mb-8">
            <CardHeader>
              <CardTitle>Mengatasi Tantangan Operasional Properti</CardTitle>
            </CardHeader>
            <CardContent class="space-y-4">
              <p class="text-muted-foreground">
                Pemilik properti hunian kecil-menengah menghabiskan terlalu banyak waktu untuk tugas administratif berulang (pencatatan penyewa, penagihan manual, rekonsiliasi pembayaran, perhitungan utilitas), yang mengakibatkan:
              </p>
              <ul class="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Keterlambatan pembayaran</li>
                <li>Kesalahan pencatatan</li>
                <li>Sulitnya melacak profitabilitas properti secara akurat</li>
              </ul>
              <p class="text-muted-foreground">
                SiHuni mengotomasi seluruh proses operasional ini dalam satu platform terpadu.
              </p>
            </CardContent>
          </Card>

          <h3 class="text-2xl font-bold mb-6">Nilai Bisnis Utama</h3>
          <div class="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div class="flex items-center space-x-2">
                  <Clock class="h-5 w-5 text-primary" />
                  <CardTitle class="text-lg">Hemat Waktu 60%</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p class="text-muted-foreground">Mengurangi waktu administrasi bulanan hingga 60% (dari rata-rata 20 jam menjadi 8 jam per bulan)</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-5 w-5 text-primary" />
                  <CardTitle class="text-lg">Akurasi 90%</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p class="text-muted-foreground">Menurunkan kesalahan pencatatan manual sebesar 90% melalui otomasi input dan validasi data</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div class="flex items-center space-x-2">
                  <TrendingUp class="h-5 w-5 text-primary" />
                  <CardTitle class="text-lg">Kepastian Pembayaran 80%</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p class="text-muted-foreground">Meningkatkan kepastian pembayaran tepat waktu hingga 80% dengan sistem pengingat otomatis multi-channel</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div class="flex items-center space-x-2">
                  <BarChart3 class="h-5 w-5 text-primary" />
                  <CardTitle class="text-lg">Respons Cepat 50%</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p class="text-muted-foreground">Mempercepat waktu respons keluhan penyewa hingga 50% melalui sistem tiket otomatis</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>

    <!-- Architecture Section -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-6xl">
          <h2 class="text-3xl font-bold mb-4 text-center">Arsitektur Sistem</h2>
          <p class="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            SiHuni dibangun dengan arsitektur hybrid yang menggabungkan monolith untuk core business logic dan microservices untuk shared modules
          </p>

          <div class="grid md:grid-cols-3 gap-8">
            <Card v-for="item in architecture" :key="item.title" class="flex flex-col">
              <CardHeader>
                <component :is="item.icon" class="h-10 w-10 text-primary mb-4" />
                <CardTitle>{{ item.title }}</CardTitle>
                <CardDescription>{{ item.description }}</CardDescription>
              </CardHeader>
              <CardContent class="flex-1">
                <ul class="space-y-2">
                  <li v-for="feature in item.features" :key="feature" class="text-sm text-muted-foreground flex items-start">
                    <CheckCircle2 class="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
                    <span>{{ feature }}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>

    <!-- Automation Section -->
    <section class="py-20 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl">
          <h2 class="text-3xl font-bold mb-4 text-center">Proses Otomasi End-to-End</h2>
          <p class="text-lg text-muted-foreground text-center mb-12">
            Sistem beroperasi dengan minimal human intervention di mana setiap event bisnis men-trigger cascade automation
          </p>

          <div class="space-y-6">
            <Card v-for="item in automation" :key="item.title" class="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div class="flex items-center space-x-3">
                  <div class="p-2 rounded-lg bg-primary/10">
                    <component :is="item.icon" class="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{{ item.title }}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p class="text-muted-foreground">{{ item.description }}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>

    <!-- Technology Stack -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl">
          <h2 class="text-3xl font-bold mb-12 text-center">Teknologi & Infrastructure</h2>
          
          <div class="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Backend</CardTitle>
              </CardHeader>
              <CardContent class="space-y-2">
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">Go Language untuk performa tinggi</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">PostgreSQL sebagai primary database</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">Redis untuk caching layer</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">RabbitMQ untuk message queue</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Infrastructure</CardTitle>
              </CardHeader>
              <CardContent class="space-y-2">
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">Kubernetes untuk container orchestration</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">Kong API Gateway</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">AWS S3/Linode Object Storage</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">Prometheus + Grafana untuk monitoring</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security</CardTitle>
              </CardHeader>
              <CardContent class="space-y-2">
                <div class="flex items-center space-x-2">
                  <Shield class="h-4 w-4 text-primary" />
                  <span class="text-sm">SSL Encryption</span>
                </div>
                <div class="flex items-center space-x-2">
                  <Lock class="h-4 w-4 text-primary" />
                  <span class="text-sm">JWT Token Authentication</span>
                </div>
                <div class="flex items-center space-x-2">
                  <Shield class="h-4 w-4 text-primary" />
                  <span class="text-sm">MFA Support</span>
                </div>
                <div class="flex items-center space-x-2">
                  <Lock class="h-4 w-4 text-primary" />
                  <span class="text-sm">Database per tenant isolation</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Client Applications</CardTitle>
              </CardHeader>
              <CardContent class="space-y-2">
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">Web Application (Vue.js)</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">Mobile Application (React Native)</span>
                </div>
                <div class="flex items-center space-x-2">
                  <CheckCircle2 class="h-4 w-4 text-primary" />
                  <span class="text-sm">Progressive Web App (PWA)</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card class="max-w-4xl mx-auto">
          <CardHeader class="text-center">
            <CardTitle class="text-3xl mb-4">Siap Mengotomasi Operasional Properti Anda?</CardTitle>
            <CardDescription class="text-lg">
              Bergabung dengan ribuan pengguna yang sudah merasakan kemudahan dengan SiHuni
            </CardDescription>
          </CardHeader>
          <CardContent class="text-center">
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" class="text-lg" @click="router.push('/auth/register')">
                Mulai Gratis Sekarang
              </Button>
              <Button size="lg" variant="outline" class="text-lg" @click="router.push('/auth/login')">
                Masuk ke Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t py-12 bg-background">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <div class="flex items-center justify-center space-x-2 mb-4">
            <Building2 class="h-6 w-6 text-primary" />
            <span class="font-bold">SiHuni</span>
          </div>
          <p class="text-sm text-muted-foreground mb-4">
            © 2025 SiHuni. All rights reserved.
          </p>
          <div class="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>🇮🇩</span>
            <span>Made in Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

