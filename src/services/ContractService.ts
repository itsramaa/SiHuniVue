import { BaseApiService } from './ApiService'
import type { Contract, Pagination, Sorting, ApiResponse } from '@/types'

export class ContractService extends BaseApiService {
  private static endpoint = '/contracts'

  static async getAllContracts(
    pagination?: Pagination,
    sorting?: Sorting,
  ): Promise<ApiResponse<Contract[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<Contract[]>({
          endpoint: this.endpoint,
          pagination,
          sorting,
        }),
      'Get contracts error:',
    )
  }

  static async getContractById(id: string): Promise<ApiResponse<Contract> | null> {
    return this.handleApiCall(
      () =>
        this.get<Contract>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get contract by ID error:',
    )
  }

  static async createContract(
    contractData: Partial<Contract>,
  ): Promise<ApiResponse<Contract> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<Contract>, Contract>(
          {
            endpoint: this.endpoint,
          },
          contractData,
        ),
      'Create contract error:',
    )
  }

  static async updateContract(
    id: string,
    contractData: Partial<Contract>,
  ): Promise<ApiResponse<Contract> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<Contract>, Contract>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          contractData,
        ),
      'Update contract error:',
    )
  }

  static async deleteContract(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete contract error:',
    )
  }
}
