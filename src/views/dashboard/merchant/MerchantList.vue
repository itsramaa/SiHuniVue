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
import { MoreHorizontal, Filter, Upload } from 'lucide-vue-next'

import DataCard from '@/components/DataCard.vue'
import DataTableWithBulkActions from '@/components/data-table/DataTableWithBulkActions.vue'
import DataTableHeader from '@/components/data-table/DataTableHeader.vue'
import AdvancedFilterDialog from '@/components/AdvancedFilterDialog.vue'
import ImportDataDialog from '@/components/ImportDataDialog.vue'
import AddMerchant from './AddMerchant.vue'
import EditMerchant from './EditMerchant.vue'
import type { Merchant } from '@/types'
import { useMerchantStore } from '@/stores/MerchantStore'
import { toast } from '@/components/ui/toast'
import Spinner from '@/components/ui/spinner/Spinner.vue'
import { useRouter } from 'vue-router'
import { Badge } from '@/components/ui/badge'
import type { FilterOption } from '@/composables/useAdvancedFilter'

const router = useRouter()
const merchantStore = useMerchantStore()

const merchants = computed(() => merchantStore.merchants)
const isLoading = computed(() => merchantStore.isLoading)
const error = computed(() => merchantStore.error)

const isEditDialogOpen = ref(false)
const selectedMerchant = ref<Merchant | null>(null)
const showAdvancedFilter = ref(false)
const showImportDialog = ref(false)

onMounted(async () => {
  await merchantStore.fetchMerchants()
})

const handleEditMerchant = (merchant: Merchant) => {
  selectedMerchant.value = merchant
  isEditDialogOpen.value = true
}

const handleDeleteMerchant = async (merchant: Merchant) => {
  try {
    await merchantStore.deleteMerchant(merchant.id)
    await merchantStore.fetchMerchants()
    toast({ title: 'Success', description: 'Merchant berhasil dihapus' })
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal menghapus merchant',
    })
  }
}

const bulkActions = {
  onDelete: async (ids: string[]) => {
    await Promise.all(ids.map((id) => merchantStore.deleteMerchant(id)))
    await merchantStore.fetchMerchants()
    toast({ title: 'Success', description: `${ids.length} merchant(s) deleted` })
  },
}

const filterOptions: FilterOption[] = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'email', label: 'Email', type: 'text' },
  { key: 'business_type', label: 'Business Type', type: 'text' },
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect',
    options: [
      { value: 'verified', label: 'Verified' },
      { value: 'unverified', label: 'Unverified' },
    ],
  },
]

const filterOptionsAny = filterOptions as any

const activeFilters = ref<Array<{ key: string; value: string | string[] | null }>>([])
const filterCount = computed(
  () => activeFilters.value.filter((f) => f.value !== null && f.value !== '').length,
)

const filteredMerchants = computed(() => {
  let result = Array.isArray(merchants.value) ? [...merchants.value] : []

  activeFilters.value.forEach((filter) => {
    if (!filter.value || filter.value === '') return
    switch (filter.key) {
      case 'name':
        result = result.filter((m) =>
          m.name?.toLowerCase().includes(String(filter.value).toLowerCase()),
        )
        break
      case 'email':
        result = result.filter((m) =>
          m.email?.toLowerCase().includes(String(filter.value).toLowerCase()),
        )
        break
      case 'business_type':
        result = result.filter((m) => m.business_type === filter.value)
        break
      case 'status':
        if (Array.isArray(filter.value) && filter.value.length > 0) {
          const statusLabel = (m: Merchant) => (m.is_verified ? 'verified' : 'unverified')
          result = result.filter((m) => filter.value!.includes(statusLabel(m)))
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
  merchantStore.fetchMerchants()
  const imported = (result as { imported?: number } | null)?.imported ?? 0
  toast({ title: 'Import Successful', description: `${imported} merchants imported` })
}

const columns: ColumnDef<Merchant>[] = [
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
    accessorKey: 'email',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Email' }),
    cell: ({ row }) => row.original.email,
  },
  {
    accessorKey: 'business_type',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Business Type' }),
    cell: ({ row }) => row.original.business_type,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Status' }),
    cell: ({ row }) => (row.original.is_verified ? 'Verified' : 'Unverified'),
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
                { default: () => h(MoreHorizontal, { class: 'h-4 w-4' }) },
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
                            name: 'dashboard.merchants.detail',
                            params: { id: row.original.id },
                          }),
                      },
                      { default: () => 'View Details' },
                    ),
                    h(
                      DropdownMenuItem,
                      { onClick: () => handleEditMerchant(row.original) },
                      { default: () => 'Edit' },
                    ),
                    h(
                      DropdownMenuItem,
                      { onClick: () => handleDeleteMerchant(row.original) },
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
    <DataCard title="Merchants" description="Manage your merchant accounts">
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
          <AddMerchant @success="merchantStore.fetchMerchants" />
        </div>

        <div v-if="isLoading" class="flex justify-center items-center py-4">
          <Spinner class="size-8" />
        </div>
        <div v-else-if="error" class="text-red-500 text-center py-4">{{ error }}</div>
        <DataTableWithBulkActions
          v-else
          :columns="columns"
          :data="filteredMerchants"
          filter-column="email"
          :enable-export="true"
          export-filename="merchants"
          :bulk-actions="bulkActions"
          @refresh="merchantStore.fetchMerchants"
        />
      </template>
    </DataCard>

    <EditMerchant
      v-if="selectedMerchant"
      :merchant="selectedMerchant"
      :open="isEditDialogOpen"
      @update:open="(v) => (isEditDialogOpen = v)"
      @success="
        () => {
          merchantStore.fetchMerchants()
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
