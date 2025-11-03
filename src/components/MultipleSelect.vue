<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Select, SelectContent, SelectTrigger, SelectValue } from '@/components/ui/select'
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
  modelValue?: string[]
  options: Option[]
  placeholder?: string
  class?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string[]): void
}>()

const search = ref('')
const selected = ref<string[]>(props.modelValue ?? [])

watch(
  () => props.modelValue,
  (nv) => {
    selected.value = Array.isArray(nv) ? nv : []
  },
)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter(
    (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q),
  )
})

const toggle = (val: string) => {
  const next = new Set(selected.value)
  if (next.has(val)) next.delete(val)
  else next.add(val)
  const out = Array.from(next)
  selected.value = out
  emit('update:modelValue', out)
}

const summary = computed(() => {
  if (!selected.value.length) return props.placeholder || 'Pilih'
  if (selected.value.length <= 2) {
    const map = new Map(props.options.map((o) => [o.value, o.label]))
    return selected.value.map((v) => map.get(v) || v).join(', ')
  }
  return `${selected.value.length} dipilih`
})
</script>

<template>
  <Select>
    <SelectTrigger :class="['w-full', props.class]">
      <SelectValue :placeholder="summary as any" />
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
              @select="() => toggle(opt.value)"
              class="flex items-center gap-2"
            >
              <span class="inline-block w-4 text-center">{{
                selected.includes(opt.value) ? '✓' : ''
              }}</span>
              {{ opt.label }}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </SelectContent>
  </Select>
</template>
