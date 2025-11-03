import { BaseApiService } from './ApiService'
import type { Merchant, Pagination, Sorting, ApiResponse } from '@/types'

export class MerchantService extends BaseApiService {
  private static endpoint = '/merchants'

  static async getAllMerchants(
    pagination?: Pagination,
    sorting?: Sorting,
  ): Promise<ApiResponse<Merchant[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<Merchant[]>({
          endpoint: this.endpoint,
          pagination,
          sorting,
        }),
      'Get merchants error:',
    )
  }

  static async getMerchantById(id: string): Promise<ApiResponse<Merchant> | null> {
    return this.handleApiCall(
      () =>
        this.get<Merchant>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get merchant by ID error:',
    )
  }

  static async createMerchant(
    merchantData: Partial<Merchant>,
  ): Promise<ApiResponse<Merchant> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<Merchant>, Merchant>(
          {
            endpoint: this.endpoint,
          },
          merchantData,
        ),
      'Create merchant error:',
    )
  }

  static async updateMerchant(
    id: string,
    merchantData: Partial<Merchant>,
  ): Promise<ApiResponse<Merchant> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<Merchant>, Merchant>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          merchantData,
        ),
      'Update merchant error:',
    )
  }

  static async deleteMerchant(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete merchant error:',
    )
  }
}
