<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, ArrowLeft, FileText } from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Syarat & Ketentuan',
  description: 'Syarat dan ketentuan penggunaan layanan SiHuni - Sistem Informasi Hunian.',
  keywords: ['terms of service', 'syarat ketentuan', 'terms sihuni', 'user agreement'],
  url: '/terms',
  noindex: true, // Terms pages biasanya tidak perlu di-index
})

const router = useRouter()

const sections = [
  {
    title: 'Penggunaan Layanan',
    content: 'Dengan menggunakan SiHuni, Anda menyetujui untuk menggunakan layanan sesuai dengan tujuan yang dimaksudkan dan tidak menyalahgunakan platform. Anda bertanggung jawab untuk menjaga kerahasiaan akun dan informasi login Anda.',
  },
  {
    title: 'Akun Pengguna',
    content: 'Anda bertanggung jawab untuk menjaga keamanan akun Anda dan segera memberitahu kami jika terjadi penggunaan tidak sah. Kami berhak menangguhkan atau menutup akun yang melanggar ketentuan ini.',
  },
  {
    title: 'Layanan dan Fitur',
    content: 'SiHuni menyediakan layanan "sebagaimana adanya" dan kami berusaha untuk menjaga ketersediaan layanan setinggi mungkin. Kami berhak mengubah, menghentikan, atau menambah fitur layanan dengan pemberitahuan sebelumnya.',
  },
  {
    title: 'Pembayaran',
    content: 'Pembayaran untuk layanan berlangganan dilakukan sesuai dengan paket yang dipilih. Pembayaran tidak dapat dikembalikan kecuali dalam kondisi tertentu yang dijelaskan dalam kebijakan refund kami.',
  },
  {
    title: 'Konten dan Data',
    content: 'Anda memiliki hak penuh atas data yang Anda input ke dalam SiHuni. Anda bertanggung jawab untuk memastikan bahwa konten yang diunggah tidak melanggar hak pihak ketiga dan sesuai dengan hukum yang berlaku.',
  },
  {
    title: 'Batasan Tanggung Jawab',
    content: 'SiHuni tidak bertanggung jawab atas kerugian yang timbul dari penggunaan atau ketidakmampuan menggunakan layanan, termasuk namun tidak terbatas pada kehilangan data, kehilangan keuntungan, atau kerugian tidak langsung lainnya.',
  },
  {
    title: 'Perubahan Syarat',
    content: 'Kami berhak mengubah syarat dan ketentuan ini kapan saja dengan pemberitahuan sebelumnya. Penggunaan berkelanjutan setelah perubahan berarti Anda menyetujui syarat yang telah diperbarui.',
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
              <FileText class="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 class="text-4xl font-bold mb-2">Syarat & Ketentuan</h1>
              <p class="text-muted-foreground">Terakhir diperbarui: Januari 2025</p>
            </div>
          </div>

          <Card class="mb-8">
            <CardHeader>
              <CardTitle>Persetujuan Penggunaan</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground">
                Dengan mengakses dan menggunakan SiHuni, Anda menyetujui untuk terikat oleh syarat dan ketentuan berikut. Jika Anda tidak setuju dengan bagian mana pun dari ketentuan ini, Anda tidak boleh menggunakan layanan SiHuni.
              </p>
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
              <CardTitle>Pertanyaan</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-muted-foreground mb-4">
                Jika Anda memiliki pertanyaan tentang syarat dan ketentuan ini, silakan hubungi kami:
              </p>
              <div class="space-y-2 text-sm">
                <p><strong>Email:</strong> support@sihuni.com</p>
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

