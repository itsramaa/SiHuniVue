/**
 * Composable for handling trial expiration flow
 * Includes warning before trial ends, grace period handling, and auto-downgrade flow
 */

import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from '@/components/ui/toast'
import type { User } from '@/types/User'

export interface TrialInfo {
  trialEndDate: Date
  isTrial: boolean
  daysRemaining: number
  gracePeriodDays: number
}

export function useTrialExpiration() {
  const router = useRouter()
  const trialInfo = ref<TrialInfo | null>(null)
  const showWarning = ref(false)
  const showExpired = ref(false)
  const isInGracePeriod = ref(false)

  // Calculate days remaining
  const daysRemaining = computed(() => {
    if (!trialInfo.value) return 0
    const now = new Date()
    const endDate = new Date(trialInfo.value.trialEndDate)
    const diffTime = endDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  })

  // Check if trial is expiring soon (within 7 days)
  const isExpiringSoon = computed(() => {
    return daysRemaining.value <= 7 && daysRemaining.value > 0
  })

  // Check if trial has expired
  const isExpired = computed(() => {
    return daysRemaining.value === 0
  })

  // Check if in grace period
  const checkGracePeriod = () => {
    if (!trialInfo.value) return false
    const now = new Date()
    const endDate = new Date(trialInfo.value.trialEndDate)
    const gracePeriodEnd = new Date(endDate.getTime() + trialInfo.value.gracePeriodDays * 24 * 60 * 60 * 1000)
    
    return now >= endDate && now <= gracePeriodEnd
  }

  const checkTrialStatus = async () => {
    try {
      // Fetch user trial info from API
      // const user = await UserService.getCurrentUser()
      // For now, using dummy data
      const user = {
        subscription_type: 'trial',
        trial_end_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      }

      if (user.subscription_type === 'trial' && user.trial_end_date) {
        trialInfo.value = {
          trialEndDate: new Date(user.trial_end_date),
          isTrial: true,
          daysRemaining: daysRemaining.value,
          gracePeriodDays: 7, // 7 days grace period
        }

        isInGracePeriod.value = checkGracePeriod()

        // Show warning if expiring soon
        if (isExpiringSoon.value) {
          showWarning.value = true
          toast({
            title: 'Trial Akan Segera Berakhir',
            description: `Trial Anda akan berakhir dalam ${daysRemaining.value} hari. Silakan berlangganan untuk melanjutkan.`,
            variant: 'warning',
            duration: 10000,
          })
        }

        // Show expired message
        if (isExpired.value && !isInGracePeriod.value) {
          showExpired.value = true
          toast({
            title: 'Trial Telah Berakhir',
            description: 'Trial Anda telah berakhir. Silakan berlangganan untuk melanjutkan menggunakan SiHuni.',
            variant: 'destructive',
            duration: 15000,
          })
        }

        // Show grace period message
        if (isInGracePeriod.value) {
          const graceDaysLeft = Math.ceil(
            (new Date(trialInfo.value.trialEndDate.getTime() + trialInfo.value.gracePeriodDays * 24 * 60 * 60 * 1000).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
          )
          toast({
            title: 'Grace Period Aktif',
            description: `Trial telah berakhir. Anda berada dalam grace period. Silakan berlangganan dalam ${graceDaysLeft} hari untuk menghindari downgrade.`,
            variant: 'warning',
            duration: 12000,
          })
        }
      }
    } catch (error) {
      console.error('Failed to check trial status:', error)
    }
  }

  const handleUpgrade = () => {
    router.push('/dashboard/settings/billing')
  }

  const handleDismissWarning = () => {
    showWarning.value = false
  }

  const handleDismissExpired = () => {
    showExpired.value = false
  }

  // Auto-check on mount
  onMounted(() => {
    checkTrialStatus()
    
    // Check daily
    const checkInterval = setInterval(() => {
      checkTrialStatus()
    }, 24 * 60 * 60 * 1000) // Check every 24 hours

    // Cleanup on unmount
    return () => {
      clearInterval(checkInterval)
    }
  })

  return {
    trialInfo,
    daysRemaining,
    isExpiringSoon,
    isExpired,
    isInGracePeriod,
    showWarning,
    showExpired,
    checkTrialStatus,
    handleUpgrade,
    handleDismissWarning,
    handleDismissExpired,
  }
}

