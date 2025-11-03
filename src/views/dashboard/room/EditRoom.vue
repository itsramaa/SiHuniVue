<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import RoomForm from './RoomForm.vue'
import type { Room } from '@/types/Room'

interface Props {
  room: Room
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
    title="Edit Room"
    description="Update room information"
    :show-trigger="false"
    :form-component="RoomForm"
    :form-props="{ roomToEdit: room }"
  />
</template>
