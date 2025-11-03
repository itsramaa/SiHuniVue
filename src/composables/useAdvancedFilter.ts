/**
 * Composable for advanced filtering functionality (array-based for dialog compatibility)
 */

import { ref, computed } from 'vue'
import type { Ref } from 'vue'

export interface FilterOption {
  key: string
  label: string
  type: 'text' | 'number' | 'date' | 'select' | 'multiselect' | 'daterange'
  options?: Array<{ label: string; value: any }>
}

export interface FilterPreset {
  name: string
  filters: Array<{ key: string; value: any }>
}

export function useAdvancedFilter<T extends Record<string, any>>(
  options: FilterOption[],
  data?: Ref<T[]>,
) {
  // Array-based filters for full compatibility with AdvancedFilterDialog
  const activeFilters = ref<Array<{ key: string; value: any }>>([])
  const savedPresets = ref<FilterPreset[]>([])

  const filterCount = computed(() =>
    activeFilters.value.filter(
      (f) => !(f.value == null || f.value === '' || (Array.isArray(f.value) && f.value.length === 0)),
    ).length,
  )

  const addFilter = (key: string) => {
    if (!activeFilters.value.find((f) => f.key === key)) {
      activeFilters.value.push({ key, value: null })
    }
  }

  const removeFilter = (key: string) => {
    activeFilters.value = activeFilters.value.filter((f) => f.key !== key)
  }

  const updateFilter = (key: string, value: any) => {
    const f = activeFilters.value.find((f) => f.key === key)
    if (f) f.value = value
    else activeFilters.value.push({ key, value })
  }

  const clearAllFilters = () => {
    activeFilters.value = []
  }

  const getFilterOption = (key: string) => options.find((o) => o.key === key)

  // Optional data filtering if data ref provided
  const filteredData = computed(() => {
    if (!data) return [] as T[]
    const list = Array.isArray(data.value) ? data.value : []
    return list.filter((item) => {
      return activeFilters.value.every(({ key, value }) => {
        if (value == null || value === '' || (Array.isArray(value) && value.length === 0)) return true
        const opt = getFilterOption(key)
        if (!opt) return true
        const itemValue = (item as any)[key]
        switch (opt.type) {
          case 'text':
            return String(itemValue || '').toLowerCase().includes(String(value).toLowerCase())
          case 'number': {
            const numValue = parseFloat(String(value))
            return typeof itemValue === 'number' && itemValue === numValue
          }
          case 'date':
            return String(itemValue).includes(String(value))
          case 'select':
            return itemValue === value
          case 'multiselect':
            return Array.isArray(value) && value.includes(itemValue)
          case 'daterange': {
            const start = value?.start ? new Date(value.start).getTime() : undefined
            const end = value?.end ? new Date(value.end).getTime() : undefined
            const iv = new Date(itemValue).getTime()
            if (start && end) return iv >= start && iv <= end
            return true
          }
          default:
            return true
        }
      })
    })
  })

  const savePreset = (preset: FilterPreset) => {
    savedPresets.value.push({ name: preset.name, filters: [...preset.filters] })
  }

  const loadPreset = (preset: FilterPreset) => {
    activeFilters.value = [...preset.filters]
  }

  const deletePreset = (presetName: string) => {
    savedPresets.value = savedPresets.value.filter((p) => p.name !== presetName)
  }

  return {
    activeFilters,
    filterCount,
    addFilter,
    removeFilter,
    updateFilter,
    clearAllFilters,
    getFilterOption,
    filteredData,
    savedPresets,
    savePreset,
    loadPreset,
    deletePreset,
  }
}

