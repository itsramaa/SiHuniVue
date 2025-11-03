<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Settings,
  Globe,
  Calendar,
  DollarSign,
  Palette,
  Moon,
  Sun,
  Clock,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { useAuthStore } from '@/stores/AuthStore'
import { toast } from '@/components/ui/toast'

// SEO Meta Tags
addDashboardSEO('Pengaturan Preferensi', 'Kelola preferensi bahasa, format tanggal, mata uang, dan tema SiHuni')

const authStore = useAuthStore()

// Preferences
const language = ref('id')
const dateFormat = ref('DD/MM/YYYY')
const timeFormat = ref<'12h' | '24h'>('24h')
const currency = ref('IDR')
const timezone = ref('Asia/Jakarta')
const theme = ref<'light' | 'dark' | 'system'>('system')
const notifications = ref({
  email: true,
  push: true,
  sms: false,
})

const languages = [
  { value: 'id', label: 'Bahasa Indonesia' },
  { value: 'en', label: 'English' },
]

const dateFormats = [
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (31/12/2024)' },
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (12/31/2024)' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (2024-12-31)' },
  { value: 'DD MMMM YYYY', label: 'DD MMMM YYYY (31 Desember 2024)' },
]

const currencies = [
  { value: 'IDR', label: 'IDR - Indonesian Rupiah (Rp)' },
  { value: 'USD', label: 'USD - US Dollar ($)' },
  { value: 'EUR', label: 'EUR - Euro (€)' },
  { value: 'SGD', label: 'SGD - Singapore Dollar (S$)' },
]

const timezones = [
  { value: 'Asia/Jakarta', label: 'Asia/Jakarta (WIB)' },
  { value: 'Asia/Makassar', label: 'Asia/Makassar (WITA)' },
  { value: 'Asia/Jayapura', label: 'Asia/Jayapura (WIT)' },
  { value: 'UTC', label: 'UTC' },
]

const isSaving = ref(false)

const handleSave = async () => {
  try {
    isSaving.value = true

    // Save preferences to API or localStorage
    const preferences = {
      language: language.value,
      dateFormat: dateFormat.value,
      timeFormat: timeFormat.value,
      currency: currency.value,
      timezone: timezone.value,
      theme: theme.value,
      notifications: notifications.value,
    }

    localStorage.setItem('preferences', JSON.stringify(preferences))

    toast({
      title: 'Preferensi Disimpan',
      description: 'Preferensi Anda telah berhasil disimpan.',
    })
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal menyimpan preferensi',
      variant: 'destructive',
    })
  } finally {
    isSaving.value = false
  }
}

const handleReset = () => {
  language.value = 'id'
  dateFormat.value = 'DD/MM/YYYY'
  timeFormat.value = '24h'
  currency.value = 'IDR'
  timezone.value = 'Asia/Jakarta'
  theme.value = 'system'
  notifications.value = {
    email: true,
    push: true,
    sms: false,
  }
}

onMounted(() => {
  // Load saved preferences
  const saved = localStorage.getItem('preferences')
  if (saved) {
    try {
      const prefs = JSON.parse(saved)
      language.value = prefs.language || 'id'
      dateFormat.value = prefs.dateFormat || 'DD/MM/YYYY'
      timeFormat.value = prefs.timeFormat || '24h'
      currency.value = prefs.currency || 'IDR'
      timezone.value = prefs.timezone || 'Asia/Jakarta'
      theme.value = prefs.theme || 'system'
      if (prefs.notifications) {
        notifications.value = prefs.notifications
      }
    } catch (error) {
      console.error('Failed to load preferences:', error)
    }
  }
})
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Pengaturan Preferensi</h1>
      <p class="text-muted-foreground">
        Kelola preferensi bahasa, format, mata uang, dan tema aplikasi
      </p>
    </div>

    <!-- Language Preferences -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Globe class="h-5 w-5" />
          Preferensi Bahasa
        </CardTitle>
        <CardDescription>
          Pilih bahasa yang ingin digunakan di aplikasi
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="space-y-2">
          <Label>Bahasa</Label>
          <Select v-model="language">
            <SelectTrigger>
              <SelectValue placeholder="Pilih bahasa" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem v-for="lang in languages" :key="lang.value" :value="lang.value">
                {{ lang.label }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>

    <!-- Date & Time Format -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Calendar class="h-5 w-5" />
          Format Tanggal & Waktu
        </CardTitle>
        <CardDescription>
          Atur format tanggal dan waktu sesuai preferensi Anda
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="space-y-2">
          <Label>Format Tanggal</Label>
          <Select v-model="dateFormat">
            <SelectTrigger>
              <SelectValue placeholder="Pilih format tanggal" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem v-for="format in dateFormats" :key="format.value" :value="format.value">
                {{ format.label }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div class="space-y-2">
          <Label>Format Waktu</Label>
          <Select v-model="timeFormat">
            <SelectTrigger>
              <SelectValue placeholder="Pilih format waktu" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12h">12 Jam (AM/PM)</SelectItem>
              <SelectItem value="24h">24 Jam</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div class="space-y-2">
          <Label>Zona Waktu</Label>
          <Select v-model="timezone">
            <SelectTrigger>
              <SelectValue placeholder="Pilih zona waktu" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem v-for="tz in timezones" :key="tz.value" :value="tz.value">
                {{ tz.label }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>

    <!-- Currency Settings -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <DollarSign class="h-5 w-5" />
          Pengaturan Mata Uang
        </CardTitle>
        <CardDescription>
          Pilih mata uang default untuk transaksi dan laporan
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="space-y-2">
          <Label>Mata Uang</Label>
          <Select v-model="currency">
            <SelectTrigger>
              <SelectValue placeholder="Pilih mata uang" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem v-for="curr in currencies" :key="curr.value" :value="curr.value">
                {{ curr.label }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>

    <!-- Theme Customization -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Palette class="h-5 w-5" />
          Kustomisasi Tema
        </CardTitle>
        <CardDescription>
          Atur tampilan tema aplikasi sesuai preferensi Anda
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="space-y-2">
          <Label>Mode Tema</Label>
          <Select v-model="theme">
            <SelectTrigger>
              <SelectValue placeholder="Pilih mode tema" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">
                <div class="flex items-center gap-2">
                  <Sun class="h-4 w-4" />
                  Terang
                </div>
              </SelectItem>
              <SelectItem value="dark">
                <div class="flex items-center gap-2">
                  <Moon class="h-4 w-4" />
                  Gelap
                </div>
              </SelectItem>
              <SelectItem value="system">
                <div class="flex items-center gap-2">
                  <Settings class="h-4 w-4" />
                  Ikuti Sistem
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>

    <!-- Notification Preferences -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Clock class="h-5 w-5" />
          Preferensi Notifikasi
        </CardTitle>
        <CardDescription>
          Kelola jenis notifikasi yang ingin Anda terima
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="flex items-center justify-between">
          <div class="space-y-0.5">
            <Label>Email Notifikasi</Label>
            <p class="text-sm text-muted-foreground">
              Terima notifikasi melalui email
            </p>
          </div>
          <Switch v-model="notifications.email" />
        </div>

        <Separator />

        <div class="flex items-center justify-between">
          <div class="space-y-0.5">
            <Label>Push Notifikasi</Label>
            <p class="text-sm text-muted-foreground">
              Terima notifikasi push di browser
            </p>
          </div>
          <Switch v-model="notifications.push" />
        </div>

        <Separator />

        <div class="flex items-center justify-between">
          <div class="space-y-0.5">
            <Label>SMS Notifikasi</Label>
            <p class="text-sm text-muted-foreground">
              Terima notifikasi melalui SMS
            </p>
          </div>
          <Switch v-model="notifications.sms" />
        </div>
      </CardContent>
    </Card>

    <!-- Actions -->
    <div class="flex items-center justify-end gap-4">
      <Button variant="outline" @click="handleReset">
        Reset ke Default
      </Button>
      <Button @click="handleSave" :disabled="isSaving">
        {{ isSaving ? 'Menyimpan...' : 'Simpan Preferensi' }}
      </Button>
    </div>
  </div>
</template>

