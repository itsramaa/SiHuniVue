import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from '@/components/ui/toast'
import { logger } from '@/lib/logger'
import type { ColumnDef } from '@tanstack/vue-table'
import type { Ref } from 'vue'

/**
 * Composable for entity list operations
 * Implements Single Responsibility Principle - only handles list view logic
 * 
 * @template T - Entity type with id property
 */
export function useEntityList<T extends { id: string }>(
  store: {
    entities: T[]
    isLoading: boolean
    error: string | null
    fetchEntities: () => Promise<void>
    deleteEntity: (id: string) => Promise<void>
  },
  options: {
    entityName: string
    detailRouteName: string
    columns?: ColumnDef<T>[]
  },
) {
  const router = useRouter()
  const isEditDialogOpen = ref(false)
  const selectedEntity = ref<T | null>(null)

  const entities = computed(() => store.entities)
  const isLoading = computed(() => store.isLoading)
  const error = computed(() => store.error)

  onMounted(async () => {
    if (entities.value.length === 0) {
      await store.fetchEntities()
    }
  })

  const handleEdit = (entity: T) => {
    selectedEntity.value = entity
    isEditDialogOpen.value = true
  }

  const handleDelete = async (entity: T) => {
    try {
      await store.deleteEntity(entity.id)
      toast({
        title: 'Success',
        description: `${options.entityName} deleted successfully`,
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : `Failed to delete ${options.entityName.toLowerCase()}`
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      })
      logger.error('useEntityList', `Failed to delete ${options.entityName}`, err)
    }
  }

  const handleViewDetails = (entity: T) => {
    router.push({
      name: options.detailRouteName,
      params: { id: entity.id },
    })
  }

  const refresh = async () => {
    await store.fetchEntities()
  }

  return {
    entities,
    isLoading,
    error,
    isEditDialogOpen,
    selectedEntity,
    handleEdit,
    handleDelete,
    handleViewDetails,
    refresh,
  }
}

