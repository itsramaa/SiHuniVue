<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'

interface Option {
  label: string
  value: string
}

const props = defineProps<{
  modelValue?: string
  options: Option[]
  placeholder?: string
  class?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | undefined): void
}>()

const search = ref('')
const internalValue = ref<string | undefined>(props.modelValue)
const open = ref(false)

watch(
  () => props.modelValue,
  (nv) => {
    internalValue.value = nv
  },
)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  const opts = Array.isArray(props.options) ? props.options : []
  if (!q) return opts
  return opts.filter((o) => {
    const label = (o.label ?? '').toString().toLowerCase()
    const value = (o.value ?? '').toString().toLowerCase()
    return label.includes(q) || value.includes(q)
  })
})

const onSelect = (val: string) => {
  internalValue.value = val
  emit('update:modelValue', val)
}

watch(internalValue, () => {
  // Clear search when selection changes for better UX
  search.value = ''
})

const currentLabel = computed(() => {
  const opts = Array.isArray(props.options) ? props.options : []
  const found = opts.find((o) => o.value === internalValue.value)
  return found?.label || ''
})
</script>

<template>
  <Select :modelValue="internalValue" @update:modelValue="onSelect" :open="open" @update:open="(v:any) => open = v">
    <SelectTrigger :class="['w-full overflow-hidden', props.class]">
      <SelectValue :placeholder="(currentLabel || props.placeholder || 'Select') as any" />
    </SelectTrigger>
    <SelectContent>
      <Command>
        <CommandInput v-model="search" placeholder="Cari..." />
        <CommandList>
          <CommandEmpty>Tidak ada hasil</CommandEmpty>
          <CommandGroup>
            <CommandItem
              v-for="opt in filtered"
              :key="opt.value"
              :value="opt.value"
              @select="() => { onSelect(opt.value); open = false }"
            >
              {{ opt.label }}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </SelectContent>
  </Select>
</template>
