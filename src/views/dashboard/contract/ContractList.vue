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
import AddContract from './AddContract.vue'
import EditContract from './EditContract.vue'
import type { Contract } from '@/types/Contract'
import { Badge } from '@/components/ui/badge'
import { useContractStore } from '@/stores/ContractStore'
import { toast } from '@/components/ui/toast'
import Spinner from '@/components/ui/spinner/Spinner.vue'
import { useRouter } from 'vue-router'
import { type FilterOption } from '@/composables/useAdvancedFilter'

const router = useRouter()
const contractStore = useContractStore()

const contracts = computed(() => contractStore.contracts)
const isLoading = computed(() => contractStore.isLoading)
const error = computed(() => contractStore.error)

const isEditDialogOpen = ref(false)
const selectedContract = ref<Contract | null>(null)
const showAdvancedFilter = ref(false)
const showImportDialog = ref(false)

// Advanced Filter Options
const filterOptions: FilterOption[] = [
  { key: 'contract_number', label: 'Contract Number', type: 'text' },
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'expired', label: 'Expired' },
      { value: 'terminated', label: 'Terminated' },
      { value: 'pending', label: 'Pending' },
    ],
  },
]

const filterOptionsAny = filterOptions as any

const activeFilters = ref<Array<{ key: string; value: string | string[] | null }>>([])
const filterCount = computed(
  () => activeFilters.value.filter((f) => f.value !== null && f.value !== '').length,
)

const filteredContracts = computed(() => {
  let result = [...contracts.value]

  activeFilters.value.forEach((filter) => {
    if (!filter.value || filter.value === '') return

    switch (filter.key) {
      case 'contract_number':
        if (filter.value != null) {
          result = result.filter((c) =>
            c.contract_number?.toLowerCase().includes(String(filter.value).toLowerCase()),
          )
        }
        break
      case 'status':
        if (Array.isArray(filter.value) && filter.value.length > 0) {
          result = result.filter((c) => filter.value != null && filter.value.includes(c.status))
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

const handleImportSuccess = (result: { imported?: number }) => {
  contractStore.fetchContracts()
  toast({ title: 'Import Successful', description: `${result.imported || 0} contracts imported` })
}

const bulkActionsOptions = {
  onDelete: async (ids: string[]) => {
    for (const id of ids) {
      await contractStore.deleteContract(id)
    }
    await contractStore.fetchContracts()
    toast({ title: 'Success', description: `${ids.length} contract(s) deleted` })
  },
}

onMounted(async () => {
  await contractStore.fetchContracts()
})

const handleEditContract = (contract: Contract) => {
  selectedContract.value = contract
  isEditDialogOpen.value = true
}

const handleDeleteContract = async (contract: Contract) => {
  try {
    await contractStore.deleteContract(contract.id)
    await contractStore.fetchContracts() // Refresh list after delete
    toast({
      title: 'Success',
      description: 'Contract berhasil dihapus',
    })
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal menghapus contract',
    })
  }
}

const columns: ColumnDef<Contract>[] = [
  {
    id: 'select',
    header: ({ table }) =>
      h(Checkbox, {
        checked:
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate'),
        'onUpdate:checked': (value: boolean) => table.toggleAllPageRowsSelected(!!value),
        ariaLabel: 'Select all',
      }),
    cell: ({ row }) =>
      h(Checkbox, {
        checked: row.getIsSelected(),
        'onUpdate:checked': (value: boolean) => row.toggleSelected(!!value),
        ariaLabel: 'Select row',
      }),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'no',
    header: ({ column }) => h(DataTableHeader, { column, title: 'No' }),
    cell: ({ row }) => row.index + 1,
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'contract_number',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Contract Number' }),
    cell: ({ row }) => row.original.contract_number,
  },
  {
    accessorKey: 'tenant_id',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Tenant ID' }),
    cell: ({ row }) => row.original.tenant_id,
  },
  {
    accessorKey: 'monthly_rent_agreed',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Monthly Rent' }),
    cell: ({ row }) => `Rp ${row.original.monthly_rent_agreed.toLocaleString('id-ID')}`,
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
                            name: 'dashboard.contract.detail',
                            params: { id: row.original.id },
                          }),
                      },
                      { default: () => 'View Details' },
                    ),
                    h(
                      DropdownMenuItem,
                      {
                        onClick: () => handleEditContract(row.original),
                      },
                      { default: () => 'Edit' },
                    ),
                    h(
                      DropdownMenuItem,
                      { onClick: () => handleDeleteContract(row.original) },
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
    <DataCard title="Contracts" description="Manage your contract records">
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
          <AddContract @success="contractStore.fetchContracts" />
        </div>

        <!-- Table -->
        <div v-if="isLoading" class="flex justify-center items-center py-4">
          <Spinner class="size-8" />
        </div>
        <div v-else-if="error" class="text-red-500 text-center py-4">{{ error }}</div>
        <DataTableWithBulkActions
          v-else
          :columns="columns"
          :data="filteredContracts"
          filter-column="contract_number"
          :enable-export="true"
          export-filename="contracts"
          :bulk-actions="bulkActionsOptions"
          @refresh="contractStore.fetchContracts"
        />
      </template>
    </DataCard>

    <!-- Edit Contract Component -->
    <EditContract
      v-if="selectedContract"
      :contract="selectedContract"
      :open="isEditDialogOpen"
      @update:open="isEditDialogOpen = $event"
      @success="
        () => {
          contractStore.fetchContracts()
          isEditDialogOpen = false
        }
      "
    />

    <!-- Advanced Filter Dialog -->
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
