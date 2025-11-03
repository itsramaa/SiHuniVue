<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Bell, Mail, MessageSquare, Smartphone, AlertCircle } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'
import { Spinner } from '@/components/ui/spinner'
import { useNotificationStore } from '@/stores/NotificationStore'
import type { NotificationSettings } from '@/services/NotificationService'

const notificationStore = useNotificationStore()
const isSaving = ref(false)
const isLoading = ref(true)
const error = ref<string | null>(null)

// Default settings
const defaultSettings: NotificationSettings = {
  email: {
    enabled: true,
    invoice: true,
    payment: true,
    contract: true,
    maintenance: true,
  },
  sms: {
    enabled: false,
    invoice: false,
    payment: true,
    contract: false,
    maintenance: false,
  },
  whatsapp: {
    enabled: true,
    invoice: true,
    payment: true,
    contract: true,
    maintenance: true,
  },
  push: {
    enabled: true,
    invoice: true,
    payment: true,
    contract: true,
    maintenance: true,
  },
}

const notificationSettings = ref<NotificationSettings>(defaultSettings)

// Load settings from store
onMounted(async () => {
  try {
    isLoading.value = true
    await notificationStore.fetchSettings()
    
    if (notificationStore.settings) {
      notificationSettings.value = notificationStore.settings
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat pengaturan notifikasi'
    toast({
      title: 'Gagal',
      description: error.value,
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
})

const notificationTypes = [
  { key: 'invoice', label: 'Invoice', description: 'Pemberitahuan invoice baru dan tagihan' },
  { key: 'payment', label: 'Pembayaran', description: 'Konfirmasi pembayaran dan reminder' },
  { key: 'contract', label: 'Kontrak', description: 'Pemberitahuan kontrak renewal dan expiry' },
  { key: 'maintenance', label: 'Maintenance', description: 'Update ticket dan maintenance request' },
]

const handleSave = async () => {
  try {
    isSaving.value = true
    error.value = null
    
    const result = await notificationStore.updateSettings(notificationSettings.value)
    
    if (result) {
      toast({
        title: 'Berhasil',
        description: 'Pengaturan notifikasi berhasil disimpan',
      })
    } else {
      throw new Error('Gagal menyimpan pengaturan')
    }
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Gagal menyimpan pengaturan'
    error.value = errorMsg
    toast({
      title: 'Gagal',
      description: errorMsg,
      variant: 'destructive',
    })
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <div class="container mx-auto p-6 space-y-6">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Notifikasi</h1>
      <p class="text-muted-foreground mt-2">Kelola preferensi notifikasi Anda</p>
    </div>

    <!-- Error Alert -->
    <Alert v-if="error" variant="destructive">
      <AlertCircle class="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>{{ error }}</AlertDescription>
    </Alert>

    <!-- Loading State -->
    <template v-if="isLoading">
      <div class="space-y-4">
        <Skeleton class="h-32 w-full" />
        <Skeleton class="h-32 w-full" />
        <Skeleton class="h-32 w-full" />
        <Skeleton class="h-32 w-full" />
      </div>
    </template>

    <!-- Content -->
    <template v-else>

    <!-- Email Notifications -->
    <Card>
      <CardHeader>
        <div class="flex items-center space-x-3">
          <Mail class="h-5 w-5 text-primary" />
          <div>
            <CardTitle>Email Notifikasi</CardTitle>
            <CardDescription>Atur notifikasi via email</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <Label for="email-enabled">Aktifkan Email Notifikasi</Label>
            <p class="text-sm text-muted-foreground">Terima semua notifikasi via email</p>
          </div>
          <Switch id="email-enabled" v-model:checked="notificationSettings.email.enabled" />
        </div>

        <Separator />

        <div class="space-y-4" v-if="notificationSettings.email.enabled">
          <div
            v-for="type in notificationTypes"
            :key="type.key"
            class="flex items-center justify-between"
          >
            <div>
              <Label :for="`email-${type.key}`">{{ type.label }}</Label>
              <p class="text-sm text-muted-foreground">{{ type.description }}</p>
            </div>
            <Switch
              :id="`email-${type.key}`"
              v-model:checked="notificationSettings.email[type.key]"
            />
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- SMS Notifications -->
    <Card>
      <CardHeader>
        <div class="flex items-center space-x-3">
          <MessageSquare class="h-5 w-5 text-primary" />
          <div>
            <CardTitle>SMS Notifikasi</CardTitle>
            <CardDescription>Atur notifikasi via SMS</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <Label for="sms-enabled">Aktifkan SMS Notifikasi</Label>
            <p class="text-sm text-muted-foreground">Terima notifikasi penting via SMS</p>
          </div>
          <Switch id="sms-enabled" v-model:checked="notificationSettings.sms.enabled" />
        </div>

        <Separator />

        <div class="space-y-4" v-if="notificationSettings.sms.enabled">
          <div
            v-for="type in notificationTypes"
            :key="type.key"
            class="flex items-center justify-between"
          >
            <div>
              <Label :for="`sms-${type.key}`">{{ type.label }}</Label>
              <p class="text-sm text-muted-foreground">{{ type.description }}</p>
            </div>
            <Switch
              :id="`sms-${type.key}`"
              v-model:checked="notificationSettings.sms[type.key]"
            />
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- WhatsApp Notifications -->
    <Card>
      <CardHeader>
        <div class="flex items-center space-x-3">
          <Bell class="h-5 w-5 text-primary" />
          <div>
            <CardTitle>WhatsApp Notifikasi</CardTitle>
            <CardDescription>Atur notifikasi via WhatsApp</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <Label for="whatsapp-enabled">Aktifkan WhatsApp Notifikasi</Label>
            <p class="text-sm text-muted-foreground">Terima notifikasi via WhatsApp</p>
          </div>
          <Switch
            id="whatsapp-enabled"
            v-model:checked="notificationSettings.whatsapp.enabled"
          />
        </div>

        <Separator />

        <div class="space-y-4" v-if="notificationSettings.whatsapp.enabled">
          <div
            v-for="type in notificationTypes"
            :key="type.key"
            class="flex items-center justify-between"
          >
            <div>
              <Label :for="`whatsapp-${type.key}`">{{ type.label }}</Label>
              <p class="text-sm text-muted-foreground">{{ type.description }}</p>
            </div>
            <Switch
              :id="`whatsapp-${type.key}`"
              v-model:checked="notificationSettings.whatsapp[type.key]"
            />
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Push Notifications -->
    <Card>
      <CardHeader>
        <div class="flex items-center space-x-3">
          <Smartphone class="h-5 w-5 text-primary" />
          <div>
            <CardTitle>Push Notifikasi</CardTitle>
            <CardDescription>Atur notifikasi push di perangkat</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent class="space-y-6">
        <div class="flex items-center justify-between">
          <div>
            <Label for="push-enabled">Aktifkan Push Notifikasi</Label>
            <p class="text-sm text-muted-foreground">Terima notifikasi push di browser/perangkat</p>
          </div>
          <Switch id="push-enabled" v-model:checked="notificationSettings.push.enabled" />
        </div>

        <Separator />

        <div class="space-y-4" v-if="notificationSettings.push.enabled">
          <div
            v-for="type in notificationTypes"
            :key="type.key"
            class="flex items-center justify-between"
          >
            <div>
              <Label :for="`push-${type.key}`">{{ type.label }}</Label>
              <p class="text-sm text-muted-foreground">{{ type.description }}</p>
            </div>
            <Switch
              :id="`push-${type.key}`"
              v-model:checked="notificationSettings.push[type.key]"
            />
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Save Button -->
    <div class="flex justify-end">
      <Button @click="handleSave" :disabled="isSaving || isLoading" size="lg">
        <template v-if="isSaving">
          <Spinner class="mr-2 size-4" />
          Menyimpan...
        </template>
        <template v-else>
          Simpan Pengaturan
        </template>
      </Button>
    </div>
    </template>
  </div>
</template>

