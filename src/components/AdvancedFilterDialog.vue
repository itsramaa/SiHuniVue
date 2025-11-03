<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useAdvancedFilter, type FilterOption, type FilterPreset } from '@/composables/useAdvancedFilter'
import { X, Filter, Save, Trash2, Calendar, Plus } from 'lucide-vue-next'
import { useFormat } from '@/composables/useFormat'

const props = withDefaults(
  defineProps<{
    open?: boolean
    filterOptions: FilterOption[]
    presets?: FilterPreset[]
  }>(),
  {
    open: false,
    presets: () => [],
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  'apply-filters': [filters: Record<string, any>]
  'save-preset': [preset: FilterPreset]
}>()

const { formatDate } = useFormat()

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
})

const {
  activeFilters,
  filterCount,
  addFilter,
  removeFilter,
  updateFilter,
  clearAllFilters,
  savePreset,
  loadPreset,
  deletePreset,
  getFilterOption,
} = useAdvancedFilter(props.filterOptions)

const newPresetName = ref('')
const showSavePreset = ref(false)
const selectedFilterKey = ref<string | null>(null)

const handleApplyFilters = () => {
  const filters: Record<string, any> = {}
  activeFilters.value.forEach((filter) => {
    filters[filter.key] = filter.value
  })
  emit('apply-filters', filters)
  isOpen.value = false
}

const handleSavePreset = () => {
  if (!newPresetName.value.trim()) return

  const preset: FilterPreset = {
    name: newPresetName.value,
    filters: activeFilters.value.map((f) => ({ key: f.key, value: f.value })),
  }

  savePreset(preset)
  emit('save-preset', preset)
  newPresetName.value = ''
  showSavePreset.value = false
}

const handleLoadPreset = (preset: FilterPreset) => {
  loadPreset(preset)
}

const handleDeletePreset = (presetName: string) => {
  deletePreset(presetName)
}

const handleAddFilter = () => {
  if (props.filterOptions.length === 0) return

  const firstOption = props.filterOptions[0]
  if (activeFilters.value.find((f) => f.key === firstOption.key)) return

  addFilter(firstOption.key)
}


// Reactive filter component rendering
const renderFilterComponent = (filter: any) => {
  const option = getFilterOption(filter.key)
  if (!option) return null

  // This will be handled in template with v-if conditions
  return { option, filter }
}
</script>

<template>
  <Dialog :open="isOpen" @update:open="isOpen = $event">
    <DialogContent class="max-w-2xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle class="flex items-center gap-2">
          <Filter class="h-5 w-5" />
          Advanced Filters
          <Badge v-if="filterCount > 0" variant="secondary" class="ml-2">
            {{ filterCount }} active
          </Badge>
        </DialogTitle>
        <DialogDescription>
          Filter data dengan multiple criteria untuk hasil yang lebih spesifik
        </DialogDescription>
      </DialogHeader>

      <div class="space-y-4 py-4">
        <!-- Active Filters -->
        <div v-if="activeFilters.length > 0" class="space-y-3">
          <div
            v-for="filter in activeFilters"
            :key="filter.key"
            class="flex items-start gap-3 p-3 border rounded-lg"
          >
            <div class="flex-1 space-y-2">
              <div class="flex items-center justify-between">
                <Label class="font-medium">
                  {{ getFilterOption(filter.key)?.label || filter.key }}
                </Label>
                <Button
                  variant="ghost"
                  size="icon"
                  class="h-6 w-6"
                  @click="removeFilter(filter.key)"
                >
                  <X class="h-4 w-4" />
                </Button>
              </div>
              <!-- Text Filter -->
              <Input
                v-if="getFilterOption(filter.key)?.type === 'text'"
                :model-value="filter.value"
                @update:model-value="(val) => updateFilter(filter.key, val)"
                :placeholder="getFilterOption(filter.key)?.placeholder || `Enter ${getFilterOption(filter.key)?.label}`"
              />
              
              <!-- Number Filter -->
              <Input
                v-else-if="getFilterOption(filter.key)?.type === 'number'"
                type="number"
                :model-value="filter.value"
                @update:model-value="(val) => updateFilter(filter.key, Number(val))"
                :placeholder="getFilterOption(filter.key)?.placeholder || `Enter ${getFilterOption(filter.key)?.label}`"
              />
              
              <!-- Date Filter -->
              <Input
                v-else-if="getFilterOption(filter.key)?.type === 'date'"
                type="date"
                :model-value="filter.value"
                @update:model-value="(val) => updateFilter(filter.key, val)"
              />
              
              <!-- Date Range Filter -->
              <div
                v-else-if="getFilterOption(filter.key)?.type === 'daterange'"
                class="flex items-center gap-2"
              >
                <Input
                  type="date"
                  :model-value="filter.value?.start"
                  @update:model-value="(val) => updateFilter(filter.key, { ...filter.value, start: val })"
                  placeholder="Start date"
                />
                <span class="text-muted-foreground">to</span>
                <Input
                  type="date"
                  :model-value="filter.value?.end"
                  @update:model-value="(val) => updateFilter(filter.key, { ...filter.value, end: val })"
                  placeholder="End date"
                />
              </div>
              
              <!-- Select Filter -->
              <Select
                v-else-if="getFilterOption(filter.key)?.type === 'select'"
                :model-value="filter.value"
                @update:model-value="(val) => updateFilter(filter.key, val)"
              >
                <SelectTrigger>
                  <SelectValue :placeholder="`Select ${getFilterOption(filter.key)?.label}`" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem
                    v-for="opt in getFilterOption(filter.key)?.options"
                    :key="opt.value"
                    :value="opt.value"
                  >
                    {{ opt.label }}
                  </SelectItem>
                </SelectContent>
              </Select>
              
              <!-- Multi-Select Filter -->
              <div
                v-else-if="getFilterOption(filter.key)?.type === 'multiselect'"
                class="space-y-2"
              >
                <div
                  v-for="opt in getFilterOption(filter.key)?.options"
                  :key="opt.value"
                  class="flex items-center space-x-2"
                >
                  <Checkbox
                    :checked="Array.isArray(filter.value) && filter.value.includes(opt.value)"
                    @update:checked="(checked) => {
                      const current = Array.isArray(filter.value) ? filter.value : []
                      const updated = checked
                        ? [...current, opt.value]
                        : current.filter((v) => v !== opt.value)
                      updateFilter(filter.key, updated)
                    }"
                  />
                  <Label>{{ opt.label }}</Label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Add Filter -->
        <div class="flex items-center justify-between">
          <Select
            v-model="selectedFilterKey"
            @update:model-value="addFilter($event)"
          >
            <SelectTrigger class="w-[250px]">
              <SelectValue placeholder="Add filter..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                v-for="option in filterOptions.filter(
                  (opt) => !activeFilters.find((f) => f.key === opt.key)
                )"
                :key="option.key"
                :value="option.key"
              >
                {{ option.label }}
              </SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" @click="handleAddFilter">
            <Plus class="h-4 w-4 mr-2" />
            Add Filter
          </Button>
        </div>

        <!-- Filter Presets -->
        <div v-if="presets.length > 0" class="space-y-2">
          <Separator />
          <Label class="text-sm font-medium">Saved Presets</Label>
          <div class="flex flex-wrap gap-2">
            <Button
              v-for="preset in presets"
              :key="preset.name"
              variant="outline"
              size="sm"
              @click="handleLoadPreset(preset)"
              class="group"
            >
              {{ preset.name }}
              <Trash2
                class="h-3 w-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                @click.stop="handleDeletePreset(preset.name)"
              />
            </Button>
          </div>
        </div>

        <!-- Save Preset -->
        <div v-if="activeFilters.length > 0 && !showSavePreset" class="pt-2">
          <Button variant="outline" size="sm" @click="showSavePreset = true">
            <Save class="h-4 w-4 mr-2" />
            Save as Preset
          </Button>
        </div>

        <div v-if="showSavePreset" class="flex items-center gap-2 pt-2">
          <Input
            v-model="newPresetName"
            placeholder="Preset name"
            class="flex-1"
          />
          <Button size="sm" @click="handleSavePreset">Save</Button>
          <Button variant="ghost" size="sm" @click="showSavePreset = false">
            Cancel
          </Button>
        </div>
      </div>

      <DialogFooter>
        <Button variant="outline" @click="clearAllFilters">
          Clear All
        </Button>
        <Button variant="outline" @click="isOpen = false">
          Cancel
        </Button>
        <Button @click="handleApplyFilters" :disabled="filterCount === 0">
          Apply Filters ({{ filterCount }})
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>


