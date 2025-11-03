<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePropertyStore } from '@/stores/PropertyStore'
import type { Property } from '@/types/Property'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, ArrowLeft, Edit, Trash2 } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'

import PropertyForm from './PropertyForm.vue'
import FormDialog from '@/components/FormDialog.vue'

const route = useRoute()
const router = useRouter()
const propertyStore = usePropertyStore()

const property = ref<Property | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isEditing = ref(false)
const isDeleting = ref(false)

onMounted(async () => {
  try {
    const propertyId = route.params.id as string
    property.value = await propertyStore.fetchPropertyById(propertyId)
    isLoading.value = false
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat detail property'
    isLoading.value = false
  }
})

const handleEditSuccess = async () => {
  isEditing.value = false
  try {
    const propertyId = route.params.id as string
    property.value = await propertyStore.fetchPropertyById(propertyId)
    toast({
      title: 'Berhasil',
      description: 'Property berhasil diperbarui',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memperbarui property'
    toast({
      title: 'Gagal',
      description: error.value,
      variant: 'destructive',
    })
  }
}

const handleDelete = async () => {
  if (property.value) {
    try {
      isDeleting.value = true
      await propertyStore.deleteProperty(property.value.id)
      toast({
        title: 'Berhasil',
        description: 'Property berhasil dihapus',
      })
      router.push('/dashboard/property')
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus property'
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
    <Button variant="ghost" size="sm" @click="router.push('/dashboard/property')" class="mb-2">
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

    <template v-else-if="property">
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>{{ property.name }}</CardTitle>
              <CardDescription>Detail Informasi Property</CardDescription>
            </div>
            <Badge :variant="property.status === 'active' ? 'default' : 'outline'">
              {{ property.status }}
            </Badge>
          </div>
        </CardHeader>
        
        <Separator />
        
        <CardContent class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          <div class="space-y-4">
            <h5 class="font-semibold">Lokasi & Tipe</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Alamat</h4>
              <p>{{ property.address }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Kota</h4>
              <p>{{ property.city }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Tipe Properti</h4>
              <p>{{ property.property_type }}</p>
            </div>
          </div>
          
          <div class="space-y-4">
            <h5 class="font-semibold">Kontak & Lainnya</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Total Unit</h4>
              <p>{{ property.total_units }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Contact Phone</h4>
              <p>
                <a
                  v-if="property.contact_phone"
                  :href="`tel:${property.contact_phone}`"
                  class="text-primary hover:underline"
                >
                  {{ property.contact_phone }}
                </a>
                <span v-else>Tidak ada</span>
              </p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Contact Email</h4>
              <p>
                <a
                  v-if="property.contact_email"
                  :href="`mailto:${property.contact_email}`"
                  class="text-primary hover:underline"
                >
                  {{ property.contact_email }}
                </a>
                <span v-else>Tidak ada</span>
              </p>
            </div>
          </div>
        </CardContent>
        
        <Separator />
        
        <CardFooter class="flex justify-between mt-6">
          <div />
          <div class="flex space-x-2">
            <FormDialog
              title="Edit Property"
              description="Perbarui informasi property"
              :formComponent="PropertyForm"
              :formProps="{ propertyToEdit: property }"
              :show-trigger="false"
              :open="isEditing"
              @update:open="isEditing = $event"
              @close="isEditing = false"
              @success="handleEditSuccess"
            />
            <Button class="w-full" variant="default" @click="isEditing = true">
              <Edit class="h-4 w-4 mr-2" />
              Edit Property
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
