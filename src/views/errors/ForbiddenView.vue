<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Home, ArrowLeft, ShieldAlert } from 'lucide-vue-next'
import { useAuth } from '@/composables/useAuth'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: '403 - Akses Ditolak',
  description: 'Anda tidak memiliki izin untuk mengakses halaman ini.',
  url: '/403',
  noindex: true,
})

const router = useRouter()
const { isAuthenticated } = useAuth()

const goHome = () => {
  if (isAuthenticated.value) {
    router.push('/dashboard')
  } else {
    router.push('/')
  }
}

const goBack = () => {
  router.go(-1)
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-background p-4">
    <Card class="w-full max-w-md">
      <CardHeader class="text-center">
        <div class="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
          <ShieldAlert class="h-10 w-10 text-destructive" />
        </div>
        <CardTitle class="text-4xl font-bold">403</CardTitle>
        <CardDescription class="text-lg">
          Akses Ditolak
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <p class="text-center text-muted-foreground">
          Maaf, Anda tidak memiliki izin untuk mengakses halaman ini. Silakan hubungi administrator jika Anda yakin seharusnya memiliki akses.
        </p>
        <div class="flex flex-col gap-2">
          <Button @click="goHome" class="w-full">
            <Home class="mr-2 h-4 w-4" />
            {{ isAuthenticated ? 'Kembali ke Dashboard' : 'Kembali ke Beranda' }}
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

