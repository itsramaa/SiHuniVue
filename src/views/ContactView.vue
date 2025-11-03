<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import DarkModeToggle from '@/components/DarkModeToggle.vue'
import {
  Building2,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'
import { useForm } from '@/composables/useForm'
import { useSEO } from '@/composables/useSEO'
import * as z from 'zod'

// SEO Meta Tags
useSEO({
  title: 'Kontak Kami',
  description: 'Hubungi tim SiHuni untuk pertanyaan, dukungan, atau informasi lebih lanjut tentang sistem manajemen properti kami.',
  keywords: ['kontak sihuni', 'contact sihuni', 'support sihuni', 'customer service'],
  url: '/contact',
})

const router = useRouter()

const contactSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  subject: z.string().min(5, 'Subject minimal 5 karakter'),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
})

const form = useForm(
  contactSchema,
  async (values) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    toast({
      title: 'Pesan Terkirim',
      description: 'Terima kasih! Tim kami akan menghubungi Anda segera.',
    })
    
    return true
  },
  undefined,
  {
    successMessage: 'Pesan berhasil dikirim',
  }
)

const contactMethods = [
  {
    icon: Mail,
    title: 'Email',
    description: 'Kirim email ke support kami',
    value: 'support@sihuni.com',
    action: 'Kirim Email',
  },
  {
    icon: Phone,
    title: 'Telepon',
    description: 'Hubungi tim support',
    value: '+62 812 3456 7890',
    action: 'Panggil',
  },
  {
    icon: MessageCircle,
    title: 'Live Chat',
    description: 'Chat langsung dengan support',
    value: 'Tersedia 24/7',
    action: 'Mulai Chat',
  },
]

const officeInfo = {
  address: 'Jl. Sudirman No. 123, Jakarta Selatan, DKI Jakarta 12190',
  hours: 'Senin - Jumat: 09:00 - 18:00 WIB',
  timezone: 'WIB (GMT+7)',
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
            <Button variant="ghost" @click="router.push('/faq')">FAQ</Button>
            <DarkModeToggle />
            <Button variant="ghost" @click="router.push('/auth/login')">Masuk</Button>
            <Button @click="router.push('/auth/register')">Mulai Gratis</Button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Contact Content -->
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="max-w-6xl mx-auto">
        <!-- Header -->
        <div class="text-center mb-12">
          <Badge variant="outline" class="mb-4">
            <MessageCircle class="mr-2 h-3 w-3" />
            Hubungi Kami
          </Badge>
          <h1 class="text-4xl font-bold tracking-tight mb-4">
            Kami Siap Membantu Anda
          </h1>
          <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
            Punya pertanyaan atau butuh bantuan? Tim support kami siap membantu Anda kapan saja.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Contact Methods -->
          <div class="lg:col-span-1 space-y-4">
            <Card v-for="method in contactMethods" :key="method.title">
              <CardHeader>
                <div class="flex items-center space-x-2 mb-2">
                  <component :is="method.icon" class="h-5 w-5 text-primary" />
                  <CardTitle class="text-lg">{{ method.title }}</CardTitle>
                </div>
                <CardDescription>{{ method.description }}</CardDescription>
              </CardHeader>
              <CardContent>
                <p class="font-medium mb-3">{{ method.value }}</p>
                <Button variant="outline" class="w-full" size="sm">
                  {{ method.action }}
                </Button>
              </CardContent>
            </Card>

            <!-- Office Info -->
            <Card>
              <CardHeader>
                <CardTitle class="text-lg flex items-center">
                  <MapPin class="mr-2 h-5 w-5 text-primary" />
                  Kantor Kami
                </CardTitle>
              </CardHeader>
              <CardContent class="space-y-3">
                <div class="flex items-start space-x-3">
                  <MapPin class="h-4 w-4 text-muted-foreground mt-0.5" />
                  <p class="text-sm text-muted-foreground">{{ officeInfo.address }}</p>
                </div>
                <div class="flex items-start space-x-3">
                  <Clock class="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <p class="text-sm font-medium">{{ officeInfo.hours }}</p>
                    <p class="text-xs text-muted-foreground">{{ officeInfo.timezone }}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <!-- Contact Form -->
          <div class="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Kirim Pesan</CardTitle>
                <CardDescription>
                  Isi formulir di bawah ini dan kami akan menghubungi Anda segera
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form @submit.prevent="form.onSubmit()" class="space-y-4">
                  <Alert v-if="form.error" variant="destructive">
                    <AlertCircle class="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{{ form.error }}</AlertDescription>
                  </Alert>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-2">
                      <Label for="name">Nama *</Label>
                      <Input
                        id="name"
                        v-model="form.values.name"
                        placeholder="Nama lengkap"
                        :disabled="form.isSubmitting"
                      />
                      <p v-if="form.errors.value?.name" class="text-sm text-destructive">
                        {{ form.errors.value.name }}
                      </p>
                    </div>

                    <div class="space-y-2">
                      <Label for="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        v-model="form.values.email"
                        placeholder="email@example.com"
                        :disabled="form.isSubmitting"
                      />
                      <p v-if="form.errors.value?.email" class="text-sm text-destructive">
                        {{ form.errors.value.email }}
                      </p>
                    </div>
                  </div>

                  <div class="space-y-2">
                    <Label for="subject">Subject *</Label>
                    <Input
                      id="subject"
                      v-model="form.values.subject"
                      placeholder="Subjek pesan"
                      :disabled="form.isSubmitting"
                    />
                    <p v-if="form.errors.value?.subject" class="text-sm text-destructive">
                      {{ form.errors.value.subject }}
                    </p>
                  </div>

                  <div class="space-y-2">
                    <Label for="message">Pesan *</Label>
                    <Textarea
                      id="message"
                      v-model="form.values.message"
                      placeholder="Tulis pesan Anda di sini..."
                      rows="6"
                      :disabled="form.isSubmitting"
                    />
                    <p v-if="form.errors.value?.message" class="text-sm text-destructive">
                      {{ form.errors.value.message }}
                    </p>
                  </div>

                  <Button type="submit" class="w-full" :disabled="form.isSubmitting">
                    <template v-if="form.isSubmitting">
                      <span class="animate-spin mr-2">⏳</span>
                      Mengirim...
                    </template>
                    <template v-else>
                      <Send class="mr-2 h-4 w-4" />
                      Kirim Pesan
                    </template>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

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

