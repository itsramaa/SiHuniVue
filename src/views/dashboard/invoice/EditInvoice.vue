<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import InvoiceForm from './InvoiceForm.vue'
import type { Invoice } from '@/types/Invoice'

interface Props {
  invoice: Invoice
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
    title="Edit Invoice"
    description="Update informasi invoice"
    :show-trigger="false"
    :form-component="InvoiceForm"
    :form-props="{ invoiceToEdit: invoice }"
  />
</template>
