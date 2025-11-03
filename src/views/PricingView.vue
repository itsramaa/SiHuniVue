<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import DarkModeToggle from '@/components/DarkModeToggle.vue'
import {
  Building2,
  Check,
  ArrowRight,
  CreditCard,
  Shield,
  Zap,
  Users,
  BarChart3,
  Mail,
  Phone,
  MessageCircle,
} from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Paket & Harga - SiHuni',
  description: 'Pilih paket yang sesuai untuk mengelola properti Anda. Mulai dari Starter hingga Enterprise dengan fitur lengkap.',
  keywords: ['harga sihuni', 'paket sihuni', 'pricing', 'subscription', 'property management pricing'],
  url: '/pricing',
})

const router = useRouter()

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 99000,
    period: 'bulan',
    description: 'Cocok untuk pengelola properti kecil',
    features: [
      'Hingga 5 properti',
      'Hingga 50 kamar',
      'Manajemen tenant',
      'Invoice & pembayaran',
      'Laporan dasar',
      'Email support',
    ],
    popular: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 249000,
    period: 'bulan',
    description: 'Solusi lengkap untuk properti menengah',
    features: [
      'Hingga 20 properti',
      'Hingga 200 kamar',
      'Manajemen tenant lengkap',
      'Invoice & pembayaran otomatis',
      'Laporan keuangan lengkap',
      'Analytics & insights',
      'SMS & WhatsApp notifikasi',
      'Priority support',
    ],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 499000,
    period: 'bulan',
    description: 'Solusi enterprise dengan fitur unlimited',
    features: [
      'Unlimited properti',
      'Unlimited kamar',
      'Multi-user management',
      'Role & permissions',
      'Custom integrations',
      'API access',
      'Advanced analytics',
      'Dedicated support',
      'Custom training',
    ],
    popular: false,
  },
]

const handleSelectPlan = (planId: string) => {
  router.push(`/auth/register?plan=${planId}`)
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Navigation -->
    <nav class="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between">
          <div class="flex items-center space-x-2 cursor-pointer" @click="router.push('/')">
            <Building2 class="h-8 w-8 text-primary" />
            <span class="text-xl font-bold">SiHuni</span>
          </div>
          
          <div class="hidden md:flex items-center space-x-4">
            <Button variant="ghost" @click="router.push('/')">Beranda</Button>
            <Button variant="ghost" @click="router.push('/about')">Tentang</Button>
            <Button variant="ghost" @click="router.push('/faq')">FAQ</Button>
            <DarkModeToggle />
            <Button variant="ghost" @click="router.push('/auth/login')">Masuk</Button>
            <Button @click="router.push('/auth/register')">Mulai Gratis</Button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Pricing Content -->
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <!-- Header -->
      <div class="text-center mb-16">
        <Badge variant="outline" class="mb-4">
          <CreditCard class="mr-2 h-3 w-3" />
          Paket & Harga
        </Badge>
        <h1 class="text-4xl font-bold tracking-tight mb-4">
          Pilih Paket yang Tepat untuk Anda
        </h1>
        <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
          Mulai gratis dengan trial 14 hari. Semua paket memiliki fitur lengkap selama periode trial.
        </p>
      </div>

      <!-- Pricing Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <Card
          v-for="plan in plans"
          :key="plan.id"
          :class="[
            'relative',
            plan.popular ? 'border-primary shadow-lg scale-105' : '',
          ]"
        >
          <CardHeader>
            <div v-if="plan.popular" class="absolute top-4 right-4">
              <Badge class="bg-primary">Paling Populer</Badge>
            </div>
            <CardTitle class="text-2xl">{{ plan.name }}</CardTitle>
            <CardDescription>{{ plan.description }}</CardDescription>
            <div class="mt-4">
              <span class="text-4xl font-bold">
                {{ formatCurrency(plan.price) }}
              </span>
              <span class="text-muted-foreground">/{{ plan.period }}</span>
            </div>
          </CardHeader>
          <CardContent class="space-y-4">
            <ul class="space-y-3">
              <li
                v-for="(feature, index) in plan.features"
                :key="index"
                class="flex items-start gap-2"
              >
                <Check class="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                <span class="text-sm">{{ feature }}</span>
              </li>
            </ul>
            <Separator />
            <Button
              :variant="plan.popular ? 'default' : 'outline'"
              class="w-full"
              @click="handleSelectPlan(plan.id)"
            >
              Pilih Paket
              <ArrowRight class="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <!-- Features Comparison -->
      <Card class="mb-16">
        <CardHeader>
          <CardTitle>Perbandingan Fitur</CardTitle>
          <CardDescription>
            Bandingkan fitur dari setiap paket
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="border-b">
                  <th class="text-left p-4">Fitur</th>
                  <th class="text-center p-4">Starter</th>
                  <th class="text-center p-4">Professional</th>
                  <th class="text-center p-4">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr class="border-b">
                  <td class="p-4 font-medium">Jumlah Properti</td>
                  <td class="text-center p-4">Hingga 5</td>
                  <td class="text-center p-4">Hingga 20</td>
                  <td class="text-center p-4">Unlimited</td>
                </tr>
                <tr class="border-b">
                  <td class="p-4 font-medium">Jumlah Kamar</td>
                  <td class="text-center p-4">Hingga 50</td>
                  <td class="text-center p-4">Hingga 200</td>
                  <td class="text-center p-4">Unlimited</td>
                </tr>
                <tr class="border-b">
                  <td class="p-4 font-medium">Multi-User</td>
                  <td class="text-center p-4">-</td>
                  <td class="text-center p-4">-</td>
                  <td class="text-center p-4">
                    <Check class="h-5 w-5 text-green-600 mx-auto" />
                  </td>
                </tr>
                <tr class="border-b">
                  <td class="p-4 font-medium">API Access</td>
                  <td class="text-center p-4">-</td>
                  <td class="text-center p-4">-</td>
                  <td class="text-center p-4">
                    <Check class="h-5 w-5 text-green-600 mx-auto" />
                  </td>
                </tr>
                <tr class="border-b">
                  <td class="p-4 font-medium">Support</td>
                  <td class="text-center p-4">Email</td>
                  <td class="text-center p-4">Priority</td>
                  <td class="text-center p-4">Dedicated</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <!-- FAQ Section -->
      <Card>
        <CardHeader>
          <CardTitle>Pertanyaan yang Sering Diajukan</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div>
            <h3 class="font-semibold mb-2">Apakah ada trial gratis?</h3>
            <p class="text-sm text-muted-foreground">
              Ya! Semua paket memiliki trial 14 hari gratis dengan akses ke semua fitur Professional Plan.
            </p>
          </div>
          <Separator />
          <div>
            <h3 class="font-semibold mb-2">Bisakah saya upgrade atau downgrade paket?</h3>
            <p class="text-sm text-muted-foreground">
              Ya, Anda bisa upgrade atau downgrade paket kapan saja dari halaman Billing Settings.
            </p>
          </div>
          <Separator />
          <div>
            <h3 class="font-semibold mb-2">Metode pembayaran apa yang diterima?</h3>
            <p class="text-sm text-muted-foreground">
              Kami menerima kartu kredit/debit (Visa, Mastercard), transfer bank, dan e-wallet (OVO, GoPay, DANA).
            </p>
          </div>
          <Separator />
          <div>
            <h3 class="font-semibold mb-2">Bisakah saya membatalkan kapan saja?</h3>
            <p class="text-sm text-muted-foreground">
              Ya, Anda bisa membatalkan subscription kapan saja tanpa biaya tambahan.
            </p>
          </div>
        </CardContent>
      </Card>

      <!-- CTA Section -->
      <div class="text-center mt-16">
        <h2 class="text-2xl font-bold mb-4">Siap Memulai?</h2>
        <p class="text-muted-foreground mb-6">
          Daftar sekarang dan dapatkan trial 14 hari gratis!
        </p>
        <Button size="lg" @click="router.push('/auth/register')">
          Mulai Trial Gratis
          <ArrowRight class="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  </div>
</template>

