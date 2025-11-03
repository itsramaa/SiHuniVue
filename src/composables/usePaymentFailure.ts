/**
 * Composable for handling payment failure flow
 * Includes handling failed payments, retry payment, and account suspension
 */

import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from '@/components/ui/toast'

export interface PaymentFailureInfo {
  lastFailedPayment: Date | null
  failureCount: number
  failureReason: string | null
  isSuspended: boolean
  suspensionDate: Date | null
  retryAvailable: boolean
}

export function usePaymentFailure() {
  const router = useRouter()
  const paymentFailureInfo = ref<PaymentFailureInfo>({
    lastFailedPayment: null,
    failureCount: 0,
    failureReason: null,
    isSuspended: false,
    suspensionDate: null,
    retryAvailable: true,
  })

  const showPaymentFailure = ref(false)
  const showSuspended = ref(false)

  // Check payment status
  const checkPaymentStatus = async () => {
    try {
      // Fetch payment status from API
      // const status = await PaymentService.getPaymentStatus()
      
      // For now, using dummy data
      const status = {
        last_payment_failed: false,
        failure_count: 0,
        failure_reason: null,
        is_suspended: false,
        suspension_date: null,
      }

      if (status.last_payment_failed) {
        paymentFailureInfo.value = {
          lastFailedPayment: status.last_payment_failed_date ? new Date(status.last_payment_failed_date) : new Date(),
          failureCount: status.failure_count || 1,
          failureReason: status.failure_reason || 'Payment failed',
          isSuspended: status.is_suspended || false,
          suspensionDate: status.suspension_date ? new Date(status.suspension_date) : null,
          retryAvailable: status.failure_count < 3, // Allow up to 3 retries
        }

        if (paymentFailureInfo.value.isSuspended) {
          showSuspended.value = true
          toast({
            title: 'Akun Ditangguhkan',
            description: 'Akun Anda telah ditangguhkan karena pembayaran gagal. Silakan update metode pembayaran untuk melanjutkan.',
            variant: 'destructive',
            duration: 15000,
          })
        } else {
          showPaymentFailure.value = true
          toast({
            title: 'Pembayaran Gagal',
            description: `Pembayaran terakhir gagal: ${paymentFailureInfo.value.failureReason}. Silakan perbaiki metode pembayaran.`,
            variant: 'destructive',
            duration: 12000,
          })
        }
      }
    } catch (error) {
      console.error('Failed to check payment status:', error)
    }
  }

  const handleRetryPayment = async () => {
    try {
      // Retry last payment
      // await PaymentService.retryLastPayment()
      
      toast({
        title: 'Mencoba Pembayaran Ulang',
        description: 'Sedang memproses pembayaran ulang...',
      })

      // Simulate retry
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Check status again
      await checkPaymentStatus()

      toast({
        title: 'Pembayaran Berhasil',
        description: 'Pembayaran berhasil diproses ulang.',
      })

      showPaymentFailure.value = false
    } catch (error) {
      toast({
        title: 'Pembayaran Gagal',
        description: error instanceof Error ? error.message : 'Gagal memproses pembayaran ulang. Silakan perbaiki metode pembayaran.',
        variant: 'destructive',
      })
    }
  }

  const handleUpdatePaymentMethod = () => {
    router.push('/dashboard/settings/billing')
  }

  const handleDismissFailure = () => {
    showPaymentFailure.value = false
  }

  const handleDismissSuspended = () => {
    showSuspended.value = false
  }

  // Auto-check on mount
  onMounted(() => {
    checkPaymentStatus()
  })

  return {
    paymentFailureInfo,
    showPaymentFailure,
    showSuspended,
    checkPaymentStatus,
    handleRetryPayment,
    handleUpdatePaymentMethod,
    handleDismissFailure,
    handleDismissSuspended,
  }
}

