import * as z from 'zod'
import { useForm } from '@/composables/useForm'
import { useRoomStore } from '@/stores/RoomStore'
import type { Room } from '@/types/Room'

// Zod validation schema
export const roomSchema = z.object({
  property_id: z.string().min(1, { message: 'Property ID diperlukan' }),
  room_number: z.string().min(1, { message: 'Nomor ruangan diperlukan' }),
  floor_number: z.coerce.number().min(0, { message: 'Nomor lantai tidak boleh negatif' }),
  room_type: z.string().min(1, { message: 'Tipe ruangan diperlukan' }),
  capacity: z.coerce.number().min(1, { message: 'Kapasitas minimal 1' }),
  size_sqm: z.coerce.number().min(0, { message: 'Ukuran tidak boleh negatif' }),
  monthly_rent: z.coerce.number().min(0, { message: 'Harga sewa tidak boleh negatif' }),
  deposit_amount: z.coerce.number().min(0, { message: 'Deposit tidak boleh negatif' }),
  facilities: z.array(z.string()).optional(),
  occupancy_status: z.enum(['vacant', 'occupied', 'reserved', 'maintenance']).default('vacant'),
})

export function useRoomForm(roomToEdit?: Room) {
  const roomStore = useRoomStore()

  const submitHandler = async (values: z.infer<typeof roomSchema>) => {
    return roomToEdit
      ? await roomStore.updateRoom(roomToEdit.id, values)
      : await roomStore.createRoom(values)
  }

  return useForm(roomSchema, submitHandler, roomToEdit)
}
