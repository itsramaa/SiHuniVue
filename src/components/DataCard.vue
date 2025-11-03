<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from '@/components/ui/card'

interface DataCardProps {
  title: string
  description?: string
  class?: HTMLAttributes["class"]
}

const props = defineProps<DataCardProps>()
</script>

<template>
  <Card :class="props.class">
    <CardHeader>
      <CardTitle>{{ title }}</CardTitle>
      <CardDescription v-if="description">{{ description }}</CardDescription>
    </CardHeader>
    <CardContent>
      <slot />
    </CardContent>
    <CardFooter v-if="$slots.footer">
      <slot name="footer" />
    </CardFooter>
  </Card>
</template>
