import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from '@/components/ui/toast'
import { logger } from '@/lib/logger'

/**
 * Composable for handling delete operations
 * Implements Single Responsibility Principle - only handles deletion logic
 */
export function useDelete<T extends { id: string }>(
  deleteFn: (id: string) => Promise<void>,
  options: {
    entityName: string
    redirectTo?: string
    onSuccess?: () => void | Promise<void>
    onError?: (error: unknown) => void
  } = { entityName: 'Item' },
) {
  const router = useRouter()
  const isDeleting = ref(false)
  const error = ref<string | null>(null)

  const handleDelete = async (item: T) => {
    if (!item?.id) {
      error.value = `Invalid ${options.entityName.toLowerCase()} ID`
      return false
    }

    try {
      isDeleting.value = true
      error.value = null

      await deleteFn(item.id)

      toast({
        title: 'Success',
        description: `${options.entityName} deleted successfully`,
      })

      if (options.onSuccess) {
        await options.onSuccess()
      }

      if (options.redirectTo) {
        router.push(options.redirectTo)
      }

      return true
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : `Failed to delete ${options.entityName.toLowerCase()}`
      error.value = errorMessage

      toast({
        title: 'Failed',
        description: errorMessage,
        variant: 'destructive',
      })

      logger.error('useDelete', `Failed to delete ${options.entityName}`, err)

      if (options.onError) {
        options.onError(err)
      }

      return false
    } finally {
      isDeleting.value = false
    }
  }

  return {
    isDeleting,
    error,
    handleDelete,
  }
}

