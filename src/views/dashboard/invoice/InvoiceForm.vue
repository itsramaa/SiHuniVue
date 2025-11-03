<script setup lang="ts">
import { useInvoiceForm } from '@/views/dashboard/invoice/useInvoiceForm'
import type { Invoice } from '@/types/Invoice'

import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import SearchableSelect from '@/components/SearchableSelect.vue'
import { Spinner } from '@/components/ui/spinner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-vue-next'

const props = defineProps<{
  invoiceToEdit?: Invoice
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'success'): void
}>()

const { onSubmit, isSubmitting, error, resetForm, values, tenants, contracts, properties, setValues } = useInvoiceForm(props.invoiceToEdit)

const handleSubmit = async () => {
  const success = await onSubmit()
  if (success) {
    emit('success')
    emit('close')
  }
}

const handleCancel = () => {
  emit('close')
  resetForm()
}

// Auto-calculate total
import { watch } from 'vue'
watch(() => [values.rent_amount, values.utility_amount, values.other_charges, values.late_fee, values.discount_amount], () => {
  const rent = isNaN(Number(values.rent_amount)) ? 0 : Number(values.rent_amount)
  const utility = isNaN(Number(values.utility_amount)) ? 0 : Number(values.utility_amount)
  const other = isNaN(Number(values.other_charges)) ? 0 : Number(values.other_charges)
  const lateFee = isNaN(Number(values.late_fee)) ? 0 : Number(values.late_fee)
  const discount = isNaN(Number(values.discount_amount)) ? 0 : Number(values.discount_amount)
  
  // Calculate total amount ensuring it doesn't go below 0
  const calculatedTotal = Math.max(0, rent + utility + other + lateFee - discount)
  setValues({ ...values, total_amount: calculatedTotal })
}, { deep: true })
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="grid gap-4 py-4">
      <Alert v-if="error" variant="destructive">
        <AlertCircle class="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>

      <!-- Invoice Number -->
      <FormField name="invoice_number" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Nomor Invoice</FormLabel>
          <FormControl>
            <Input placeholder="INV-001" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="grid grid-cols-2 gap-4">
        <!-- Tenant -->
        <FormField name="tenant_id" v-slot="{ value, setValue }">
          <FormItem>
            <FormLabel>Tenant</FormLabel>
            <FormControl>
              <SearchableSelect
                :modelValue="value"
                @update:modelValue="setValue"
                :options="tenants.map((t: any) => ({ label: `${t.full_name} (${t.id})`, value: t.id }))"
                placeholder="Pilih tenant"
                class="w-full"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <!-- Contract -->
        <FormField name="contract_id" v-slot="{ value, setValue }">
          <FormItem>
            <FormLabel>Contract</FormLabel>
            <FormControl>
              <SearchableSelect
                :modelValue="value"
                @update:modelValue="setValue"
                :options="contracts.map((c: any) => ({ label: c.contract_number, value: c.id }))"
                placeholder="Pilih kontrak"
                class="w-full"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <!-- Property -->
      <FormField name="property_id" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>Property</FormLabel>
          <FormControl>
            <SearchableSelect
              :modelValue="value"
              @update:modelValue="setValue"
              :options="properties.map((p: any) => ({ label: `${p.name} (${p.id})`, value: p.id }))"
              placeholder="Pilih properti"
              class="w-full"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- Billing Period -->
      <div class="grid grid-cols-2 gap-4">
        <FormField name="billing_period_start" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Billing Period Start</FormLabel>
            <FormControl>
              <Input type="date" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField name="billing_period_end" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Billing Period End</FormLabel>
            <FormControl>
              <Input type="date" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <!-- Issue & Due Date -->
      <div class="grid grid-cols-2 gap-4">
        <FormField name="issue_date" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Issue Date</FormLabel>
            <FormControl>
              <Input type="date" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField name="due_date" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Due Date</FormLabel>
            <FormControl>
              <Input type="date" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <!-- Amount Section -->
      <div class="grid grid-cols-2 gap-4">
        <FormField name="rent_amount" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Rent Amount</FormLabel>
            <FormControl>
              <Input type="number" placeholder="0" min="0" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField name="utility_amount" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Utility Amount</FormLabel>
            <FormControl>
              <Input type="number" placeholder="0" min="0" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <FormField name="other_charges" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Other Charges</FormLabel>
            <FormControl>
              <Input type="number" placeholder="0" min="0" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField name="late_fee" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Late Fee</FormLabel>
            <FormControl>
              <Input type="number" placeholder="0" min="0" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <FormField name="discount_amount" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Discount Amount</FormLabel>
            <FormControl>
              <Input type="number" placeholder="0" min="0" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <FormField name="total_amount" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Total Amount</FormLabel>
            <FormControl>
              <Input type="number" placeholder="0" min="0" v-bind="componentField" readonly />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>
      <div class="grid grid-cols-1 gap-4">
        <FormField name="paid_amount" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Paid Amount</FormLabel>
            <FormControl>
              <Input type="number" placeholder="0" min="0" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <!-- Payment method, Status and Notes now at the very bottom, using SearchableSelect and Textarea components -->
      <div class="grid grid-cols-2 gap-4 mt-4">
        <!-- Status -->
        <FormField name="status" v-slot="{ value, setValue }">
          <FormItem>
            <FormLabel>Status</FormLabel>
            <FormControl>
              <SearchableSelect
                :modelValue="value"
                @update:modelValue="setValue"
                :options="[
                  { label: 'Draft', value: 'draft' },
                  { label: 'Issued', value: 'issued' },
                  { label: 'Paid', value: 'paid' },
                  { label: 'Overdue', value: 'overdue' },
                  { label: 'Void', value: 'void' },
                ]"
                placeholder="Pilih status"
                class="w-full"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
        <!-- Payment Method -->
        <FormField name="payment_method" v-slot="{ value, setValue, componentField }">
          <FormItem>
            <FormLabel>Payment Method</FormLabel>
            <FormControl>
              <Select v-bind="componentField">
                <SelectTrigger class="w-full">
                  <SelectValue placeholder="Pilih metode pembayaran" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="transfer">Transfer</SelectItem>
                  <SelectItem value="edc">EDC</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <!-- Add more methods if needed -->
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>
      <div class="mt-4">
        <!-- Notes as textarea -->
        <FormField name="notes" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Notes</FormLabel>
            <FormControl>
              <Textarea placeholder="Catatan..." v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>
      <div class="flex justify-end space-x-2 mt-4">
        <Button type="button" variant="outline" @click="handleCancel" :disabled="isSubmitting">
          Batal
        </Button>
        <Button type="submit" :disabled="isSubmitting">
          <span v-if="isSubmitting" class="flex items-center">
            <Spinner class="mr-2 size-4" />
          </span>
          {{ invoiceToEdit ? 'Perbarui' : 'Buat' }} Invoice
        </Button>
      </div>
    </div>
  </form>
</template>
