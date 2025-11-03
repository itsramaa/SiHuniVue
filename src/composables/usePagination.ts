import { ref, computed, watch } from 'vue'
import type { Pagination } from '@/types'
import { BaseApiService } from '@/services/ApiService'

export function usePagination<T>(
  endpoint: string, 
  baseUrl?: string, 
  defaultPagination?: Pagination
) {
  const data = ref<T[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const currentPage = ref(1)
  const perPage = ref(defaultPagination?.per_page || 10)
  const total = ref(0)
  const lastPage = ref(1)
  const from = ref(0)
  const to = ref(0)

  const nextPageUrl = ref<string | null>(null)
  const prevPageUrl = ref<string | null>(null)

  // Computed values
  const hasNextPage = computed(() => currentPage.value < lastPage.value)
  const hasPrevPage = computed(() => currentPage.value > 1)

  async function fetchData() {
    isLoading.value = true
    error.value = null

    try {
      const response = await BaseApiService.get<T>({
        baseUrl,
        endpoint,
        pagination: {
          per_page: perPage.value,
        },
      })

      if (response.success && response.data) {
        // Update data
        data.value = response.data.data || []

        // Update pagination meta
        currentPage.value = response.data.current_page || 1
        perPage.value = response.data.per_page || 10
        total.value = response.data.total || 0
        lastPage.value = response.data.last_page || 1
        from.value = response.data.from || 0
        to.value = response.data.to || 0
        nextPageUrl.value = response.data.next_page_url || null
        prevPageUrl.value = response.data.prev_page_url || null
      } else {
        error.value = response.message || 'Failed to load data'
      }
    } catch (err) {
      error.value = 'Failed to load data'
      console.error('Pagination error:', err)
    } finally {
      isLoading.value = false
    }
  }

  function nextPage() {
    if (hasNextPage.value) {
      currentPage.value++
    }
  }

  function prevPage() {
    if (hasPrevPage.value) {
      currentPage.value--
    }
  }

  function goToPage(page: number) {
    if (page >= 1 && page <= lastPage.value) {
      currentPage.value = page
    }
  }

  function setPerPage(size: number) {
    perPage.value = size
    currentPage.value = 1
  }

  // Auto-fetch saat page/perPage berubah
  watch([currentPage, perPage], () => {
    fetchData()
  })

  return {
    // Data
    data,
    isLoading,
    error,

    // Pagination state
    currentPage,
    perPage,
    total,
    lastPage,
    from,
    to,

    // Computed
    hasNextPage,
    hasPrevPage,

    // Methods
    fetchData,
    nextPage,
    prevPage,
    goToPage,
    setPerPage,
  }
}