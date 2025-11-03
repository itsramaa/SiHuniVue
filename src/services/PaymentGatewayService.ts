import { BaseApiService } from './ApiService'
import type { ApiResponse } from '@/types'

export interface PaymentGateway {
  id: string
  name: string
  type: 'stripe' | 'midtrans' | 'xendit' | 'doku' | 'custom'
  status: 'active' | 'inactive' | 'testing'
  apiKey?: string
  secretKey?: string
  merchantId?: string
  webhookUrl?: string
  testMode: boolean
  supportedMethods: string[]
  createdAt?: Date
  updatedAt?: Date
}

export interface PaymentGatewayConfig {
  gatewayId: string
  testMode: boolean
  credentials: {
    apiKey?: string
    secretKey?: string
    merchantId?: string
    [key: string]: string | undefined
  }
}

export class PaymentGatewayService extends BaseApiService {
  private static endpoint = '/payment-gateways'

  static async getAllGateways(): Promise<ApiResponse<PaymentGateway[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<PaymentGateway[]>({
          endpoint: this.endpoint,
        }),
      'Get payment gateways error:',
    )
  }

  static async getGatewayById(id: string): Promise<ApiResponse<PaymentGateway> | null> {
    return this.handleApiCall(
      () =>
        this.get<PaymentGateway>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get payment gateway by ID error:',
    )
  }

  static async createGateway(
    gatewayData: Partial<PaymentGateway>,
  ): Promise<ApiResponse<PaymentGateway> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<PaymentGateway>, PaymentGateway>(
          {
            endpoint: this.endpoint,
          },
          gatewayData,
        ),
      'Create payment gateway error:',
    )
  }

  static async updateGateway(
    id: string,
    gatewayData: Partial<PaymentGateway>,
  ): Promise<ApiResponse<PaymentGateway> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<PaymentGateway>, PaymentGateway>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          gatewayData,
        ),
      'Update payment gateway error:',
    )
  }

  static async deleteGateway(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete payment gateway error:',
    )
  }

  static async testGateway(id: string): Promise<ApiResponse<{ success: boolean; message: string }> | null> {
    return this.handleApiCall(
      () =>
        this.post<{}, { success: boolean; message: string }>(
          {
            endpoint: `${this.endpoint}/${id}/test`,
          },
          {},
        ),
      'Test payment gateway error:',
    )
  }

  static async configureGateway(
    id: string,
    config: PaymentGatewayConfig,
  ): Promise<ApiResponse<PaymentGateway> | null> {
    return this.handleApiCall(
      () =>
        this.post<PaymentGatewayConfig, PaymentGateway>(
          {
            endpoint: `${this.endpoint}/${id}/configure`,
          },
          config,
        ),
      'Configure payment gateway error:',
    )
  }
}

