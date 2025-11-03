<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import InvoiceForm from './InvoiceForm.vue'

defineEmits<{
  'success': []
}>()
</script>

<template>
  <FormDialog
    title="Add Invoice"
    description="Buat invoice baru"
    button-text="Add Invoice"
    :show-trigger="true"
    :form-component="InvoiceForm"
    @success="$emit('success')"
  />
</template>
