<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import PaymentForm from './PaymentForm.vue'
import type { Payment } from '@/types/Payment'

interface Props {
  payment: Payment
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
    title="Edit Payment"
    description="Update informasi payment"
    :show-trigger="false"
    :form-component="PaymentForm"
    :form-props="{ paymentToEdit: payment }"
  />
</template>
