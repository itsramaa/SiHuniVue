import { defineStore } from 'pinia'
import { RoomService } from '@/services/RoomService'
import type { Room, RoomRequest } from '@/types'
import { executeApiCall } from '@/lib/utils'

interface RoomState {
  rooms: Room[]
  currentRoom: Room | null
  isLoading: boolean
  error: string | null
}

export const useRoomStore = defineStore('room', {
  state: (): RoomState => ({
    rooms: [],
    currentRoom: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchRooms() {
      return executeApiCall(
        this,
        async () => {
          const response = await RoomService.getAllRooms()
          const fetched = response?.data?.data || []
          this.rooms = fetched
          return this.rooms
        },
        'Rooms fetched successfully',
        'Failed to fetch rooms',
      )
    },

    async fetchRoomById(id: string) {
      return executeApiCall(
        this,
        async () => {
          const response = await RoomService.getRoomById(id)
          this.currentRoom = response?.data?.data || null
          return this.currentRoom
        },
        'Room details fetched successfully',
        'Failed to fetch room details',
      )
    },

    async createRoom(roomData: Partial<RoomRequest>) {
      return executeApiCall(
        this,
        async () => {
          const response = await RoomService.createRoom(roomData)
          if (response?.data) {
            if (response?.data?.data) {
              this.rooms.push(response?.data?.data)
            }
            return response?.data?.data || null
          }
          return null
        },
        'Room created successfully',
        'Failed to create room',
      )
    },

    async updateRoom(id: string, roomData: Partial<RoomRequest>) {
      return executeApiCall(
        this,
        async () => {
          await RoomService.updateRoom(id, roomData)
          await this.fetchRooms()
          return true
        },
        'Room updated successfully',
        'Failed to update room',
      )
    },

    async deleteRoom(id: string) {
      return executeApiCall(
        this,
        async () => {
          await RoomService.deleteRoom(id)
          this.rooms = this.rooms.filter((r) => r.id !== id)
          return true
        },
        'Room deleted successfully',
        'Failed to delete room',
      )
    },
  },
})
