import { defineStore } from 'pinia'
import { NotificationService, type NotificationSettings } from '@/services/NotificationService'
import { executeApiCall } from '@/lib/utils'

interface NotificationState {
  settings: NotificationSettings | null
  isLoading: boolean
  error: string | null
}

export const useNotificationStore = defineStore('notification', {
  state: (): NotificationState => ({
    settings: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchSettings() {
      return executeApiCall(
        this,
        async () => {
          const response = await NotificationService.getSettings()
          this.settings = response?.data || null
          return this.settings
        },
        'Notification settings fetched successfully',
        'Failed to fetch notification settings',
      )
    },

    async updateSettings(settings: NotificationSettings) {
      return executeApiCall(
        this,
        async () => {
          const response = await NotificationService.updateSettings(settings)
          if (response?.data) {
            this.settings = response.data
            return this.settings
          }
          return null
        },
        'Notification settings updated successfully',
        'Failed to update notification settings',
      )
    },
  },
})

