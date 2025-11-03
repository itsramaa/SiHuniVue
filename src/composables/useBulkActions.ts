/**
 * Composable for bulk actions functionality
 * Supports bulk delete, bulk update status, and bulk export
 */

import { ref, computed } from 'vue'
import type { Ref } from 'vue'
import { exportToCSV, exportToExcel, exportToPDF } from '@/utils/exportData'

export interface BulkActionOptions {
  onDelete?: (ids: string[]) => Promise<void>
  onUpdateStatus?: (ids: string[], status: string) => Promise<void>
  onExport?: (ids: string[]) => Promise<void>
}

export function useBulkActions<T extends { id: string }>(
  items: Ref<T[]>,
  selectedIds: Ref<string[]>,
  options: BulkActionOptions = {},
) {
  const isProcessing = ref(false)
  const actionProgress = ref(0)

  const selectedItems = computed(() => {
    return items.value.filter((item) => selectedIds.value.includes(item.id))
  })

  const hasSelection = computed(() => {
    return selectedIds.value.length > 0
  })

  const selectAll = () => {
    selectedIds.value = items.value.map((item) => item.id)
  }

  const deselectAll = () => {
    selectedIds.value = []
  }

  const toggleSelection = (id: string) => {
    const index = selectedIds.value.indexOf(id)
    if (index > -1) {
      selectedIds.value.splice(index, 1)
    } else {
      selectedIds.value.push(id)
    }
  }

  const bulkDelete = async (): Promise<{ success: boolean; deleted: number; errors: string[] }> => {
    if (!options.onDelete || selectedIds.value.length === 0) {
      return { success: false, deleted: 0, errors: ['No items selected'] }
    }

    isProcessing.value = true
    actionProgress.value = 0
    const errors: string[] = []
    let deleted = 0

    try {
      await options.onDelete(selectedIds.value)
      deleted = selectedIds.value.length
      selectedIds.value = []
      actionProgress.value = 100
      
      return { success: true, deleted, errors: [] }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'Bulk delete failed')
      return { success: false, deleted, errors }
    } finally {
      isProcessing.value = false
      actionProgress.value = 0
    }
  }

  const bulkUpdateStatus = async (
    status: string,
  ): Promise<{ success: boolean; updated: number; errors: string[] }> => {
    if (!options.onUpdateStatus || selectedIds.value.length === 0) {
      return { success: false, updated: 0, errors: ['No items selected'] }
    }

    isProcessing.value = true
    actionProgress.value = 0
    const errors: string[] = []
    let updated = 0

    try {
      await options.onUpdateStatus(selectedIds.value, status)
      updated = selectedIds.value.length
      actionProgress.value = 100
      
      return { success: true, updated, errors: [] }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'Bulk update failed')
      return { success: false, updated, errors }
    } finally {
      isProcessing.value = false
      actionProgress.value = 0
    }
  }

  const bulkExport = async (
    format: 'csv' | 'excel' | 'pdf',
    filename?: string,
  ): Promise<void> => {
    if (selectedItems.value.length === 0) {
      throw new Error('No items selected for export')
    }

    const data = selectedItems.value
    const defaultFilename = `export_${new Date().toISOString().split('T')[0]}`

    switch (format) {
      case 'csv':
        exportToCSV(data, `${filename || defaultFilename}.csv`)
        break
      case 'excel':
        exportToExcel(data, { filename: `${filename || defaultFilename}.xlsx` })
        break
      case 'pdf':
        exportToPDF(data, { filename: `${filename || defaultFilename}.pdf` })
        break
    }
  }

  return {
    isProcessing,
    actionProgress,
    selectedItems,
    hasSelection,
    selectAll,
    deselectAll,
    toggleSelection,
    bulkDelete,
    bulkUpdateStatus,
    bulkExport,
  }
}

