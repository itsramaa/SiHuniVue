import { BaseApiService } from './ApiService'
import type { ApiResponse } from '@/types'

export interface NotificationSettings {
  email: {
    enabled: boolean
    invoice: boolean
    payment: boolean
    contract: boolean
    maintenance: boolean
  }
  sms: {
    enabled: boolean
    invoice: boolean
    payment: boolean
    contract: boolean
    maintenance: boolean
  }
  whatsapp: {
    enabled: boolean
    invoice: boolean
    payment: boolean
    contract: boolean
    maintenance: boolean
  }
  push: {
    enabled: boolean
    invoice: boolean
    payment: boolean
    contract: boolean
    maintenance: boolean
  }
}

export class NotificationService extends BaseApiService {
  private static endpoint = '/notifications/settings'

  static async getSettings(): Promise<ApiResponse<NotificationSettings> | null> {
    return this.handleApiCall(
      () =>
        this.get<NotificationSettings>({
          endpoint: this.endpoint,
        }),
      'Get notification settings error:',
    )
  }

  static async updateSettings(
    settings: NotificationSettings,
  ): Promise<ApiResponse<NotificationSettings> | null> {
    return this.handleApiCall(
      () =>
        this.put<NotificationSettings, NotificationSettings>(
          {
            endpoint: this.endpoint,
          },
          settings,
        ),
      'Update notification settings error:',
    )
  }
}

