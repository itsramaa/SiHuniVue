<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import ContractForm from './ContractForm.vue'
import type { Contract } from '@/types/Contract'

interface Props {
  contract: Contract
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
    title="Edit Contract"
    description="Update informasi contract"
    :show-trigger="false"
    :form-component="ContractForm"
    :form-props="{ contractToEdit: contract }"
  />
</template>
