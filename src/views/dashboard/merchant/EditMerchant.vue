<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import MerchantForm from './MerchantForm.vue'
import type { Merchant } from '@/types'

interface Props {
  merchant: Merchant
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
    title="Edit Merchant"
    description="Update informasi merchant"
    :show-trigger="false"
    :form-component="MerchantForm"
    :form-props="{ merchantToEdit: merchant }"
  />
</template>