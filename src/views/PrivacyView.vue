<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, ArrowLeft, Shield, Lock } from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Kebijakan Privasi',
  description: 'Kebijakan privasi SiHuni menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi data pribadi Anda.',
  keywords: ['privacy policy', 'kebijakan privasi', 'data protection', 'privacy sihuni'],
  url: '/privacy',
  noindex: true, // Privacy pages biasanya tidak perlu di-index
})

const router = useRouter()

const sections = [
  {
    title: 'Pengumpulan Data',
    content: 'Kami mengumpulkan data yang diperlukan untuk menyediakan layanan SiHuni, termasuk informasi akun, data properti, data tenant, dan informasi pembayaran. Data dikumpulkan melalui input manual, integrasi dengan sistem pihak ketiga, dan penggunaan aplikasi.',
  },
  {
    title: 'Penggunaan Data',
    content: 'Data yang dikumpulkan digunakan untuk menyediakan dan meningkatkan layanan SiHuni, memproses transaksi pembayaran, mengirim notifikasi dan reminder, menghasilkan laporan keuangan, dan menjaga keamanan sistem.',
  },
  {
    title: 'Perlindungan Data',
    content: 'Kami menggunakan enkripsi SSL/TLS untuk transmisi data, implementasi database per tenant untuk isolasi data, backup otomatis harian, dan sistem keamanan multi-layer untuk melindungi data pengguna dari akses tidak sah.',
  },
  {
    title: 'Berbagi Data',
    content: 'Kami tidak menjual, menyewakan, atau membagikan data pribadi Anda ke pihak ketiga, kecuali untuk keperluan penyediaan layanan (seperti payment gateway) atau jika diwajibkan oleh hukum. Semua pihak ketiga yang bekerja sama dengan kami diwajibkan menjaga kerahasiaan data.',
  },
  {
    title: 'Hak Pengguna',
    content: 'Anda memiliki hak untuk mengakses, memperbaiki, menghapus, atau membatasi penggunaan data pribadi Anda. Anda juga dapat meminta salinan data yang kami simpan atau menarik persetujuan penggunaan data tertentu dengan menghubungi tim support kami.',
  },
  {
    title: 'Retensi Data',
    content: 'Kami menyimpan data selama diperlukan untuk menyediakan layanan atau sesuai dengan kewajiban hukum. Data akan dihapus secara otomatis setelah periode retensi yang ditentukan atau ketika akun Anda dinonaktifkan.',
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

    <!-- Content -->
    <section class="py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl">
          <div class="flex items-center space-x-4 mb-8">
            <div class="p-3 rounded-lg bg-primary/10">
              <Shield class="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 class="text-4xl font-bold mb-2">Kebijakan Privasi</h1>
              <p class="text-muted-foreground">Terakhir diperbarui: Januari 2025</p>
            </div>
          </div>

          <Card class="mb-8">
            <CardHeader>
              <CardTitle>Perlindungan Data Anda</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground mb-4">
                SiHuni berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda. Kebijakan privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, menyimpan, dan melindungi informasi Anda ketika menggunakan layanan SiHuni.
              </p>
              <div class="flex items-center space-x-2 text-sm text-muted-foreground">
                <Lock class="h-4 w-4" />
                <span>Data Anda dienkripsi dan disimpan dengan aman</span>
              </div>
            </CardContent>
          </Card>

          <div class="space-y-6">
            <Card v-for="section in sections" :key="section.title">
              <CardHeader>
                <CardTitle class="text-xl">{{ section.title }}</CardTitle>
              </CardHeader>
              <CardContent>
                <p class="text-muted-foreground">{{ section.content }}</p>
              </CardContent>
            </Card>
          </div>

          <Card class="mt-8">
            <CardHeader>
              <CardTitle>Kontak</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground mb-4">
                Jika Anda memiliki pertanyaan atau kekhawatiran tentang kebijakan privasi ini atau bagaimana kami menangani data pribadi Anda, silakan hubungi kami:
              </p>
              <div class="space-y-2 text-sm">
                <p><strong>Email:</strong> privacy@sihuni.com</p>
                <p><strong>Phone:</strong> +62 812-3456-7890</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t py-12 bg-muted/50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="flex items-center justify-center space-x-2 mb-4">
          <Building2 class="h-6 w-6 text-primary" />
          <span class="font-bold">SiHuni</span>
        </div>
        <p class="text-sm text-muted-foreground">
          © 2025 SiHuni. All rights reserved. 🇮🇩 Made in Indonesia
        </p>
      </div>
    </footer>
  </div>
</template>

