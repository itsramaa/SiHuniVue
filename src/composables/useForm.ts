import { ref } from 'vue'
import * as z from 'zod'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm as useVeeForm } from 'vee-validate'
import { toast } from '@/components/ui/toast'
import { logger } from '@/lib/logger'

/**
 * Generic form composable with validation and submission handling
 * Implements Single Responsibility Principle - only handles form logic
 * 
 * @template T - Zod schema type
 * @template U - Return type of submit handler
 */
export function useForm<T extends z.ZodObject<Record<string, z.ZodTypeAny>>, U = unknown>(
  schema: T, 
  submitHandler: (values: z.infer<T>) => Promise<U | false>, 
  initialData?: Partial<z.infer<T>>,
  options: {
    successMessage?: string
    errorMessage?: string
    showSuccessToast?: boolean
    showErrorToast?: boolean
    resetOnSuccess?: boolean
  } = {},
) {
  const {
    successMessage,
    errorMessage,
    showSuccessToast = true,
    showErrorToast = true,
    resetOnSuccess = true,
  } = options

  const isSubmitting = ref(false)
  const error = ref<string | null>(null)
  const success = ref<U | null>(null)

  const { handleSubmit, resetForm, setValues, ...formProps } = useVeeForm({
    validationSchema: toTypedSchema(schema),
    initialValues: (initialData || {}) as Partial<z.infer<T>>,
  })

  const onSubmit = handleSubmit(async (values) => {
    isSubmitting.value = true
    error.value = null
    success.value = null

    try {
      const result = await submitHandler(values)
      
      if (result !== false) {
        success.value = result as U

        if (showSuccessToast) {
          toast({
            title: 'Berhasil',
            description: successMessage || 'Data berhasil disimpan',
          })
        }

        if (resetOnSuccess) {
          resetForm()
        }

        return true
      }

      const errorMsg = errorMessage || 'Gagal menyimpan data'
      error.value = errorMsg

      if (showErrorToast) {
        toast({
          title: 'Gagal',
          description: errorMsg,
          variant: 'destructive',
        })
      }

      return false
    } catch (err) {
      const errorMsg = err instanceof Error 
        ? err.message 
        : (errorMessage || 'Gagal menyimpan data')
      
      error.value = errorMsg

      logger.error('useForm', 'Form submission error', err)

      if (showErrorToast) {
        toast({
          title: 'Gagal',
          description: errorMsg,
          variant: 'destructive',
        })
      }

      return false
    } finally {
      isSubmitting.value = false
    }
  })

  return {
    onSubmit,
    isSubmitting,
    error,
    success,
    resetForm,
    setValues,
    ...formProps,
  }
}
