<script setup lang="ts">
import { computed } from 'vue'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
  fullScreen?: boolean
  class?: string
}

const props = withDefaults(defineProps<LoadingSpinnerProps>(), {
  size: 'md',
  text: '',
  fullScreen: false,
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'size-4',
    md: 'size-6',
    lg: 'size-8',
  }
  return sizes[props.size]
})

const containerClass = computed(() => {
  if (props.fullScreen) {
    return 'fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-50'
  }
  return 'flex items-center justify-center py-8'
})
</script>

<template>
  <div :class="cn(containerClass, props.class)">
    <div class="flex flex-col items-center gap-4">
      <Spinner :class="sizeClasses" />
      <p v-if="text" class="text-sm text-muted-foreground">{{ text }}</p>
    </div>
  </div>
</template>

