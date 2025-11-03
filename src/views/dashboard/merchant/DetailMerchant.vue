<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMerchantStore } from '@/stores/MerchantStore'
import type { Merchant } from '@/types/Merchant'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, ArrowLeft, Edit, Trash2 } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'

import MerchantForm from './MerchantForm.vue'
import FormDialog from '@/components/FormDialog.vue'

const route = useRoute()
const router = useRouter()
const merchantStore = useMerchantStore()

const merchant = ref<Merchant | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isEditing = ref(false)
const isDeleting = ref(false)

onMounted(async () => {
  try {
    const merchantId = route.params.id as string
    merchant.value = await merchantStore.fetchMerchantById(merchantId)
    
    // If merchant not found (null), redirect to 404
    if (!merchant.value) {
      router.push('/404')
      return
    }
    
    isLoading.value = false
  } catch (err: any) {
    // If 404 error, redirect to 404 page
    if (err?.response?.status === 404) {
      router.push('/404')
      return
    }
    error.value = err instanceof Error ? err.message : 'Gagal memuat detail merchant'
    isLoading.value = false
  }
})

const handleEditSuccess = async () => {
  isEditing.value = false
  try {
    const merchantId = route.params.id as string
    merchant.value = await merchantStore.fetchMerchantById(merchantId)
    toast({
      title: 'Berhasil',
      description: 'Merchant berhasil diperbarui',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memperbarui merchant'
    toast({
      title: 'Gagal',
      description: error.value,
      variant: 'destructive',
    })
  }
}

const handleDelete = async () => {
  if (merchant.value) {
    try {
      isDeleting.value = true
      await merchantStore.deleteMerchant(merchant.value.id)
      toast({
        title: 'Berhasil',
        description: 'Merchant berhasil dihapus',
      })
      router.push('/dashboard/merchants')
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus merchant'
      toast({
        title: 'Gagal',
        description: error.value,
        variant: 'destructive',
      })
    } finally {
      isDeleting.value = false
    }
  }
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Back Button -->
    <Button variant="ghost" size="sm" @click="router.push('/dashboard/merchants')" class="mb-2">
      <ArrowLeft class="h-4 w-4 mr-2" />
      Kembali ke Daftar
    </Button>
    <template v-if="isLoading">
      <div class="space-y-4">
        <Skeleton class="h-[200px] w-full" />
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton class="h-[150px]" />
          <Skeleton class="h-[150px]" />
          <Skeleton class="h-[150px]" />
        </div>
      </div>
    </template>

    <template v-else-if="error">
      <Alert variant="destructive">
        <AlertCircle class="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>
    </template>

    <template v-else-if="merchant">
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>{{ merchant.name }}</CardTitle>
              <CardDescription>Detail Informasi Merchant</CardDescription>
            </div>
            <Badge :variant="merchant.is_verified ? 'default' : 'outline'">
              {{ merchant.is_verified ? 'Terverifikasi' : 'Belum Terverifikasi' }}
            </Badge>
          </div>
        </CardHeader>

        <Separator />

        <CardContent class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          <div class="space-y-4">
            <h5 class="font-semibold">Informasi Umum</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">ID</h4>
              <p class="font-mono text-sm">{{ merchant.id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">User ID</h4>
              <p class="font-mono text-sm">{{ merchant.user_id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Subscription ID</h4>
              <p class="font-mono text-sm">{{ merchant.subscription_id || 'Tidak ada' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Email</h4>
              <p>
                <a :href="`mailto:${merchant.email}`" class="text-primary hover:underline">{{ merchant.email }}</a>
              </p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Nomor Telepon</h4>
              <p>
                <a v-if="merchant.phone" :href="`tel:${merchant.phone}`" class="text-primary hover:underline">{{ merchant.phone }}</a>
                <span v-else>Tidak ada</span>
              </p>
            </div>
          </div>
          
          <div class="space-y-4">
            <h5 class="font-semibold">Profil & Status</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Slug</h4>
              <p>{{ merchant.slug }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Jenis Usaha</h4>
              <p>{{ merchant.business_type }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">NPWP</h4>
              <p>{{ merchant.tax_id || 'Tidak ada' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Alamat</h4>
              <p>{{ merchant.address }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Kode Negara</h4>
              <p>{{ merchant.country_code }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Zona Waktu</h4>
              <p>{{ merchant.timezone }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Logo</h4>
              <div v-if="merchant.logo_url" class="mt-2">
                <img
                  :src="merchant.logo_url"
                  alt="Logo Merchant"
                  class="w-32 h-32 rounded-md border object-contain bg-white"
                  referrerpolicy="no-referrer"
                  loading="lazy"
                  @error="($event) => (($event.target as HTMLImageElement).style.display = 'none')"
                />
              </div>
              <p v-else class="text-muted-foreground">Tidak ada</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Pengaturan</h4>
              <p>{{ merchant.settings ? JSON.stringify(merchant.settings) : 'Tidak ada' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Dibuat Pada</h4>
              <p class="text-sm">{{ merchant.created_at ? new Date(merchant.created_at).toLocaleString('id-ID') : 'Tidak ada' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Diperbarui Pada</h4>
              <p class="text-sm">{{ merchant.updated_at ? new Date(merchant.updated_at).toLocaleString('id-ID') : 'Tidak ada' }}</p>
            </div>
          </div>
        </CardContent>
        
        <Separator />

        <CardFooter class="flex justify-between mt-6">
          <div />
          <div class="flex space-x-2">
            <FormDialog
              title="Edit Merchant"
              description="Perbarui informasi merchant"
              :formComponent="MerchantForm"
              :formProps="{ merchantToEdit: merchant }"
              :show-trigger="false"
              :open="isEditing"
              @update:open="isEditing = $event"
              @close="isEditing = false"
              @success="handleEditSuccess"
            />
            <Button class="w-full" variant="default" @click="isEditing = true">
              <Edit class="h-4 w-4 mr-2" />
              Edit Merchant
            </Button>
            <Button variant="destructive" @click="handleDelete" :disabled="isDeleting">
              <Trash2 class="h-4 w-4 mr-2" />
              {{ isDeleting ? 'Menghapus...' : 'Hapus' }}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </template>
  </div>
</template>