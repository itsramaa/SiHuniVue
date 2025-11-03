<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Home, ArrowLeft, AlertCircle } from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: '404 - Halaman Tidak Ditemukan',
  description: 'Halaman yang Anda cari tidak ditemukan.',
  url: '/404',
  noindex: true,
})

const router = useRouter()

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.go(-1)
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-background p-4">
    <Card class="w-full max-w-md">
      <CardHeader class="text-center">
        <div class="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
          <AlertCircle class="h-10 w-10 text-muted-foreground" />
        </div>
        <CardTitle class="text-4xl font-bold">404</CardTitle>
        <CardDescription class="text-lg">
          Halaman tidak ditemukan
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <p class="text-center text-muted-foreground">
          Maaf, halaman yang Anda cari tidak ditemukan. Halaman mungkin telah dipindahkan atau dihapus.
        </p>
        <div class="flex flex-col gap-2">
          <Button @click="goHome" class="w-full">
            <Home class="mr-2 h-4 w-4" />
            Kembali ke Beranda
          </Button>
          <Button variant="outline" @click="goBack" class="w-full">
            <ArrowLeft class="mr-2 h-4 w-4" />
            Kembali ke Halaman Sebelumnya
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

