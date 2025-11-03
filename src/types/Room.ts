import type { BaseEntity } from './BaseEntity'

export interface Room extends BaseEntity {
  property_id: string
  room_number: string
  floor_number: number
  room_type: string
  capacity: number
  size_sqm: number
  monthly_rent: number
  deposit_amount: number
  facilities: string[]
  occupancy_status: string
  last_occupied_date?: Date
}

export interface RoomRequest {
  property_id: string
  room_number: string
  floor_number: number
  room_type: string
  capacity: number
  size_sqm: number
  monthly_rent: number
  deposit_amount: number
  facilities?: string[]
  occupancy_status?: string
  last_occupied_date?: Date
}
