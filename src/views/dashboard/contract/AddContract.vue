<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import ContractForm from './ContractForm.vue'

defineEmits<{
  'success': []
}>()
</script>

<template>
  <FormDialog
    title="Add Contract"
    description="Buat kontrak baru"
    button-text="Add Contract"
    :show-trigger="true"
    :form-component="ContractForm"
    @success="$emit('success')"
  />
</template>
