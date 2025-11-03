<script setup lang="ts" generic="TData, TValue">
import { ref, computed } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import { FlexRender } from '@tanstack/vue-table'
import { ArrowUpDown } from 'lucide-vue-next'
import { h } from 'vue'
import { useVueTableState } from './useVueTableState'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import DataTablePagination from './DataTablePagination.vue'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { exportToCSV, exportToExcel, exportToPDF } from '@/utils/exportData'
import { toast } from '@/components/ui/toast'
import ColumnVisibilityMenu from './ColumnVisibilityMenu.vue'
import ExportMenu from './ExportMenu.vue'

const props = withDefaults(
  defineProps<{
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    filterColumn?: string
    enableExport?: boolean
    exportFilename?: string
  }>(),
  {
    filterColumn: 'email',
    enableExport: true,
    exportFilename: 'export',
  },
)

const { table } = useVueTableState({
  data: props.data,
  columns: props.columns,
  getRowId: (row: any) => String(row?.id ?? ''),
})

const handleExport = async (format: 'csv' | 'excel' | 'pdf') => {
  try {
    const selectedRows = table.getFilteredSelectedRowModel().rows
    const rowsToExport = selectedRows.length > 0 
      ? selectedRows.map((row) => row.original)
      : table.getFilteredRowModel().rows.map((row) => row.original)

    if (rowsToExport.length === 0) {
      toast({
        title: 'Tidak Ada Data',
        description: 'Tidak ada data untuk diekspor.',
        variant: 'destructive',
      })
      return
    }

    const filename = `${props.exportFilename}_${new Date().toISOString().split('T')[0]}`

    switch (format) {
      case 'csv':
        exportToCSV(rowsToExport, `${filename}.csv`)
        break
      case 'excel':
        exportToExcel(rowsToExport, { filename: `${filename}.xlsx` })
        break
      case 'pdf':
        exportToPDF(rowsToExport, { filename: `${filename}.pdf` })
        break
    }

    toast({
      title: 'Export Berhasil',
      description: `Data berhasil diekspor ke format ${format.toUpperCase()}.`,
    })
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Gagal mengekspor data',
      variant: 'destructive',
    })
  }
}
</script>

<template>
  <div class="space-y-4">
    <!-- Search & Actions -->
    <div class="flex items-center justify-between">
      <Input
        :placeholder="`Filter ${filterColumn}...`"
        :model-value="(table.getColumn(filterColumn)?.getFilterValue() as string) ?? ''"
        class="max-w-sm"
        @update:model-value="table.getColumn(filterColumn)?.setFilterValue($event)"
      />
      <div class="flex items-center gap-2">
        <!-- Export Dropdown -->
        <ExportMenu v-if="enableExport" :on-export="handleExport" />

        <!-- Column Visibility -->
        <ColumnVisibilityMenu :table="table" />
      </div>
    </div>

    <!-- Table -->
    <div class="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
            <TableHead v-for="header in headerGroup.headers" :key="header.id">
              <FlexRender
                v-if="!header.isPlaceholder"
                :render="header.column.columnDef.header"
                :props="header.getContext()"
              />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="table.getRowModel().rows?.length">
            <template v-for="row in table.getRowModel().rows" :key="row.id">
              <TableRow :data-state="row.getIsSelected() && 'selected'">
                <TableCell v-for="cell in row.getVisibleCells()" :key="cell.id">
                  <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
                </TableCell>
              </TableRow>
              <TableRow v-if="row.getIsExpanded()">
                <TableCell :colspan="row.getAllCells().length">
                  {{ JSON.stringify(row.original) }}
                </TableCell>
              </TableRow>
            </template>
          </template>

          <TableRow v-else>
            <TableCell :colspan="props.columns.length" class="h-24 text-center"> No results. </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <div class="flex items-center justify-end space-x-2 py-4">
      <div class="flex-1 text-sm text-muted-foreground">
        {{ table.getFilteredSelectedRowModel().rows.length }} of
        {{ table.getFilteredRowModel().rows.length }} row(s) selected.
      </div>
      <DataTablePagination :table="table" />
    </div>
  </div>
</template>

