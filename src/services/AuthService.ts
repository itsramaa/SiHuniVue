import { BaseApiService } from './ApiService'
import type {
  LoginCredentials,
  RegisterCredentials,
  ApiResponse,
  Authenticated,
} from '@/types'
import { useAuthStore } from '@/stores/AuthStore'

export class AuthService extends BaseApiService {
  private static endpoint = ''

  static async login(credentials: LoginCredentials): Promise<ApiResponse<Authenticated> | null> {
    try {
      const response = await this.post<LoginCredentials, ApiResponse<Authenticated>>(
        {
          endpoint: `${this.endpoint}/login`,
        },
        credentials,
      )

      const authStore = useAuthStore()
      if (response.data) {
        authStore.setUser({
          id: response.data.data?.id || '',
          username: response.data.data?.username || '',
          email: response.data.data?.email || '',
        } as Authenticated)
        authStore.setToken(response.data.data?.token || '')
      }

      return response.data || null
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  static async register(credentials: RegisterCredentials): Promise<ApiResponse<any> | null> {
    try {
      const response = await this.post<RegisterCredentials, ApiResponse<any>>(
        {
          endpoint: `${this.endpoint}/register`,
        },
        credentials,
      )

      return response || null
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  }

  static async logout(): Promise<void> {
    try {
      await this.post({
        endpoint: `${this.endpoint}/logout`,
      })

      const authStore = useAuthStore()
      authStore.reset()
    } catch (error) {
      console.error('Logout error:', error)
      throw error
    }
  }

  static async sendPasswordResetLink(email: string) {
    return this.post(
      {
        endpoint: `${this.endpoint}/forgot-password`,
      },
      { email },
    )
  }

  static async resetPassword(credentials: {
    token: string
    email: string
    password: string
    password_confirmation: string
  }) {
    return this.post(
      {
        endpoint: `${this.endpoint}/reset-password`,
      },
      credentials,
    )
  }

  static async verifyEmail(token?: string) {
    return this.post(
      {
        endpoint: `${this.endpoint}/verify-email`,
      },
      token ? { token } : undefined,
    )
  }

  static async sendVerificationEmail() {
    return this.post({
      endpoint: `${this.endpoint}/email/verification-notification`,
    })
  }
}
