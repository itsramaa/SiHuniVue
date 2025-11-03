/**
 * Composable for dashboard filters
 * Filter by date range, property, and quick date filters
 */

import { ref, computed } from 'vue'
import type { Ref } from 'vue'

export interface DashboardFilterOptions {
  dateRange?: {
    start?: Date
    end?: Date
  }
  propertyId?: string
  quickFilter?: 'today' | 'thisWeek' | 'thisMonth' | 'thisYear' | 'all'
}

export function useDashboardFilters<T extends Record<string, any>>(
  data: Ref<T[]>,
  options: DashboardFilterOptions = {},
) {
  const dateRange = ref<{ start?: Date; end?: Date }>(options.dateRange || {})
  const propertyId = ref<string | undefined>(options.propertyId)
  const quickFilter = ref<'today' | 'thisWeek' | 'thisMonth' | 'thisYear' | 'all'>(
    options.quickFilter || 'thisMonth',
  )

  const filteredData = computed(() => {
    if (!data.value) return []

    let result = [...data.value]

    // Apply property filter
    if (propertyId.value) {
      result = result.filter((item: any) => {
        // Check various property field names
        return (
          item.property_id === propertyId.value ||
          item.propertyId === propertyId.value ||
          item.property?.id === propertyId.value
        )
      })
    }

    // Apply date range filter
    if (dateRange.value.start || dateRange.value.end) {
      result = result.filter((item: any) => {
        const itemDate = item.created_at || item.date || item.createdAt
        
        if (!itemDate) return true

        const date = new Date(itemDate)
        const start = dateRange.value.start ? new Date(dateRange.value.start) : null
        const end = dateRange.value.end ? new Date(dateRange.value.end) : null

        if (start && date < start) return false
        if (end) {
          // Set end date to end of day
          const endOfDay = new Date(end)
          endOfDay.setHours(23, 59, 59, 999)
          if (date > endOfDay) return false
        }

        return true
      })
    }

    // Apply quick filter
    if (quickFilter.value !== 'all') {
      const now = new Date()
      let startDate: Date

      switch (quickFilter.value) {
        case 'today':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate())
          break
        case 'thisWeek':
          const dayOfWeek = now.getDay()
          startDate = new Date(now.getTime() - dayOfWeek * 24 * 60 * 60 * 1000)
          startDate.setHours(0, 0, 0, 0)
          break
        case 'thisMonth':
          startDate = new Date(now.getFullYear(), now.getMonth(), 1)
          break
        case 'thisYear':
          startDate = new Date(now.getFullYear(), 0, 1)
          break
        default:
          startDate = new Date(0)
      }

      result = result.filter((item: any) => {
        const itemDate = item.created_at || item.date || item.createdAt
        if (!itemDate) return true
        return new Date(itemDate) >= startDate
      })
    }

    return result
  })

  const setDateRange = (start?: Date, end?: Date) => {
    dateRange.value = { start, end }
    quickFilter.value = 'all' // Reset quick filter when custom range is set
  }

  const setProperty = (id?: string) => {
    propertyId.value = id
  }

  const setQuickFilter = (filter: 'today' | 'thisWeek' | 'thisMonth' | 'thisYear' | 'all') => {
    quickFilter.value = filter
    // Clear custom date range when using quick filter
    if (filter !== 'all') {
      dateRange.value = {}
    }
  }

  const clearFilters = () => {
    dateRange.value = {}
    propertyId.value = undefined
    quickFilter.value = 'thisMonth'
  }

  const hasActiveFilters = computed(() => {
    return (
      dateRange.value.start !== undefined ||
      dateRange.value.end !== undefined ||
      propertyId.value !== undefined ||
      quickFilter.value !== 'all'
    )
  })

  return {
    dateRange,
    propertyId,
    quickFilter,
    filteredData,
    setDateRange,
    setProperty,
    setQuickFilter,
    clearFilters,
    hasActiveFilters,
  }
}

