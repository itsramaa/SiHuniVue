import { ref } from 'vue'
import type {
  ColumnDef,
  ColumnFiltersState,
  ExpandedState,
  SortingState,
  VisibilityState,
} from '@tanstack/vue-table'
import {
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
} from '@tanstack/vue-table'
import { valueUpdater } from '@/lib/utils'

export function useVueTableState<TData, TValue>(params: {
  data: TData[]
  columns: ColumnDef<TData, TValue>[]
  getRowId?: (row: TData) => string
}) {
  const sorting = ref<SortingState>([])
  const columnFilters = ref<ColumnFiltersState>([])
  const columnVisibility = ref<VisibilityState>({})
  const rowSelection = ref({})
  const expanded = ref<ExpandedState>({})

  const table = useVueTable({
    data: params.data,
    columns: params.columns,
    enableRowSelection: true,
    getRowId: (row: TData, index) => {
      if (typeof params.getRowId === 'function') return params.getRowId(row)
      const anyRow: any = row as any
      if (anyRow && anyRow.id != null) return String(anyRow.id)
      return String(index)
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    onSortingChange: (updater) => valueUpdater(updater, sorting),
    onColumnFiltersChange: (updater) => valueUpdater(updater, columnFilters),
    onColumnVisibilityChange: (updater) => valueUpdater(updater, columnVisibility),
    onRowSelectionChange: (updater) => valueUpdater(updater, rowSelection),
    onExpandedChange: (updater) => valueUpdater(updater, expanded),
    state: {
      get sorting() {
        return sorting.value
      },
      get columnFilters() {
        return columnFilters.value
      },
      get columnVisibility() {
        return columnVisibility.value
      },
      get rowSelection() {
        return rowSelection.value
      },
      get expanded() {
        return expanded.value
      },
    },
  })

  return { table, sorting, columnFilters, columnVisibility, rowSelection, expanded }
}


