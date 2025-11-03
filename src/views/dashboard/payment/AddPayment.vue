<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import PaymentForm from './PaymentForm.vue'

defineEmits<{
  'success': []
}>()
</script>

<template>
  <FormDialog
    title="Add Payment"
    description="Buat payment baru"
    button-text="Add Payment"
    :show-trigger="true"
    :form-component="PaymentForm"
    @success="$emit('success')"
  />
</template>
