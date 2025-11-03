<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import MerchantForm from './MerchantForm.vue'

defineEmits<{
  'success': []
}>()
</script>

<template>
  <FormDialog
    title="Add Merchant"
    description="Buat akun merchant baru"
    button-text="Add Merchant"
    :show-trigger="true"
    :form-component="MerchantForm"
    @success="$emit('success')"
  />
</template>