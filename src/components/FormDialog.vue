<script setup lang="ts" generic="TForm">
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { PlusCircle } from 'lucide-vue-next'
import { ref, withDefaults, defineProps, type Component, computed } from 'vue'

interface Props {
  title?: string
  description?: string
  buttonText?: string
  formComponent?: Component
  formProps?: Record<string, any>
  open?: boolean 
  showTrigger?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Tambah Item',
  description: 'Buat item baru',
  buttonText: 'Tambah Item',
  formComponent: undefined,
  formProps: () => ({}),
  open: undefined, // undefined = uncontrolled mode
  showTrigger: true,
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'update:open', value: boolean): void
  (e: 'success'): void
}>()

const internalOpen = ref(false)

const isOpen = computed({
  get: () => (props.open !== undefined ? props.open : internalOpen.value),
  set: (value) => {
    if (props.open !== undefined) {
      emit('update:open', value)
    } else {
      internalOpen.value = value
    }
  },
})

const closeDialog = () => {
  isOpen.value = false
  emit('close')
}

const handleSuccess = () => {
  isOpen.value = false
  emit('success')
  emit('close')
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogTrigger v-if="showTrigger" as-child>
      <Button variant="outline" class="flex items-center gap-2">
        <PlusCircle class="h-4 w-4" />
        {{ buttonText }}
      </Button>
    </DialogTrigger>

    <DialogContent class="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>{{ title }}</DialogTitle>
        <DialogDescription>
          {{ description }}
        </DialogDescription>
      </DialogHeader>

      <component
        v-if="formComponent"
        :is="formComponent"
        v-bind="formProps"
        @close="closeDialog"
        @success="handleSuccess"
      />
    </DialogContent>
  </Dialog>
</template>
