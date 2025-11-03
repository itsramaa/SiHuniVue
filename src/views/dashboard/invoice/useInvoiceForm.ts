import * as z from 'zod'
import { useForm } from '@/composables/useForm'
import { onMounted, computed } from 'vue'
import { useTenantStore } from '@/stores/TenantStore'
import { useContractStore } from '@/stores/ContractStore'
import { usePropertyStore } from '@/stores/PropertyStore'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import type { Invoice } from '@/types/Invoice'

// Zod validation schema
export const invoiceSchema = z.object({
  invoice_number: z.string().min(3, { message: 'Nomor invoice harus memiliki minimal 3 karakter' }),
  tenant_id: z.string().min(1, { message: 'Tenant ID diperlukan' }),
  contract_id: z.string().min(1, { message: 'Contract ID diperlukan' }),
  property_id: z.string().min(1, { message: 'Property ID diperlukan' }),
  billing_period_start: z.coerce.date(),
  billing_period_end: z.coerce.date(),
  issue_date: z.coerce.date(),
  due_date: z.coerce.date(),
  rent_amount: z.coerce.number().min(0, { message: 'Rent amount tidak boleh negatif' }),
  utility_amount: z.coerce.number().min(0, { message: 'Utility amount tidak boleh negatif' }),
  other_charges: z.coerce.number().min(0, { message: 'Other charges tidak boleh negatif' }),
  late_fee: z.coerce.number().min(0, { message: 'Late fee tidak boleh negatif' }).default(0),
  discount_amount: z.coerce.number().min(0, { message: 'Discount amount tidak boleh negatif' }).default(0),
  total_amount: z.coerce.number().min(0, { message: 'Total amount tidak boleh negatif' }),
  paid_amount: z.coerce.number().min(0, { message: 'Paid amount tidak boleh negatif' }).default(0),
  status: z.string().optional(),
  payment_method: z.string().optional(),
  notes: z.string().optional(),
})

export function useInvoiceForm(invoiceToEdit?: Invoice) {
  const invoiceStore = useInvoiceStore()
  const tenantStore = useTenantStore()
  const contractStore = useContractStore()
  const propertyStore = usePropertyStore()

  // Ensure tenants are loaded for the dropdown
  onMounted(async () => {
    if (tenantStore.tenants.length === 0) {
      await tenantStore.fetchTenants()
    }
  })

  // Expose tenants, contracts and properties for dropdown selection in form
  const tenants = computed(() => tenantStore.tenants)
  const contracts = computed(() => contractStore.contracts)
  const properties = computed(() => propertyStore.properties)

  // Load data for dropdowns if not already loaded
  onMounted(async () => {
    if (tenantStore.tenants.length === 0) {
      await tenantStore.fetchTenants()
    }
    if (contractStore.contracts.length === 0) {
      await contractStore.fetchContracts()
    }
    if (propertyStore.properties.length === 0) {
      await propertyStore.fetchProperties()
    }
  })

  const submitHandler = async (values: z.infer<typeof invoiceSchema>) => {
    return invoiceToEdit
      ? await invoiceStore.updateInvoice(invoiceToEdit.id, values)
      : await invoiceStore.createInvoice(values)
  }

  const form = useForm(invoiceSchema, submitHandler, invoiceToEdit)
  // Ensure setValues is exposed if provided by useForm
  const setValues = (form as any).setValues
  return { ...(form as any), tenants, contracts, properties, setValues }
}

