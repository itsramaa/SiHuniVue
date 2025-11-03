import { BaseApiService } from './ApiService'
import type { Payment, Pagination, Sorting, ApiResponse } from '@/types'

export class PaymentService extends BaseApiService {
  private static endpoint = '/payments'

  static async getAllPayments(
    pagination?: Pagination,
    sorting?: Sorting,
  ): Promise<ApiResponse<Payment[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<Payment[]>({
          endpoint: this.endpoint,
          pagination,
          sorting,
        }),
      'Get payments error:',
    )
  }

  static async getPaymentById(id: string): Promise<ApiResponse<Payment> | null> {
    return this.handleApiCall(
      () =>
        this.get<Payment>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get payment by ID error:',
    )
  }

  static async createPayment(
    paymentData: Partial<Payment>,
  ): Promise<ApiResponse<Payment> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<Payment>, Payment>(
          {
            endpoint: this.endpoint,
          },
          paymentData,
        ),
      'Create payment error:',
    )
  }

  static async updatePayment(
    id: string,
    paymentData: Partial<Payment>,
  ): Promise<ApiResponse<Payment> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<Payment>, Payment>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          paymentData,
        ),
      'Update payment error:',
    )
  }

  static async deletePayment(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete payment error:',
    )
  }
}
