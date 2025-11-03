<script setup lang="ts">
import { ref, onMounted, h, computed } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal, Filter, Upload } from 'lucide-vue-next'

import DataCard from '@/components/DataCard.vue'
import DataTableWithBulkActions from '@/components/data-table/DataTableWithBulkActions.vue'
import DataTableHeader from '@/components/data-table/DataTableHeader.vue'
import AdvancedFilterDialog from '@/components/AdvancedFilterDialog.vue'
import ImportDataDialog from '@/components/ImportDataDialog.vue'
import AddTenant from './AddTenant.vue'
import EditTenant from './EditTenant.vue'
import type { Tenant } from '@/types/Tenant'
import { Badge } from '@/components/ui/badge'
import { useTenantStore } from '@/stores/TenantStore'
import { toast } from '@/components/ui/toast'
import Spinner from '@/components/ui/spinner/Spinner.vue'
import { useRouter } from 'vue-router'
import { type FilterOption } from '@/composables/useAdvancedFilter'

const router = useRouter()
const tenantStore = useTenantStore()

const tenants = computed(() => tenantStore.tenants)
const isLoading = computed(() => tenantStore.isLoading)
const error = computed(() => tenantStore.error)

const isEditDialogOpen = ref(false)
const selectedTenant = ref<Tenant | null>(null)
const showAdvancedFilter = ref(false)
const showImportDialog = ref(false)

// Advanced Filter Options
const filterOptions: FilterOption[] = [
  {
    key: 'full_name',
    label: 'Full Name',
    type: 'text',
  },
  {
    key: 'city',
    label: 'City',
    type: 'select',
    options: [
      { value: 'Jakarta', label: 'Jakarta' },
      { value: 'Bandung', label: 'Bandung' },
      { value: 'Surabaya', label: 'Surabaya' },
    ],
  },
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'inactive', label: 'Inactive' },
    ],
  },
  {
    key: 'gender',
    label: 'Gender',
    type: 'select',
    options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' },
    ],
  },
]

const filterOptionsAny = filterOptions as any

const activeFilters = ref<Array<{ key: string; value: string | string[] | null }>>([])
const filterCount = computed(
  () => activeFilters.value.filter((f) => f.value !== null && f.value !== '').length,
)

const filteredTenants = computed(() => {
  let result = [...tenants.value]

  activeFilters.value.forEach((filter) => {
    if (!filter.value || filter.value === '') return

    switch (filter.key) {
      case 'full_name':
        if (filter.value != null) {
          result = result.filter((t) =>
            t.full_name?.toLowerCase().includes(String(filter.value).toLowerCase()),
          )
        }
        break
      case 'city':
        if (filter.value != null) {
          result = result.filter((t) => t.city === filter.value)
        }
        break
      case 'status':
        if (Array.isArray(filter.value) && filter.value.length > 0) {
          result = result.filter((t) => filter.value != null && filter.value.includes(t.status))
        }
        break
      case 'gender':
        if (filter.value != null) {
          result = result.filter((t) => t.gender === filter.value)
        }
        break
    }
  })

  return result
})

const handleApplyFilters = (filters: Record<string, string | string[]>) => {
  activeFilters.value = Object.entries(filters).map(([key, value]) => ({ key, value }))
  toast({
    title: 'Filters Applied',
    description: `${filterCount.value} filter(s) active`,
  })
}

const handleImportSuccess = (result: { imported?: number }) => {
  tenantStore.fetchTenants()
  toast({
    title: 'Import Successful',
    description: `${result.imported || 0} tenants imported`,
  })
}

// Bulk Actions Options
const bulkActionsOptions = {
  onDelete: async (ids: string[]) => {
    for (const id of ids) {
      await tenantStore.deleteTenant(id)
    }
    await tenantStore.fetchTenants()
  },
  onUpdateStatus: async (ids: string[], status: string) => {
    toast({
      title: 'Status Updated',
      description: `${ids.length} tenants updated to ${status}`,
    })
  },
}

onMounted(async () => {
  await tenantStore.fetchTenants()
})

const handleEditTenant = (tenant: Tenant) => {
  selectedTenant.value = tenant
  isEditDialogOpen.value = true
}

const handleDeleteTenant = async (tenant: Tenant) => {
  try {
    await tenantStore.deleteTenant(tenant.id)
    await tenantStore.fetchTenants() // Refresh list after delete
    toast({
      title: 'Success',
      description: 'Tenant berhasil dihapus',
    })
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal menghapus tenant',
    })
  }
}

const columns: ColumnDef<Tenant>[] = [
  {
    accessorKey: 'no',
    header: ({ column }) => h(DataTableHeader, { column, title: 'No' }),
    cell: ({ row }) => row.index + 1,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'full_name',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Full Name' }),
    cell: ({ row }) => row.original.full_name,
  },
  {
    accessorKey: 'id_card_number',
    header: ({ column }) => h(DataTableHeader, { column, title: 'ID Card Number' }),
    cell: ({ row }) => row.original.id_card_number,
  },
  {
    accessorKey: 'gender',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Gender' }),
    cell: ({ row }) => row.original.gender,
  },
  {
    accessorKey: 'emergency_contact_phone',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Kontak Darurat' }),
    cell: ({ row }) => row.original.emergency_contact_phone,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Status' }),
    cell: ({ row }) => {
      const status = row.original.status
      return h(
        Badge,
        {
          variant: status === 'active' ? 'default' : 'outline',
        },
        () => (status === 'active' ? 'Aktif' : 'Tidak Aktif'),
      )
    },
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
                            name: 'dashboard.tenant.detail',
                            params: { id: row.original.id },
                          }),
                      },
                      { default: () => 'View Details' },
                    ),
                    h(
                      DropdownMenuItem,
                      {
                        onClick: () => handleEditTenant(row.original),
                      },
                      { default: () => 'Edit' },
                    ),
                    h(
                      DropdownMenuItem,
                      { onClick: () => handleDeleteTenant(row.original) },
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
    <DataCard title="Tenants" description="Manage your tenant accounts">
      <template #default>
        <!-- Action Buttons -->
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
          <AddTenant @success="tenantStore.fetchTenants" />
        </div>

        <!-- Table -->
        <div v-if="isLoading" class="flex justify-center items-center py-4">
          <Spinner class="size-8" />
        </div>
        <div v-else-if="error" class="text-red-500 text-center py-4">{{ error }}</div>
        <DataTableWithBulkActions
          v-else
          :columns="columns"
          :data="filteredTenants"
          filter-column="full_name"
          :enable-export="true"
          export-filename="tenants"
          :bulk-actions="bulkActionsOptions"
          @refresh="tenantStore.fetchTenants"
        />
      </template>
    </DataCard>

    <!-- Edit Tenant Component -->
    <EditTenant
      v-if="selectedTenant"
      :tenant="selectedTenant"
      :open="isEditDialogOpen"
      @update:open="isEditDialogOpen = $event"
      @success="
        () => {
          tenantStore.fetchTenants()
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
