import { BaseApiService } from './ApiService'
import type { User, Pagination, Sorting, ApiResponse } from '@/types'

export class UserService extends BaseApiService {
  private static endpoint = '/users'

  static async getAllUsers(
    pagination?: Pagination,
    sorting?: Sorting,
  ): Promise<ApiResponse<User[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<User[]>({
          endpoint: this.endpoint,
          pagination,
          sorting,
        }),
      'Get users error:',
    )
  }

  static async getUserById(id: string): Promise<ApiResponse<User> | null> {
    return this.handleApiCall(
      () =>
        this.get<User>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get user by ID error:',
    )
  }

  static async createUser(
    userData: Partial<User>,
  ): Promise<ApiResponse<User> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<User>, User>(
          {
            endpoint: this.endpoint,
          },
          userData,
        ),
      'Create user error:',
    )
  }

  static async updateUser(
    id: string,
    userData: Partial<User>,
  ): Promise<ApiResponse<User> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<User>, User>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          userData,
        ),
      'Update user error:',
    )
  }

  static async deleteUser(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete user error:',
    )
  }
}
