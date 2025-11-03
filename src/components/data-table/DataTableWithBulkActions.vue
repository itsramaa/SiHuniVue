<script setup lang="ts" generic="TData extends { id: string }, TValue">
import { ref, watch, computed, h } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import DataTableWithExport from './DataTableWithExport.vue'
import { useBulkActions } from '@/composables/useBulkActions'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Trash2, Edit, FileDown, CheckSquare, Square } from 'lucide-vue-next'
import { Checkbox } from '@/components/ui/checkbox'
import type { BulkActionOptions } from '@/composables/useBulkActions'

const props = defineProps<{
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  filterColumn?: string
  enableExport?: boolean
  exportFilename?: string
  bulkActions?: BulkActionOptions<TData>
}>()

const emit = defineEmits<{
  'selection-change': [ids: string[]]
  'refresh': []
}>()

const selectedIds = ref<string[]>([])
const items = ref<TData[]>(props.data)

// Use bulk actions composable
const {
  isProcessing,
  selectedItems,
  hasSelection,
  selectAll,
  deselectAll,
  toggleSelection,
  bulkDelete,
  bulkUpdateStatus,
  bulkExport,
} = useBulkActions(items as any, selectedIds, props.bulkActions || {})

// Watch for data changes
watch(() => props.data, (newData) => {
  items.value = newData
}, { deep: true })

// Emit selection changes
watch(selectedIds, (ids) => {
  emit('selection-change', ids)
})

// Add checkbox column if bulk actions enabled
const columnsWithCheckbox = computed(() => {
  if (!props.bulkActions) return props.columns

  const checkboxColumn: ColumnDef<TData, TValue> = {
    id: 'select',
    header: ({ table }: any) => {
      return h(Checkbox, {
        checked: table.getIsAllPageRowsSelected(),
        indeterminate: table.getIsSomePageRowsSelected(),
        'onUpdate:checked': (checked: boolean) => {
          table.toggleAllPageRowsSelected(!!checked)
          if (checked) {
            selectAll()
          } else {
            deselectAll()
          }
        },
      })
    },
    cell: ({ row }: any) => {
      return h(Checkbox, {
        checked: row.getIsSelected(),
        'onUpdate:checked': (checked: boolean) => {
          row.toggleSelected(!!checked)
          toggleSelection(row.original.id)
        },
      })
    },
    enableSorting: false,
    enableHiding: false,
  }

  return [checkboxColumn, ...props.columns]
})
</script>


<template>
  <div class="space-y-4">
    <!-- Bulk Actions Bar -->
    <div
      v-if="hasSelection && bulkActions"
      class="flex items-center justify-between p-3 bg-muted rounded-lg border"
    >
      <div class="flex items-center gap-2">
        <span class="text-sm font-medium">
          {{ selectedIds.length }} item dipilih
        </span>
      </div>
      <div class="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline" size="sm">
              <Edit class="mr-2 h-4 w-4" />
              Aksi Bulk
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem @click="bulkExport('csv')">
              <FileDown class="mr-2 h-4 w-4" />
              Export ke CSV
            </DropdownMenuItem>
            <DropdownMenuItem @click="bulkExport('excel')">
              <FileDown class="mr-2 h-4 w-4" />
              Export ke Excel
            </DropdownMenuItem>
            <DropdownMenuItem @click="bulkExport('pdf')">
              <FileDown class="mr-2 h-4 w-4" />
              Export ke PDF
            </DropdownMenuItem>
            <DropdownMenuSeparator v-if="bulkActions.onUpdateStatus" />
            <DropdownMenuItem
              v-if="bulkActions.onUpdateStatus"
              @click="bulkUpdateStatus('active')"
            >
              Update Status: Active
            </DropdownMenuItem>
            <DropdownMenuItem
              v-if="bulkActions.onUpdateStatus"
              @click="bulkUpdateStatus('inactive')"
            >
              Update Status: Inactive
            </DropdownMenuItem>
            <DropdownMenuSeparator v-if="bulkActions.onDelete" />
            <DropdownMenuItem
              v-if="bulkActions.onDelete"
              class="text-destructive"
              @click="bulkDelete().then(() => emit('refresh'))"
            >
              <Trash2 class="mr-2 h-4 w-4" />
              Hapus
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="ghost" size="sm" @click="deselectAll">
          <Square class="mr-2 h-4 w-4" />
          Batal Pilih
        </Button>
      </div>
    </div>

    <!-- Data Table with Export -->
    <DataTableWithExport
      :columns="columnsWithCheckbox"
      :data="data"
      :filter-column="filterColumn"
      :enable-export="enableExport"
      :export-filename="exportFilename"
    />
  </div>
</template>

