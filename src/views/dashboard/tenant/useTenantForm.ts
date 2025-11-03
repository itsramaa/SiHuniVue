import * as z from 'zod'
import { useForm } from '@/composables/useForm'
import { useTenantStore } from '@/stores/TenantStore'
import { useAuthStore } from '@/stores/AuthStore'
import { useMerchantStore } from '@/stores/MerchantStore'
import type { Tenant, TenantRequest } from '@/types/Tenant'

// Zod validation schema - harus sesuai dengan TenantRequest
export const tenantSchema = z.object({
  merchant_id: z.string().min(1, { message: 'Merchant ID harus diisi' }),
  user_id: z.string().min(1, { message: 'User ID harus diisi' }),
  full_name: z.string().min(2, { message: 'Nama lengkap harus memiliki minimal 2 karakter' }),
  id_card_number: z.string().min(1, { message: 'Nomor KTP harus diisi' }),
  id_card_photo_url: z.string().url({ message: 'URL foto KTP tidak valid' }).optional().or(z.literal('')),
  date_of_birth: z.string().min(1, { message: 'Tanggal lahir harus diisi' }),
  gender: z.enum(['male', 'female', 'other'], {
    required_error: 'Jenis kelamin harus dipilih',
    invalid_type_error: 'Jenis kelamin harus salah satu dari: male, female, other',
  }),
  occupation: z.string().optional(),
  emergency_contact_name: z.string().min(1, { message: 'Nama kontak darurat harus diisi' }),
  emergency_contact_phone: z.string().min(10, { message: 'Nomor telepon kontak darurat harus minimal 10 digit' }),
  emergency_contact_relation: z.string().min(1, { message: 'Hubungan kontak darurat harus diisi' }),
  status: z.enum(['active', 'inactive'], {
    required_error: 'Status harus dipilih',
    invalid_type_error: 'Status harus salah satu dari: active, inactive',
  }),
  address: z.string().min(1, { message: 'Alamat harus diisi' }),
  city: z.string().min(1, { message: 'Kota harus diisi' }),
  country: z.string().min(1, { message: 'Negara harus diisi' }),
  postal_code: z.string().min(1, { message: 'Kode pos harus diisi' }),
})

export function useTenantForm(tenantToEdit?: Tenant) {
  const tenantStore = useTenantStore()
  const authStore = useAuthStore()
  const merchantStore = useMerchantStore()

  const submitHandler = async (values: z.infer<typeof tenantSchema>): Promise<boolean> => {
    // Convert form values to TenantRequest format
    const tenantRequest: TenantRequest = {
      merchant_id: values.merchant_id,
      user_id: values.user_id,
      full_name: values.full_name,
      id_card_number: values.id_card_number,
      id_card_photo_url: values.id_card_photo_url || undefined,
      date_of_birth: values.date_of_birth, // ISO date string
      gender: values.gender,
      occupation: values.occupation,
      emergency_contact_name: values.emergency_contact_name,
      emergency_contact_phone: values.emergency_contact_phone,
      emergency_contact_relation: values.emergency_contact_relation,
      status: values.status,
      address: values.address,
      city: values.city,
      country: values.country,
      postal_code: values.postal_code,
    }

    if (tenantToEdit) {
      return await tenantStore.updateTenant(tenantToEdit.id, tenantRequest)
    } else {
      return await tenantStore.createTenant(tenantRequest)
    }
  }

  // Map Tenant to form values for editing
  const getDefaultValues = (): Partial<z.infer<typeof tenantSchema>> | undefined => {
    if (!tenantToEdit) {
      return {
        merchant_id: merchantStore.currentMerchant?.id || merchantStore.merchants[0]?.id || '',
        user_id: authStore.authUser?.id || '',
        status: 'active' as const,
        country: 'Indonesia',
        gender: 'male' as const,
      }
    }

    // Convert Tenant to form values
    let dateOfBirth = ''
    const dob = tenantToEdit.date_of_birth
    if (dob) {
      try {
        if (dob instanceof Date) {
          dateOfBirth = dob.toISOString().split('T')[0] || ''
        } else {
          // Handle string or other date formats
          const dateStr = String(dob)
          const dateObj = new Date(dateStr)
          if (!isNaN(dateObj.getTime())) {
            dateOfBirth = dateObj.toISOString().split('T')[0] || ''
          }
        }
      } catch {
        dateOfBirth = ''
      }
    }

    return {
      merchant_id: tenantToEdit.merchant_id,
      user_id: tenantToEdit.user_id,
      full_name: tenantToEdit.full_name,
      id_card_number: tenantToEdit.id_card_number,
      id_card_photo_url: tenantToEdit.id_card_photo_url || '',
      date_of_birth: dateOfBirth,
      gender: tenantToEdit.gender as 'male' | 'female' | 'other',
      occupation: tenantToEdit.occupation || '',
      emergency_contact_name: tenantToEdit.emergency_contact_name,
      emergency_contact_phone: tenantToEdit.emergency_contact_phone,
      emergency_contact_relation: tenantToEdit.emergency_contact_relation,
      status: tenantToEdit.status as 'active' | 'inactive',
      address: tenantToEdit.address,
      city: tenantToEdit.city,
      country: tenantToEdit.country,
      postal_code: tenantToEdit.postal_code,
    }
  }

  return useForm(tenantSchema, submitHandler, getDefaultValues())
}

