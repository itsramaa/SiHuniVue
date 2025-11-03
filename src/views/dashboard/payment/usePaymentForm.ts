import * as z from 'zod'
import { useForm } from '@/composables/useForm'
import { usePaymentStore } from '@/stores/PaymentStore'
import { useTenantStore } from '@/stores/TenantStore'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import { onMounted, computed } from 'vue'
import type { Payment } from '@/types/Payment'

// Zod validation schema
export const paymentSchema = z.object({
  invoice_id: z.string().min(1, { message: 'Invoice ID diperlukan' }),
  tenant_id: z.string().min(1, { message: 'Tenant ID diperlukan' }),
  payment_method: z.string().min(1, { message: 'Metode pembayaran diperlukan' }),
  amount: z.coerce.number().min(1, { message: 'Jumlah harus lebih dari 0' }),
  payment_gateway_id: z.string().optional(),
  payment_gateway_reference: z.string().optional(),
  payment_status: z.string().optional(),
  verification_method: z.string().optional(),
  notes: z.string().optional(),
})

export function usePaymentForm(paymentToEdit?: Payment) {
  const paymentStore = usePaymentStore()
  const tenantStore = useTenantStore()
  const invoiceStore = useInvoiceStore()

  onMounted(async () => {
    if (tenantStore.tenants.length === 0) {
      await tenantStore.fetchTenants()
    }
    if (invoiceStore.invoices.length === 0) {
      await invoiceStore.fetchInvoices()
    }
  })

  const tenants = computed(() => tenantStore.tenants)
  const invoices = computed(() => invoiceStore.invoices)

  const submitHandler = async (values: z.infer<typeof paymentSchema>) => {
    return paymentToEdit
      ? await paymentStore.updatePayment(paymentToEdit.id, values)
      : await paymentStore.createPayment(values)
  }

  const form = useForm(paymentSchema, submitHandler, paymentToEdit)
  return { ...(form as any), tenants, invoices }
}

