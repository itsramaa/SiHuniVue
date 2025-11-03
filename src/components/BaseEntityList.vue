<script setup lang="ts" generic="T extends { id: string }">
import { computed } from 'vue'
import DataCard from '@/components/DataCard.vue'
import DataTable from '@/components/data-table/DataTable.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-vue-next'
import type { ColumnDef } from '@tanstack/vue-table'

interface BaseEntityListProps {
  title: string
  description?: string
  entities: T[]
  columns: ColumnDef<T>[]
  isLoading: boolean
  error: string | null
  filterColumn?: string
}

const props = withDefaults(defineProps<BaseEntityListProps>(), {
  description: '',
  filterColumn: 'name',
})

const emit = defineEmits<{
  (e: 'refresh'): void
}>()

const hasData = computed(() => props.entities.length > 0)
</script>

<template>
  <div class="space-y-4">
    <DataCard :title="title" :description="description">
      <!-- Add Button Slot -->
      <template v-if="$slots.add" #default>
        <slot name="add" />
      </template>

      <!-- Loading State -->
      <div v-if="isLoading" class="py-4">
        <LoadingSpinner />
      </div>

      <!-- Error State -->
      <Alert v-else-if="error" variant="destructive" class="my-4">
        <AlertCircle class="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>

      <!-- Empty State -->
      <div v-else-if="!hasData" class="text-center py-8 text-muted-foreground">
        <p>No data available</p>
      </div>

      <!-- Data Table -->
      <DataTable
        v-else
        :columns="columns"
        :data="entities"
        :filter-column="filterColumn"
      />

      <!-- Edit Dialog Slot -->
      <template v-if="$slots.edit" #footer>
        <slot name="edit" />
      </template>
    </DataCard>
  </div>
</template>


