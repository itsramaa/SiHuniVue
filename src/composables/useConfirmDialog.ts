import { ref } from 'vue'
import { toast } from '@/components/ui/toast'

/**
 * Composable for confirmation dialogs
 * Implements Single Responsibility Principle - only handles confirmation logic
 */
export function useConfirmDialog() {
  const isOpen = ref(false)
  const title = ref('Konfirmasi')
  const description = ref('Apakah Anda yakin ingin melakukan tindakan ini?')
  const confirmText = ref('Ya, Lanjutkan')
  const cancelText = ref('Batal')
  const onConfirm = ref<(() => void | Promise<void>) | null>(null)
  const isProcessing = ref(false)

  const open = (
    options: {
      title?: string
      description?: string
      confirmText?: string
      cancelText?: string
      onConfirm: () => void | Promise<void>
    },
  ) => {
    title.value = options.title || 'Konfirmasi'
    description.value = options.description || 'Apakah Anda yakin ingin melakukan tindakan ini?'
    confirmText.value = options.confirmText || 'Ya, Lanjutkan'
    cancelText.value = options.cancelText || 'Batal'
    onConfirm.value = options.onConfirm
    isOpen.value = true
  }

  const close = () => {
    isOpen.value = false
    onConfirm.value = null
  }

  const handleConfirm = async () => {
    if (!onConfirm.value) return

    try {
      isProcessing.value = true
      await onConfirm.value()
      close()
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Terjadi kesalahan'
      toast({
        title: 'Gagal',
        description: errorMessage,
        variant: 'destructive',
      })
    } finally {
      isProcessing.value = false
    }
  }

  return {
    isOpen,
    title,
    description,
    confirmText,
    cancelText,
    isProcessing,
    open,
    close,
    handleConfirm,
  }
}

