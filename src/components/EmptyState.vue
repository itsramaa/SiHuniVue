<script setup lang="ts">
import { computed } from 'vue'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { Component } from 'vue'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon?: Component
  title?: string
  description?: string
  actionLabel?: string
  showAction?: boolean
  class?: string
}

interface EmptyStateEmits {
  (e: 'action'): void
}

const props = withDefaults(defineProps<EmptyStateProps>(), {
  title: 'Tidak ada data',
  description: 'Belum ada data yang tersedia',
  actionLabel: 'Tambah Data',
  showAction: false,
})

const emit = defineEmits<EmptyStateEmits>()

const handleAction = () => {
  emit('action')
}
</script>

<template>
  <Card :class="cn('border-dashed', props.class)">
    <CardHeader class="text-center">
      <div v-if="icon" class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <component :is="icon" class="h-6 w-6 text-muted-foreground" />
      </div>
      <CardTitle>{{ title }}</CardTitle>
      <CardDescription v-if="description">{{ description }}</CardDescription>
    </CardHeader>
    <CardContent v-if="showAction || $slots.action" class="flex justify-center">
      <slot name="action">
        <Button v-if="showAction" @click="handleAction">
          {{ actionLabel }}
        </Button>
      </slot>
    </CardContent>
  </Card>
</template>

