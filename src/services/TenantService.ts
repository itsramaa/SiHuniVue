import { BaseApiService } from './ApiService'
import type { Tenant, TenantRequest } from '@/types/Tenant'
import type { Pagination, Sorting, ApiResponse } from '@/types'

export class TenantService extends BaseApiService {
  private static endpoint = '/tenants'

  static async getAllTenants(
    pagination?: Pagination,
    sorting?: Sorting,
  ): Promise<ApiResponse<Tenant[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<Tenant[]>({
          endpoint: this.endpoint,
          pagination,
          sorting,
        }),
      'Get tenants error:',
    )
  }

  static async getTenantById(id: string): Promise<ApiResponse<Tenant> | null> {
    return this.handleApiCall(
      () =>
        this.get<Tenant>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get tenant by ID error:',
    )
  }

  static async createTenant(
    tenantData: TenantRequest,
  ): Promise<ApiResponse<Tenant> | null> {
    return this.handleApiCall(
      () =>
        this.post<TenantRequest, Tenant>(
          {
            endpoint: this.endpoint,
          },
          tenantData,
        ),
      'Create tenant error:',
    )
  }

  static async updateTenant(
    id: string,
    tenantData: TenantRequest,
  ): Promise<ApiResponse<Tenant> | null> {
    return this.handleApiCall(
      () =>
        this.put<TenantRequest, Tenant>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          tenantData,
        ),
      'Update tenant error:',
    )
  }

  static async deleteTenant(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete tenant error:',
    )
  }
}
