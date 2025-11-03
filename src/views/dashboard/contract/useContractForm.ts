import * as z from 'zod'
import { useForm } from '@/composables/useForm'
import { useContractStore } from '@/stores/ContractStore'
import { useTenantStore } from '@/stores/TenantStore'
import { useRoomStore } from '@/stores/RoomStore'
import { usePropertyStore } from '@/stores/PropertyStore'
import { onMounted, computed } from 'vue'
import type { Contract } from '@/types/Contract'

// Zod validation schema
export const contractSchema = z.object({
  tenant_id: z.string().min(1, { message: 'Tenant ID diperlukan' }),
  room_id: z.string().min(1, { message: 'Room ID diperlukan' }),
  property_id: z.string().min(1, { message: 'Property ID diperlukan' }),
  contract_number: z.string().min(3, { message: 'Nomor kontrak harus memiliki minimal 3 karakter' }),
  start_date: z.coerce.date(),
  end_date: z.coerce.date(),
  duration_months: z.coerce.number().min(1, { message: 'Durasi minimal 1 bulan' }),
  monthly_rent_agreed: z.coerce.number().min(0, { message: 'Harga sewa tidak boleh negatif' }),
  deposit_amount: z.coerce.number().min(0, { message: 'Deposit tidak boleh negatif' }),
  admin_fee: z.coerce.number().min(0, { message: 'Admin fee tidak boleh negatif' }).default(0),
  contract_file_url: z.string().url().optional().or(z.literal('')),
  digital_signature_status: z.string().optional(),
  status: z.string().optional(),
  termination_reason: z.string().optional(),
})

export function useContractForm(contractToEdit?: Contract) {
  const contractStore = useContractStore()
  const tenantStore = useTenantStore()
  const roomStore = useRoomStore()
  const propertyStore = usePropertyStore()

  onMounted(async () => {
    if (tenantStore.tenants.length === 0) {
      await tenantStore.fetchTenants()
    }
    if (roomStore.rooms.length === 0) {
      await roomStore.fetchRooms()
    }
    if (propertyStore.properties.length === 0) {
      await propertyStore.fetchProperties()
    }
  })

  const tenants = computed(() => tenantStore.tenants)
  const rooms = computed(() => roomStore.rooms)
  const properties = computed(() => propertyStore.properties)

  const submitHandler = async (values: z.infer<typeof contractSchema>) => {
    return contractToEdit
      ? await contractStore.updateContract(contractToEdit.id, values)
      : await contractStore.createContract(values)
  }

  const form = useForm(contractSchema, submitHandler, contractToEdit)
  return { ...(form as any), tenants, rooms, properties }
}

