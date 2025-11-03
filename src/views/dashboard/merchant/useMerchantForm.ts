import * as z from 'zod'
import { useForm } from '../../../composables/useForm'
import { useMerchantStore } from '@/stores/MerchantStore'
import { useAuth } from '@/composables/useAuth'
import type { Merchant, MerchantRequest } from '@/types/Merchant'

// Zod validation schema
export const merchantSchema = z.object({
  name: z.string().min(2, { message: 'Nama harus memiliki minimal 2 karakter' }),
  email: z.string().email({ message: 'Alamat email tidak valid' }),
  phone: z.string().min(10, { message: 'Nomor telepon harus minimal 10 digit' }),
  business_type: z.string().min(2, { message: 'Jenis usaha diperlukan' }),
  tax_id: z.string().optional(),
  address: z.string().optional(),
  country_code: z.string().optional(),
  timezone: z.string().optional(),
  logo_url: z.string().url().optional(),
  is_verified: z.boolean().optional(),
  settings: z.record(z.string(), z.any()).optional(),
})

export function useMerchantForm(merchantToEdit?: Merchant) {
  const { id } = useAuth()
  const merchantStore = useMerchantStore()

  const submitHandler = async (values: z.infer<typeof merchantSchema>) => {
    const merchantData: MerchantRequest = {
      ...values,
      user_id: id,
      subscription_id: undefined,
    }

    return merchantToEdit
      ? await merchantStore.updateMerchant(merchantToEdit.id, merchantData)
      : await merchantStore.createMerchant(merchantData)
  }

  return useForm(merchantSchema, submitHandler, merchantToEdit)
}
