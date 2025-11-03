<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import PropertyForm from './PropertyForm.vue'
import type { Property } from '@/types/Property'

interface Props {
  property: Property
  open: boolean
}

defineProps<Props>()

defineEmits<{
  'update:open': [value: boolean]
  'success': []
}>()
</script>

<template>
  <FormDialog
    :open="open"
    @update:open="$emit('update:open', $event)"
    @success="$emit('success')"
    title="Edit Property"
    description="Update informasi property"
    :show-trigger="false"
    :form-component="PropertyForm"
    :form-props="{ propertyToEdit: property }"
  />
</template>
