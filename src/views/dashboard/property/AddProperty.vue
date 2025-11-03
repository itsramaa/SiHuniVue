<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import PropertyForm from './PropertyForm.vue'

defineEmits<{
  'success': []
}>()
</script>

<template>
  <FormDialog
    title="Add Property"
    description="Buat properti baru"
    button-text="Add Property"
    :show-trigger="true"
    :form-component="PropertyForm"
    @success="$emit('success')"
  />
</template>
