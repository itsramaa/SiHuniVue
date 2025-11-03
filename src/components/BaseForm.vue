<script setup lang="ts" generic="T">
import { computed } from 'vue'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-vue-next'

interface BaseFormProps {
  title?: string
  description?: string
  submitLabel?: string
  cancelLabel?: string
  isSubmitting?: boolean
  error?: string | null
  showCancel?: boolean
  disabled?: boolean
}

interface BaseFormEmits {
  (e: 'submit'): void
  (e: 'cancel'): void
}

const props = withDefaults(defineProps<BaseFormProps>(), {
  title: 'Form',
  description: '',
  submitLabel: 'Save',
  cancelLabel: 'Cancel',
  isSubmitting: false,
  error: null,
  showCancel: true,
  disabled: false,
})

const emit = defineEmits<BaseFormEmits>()

const handleSubmit = () => {
  if (!props.isSubmitting && !props.disabled) {
    emit('submit')
  }
}

const handleCancel = () => {
  emit('cancel')
}

const isDisabled = computed(() => props.isSubmitting || props.disabled)
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div v-if="title || description" class="space-y-2">
      <h3 v-if="title" class="text-lg font-semibold">{{ title }}</h3>
      <p v-if="description" class="text-sm text-muted-foreground">{{ description }}</p>
    </div>

    <Alert v-if="error" variant="destructive">
      <AlertCircle class="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>{{ error }}</AlertDescription>
    </Alert>

    <div class="space-y-4">
      <slot />
    </div>

    <div class="flex justify-end space-x-2 pt-4 border-t">
      <Button
        v-if="showCancel"
        type="button"
        variant="outline"
        @click="handleCancel"
        :disabled="isDisabled"
      >
        {{ cancelLabel }}
      </Button>
      <Button type="submit" :disabled="isDisabled">
        <template v-if="isSubmitting" class="flex items-center">
          <Spinner class="mr-2 size-4" />
        </template>
        {{ submitLabel }}
      </Button>
    </div>
  </form>
</template>

