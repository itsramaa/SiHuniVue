<script setup lang="ts">
import FormDialog from '@/components/FormDialog.vue'
import RoomForm from './RoomForm.vue'

defineEmits<{
  'success': []
}>()
</script>

<template>
  <FormDialog
    title="Add Room"
    description="Create a new room"
    button-text="Add Room"
    :show-trigger="true"
    :form-component="RoomForm"
    @success="$emit('success')"
  />
</template>
