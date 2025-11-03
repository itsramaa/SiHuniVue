<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { Button } from '@/components/ui/button'
import { Filter, Upload } from 'lucide-vue-next'
import { useRouter } from 'vue-router'

import DataCard from '@/components/DataCard.vue'
import AdvancedFilterDialog from '@/components/AdvancedFilterDialog.vue'
import ImportDataDialog from '@/components/ImportDataDialog.vue'
import DataTableWithBulkActions from '@/components/data-table/DataTableWithBulkActions.vue'
import Spinner from '@/components/ui/spinner/Spinner.vue'
import { Badge } from '@/components/ui/badge'

import AddRoom from './AddRoom.vue'
import EditRoom from './EditRoom.vue'
import { createRoomColumns } from './room-column'

import type { Room } from '@/types'
import { useRoomStore } from '@/stores/RoomStore'
import { toast } from '@/components/ui/toast'

const roomStore = useRoomStore()
const router = useRouter()

const isLoading = computed(() => roomStore.isLoading)
const error = computed(() => roomStore.error)

const showAdvancedFilter = ref(false)
const showImportDialog = ref(false)

const rooms = computed<Room[]>(() => (Array.isArray(roomStore.rooms) ? roomStore.rooms : []))

onMounted(async () => {
  if (rooms.value.length === 0) {
    await roomStore.fetchRooms()
  }
})

const isEditDialogOpen = ref(false)
const selectedRoom = ref<Room | null>(null)

const handleViewDetails = (room: Room) => {
  router.push({ name: 'dashboard.room.detail', params: { id: room.id } })
}

const handleEdit = (room: Room) => {
  selectedRoom.value = room
  isEditDialogOpen.value = true
}

const handleDelete = async (room: Room) => {
  await roomStore.deleteRoom(room.id)
  toast({ title: 'Success', description: 'Room deleted successfully' })
}

const refresh = async () => {
  await roomStore.fetchRooms()
}

type FilterValue = string | string[] | null
const activeFilters = ref<Array<{ key: string; value: FilterValue }>>([])
const filterCount = computed(() => activeFilters.value.filter((f) => f.value !== null && f.value !== '').length)

const filteredRooms = computed<Room[]>(() => {
  let result = [...rooms.value]

  activeFilters.value.forEach((filter) => {
    if (!filter.value || filter.value === '') return
    switch (filter.key) {
      case 'room_number':
        result = result.filter((r) => r.room_number?.toLowerCase().includes(String(filter.value).toLowerCase()))
        break
      case 'room_type':
        result = result.filter((r) => r.room_type === filter.value)
        break
      case 'occupancy_status':
        if (Array.isArray(filter.value) && filter.value.length > 0) {
          result = result.filter((r) => filter.value!.includes(r.occupancy_status))
        }
        break
    }
  })
  return result
})

const filterOptions = [
  { key: 'room_number', label: 'Room Number', type: 'text' },
  {
    key: 'room_type',
    label: 'Room Type',
    type: 'select',
    options: [
      { value: 'single', label: 'Single' },
      { value: 'double', label: 'Double' },
      { value: 'triple', label: 'Triple' },
    ],
  },
  {
    key: 'occupancy_status',
    label: 'Occupancy Status',
    type: 'multiselect',
    options: [
      { value: 'occupied', label: 'Occupied' },
      { value: 'vacant', label: 'Vacant' },
      { value: 'maintenance', label: 'Maintenance' },
    ],
  },
] 

const handleApplyFilters = (filters: Record<string, string | string[]>) => {
  activeFilters.value = Object.entries(filters).map(([key, value]) => ({ key, value }))
  toast({ title: 'Filters Applied', description: `${filterCount.value} filter(s) active` })
}

const handleImportSuccess = (result: unknown) => {
  refresh()
  const imported = (result as { imported?: number } | null)?.imported ?? 0
  toast({ title: 'Import Successful', description: `${imported} rooms imported` })
}

const columns: ColumnDef<Room>[] = createRoomColumns({
  onView: (room) => handleViewDetails(room),
  onEdit: (room) => handleEdit(room),
  onDelete: (room) => handleDelete(room),
})

const filterOptionsAny = filterOptions as any

// Bulk actions for the table (delete selected, export handled by table)
const bulkActions = {
  onDelete: async (ids: string[]) => {
    await Promise.all(ids.map((id) => roomStore.deleteRoom(id)))
    toast({ title: 'Success', description: `${ids.length} room(s) deleted` })
  },
}
</script>

<template>
  <div class="space-y-4">
    <DataCard title="Rooms" description="Manage your room listings">
      <template #default>
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <Button variant="outline" size="sm" @click="showAdvancedFilter = true">
              <Filter class="h-4 w-4 mr-2" />
              Advanced Filter
              <Badge v-if="filterCount > 0" variant="secondary" class="ml-2">
                {{ filterCount }}
              </Badge>
            </Button>
            <Button variant="outline" size="sm" @click="showImportDialog = true">
              <Upload class="h-4 w-4 mr-2" />
              Import
            </Button>
          </div>
          <AddRoom @success="refresh" />
        </div>

        <div v-if="isLoading" class="flex justify-center items-center py-4">
          <Spinner class="size-8" />
        </div>
        <div v-else-if="error" class="text-red-500 text-center py-4">{{ error }}</div>
        <DataTableWithBulkActions
          v-else
          :columns="columns"
          :data="filteredRooms"
          filter-column="room_number"
          :enable-export="true"
          export-filename="rooms"
          :bulk-actions="bulkActions"
          @refresh="refresh"
        />
      </template>
    </DataCard>

    <EditRoom
      v-if="selectedRoom"
      :room="selectedRoom"
      :open="isEditDialogOpen"
      @update:open="(v) => (isEditDialogOpen = v)"
      @success="() => { refresh(); isEditDialogOpen = false }"
    />

    <AdvancedFilterDialog
      :open="showAdvancedFilter"
      @update:open="showAdvancedFilter = $event"
      :filter-options="filterOptionsAny"
      @apply-filters="handleApplyFilters"
    />

    <ImportDataDialog
      :open="showImportDialog"
      @update:open="showImportDialog = $event"
      entity-type="Rooms"
      @import-success="(r) => handleImportSuccess(r as any)"
    />
  </div>
</template>
