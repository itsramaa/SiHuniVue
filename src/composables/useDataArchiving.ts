/**
 * Composable for data archiving functionality
 * Supports archiving old contracts, invoices, and restoring archived data
 */

import { ref, computed } from 'vue'
import type { Ref } from 'vue'
import { toast } from '@/components/ui/toast'

export interface ArchiveOptions {
  archiveDate?: Date
  reason?: string
}

export interface ArchiveResult {
  success: boolean
  archived: number
  errors: string[]
}

export function useDataArchiving<T extends { id: string; archived_at?: string | null }>(
  items: Ref<T[]>,
  archiveFunction?: (ids: string[], options?: ArchiveOptions) => Promise<void>,
  restoreFunction?: (ids: string[]) => Promise<void>,
  deleteFunction?: (ids: string[]) => Promise<void>,
) {
  const isArchiving = ref(false)
  const archiveProgress = ref(0)
  const selectedIds = ref<string[]>([])

  const archivedItems = computed(() => {
    return items.value.filter((item) => item.archived_at !== null && item.archived_at !== undefined)
  })

  const activeItems = computed(() => {
    return items.value.filter((item) => !item.archived_at)
  })

  const selectedItems = computed(() => {
    return items.value.filter((item) => selectedIds.value.includes(item.id))
  })

  const archive = async (
    ids: string[],
    options: ArchiveOptions = {},
  ): Promise<ArchiveResult> => {
    if (!archiveFunction || ids.length === 0) {
      return { success: false, archived: 0, errors: ['No items selected or archive function not provided'] }
    }

    isArchiving.value = true
    archiveProgress.value = 0
    const errors: string[] = []
    let archived = 0

    try {
      await archiveFunction(ids, {
        archiveDate: options.archiveDate || new Date(),
        reason: options.reason || 'Archived by user',
      })

      archived = ids.length
      archiveProgress.value = 100
      selectedIds.value = []

      toast({
        title: 'Data Diarsipkan',
        description: `${archived} item berhasil diarsipkan.`,
      })

      return { success: true, archived, errors: [] }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'Archive failed')
      return { success: false, archived, errors }
    } finally {
      isArchiving.value = false
      archiveProgress.value = 0
    }
  }

  const restore = async (ids: string[]): Promise<ArchiveResult> => {
    if (!restoreFunction || ids.length === 0) {
      return { success: false, archived: 0, errors: ['No items selected or restore function not provided'] }
    }

    isArchiving.value = true
    archiveProgress.value = 0
    const errors: string[] = []
    let restored = 0

    try {
      await restoreFunction(ids)
      restored = ids.length
      archiveProgress.value = 100

      toast({
        title: 'Data Dipulihkan',
        description: `${restored} item berhasil dipulihkan.`,
      })

      return { success: true, archived: restored, errors: [] }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'Restore failed')
      return { success: false, archived: restored, errors }
    } finally {
      isArchiving.value = false
      archiveProgress.value = 0
    }
  }

  const deletePermanently = async (ids: string[]): Promise<ArchiveResult> => {
    if (!deleteFunction || ids.length === 0) {
      return { success: false, archived: 0, errors: ['No items selected or delete function not provided'] }
    }

    isArchiving.value = true
    archiveProgress.value = 0
    const errors: string[] = []
    let deleted = 0

    try {
      await deleteFunction(ids)
      deleted = ids.length
      archiveProgress.value = 100

      toast({
        title: 'Data Dihapus Permanen',
        description: `${deleted} item berhasil dihapus permanen.`,
        variant: 'destructive',
      })

      return { success: true, archived: deleted, errors: [] }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'Delete failed')
      return { success: false, archived: deleted, errors }
    } finally {
      isArchiving.value = false
      archiveProgress.value = 0
    }
  }

  const selectItem = (id: string) => {
    if (selectedIds.value.includes(id)) {
      selectedIds.value = selectedIds.value.filter((itemId) => itemId !== id)
    } else {
      selectedIds.value.push(id)
    }
  }

  const selectAll = () => {
    selectedIds.value = items.value.map((item) => item.id)
  }

  const deselectAll = () => {
    selectedIds.value = []
  }

  return {
    isArchiving,
    archiveProgress,
    archivedItems,
    activeItems,
    selectedItems,
    selectedIds,
    archive,
    restore,
    deletePermanently,
    selectItem,
    selectAll,
    deselectAll,
  }
}

