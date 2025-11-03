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
import AddPayment from './AddPayment.vue'
import EditPayment from './EditPayment.vue'
import type { Payment } from '@/types/Payment'
import { Badge } from '@/components/ui/badge'
import { usePaymentStore } from '@/stores/PaymentStore'
import { toast } from '@/components/ui/toast'
import Spinner from '@/components/ui/spinner/Spinner.vue'
import { useRouter } from 'vue-router'
import { type FilterOption } from '@/composables/useAdvancedFilter'

const router = useRouter()
const paymentStore = usePaymentStore()

const payments = computed(() => paymentStore.payments)
const isLoading = computed(() => paymentStore.isLoading)
const error = computed(() => paymentStore.error)

const isEditDialogOpen = ref(false)
const selectedPayment = ref<Payment | null>(null)
const showAdvancedFilter = ref(false)
const showImportDialog = ref(false)

// Advanced Filter Options
const filterOptions: FilterOption[] = [
  {
    key: 'payment_method',
    label: 'Payment Method',
    type: 'select',
    options: [
      { value: 'cash', label: 'Cash' },
      { value: 'bank_transfer', label: 'Bank Transfer' },
      { value: 'credit_card', label: 'Credit Card' },
      { value: 'e_wallet', label: 'E-Wallet' },
    ],
  },
  {
    key: 'payment_status',
    label: 'Payment Status',
    type: 'multiselect',
    options: [
      { value: 'pending', label: 'Pending' },
      { value: 'completed', label: 'Completed' },
      { value: 'failed', label: 'Failed' },
      { value: 'refunded', label: 'Refunded' },
    ],
  },
]

const filterOptionsAny = filterOptions as any

const activeFilters = ref<Array<{ key: string; value: string | string[] | null }>>([])
const filterCount = computed(
  () => activeFilters.value.filter((f) => f.value !== null && f.value !== '').length,
)

const filteredPayments = computed(() => {
  let result = [...payments.value]

  activeFilters.value.forEach((filter) => {
    if (!filter.value || filter.value === '') return

    switch (filter.key) {
      case 'payment_method':
        if (filter.value != null) {
          result = result.filter((p) => p.payment_method === filter.value)
        }
        break
      case 'payment_status':
        if (Array.isArray(filter.value) && filter.value.length > 0) {
          result = result.filter(
            (p) => filter.value != null && filter.value.includes(p.payment_status),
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

const handleImportSuccess = (result: { imported?: number }) => {
  paymentStore.fetchPayments()
  toast({ title: 'Import Successful', description: `${result.imported || 0} payments imported` })
}

const bulkActionsOptions = {
  onDelete: async (ids: string[]) => {
    for (const id of ids) {
      await paymentStore.deletePayment(id)
    }
    await paymentStore.fetchPayments()
    toast({ title: 'Success', description: `${ids.length} payment(s) deleted` })
  },
}

onMounted(async () => {
  await paymentStore.fetchPayments()
})

const handleEditPayment = (payment: Payment) => {
  selectedPayment.value = payment
  isEditDialogOpen.value = true
}

const handleDeletePayment = async (payment: Payment) => {
  try {
    await paymentStore.deletePayment(payment.id)
    await paymentStore.fetchPayments() // Refresh list after delete
    toast({
      title: 'Success',
      description: 'Payment berhasil dihapus',
    })
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal menghapus payment',
    })
  }
}

const columns: ColumnDef<Payment>[] = [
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
    accessorKey: 'invoice_id',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Invoice ID' }),
    cell: ({ row }) => row.original.invoice_id,
  },
  {
    accessorKey: 'amount',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Amount' }),
    cell: ({ row }) => `Rp ${row.original.amount.toLocaleString('id-ID')}`,
  },
  {
    accessorKey: 'payment_method',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Payment Method' }),
    cell: ({ row }) => row.original.payment_method,
  },
  {
    accessorKey: 'payment_status',
    header: ({ column }) => h(DataTableHeader, { column, title: 'Status' }),
    cell: ({ row }) => row.original.payment_status,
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
                            name: 'dashboard.payment.detail',
                            params: { id: row.original.id },
                          }),
                      },
                      { default: () => 'View Details' },
                    ),
                    h(
                      DropdownMenuItem,
                      {
                        onClick: () => handleEditPayment(row.original),
                      },
                      { default: () => 'Edit' },
                    ),
                    h(
                      DropdownMenuItem,
                      { onClick: () => handleDeletePayment(row.original) },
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
    <DataCard title="Payments" description="Manage your payment records">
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
          <AddPayment @success="paymentStore.fetchPayments" />
        </div>

        <!-- Table -->
        <div v-if="isLoading" class="flex justify-center items-center py-4">
          <Spinner class="size-8" />
        </div>
        <div v-else-if="error" class="text-red-500 text-center py-4">{{ error }}</div>
        <DataTableWithBulkActions
          v-else
          :columns="columns"
          :data="filteredPayments"
          filter-column="invoice_id"
          :enable-export="true"
          export-filename="payments"
          :bulk-actions="bulkActionsOptions"
          @refresh="paymentStore.fetchPayments"
        />
      </template>
    </DataCard>

    <!-- Edit Payment Component -->
    <EditPayment
      v-if="selectedPayment"
      :payment="selectedPayment"
      :open="isEditDialogOpen"
      @update:open="isEditDialogOpen = $event"
      @success="
        () => {
          paymentStore.fetchPayments()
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
