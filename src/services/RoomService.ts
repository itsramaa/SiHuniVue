import { BaseApiService } from './ApiService'
import type { Room, RoomRequest, Pagination, Sorting, ApiResponse } from '@/types'

export class RoomService extends BaseApiService {
  private static endpoint = '/rooms'

  static async getAllRooms(
    pagination?: Pagination,
    sorting?: Sorting,
  ): Promise<ApiResponse<Room[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<Room[]>({
          endpoint: this.endpoint,
          pagination,
          sorting,
        }),
      'Get rooms error:',
    )
  }

  static async getRoomById(id: string): Promise<ApiResponse<Room> | null> {
    return this.handleApiCall(
      () =>
        this.get<Room>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get room by ID error:',
    )
  }

  static async createRoom(
    roomData: Partial<RoomRequest>,
  ): Promise<ApiResponse<Room> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<RoomRequest>, Room>(
          {
            endpoint: this.endpoint,
          },
          roomData,
        ),
      'Create room error:',
    )
  }

  static async updateRoom(
    id: string,
    roomData: Partial<RoomRequest>,
  ): Promise<ApiResponse<Room> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<RoomRequest>, Room>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          roomData,
        ),
      'Update room error:',
    )
  }

  static async deleteRoom(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete room error:',
    )
  }
}
