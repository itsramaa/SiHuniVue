import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { logger } from '@/lib/logger'
import { detailView404Handler } from '@/utils/detailView404Handler'
import type { Ref } from 'vue'

/**
 * Composable for fetching entity by ID
 * Implements Single Responsibility Principle - only handles fetching by ID
 */
export function useFetchById<T>(
  fetchFn: (id: string) => Promise<T | null>,
  options: {
    entityName?: string
    onSuccess?: (data: T) => void | Promise<void>
    onError?: (error: unknown) => void
    autoFetch?: boolean
  } = { autoFetch: true },
) {
  const route = useRoute()
  const data = ref<T | null>(null) as Ref<T | null>
  const isLoading = ref(true)
  const error = ref<string | null>(null)

  const fetchData = async (id?: string) => {
    const entityId = id || (route.params.id as string)

    if (!entityId) {
      error.value = 'ID not found'
      isLoading.value = false
      return null
    }

    try {
      isLoading.value = true
      error.value = null

      const result = await fetchFn(entityId)

      if (result) {
        data.value = result

        if (options.onSuccess) {
          await options.onSuccess(result)
        }
      } else {
        const d = detailView404Handler(options.entityName || 'Data')
        error.value = d.title
      }

      return result
    } catch (err) {
      const errorMessage = err instanceof Error 
        ? err.message 
        : `Failed to load ${options.entityName?.toLowerCase() || 'data'}`
      
      error.value = errorMessage

      logger.error('useFetchById', `Failed to fetch ${options.entityName || 'entity'}`, err)

      if (options.onError) {
        options.onError(err)
      }

      return null
    } finally {
      isLoading.value = false
    }
  }

  const refresh = () => fetchData()

  if (options.autoFetch !== false) {
    onMounted(() => {
      fetchData()
    })
  }

  return {
    data,
    isLoading,
    error,
    fetchData,
    refresh,
  }
}

