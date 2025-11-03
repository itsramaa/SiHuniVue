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
import AddInvoice from './AddInvoice.vue'
import EditInvoice from './EditInvoice.vue'
import type { Invoice } from '@/types/Invoice'
import { Badge } from '@/components/ui/badge'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import { toast } from '@/components/ui/toast'
import Spinner from '@/components/ui/spinner/Spinner.vue'
import { useRouter } from 'vue-router'
import { type FilterOption } from '@/composables/useAdvancedFilter'

const router = useRouter()
const invoiceStore = useInvoiceStore()

const invoices = computed(() => invoiceStore.invoices)
const isLoading = computed(() => invoiceStore.isLoading)
const error = computed(() => invoiceStore.error)

const isEditDialogOpen = ref(false)
const selectedInvoice = ref<Invoice | null>(null)
const showAdvancedFilter = ref(false)
const showImportDialog = ref(false)

// Advanced Filter Options
const filterOptions: FilterOption[] = [
  { key: 'invoice_number', label: 'Invoice Number', type: 'text' },
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect',
    options: [
      { value: 'pending', label: 'Pending' },
      { value: 'paid', label: 'Paid' },
      { value: 'overdue', label: 'Overdue' },
      { value: 'cancelled', label: 'Cancelled' },
    ],
  },
]

const filterOptionsAny = filterOptions as any

const activeFilters = ref<Array<{ key: string; value: string | string[] | null }>>([])
const filterCount = computed(
  () => activeFilters.value.filter((f) => f.value !== null && f.value !== '').length,
)

const filteredInvoices = computed(() => {
  let result = [...invoices.value]

  activeFilters.value.forEach((filter) => {
    if (!filter.value || filter.value === '') return

    switch (filter.key) {
      case 'invoice_number':
        if (filter.value != null) {
          result = result.filter((inv) =>
            inv.invoice_number?.toLowerCase().includes(String(filter.value).toLowerCase()),
          )
        }
        break
      case 'status':
        if (Array.isArray(filter.value) && filter.value.length > 0) {
          result = result.filter((inv) => filter.value != null && filter.value.includes(inv.status))
        }
        break
    }
  })
  return result
})

const handleApplyFilters = (filters: Record<string, string | string[]>) => {
  console.debug('Applied invoice filters payload:', filters)
  activeFilters.value = Object.entries(filters).map(([key, value]) => ({ key, value }))
  toast({ title: 'Filters Applied', description: `${filterCount.value} filter(s) active` })
}

const handleImportSuccess = (result: { imported?: number }) => {
  invoiceStore.fetchInvoices()
  toast({ title: 'Import Successful', description: `${result.imported || 0} invoices imported` })
}

const bulkActionsOptions = {
  onDelete: async (ids: string[]) => {
    for (const id of ids) {
      await invoiceStore.deleteInvoice(id)
    }
    await invoiceStore.fetchInvoices()
    toast({ title: 'Success', description: `${ids.length} invoice(s) deleted` })
  },
}

onMounted(async () => {
  await invoiceStore.fetchInvoices()
})

const handleEditInvoice = (invoice: Invoice) => {
  selectedInvoice.value = invoice
  isEditDialogOpen.value = true
}

const handleDeleteInvoice = async (invoice: Invoice) => {
  try {
    await invoiceStore.deleteInvoice(invoice.id)
    await invoiceStore.fetchInvoices() // Refresh list after delete
    toast({
      title: 'Success',
      description: 'Invoice berhasil dihapus',
    })
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal menghapus invoice',
    })
  }
}

const columns: ColumnDef<Invoice>[] = [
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
    accessorKey: 'invoice_number',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Invoice Number' }),
    cell: ({ row }) => row.original.invoice_number,
  },
  {
    accessorKey: 'tenant_id',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Tenant ID' }),
    cell: ({ row }) => row.original.tenant_id,
  },
  {
    accessorKey: 'total_amount',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Total Amount' }),
    cell: ({ row }) => `Rp ${row.original.total_amount.toLocaleString('id-ID')}`,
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
                            name: 'dashboard.invoice.detail',
                            params: { id: row.original.id },
                          }),
                      },
                      { default: () => 'View Details' },
                    ),
                    h(
                      DropdownMenuItem,
                      {
                        onClick: () => handleEditInvoice(row.original),
                      },
                      { default: () => 'Edit' },
                    ),
                    h(
                      DropdownMenuItem,
                      { onClick: () => handleDeleteInvoice(row.original) },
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
    <DataCard title="Invoices" description="Manage your invoice records">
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
          <AddInvoice @success="invoiceStore.fetchInvoices" />
        </div>

        <!-- Table -->
        <div v-if="isLoading" class="flex justify-center items-center py-4">
          <Spinner class="size-8" />
        </div>
        <div v-else-if="error" class="text-red-500 text-center py-4">{{ error }}</div>
        <DataTableWithBulkActions
          v-else
          :columns="columns"
          :data="filteredInvoices"
          filter-column="invoice_number"
          :enable-export="true"
          export-filename="invoices"
          :bulk-actions="bulkActionsOptions"
          @refresh="invoiceStore.fetchInvoices"
        />
      </template>
    </DataCard>

    <!-- Edit Invoice Component -->
    <EditInvoice
      v-if="selectedInvoice"
      :invoice="selectedInvoice"
      :open="isEditDialogOpen"
      @update:open="isEditDialogOpen = $event"
      @success="
        () => {
          invoiceStore.fetchInvoices()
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
