import * as z from 'zod'
import { useForm } from '@/composables/useForm'
import { useUserStore } from '@/stores/UserStore'
import { useAuth } from '@/composables/useAuth'

// Zod validation schema
export const accountSchema = z.object({
  name: z.string().min(2, { message: 'Nama harus memiliki minimal 2 karakter' }),
  email: z.string().email({ message: 'Alamat email tidak valid' }),
})

export function useAccountForm(initialData?: Partial<z.infer<typeof accountSchema>>) {
  const { id } = useAuth()
  const userStore = useUserStore()

  const submitHandler = async (values: z.infer<typeof accountSchema>) => {
    return await userStore.updateUser(id.value, values)
  }

  return useForm(accountSchema, submitHandler, initialData)
}

