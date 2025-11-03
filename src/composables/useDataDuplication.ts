/**
 * Composable for data duplication functionality
 * Supports duplicating properties, contracts, and other entities
 */

import { ref } from 'vue'
import type { Ref } from 'vue'
import { toast } from '@/components/ui/toast'

export interface DuplicateOptions {
  includeRelations?: boolean
  resetDates?: boolean
  resetIds?: boolean
}

export function useDataDuplication<T extends Record<string, any>>(
  entity: Ref<T | null>,
  duplicateFunction?: (data: T, options?: DuplicateOptions) => Promise<T>,
) {
  const isDuplicating = ref(false)
  const duplicationProgress = ref(0)

  const duplicate = async (
    options: DuplicateOptions = {},
  ): Promise<T | null> => {
    if (!entity.value) {
      toast({
        title: 'Error',
        description: 'No entity selected for duplication',
        variant: 'destructive',
      })
      return null
    }

    if (!duplicateFunction) {
      toast({
        title: 'Error',
        description: 'Duplicate function not provided',
        variant: 'destructive',
      })
      return null
    }

    isDuplicating.value = true
    duplicationProgress.value = 0

    try {
      // Prepare data for duplication
      const dataToDuplicate = { ...entity.value }

      // Reset IDs if needed
      if (options.resetIds) {
        delete dataToDuplicate.id
        delete dataToDuplicate.created_at
        delete dataToDuplicate.updated_at
      }

      // Reset dates if needed
      if (options.resetDates) {
        delete dataToDuplicate.created_at
        delete dataToDuplicate.updated_at
        if (dataToDuplicate.start_date) {
          dataToDuplicate.start_date = new Date().toISOString()
        }
        if (dataToDuplicate.end_date) {
          delete dataToDuplicate.end_date
        }
      }

      // Remove relations if not including them
      if (!options.includeRelations) {
        // Remove common relation fields
        const relationFields = ['tenant_id', 'property_id', 'room_id', 'contract_id', 'invoice_id', 'payment_id']
        relationFields.forEach((field) => {
          if (field in dataToDuplicate && options.resetIds) {
            delete dataToDuplicate[field]
          }
        })
      }

      // Add "Copy" suffix to name/title fields
      const nameFields = ['name', 'title', 'property_name', 'tenant_name']
      nameFields.forEach((field) => {
        if (dataToDuplicate[field]) {
          dataToDuplicate[field] = `${dataToDuplicate[field]} (Copy)`
        }
      })

      duplicationProgress.value = 50

      // Call duplicate function
      const duplicated = await duplicateFunction(dataToDuplicate, options)

      duplicationProgress.value = 100

      toast({
        title: 'Duplikasi Berhasil',
        description: 'Data berhasil diduplikasi.',
      })

      return duplicated
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Gagal menduplikasi data',
        variant: 'destructive',
      })
      return null
    } finally {
      isDuplicating.value = false
      duplicationProgress.value = 0
    }
  }

  return {
    isDuplicating,
    duplicationProgress,
    duplicate,
  }
}

