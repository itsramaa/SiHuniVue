<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import TenantForm from './TenantForm.vue'

defineEmits<{
  'success': []
}>()
</script>

<template>
  <FormDialog
    title="Add Tenant"
    description="Buat akun tenant baru"
    button-text="Add Tenant"
    :show-trigger="true"
    :form-component="TenantForm"
    @success="$emit('success')"
  />
</template>
