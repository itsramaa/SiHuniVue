import { ref } from 'vue'
import { toast } from '@/components/ui/toast'
import { logger } from '@/lib/logger'

/**
 * Composable for async operations with loading and error states
 * Implements Single Responsibility Principle - only handles async operation state
 * 
 * @template T - Return type of the operation
 */
export function useAsyncOperation<T = any>(
  operation: () => Promise<T>,
  options: {
    successMessage?: string
    errorMessage?: string
    showSuccessToast?: boolean
    showErrorToast?: boolean
    onSuccess?: (result: T) => void | Promise<void>
    onError?: (error: unknown) => void
  } = {},
) {
  const {
    successMessage,
    errorMessage,
    showSuccessToast = true,
    showErrorToast = true,
    onSuccess,
    onError,
  } = options

  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const data = ref<T | null>(null)

  const execute = async (): Promise<T | null> => {
    isLoading.value = true
    error.value = null
    data.value = null

    try {
      const result = await operation()
      data.value = result

      if (showSuccessToast && successMessage) {
        toast({
          title: 'Success',
          description: successMessage,
        })
      }

      if (onSuccess) {
        await onSuccess(result)
      }

      return result
    } catch (err) {
      const errorMsg = err instanceof Error 
        ? err.message 
        : (errorMessage || 'An error occurred')
      
      error.value = errorMsg

      logger.error('useAsyncOperation', 'Operation failed', err)

      if (showErrorToast) {
        toast({
          title: 'Failed',
          description: errorMsg,
          variant: 'destructive',
        })
      }

      if (onError) {
        onError(err)
      }

      return null
    } finally {
      isLoading.value = false
    }
  }

  const reset = () => {
    isLoading.value = false
    error.value = null
    data.value = null
  }

  return {
    isLoading,
    error,
    data,
    execute,
    reset,
  }
}

