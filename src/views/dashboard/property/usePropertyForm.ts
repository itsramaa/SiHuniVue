import * as z from 'zod'
import { useForm } from '@/composables/useForm'
import { usePropertyStore } from '@/stores/PropertyStore'
import type { Property } from '@/types/Property'

// Zod validation schema
export const propertySchema = z.object({
  merchant_id: z.string().min(1, { message: 'Merchant ID diperlukan' }),
  name: z.string().min(2, { message: 'Nama properti harus memiliki minimal 2 karakter' }),
  address: z.string().min(5, { message: 'Alamat harus memiliki minimal 5 karakter' }),
  city: z.string().min(1, { message: 'Kota diperlukan' }),
  postal_code: z.string().optional(),
  property_type: z.string().min(1, { message: 'Tipe properti diperlukan' }),
  total_units: z.coerce.number().min(0, { message: 'Total unit tidak boleh negatif' }),
  latitude: z.coerce.number().optional(),
  longitude: z.coerce.number().optional(),
  contact_phone: z.string().optional(),
  contact_email: z.string().email().optional().or(z.literal('')),
  status: z.string().optional(),
})

export function usePropertyForm(propertyToEdit?: Property) {
  const propertyStore = usePropertyStore()

  const submitHandler = async (values: z.infer<typeof propertySchema>) => {
    return propertyToEdit
      ? await propertyStore.updateProperty(propertyToEdit.id, values)
      : await propertyStore.createProperty(values)
  }

  return useForm(propertySchema, submitHandler, propertyToEdit)
}

