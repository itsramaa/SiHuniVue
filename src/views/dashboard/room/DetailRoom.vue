<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRoomStore } from '@/stores/RoomStore'
import { usePropertyStore } from '@/stores/PropertyStore'
import type { Room } from '@/types'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  AlertCircle,
  ArrowLeft,
  Edit,
  Trash2,
  Home,
  Hash,
  Layers,
  Users,
  Ruler,
  DollarSign,
  CreditCard,
  CheckCircle2,
  Calendar,
  Clock,
  Building2,
  Wifi,
  Wind,
  Tv,
  Droplet,
  Table,
  Archive,
  Flame,
} from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'
import { formatCurrency, formatDateTime } from '@/lib/utils'

import RoomForm from './RoomForm.vue'
import FormDialog from '@/components/FormDialog.vue'

const route = useRoute()
const router = useRouter()
const roomStore = useRoomStore()
const propertyStore = usePropertyStore()

const room = ref<Room | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isEditing = ref(false)
const isDeleting = ref(false)

// Status badge configuration
const statusConfig = computed(() => {
  const status = room.value?.occupancy_status || 'unknown'
  const configs: Record<
    string,
    { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; color: string }
  > = {
    available: { label: 'Available', variant: 'default', color: 'bg-green-500' },
    occupied: { label: 'Occupied', variant: 'secondary', color: 'bg-blue-500' },
    maintenance: { label: 'Maintenance', variant: 'destructive', color: 'bg-orange-500' },
    vacant: { label: 'Vacant', variant: 'outline', color: 'bg-gray-500' },
  }
  return configs[status] || { label: status, variant: 'outline', color: 'bg-gray-500' }
})

// Narrowed variant type for Badge binding in template
const statusVariant = computed(
  () => statusConfig.value.variant as 'default' | 'secondary' | 'destructive' | 'outline',
)

// Facility icons mapping
const facilityIcons: Record<string, typeof CheckCircle2> = {
  WiFi: Wifi,
  AC: Wind,
  TV: Tv,
  'Kamar Mandi Dalam': Droplet,
  Meja: Table,
  Lemari: Archive,
  'Air Panas': Flame,
}

// Get facility with icon
const getFacilityIcon = (facility: string) => {
  return facilityIcons[facility] || CheckCircle2
}

// Safely format facilities array with badges
const facilities = computed(() => {
  if (room.value && Array.isArray(room.value.facilities) && room.value.facilities.length > 0) {
    return room.value.facilities
  }
  return []
})

// Use shared utils for formatting

onMounted(async () => {
  try {
    const roomId = route.params.id as string
    room.value = await roomStore.fetchRoomById(roomId)
    if (propertyStore.properties.length === 0) {
      await propertyStore.fetchProperties()
    }
    isLoading.value = false
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat detail room'
    isLoading.value = false
  }
})

// Resolve property name from store
const propertyName = computed(() => {
  if (!room.value) return ''
  const p = propertyStore.properties.find((p) => p.id === room.value?.property_id)
  return p?.name || ''
})

const handleEditSuccess = async () => {
  isEditing.value = false
  try {
    const roomId = route.params.id as string
    room.value = await roomStore.fetchRoomById(roomId)
    toast({
      title: 'Success',
      description: 'Room updated successfully',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Failed to update room'
    toast({
      title: 'Failed',
      description: error.value,
      variant: 'destructive',
    })
  }
}

const handleDelete = async () => {
  if (room.value) {
    try {
      isDeleting.value = true
      await roomStore.deleteRoom(room.value.id)
            toast({
              title: 'Success',
              description: 'Room deleted successfully',
            })
      router.push('/dashboard/room')
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus room'
            toast({
              title: 'Failed',
              description: error.value,
              variant: 'destructive',
            })
    } finally {
      isDeleting.value = false
    }
  }
}

// Navigate to related property detail page
const goToProperty = () => {
  const id = room.value?.property_id
  if (!id) return
  router.push(`/dashboard/property/${id}`)
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Back Button -->
    <Button variant="ghost" size="sm" @click="router.push('/dashboard/room')" class="mb-2">
      <ArrowLeft class="h-4 w-4 mr-2" />
             Back to List
    </Button>

    <!-- Loading State -->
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

    <!-- Error State -->
    <template v-else-if="error">
      <Alert variant="destructive">
        <AlertCircle class="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>
    </template>

    <!-- Room Details -->
    <template v-else-if="room">
      <!-- Header Card -->
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="p-2 rounded-lg bg-primary/10">
                <Home class="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle class="text-2xl">{{ room.room_number }}</CardTitle>
                <CardDescription
                  >{{ room.room_type }} • Floor {{ room.floor_number }}</CardDescription
                >
              </div>
            </div>
            <Badge :variant="statusVariant" class="text-sm px-3 py-1">
              {{ statusConfig.label }}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Column: Basic Info & Specifications -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Basic Information -->
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Hash class="h-5 w-5" />
                       Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="flex items-start gap-3">
                <div class="p-2 rounded-md bg-muted">
                  <Hash class="h-4 w-4 text-muted-foreground" />
                </div>
                <div class="flex-1">
                  <p class="text-sm font-medium text-muted-foreground">Room ID</p>
                  <p class="text-sm font-semibold font-mono">{{ room.id }}</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="p-2 rounded-md bg-muted">
                  <Building2 class="h-4 w-4 text-muted-foreground" />
                </div>
                <div class="flex-1">
                         <p class="text-sm font-medium text-muted-foreground">Property</p>
                  <p
                    class="text-sm font-semibold text-primary hover:underline cursor-pointer"
                    @click="goToProperty"
                  >
                    {{ propertyName || '-' }}
                    <span class="text-muted-foreground">(ID: {{ room.property_id }})</span>
                  </p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="p-2 rounded-md bg-muted">
                  <Home class="h-4 w-4 text-muted-foreground" />
                </div>
                <div class="flex-1">
                         <p class="text-sm font-medium text-muted-foreground">Room Number</p>
                  <p class="text-sm font-semibold">{{ room.room_number }}</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="p-2 rounded-md bg-muted">
                  <Layers class="h-4 w-4 text-muted-foreground" />
                </div>
                <div class="flex-1">
                         <p class="text-sm font-medium text-muted-foreground">Floor</p>
                         <p class="text-sm font-semibold">Floor {{ room.floor_number }}</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="p-2 rounded-md bg-muted">
                  <Home class="h-4 w-4 text-muted-foreground" />
                </div>
                <div class="flex-1">
                         <p class="text-sm font-medium text-muted-foreground">Room Type</p>
                  <Badge variant="outline" class="mt-1">{{ room.room_type }}</Badge>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="p-2 rounded-md bg-muted">
                  <Users class="h-4 w-4 text-muted-foreground" />
                </div>
                <div class="flex-1">
                         <p class="text-sm font-medium text-muted-foreground">Capacity</p>
                         <p class="text-sm font-semibold">{{ room.capacity }} People</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="p-2 rounded-md bg-muted">
                  <Ruler class="h-4 w-4 text-muted-foreground" />
                </div>
                <div class="flex-1">
                         <p class="text-sm font-medium text-muted-foreground">Size</p>
                  <p class="text-sm font-semibold">{{ room.size_sqm }} m²</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <!-- Facilities -->
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <CheckCircle2 class="h-5 w-5" />
                       Facilities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div v-if="facilities.length > 0" class="flex flex-wrap gap-2">
                <Badge
                  v-for="facility in facilities"
                  :key="facility"
                  variant="secondary"
                  class="flex items-center gap-1.5 px-3 py-1.5"
                >
                  <component :is="getFacilityIcon(facility)" class="h-3.5 w-3.5" />
                  {{ facility }}
                </Badge>
              </div>
                     <p v-else class="text-sm text-muted-foreground">No facilities available</p>
            </CardContent>
          </Card>
        </div>

        <!-- Right Column: Financial Info & Metadata -->
        <div class="space-y-6">
          <!-- Financial Information -->
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <DollarSign class="h-5 w-5" />
                       Financial Information
              </CardTitle>
            </CardHeader>
            <CardContent class="space-y-4">
              <div
                class="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900"
              >
                <div class="flex items-center gap-3">
                  <div class="p-2 rounded-md bg-green-100 dark:bg-green-900">
                    <DollarSign class="h-4 w-4 text-green-700 dark:text-green-400" />
                  </div>
                  <div>
                           <p class="text-xs font-medium text-muted-foreground">Monthly Rent</p>
                    <p class="text-lg font-bold text-green-700 dark:text-green-400">
                      {{ formatCurrency(room.monthly_rent) }}
                    </p>
                  </div>
                </div>
              </div>
              <div
                class="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900"
              >
                <div class="flex items-center gap-3">
                  <div class="p-2 rounded-md bg-blue-100 dark:bg-blue-900">
                    <CreditCard class="h-4 w-4 text-blue-700 dark:text-blue-400" />
                  </div>
                  <div>
                           <p class="text-xs font-medium text-muted-foreground">Deposit</p>
                    <p class="text-lg font-bold text-blue-700 dark:text-blue-400">
                      {{ formatCurrency(room.deposit_amount) }}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <!-- Metadata -->
          <Card>
            <CardHeader>
              <CardTitle class="flex items-center gap-2">
                <Clock class="h-5 w-5" />
                       Metadata
              </CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <div class="flex items-start gap-3">
                <Calendar class="h-4 w-4 text-muted-foreground mt-0.5" />
                <div class="flex-1">
                         <p class="text-xs font-medium text-muted-foreground">Last Occupied Date</p>
                  <p class="text-sm">{{ formatDateTime(room.last_occupied_date) }}</p>
                </div>
              </div>
              <Separator />
              <div class="flex items-start gap-3">
                <Clock class="h-4 w-4 text-muted-foreground mt-0.5" />
                <div class="flex-1">
                         <p class="text-xs font-medium text-muted-foreground">Created At</p>
                  <p class="text-sm">{{ formatDateTime(room.created_at) }}</p>
                </div>
              </div>
              <Separator />
              <div class="flex items-start gap-3">
                <Clock class="h-4 w-4 text-muted-foreground mt-0.5" />
                <div class="flex-1">
                         <p class="text-xs font-medium text-muted-foreground">Updated At</p>
                  <p class="text-sm">{{ formatDateTime(room.updated_at) }}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <!-- Actions -->
          <Card>
            <CardContent class="pt-6">
              <div class="flex flex-col gap-2">
                <FormDialog
                  title="Edit Room"
                  description="Perbarui informasi room"
                  :formComponent="RoomForm"
                  :formProps="{ roomToEdit: room }"
                  :show-trigger="false"
                  :open="isEditing"
                  @update:open="isEditing = $event"
                  @close="isEditing = false"
                  @success="handleEditSuccess"
                />
                <Button class="w-full" variant="default" @click="isEditing = true">
                  <Edit class="h-4 w-4 mr-2" />
                         Edit Room
                </Button>
                <Button
                  variant="destructive"
                  class="w-full"
                  @click="handleDelete"
                  :disabled="isDeleting"
                >
                  <Trash2 class="h-4 w-4 mr-2" />
                         {{ isDeleting ? 'Deleting...' : 'Delete Room' }}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </template>
  </div>
</template>
