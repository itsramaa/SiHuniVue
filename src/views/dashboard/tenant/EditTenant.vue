<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import TenantForm from './TenantForm.vue'
import type { Tenant } from '@/types/Tenant'

interface Props {
  tenant: Tenant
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
    title="Edit Tenant"
    description="Update informasi tenant"
    :show-trigger="false"
    :form-component="TenantForm"
    :form-props="{ tenantToEdit: tenant }"
  />
</template>
