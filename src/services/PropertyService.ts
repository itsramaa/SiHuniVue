import { BaseApiService } from './ApiService'
import type { Property, Pagination, Sorting, ApiResponse } from '@/types'

export class PropertyService extends BaseApiService {
  private static endpoint = '/properties'

  static async getAllProperties(
    pagination?: Pagination,
    sorting?: Sorting,
  ): Promise<ApiResponse<Property[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<Property[]>({
          endpoint: this.endpoint,
          pagination,
          sorting,
        }),
      'Get properties error:',
    )
  }

  static async getPropertyById(id: string): Promise<ApiResponse<Property> | null> {
    return this.handleApiCall(
      () =>
        this.get<Property>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get property by ID error:',
    )
  }

  static async createProperty(
    propertyData: Partial<Property>,
  ): Promise<ApiResponse<Property> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<Property>, Property>(
          {
            endpoint: this.endpoint,
          },
          propertyData,
        ),
      'Create property error:',
    )
  }

  static async updateProperty(
    id: string,
    propertyData: Partial<Property>,
  ): Promise<ApiResponse<Property> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<Property>, Property>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          propertyData,
        ),
      'Update property error:',
    )
  }

  static async deleteProperty(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete property error:',
    )
  }
}
