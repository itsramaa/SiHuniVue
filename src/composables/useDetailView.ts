import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFetchById } from './useFetchById'
import { useDelete } from './useDelete'
import { toast } from '@/components/ui/toast'
import { formatDate, formatDateTime, getInitials } from '@/lib/utils'
import type { Ref } from 'vue'

/**
 * Composable for detail view operations
 * Implements Single Responsibility Principle - only handles detail view logic
 * 
 * @template T - Entity type with id property
 */
export function useDetailView<T extends { id: string; [key: string]: any }>(
  fetchFn: (id: string) => Promise<T | null>,
  deleteFn: (id: string) => Promise<void>,
  options: {
    entityName: string
    listRoute: string
    onEditSuccess?: () => void | Promise<void>
  },
) {
  const router = useRouter()
  const isEditing = ref(false)

  const { data, isLoading, error, refresh } = useFetchById(fetchFn, {
    entityName: options.entityName,
  })

  const { isDeleting, handleDelete } = useDelete(deleteFn, {
    entityName: options.entityName,
    redirectTo: options.listRoute,
  })

  const handleEditSuccess = async () => {
    isEditing.value = false
    try {
      await refresh()
      toast({
        title: 'Berhasil',
        description: `${options.entityName} berhasil diperbarui`,
      })

      if (options.onEditSuccess) {
        await options.onEditSuccess()
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : `Gagal memperbarui ${options.entityName.toLowerCase()}`
      toast({
        title: 'Gagal',
        description: errorMessage,
        variant: 'destructive',
      })
    }
  }

  const handleBackToList = () => {
    router.push(options.listRoute)
  }

  // Helper computed properties for common entity fields
  const initials = computed(() => {
    if (!data.value) return 'CN'
    const nameField = 'name' in data.value ? (data.value as any).name : undefined
    return nameField ? getInitials(nameField) : 'CN'
  })

  const formattedCreatedAt = computed(() => {
    if (!data.value || !('created_at' in data.value)) return '-'
    return formatDateTime((data.value as any).created_at)
  })

  const formattedUpdatedAt = computed(() => {
    if (!data.value || !('updated_at' in data.value)) return '-'
    return formatDateTime((data.value as any).updated_at)
  })

  return {
    data: data as Ref<T | null>,
    isLoading,
    error,
    isEditing,
    isDeleting,
    refresh,
    handleEditSuccess,
    handleDelete,
    handleBackToList,
    initials,
    formattedCreatedAt,
    formattedUpdatedAt,
  }
}

