<script setup lang="ts">
import { ref, onMounted, h, computed } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal } from 'lucide-vue-next'

import DataCard from '@/components/DataCard.vue'
import DataTableWithBulkActions from '@/components/data-table/DataTableWithBulkActions.vue'
import DataTableHeader from '@/components/data-table/DataTableHeader.vue'
import AdvancedFilterDialog from '@/components/AdvancedFilterDialog.vue'
import ImportDataDialog from '@/components/ImportDataDialog.vue'
import AddProperty from './AddProperty.vue'
import EditProperty from './EditProperty.vue'
import type { Property } from '@/types/Property'
import { usePropertyStore } from '@/stores/PropertyStore'
import { toast } from '@/components/ui/toast'
import Spinner from '@/components/ui/spinner/Spinner.vue'
import { useRouter } from 'vue-router'
import { Filter, Upload } from 'lucide-vue-next'
import { Badge } from '@/components/ui/badge'
import type { FilterOption } from '@/composables/useAdvancedFilter'

const router = useRouter()
const propertyStore = usePropertyStore()

const properties = computed(() => propertyStore.properties)
const isLoading = computed(() => propertyStore.isLoading)
const error = computed(() => propertyStore.error)

const isEditDialogOpen = ref(false)
const selectedProperty = ref<Property | null>(null)
const showAdvancedFilter = ref(false)
const showImportDialog = ref(false)

onMounted(async () => {
  await propertyStore.fetchProperties()
})

const handleEditProperty = (property: Property) => {
  selectedProperty.value = property
  isEditDialogOpen.value = true
}

const handleDeleteProperty = async (property: Property) => {
  try {
    await propertyStore.deleteProperty(property.id)
    await propertyStore.fetchProperties() // Refresh list after delete
    toast({
      title: 'Success',
      description: 'Property berhasil dihapus',
    })
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal menghapus property',
    })
  }
}

const bulkActions = {
  onDelete: async (ids: string[]) => {
    await Promise.all(ids.map((id) => propertyStore.deleteProperty(id)))
    await propertyStore.fetchProperties()
    toast({ title: 'Success', description: `${ids.length} property(ies) deleted` })
  },
}

const filterOptions: FilterOption[] = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'city', label: 'City', type: 'text' },
  { key: 'status', label: 'Status', type: 'text' },
]

const filterOptionsAny = filterOptions as any

const activeFilters = ref<Array<{ key: string; value: string | string[] | null }>>([])
const filterCount = computed(
  () => activeFilters.value.filter((f) => f.value !== null && f.value !== '').length,
)

const filteredProperties = computed(() => {
  let result = Array.isArray(properties.value) ? [...properties.value] : []

  activeFilters.value.forEach((filter) => {
    if (!filter.value || filter.value === '') return
    switch (filter.key) {
      case 'name':
        result = result.filter((p) =>
          p.name?.toLowerCase().includes(String(filter.value).toLowerCase()),
        )
        break
      case 'city':
        result = result.filter((p) =>
          p.city?.toLowerCase().includes(String(filter.value).toLowerCase()),
        )
        break
      case 'status':
        if (Array.isArray(filter.value) && filter.value.length > 0) {
          result = result.filter((p) => filter.value!.includes(p.status as any))
        } else {
          result = result.filter((p) =>
            String(p.status).toLowerCase().includes(String(filter.value).toLowerCase()),
          )
        }
        break
    }
  })

  return result
})

const handleApplyFilters = (filters: Record<string, string | string[]>) => {
  activeFilters.value = Object.entries(filters).map(([key, value]) => ({ key, value }))
  toast({ title: 'Filters Applied', description: `${filterCount.value} filter(s) active` })
}

const handleImportSuccess = (result: unknown) => {
  propertyStore.fetchProperties()
  const imported = (result as { imported?: number } | null)?.imported ?? 0
  toast({ title: 'Import Successful', description: `${imported} properties imported` })
}

const columns: ColumnDef<Property>[] = [
  {
    accessorKey: 'no',
    header: ({ column }) => h(DataTableHeader, { column, title: 'No' }),
    cell: ({ row }) => row.index + 1,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Name' }),
    cell: ({ row }) => row.original.name,
  },
  {
    accessorKey: 'address',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Address' }),
    cell: ({ row }) => row.original.address,
  },
  {
    accessorKey: 'city',
    header: ({ column }) => h(DataTableHeader, { column, title: 'City' }),
    cell: ({ row }) => row.original.city,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Status' }),
    cell: ({ row }) => row.original.status,
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      return h('div', { class: 'relative' }, [
        h(
          DropdownMenu,
          {},
          {
            default: () => [
              h(
                DropdownMenuTrigger,
                { as: Button, variant: 'ghost', size: 'icon' },
                {
                  default: () => h(MoreHorizontal, { class: 'h-4 w-4' }),
                },
              ),
              h(
                DropdownMenuContent,
                { align: 'end' },
                {
                  default: () => [
                    h(
                      DropdownMenuItem,
                      {
                        onClick: () =>
                          router.push({
                            name: 'dashboard.property.detail',
                            params: { id: row.original.id },
                          }),
                      },
                      { default: () => 'View Details' },
                    ),
                    h(
                      DropdownMenuItem,
                      {
                        onClick: () => handleEditProperty(row.original),
                      },
                      { default: () => 'Edit' },
                    ),
                    h(
                      DropdownMenuItem,
                      { onClick: () => handleDeleteProperty(row.original) },
                      { default: () => 'Delete' },
                    ),
                  ],
                },
              ),
            ],
          },
        ),
      ])
    },
  },
]
</script>

<template>
  <div class="space-y-4">
    <DataCard title="Properties" description="Manage your property listings">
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
          <AddProperty @success="propertyStore.fetchProperties" />
        </div>

        <div v-if="isLoading" class="flex justify-center items-center py-4">
          <Spinner class="size-8" />
        </div>
        <div v-else-if="error" class="text-red-500 text-center py-4">{{ error }}</div>
        <DataTableWithBulkActions
          v-else
          :columns="columns"
          :data="filteredProperties"
          filter-column="name"
          :enable-export="true"
          export-filename="properties"
          :bulk-actions="bulkActions"
          @refresh="propertyStore.fetchProperties"
        />
      </template>
    </DataCard>

    <!-- Edit Property Component -->
    <EditProperty
      v-if="selectedProperty"
      :property="selectedProperty"
      :open="isEditDialogOpen"
      @update:open="(v) => (isEditDialogOpen = v)"
      @success="
        () => {
          propertyStore.fetchProperties()
          isEditDialogOpen = false
        }
      "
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
