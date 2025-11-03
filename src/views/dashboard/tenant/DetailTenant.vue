<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTenantStore } from '@/stores/TenantStore'
import type { Tenant } from '@/types/Tenant'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, ArrowLeft, Edit, Trash2 } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'

import TenantForm from './TenantForm.vue'
import FormDialog from '@/components/FormDialog.vue'

const route = useRoute()
const router = useRouter()
const tenantStore = useTenantStore()

const tenant = ref<Tenant | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isEditing = ref(false)
const isDeleting = ref(false)

onMounted(async () => {
  try {
    const tenantId = route.params.id as string
    await tenantStore.fetchTenantById(tenantId)
    const fetchedTenant = tenantStore.currentTenant
    
    if (!fetchedTenant) {
      router.push('/404')
      return
    }
    
    tenant.value = fetchedTenant
    isLoading.value = false
  } catch (err: any) {
    // If 404 error, redirect to 404 page
    if (err?.response?.status === 404) {
      router.push('/404')
      return
    }
    error.value = err instanceof Error ? err.message : 'Gagal memuat detail tenant'
    isLoading.value = false
  }
})

const handleEditSuccess = async () => {
  isEditing.value = false
  try {
    const tenantId = route.params.id as string
    await tenantStore.fetchTenantById(tenantId)
    tenant.value = tenantStore.currentTenant
    toast({
      title: 'Berhasil',
      description: 'Tenant berhasil diperbarui',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memperbarui tenant'
    toast({
      title: 'Gagal',
      description: error.value,
      variant: 'destructive',
    })
  }
}

const handleDelete = async () => {
  if (tenant.value) {
    try {
      isDeleting.value = true
      await tenantStore.deleteTenant(tenant.value.id)
      toast({
        title: 'Berhasil',
        description: 'Tenant berhasil dihapus',
      })
      router.push('/dashboard/tenant')
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus tenant'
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

const formatDate = (date: Date | string | undefined): string => {
  if (!date) return '-'
  try {
    const dateObj = date instanceof Date ? date : new Date(date)
    return dateObj.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return '-'
  }
}

const formatGender = (gender: string): string => {
  const genderMap: Record<string, string> = {
    male: 'Laki-laki',
    female: 'Perempuan',
    other: 'Lainnya',
  }
  return genderMap[gender] || gender
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Back Button -->
    <Button variant="ghost" size="sm" @click="router.push('/dashboard/tenant')" class="mb-2">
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

    <template v-else-if="tenant">
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>{{ tenant.full_name }}</CardTitle>
              <CardDescription>Detail Informasi Tenant</CardDescription>
            </div>
            <Badge :variant="tenant.status === 'active' ? 'default' : 'outline'">
              {{ tenant.status === 'active' ? 'Aktif' : 'Tidak Aktif' }}
            </Badge>
          </div>
        </CardHeader>
        
        <Separator />
        
        <CardContent class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          <div class="space-y-4">
            <h5 class="font-semibold">Data Pribadi</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Merchant ID</h4>
              <p class="font-mono text-sm">{{ tenant.merchant_id || '-' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">User ID</h4>
              <p class="font-mono text-sm">{{ tenant.user_id || '-' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Nomor KTP/NIK</h4>
              <p>{{ tenant.id_card_number || '-' }}</p>
            </div>
            <div v-if="tenant.id_card_photo_url">
              <h4 class="text-sm font-medium text-muted-foreground">Foto KTP</h4>
              <div class="mt-2">
                <a :href="tenant.id_card_photo_url" target="_blank" rel="noopener">
                  <img
                    :src="tenant.id_card_photo_url"
                    alt="Foto KTP"
                    class="w-full max-w-xs rounded-md border object-cover"
                    referrerpolicy="no-referrer"
                    loading="lazy"
                    @error="($event) => (($event.target as HTMLImageElement).style.display = 'none')"
                  />
                </a>
              </div>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Tanggal Lahir</h4>
              <p>{{ formatDate(tenant.date_of_birth) }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Jenis Kelamin</h4>
              <p>{{ formatGender(tenant.gender) }}</p>
            </div>
            <div v-if="tenant.occupation">
              <h4 class="text-sm font-medium text-muted-foreground">Pekerjaan</h4>
              <p>{{ tenant.occupation }}</p>
            </div>
          </div>
          
          <div class="space-y-4">
            <h5 class="font-semibold">Alamat & Kontak Darurat</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Alamat</h4>
              <p>{{ tenant.address || '-' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Kota</h4>
              <p>{{ tenant.city || '-' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Kode Pos</h4>
              <p>{{ tenant.postal_code || '-' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Negara</h4>
              <p>{{ tenant.country || '-' }}</p>
            </div>
            <Separator class="my-4" />
            <h5 class="font-semibold">Kontak Darurat</h5>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Nama</h4>
              <p>{{ tenant.emergency_contact_name || '-' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Nomor Telepon</h4>
              <p>
                <a v-if="tenant.emergency_contact_phone" :href="`tel:${tenant.emergency_contact_phone}`" class="text-primary hover:underline">{{ tenant.emergency_contact_phone }}</a>
                <span v-else>-</span>
              </p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Hubungan</h4>
              <p>{{ tenant.emergency_contact_relation || '-' }}</p>
            </div>
            <div v-if="tenant.created_at">
              <Separator class="my-4" />
              <h4 class="text-sm font-medium text-muted-foreground">Dibuat Pada</h4>
              <p>{{ formatDate(tenant.created_at) }}</p>
            </div>
            <div v-if="tenant.updated_at">
              <h4 class="text-sm font-medium text-muted-foreground">Diperbarui Pada</h4>
              <p>{{ formatDate(tenant.updated_at) }}</p>
            </div>
          </div>
        </CardContent>
        
        <Separator />
        
        <CardFooter class="flex justify-between mt-6">
          <div />
          <div class="flex space-x-2">
            <FormDialog
              title="Edit Tenant"
              description="Perbarui informasi tenant"
              :formComponent="TenantForm"
              :formProps="{ tenantToEdit: tenant }"
              :show-trigger="false"
              :open="isEditing"
              @update:open="isEditing = $event"
              @close="isEditing = false"
              @success="handleEditSuccess"
            />
            <Button class="w-full" variant="default" @click="isEditing = true">
              <Edit class="h-4 w-4 mr-2" />
              Edit Tenant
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
