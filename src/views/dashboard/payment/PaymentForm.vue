<script setup lang="ts">
import { usePaymentForm } from '@/views/dashboard/payment/usePaymentForm'
import type { Payment } from '@/types/Payment'

import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-vue-next'
import SearchableSelect from '@/components/SearchableSelect.vue'

const props = defineProps<{
  paymentToEdit?: Payment
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'success'): void
}>()

const { onSubmit, isSubmitting, error, resetForm, tenants, invoices } = usePaymentForm(props.paymentToEdit)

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
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div class="grid gap-4 py-4">
      <Alert v-if="error" variant="destructive">
        <AlertCircle class="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>

      <FormField name="invoice_id" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>Invoice ID</FormLabel>
          <FormControl>
            <SearchableSelect
              :modelValue="value as any"
              @update:modelValue="(v) => setValue(v)"
              :options="invoices.map(i => ({ label: `${i.invoice_number} (${i.id})`, value: i.id }))"
              placeholder="Pilih invoice"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="tenant_id" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>Tenant ID</FormLabel>
          <FormControl>
            <SearchableSelect
              :modelValue="value as any"
              @update:modelValue="(v) => setValue(v)"
              :options="tenants.map(t => ({ label: `${t.full_name} (${t.id})`, value: t.id }))"
              placeholder="Pilih tenant"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="payment_method" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Metode Pembayaran</FormLabel>
          <FormControl>
            <Input placeholder="Cash, Bank Transfer, etc" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="amount" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Jumlah</FormLabel>
          <FormControl>
            <Input type="number" placeholder="1000000" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="payment_status" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Status Pembayaran</FormLabel>
          <FormControl>
            <Input placeholder="pending, paid, failed" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="flex justify-end space-x-2">
        <Button type="button" variant="outline" @click="handleCancel" :disabled="isSubmitting">
          Batal
        </Button>
        <Button type="submit" :disabled="isSubmitting">
          <span v-if="isSubmitting" class="flex items-center">
            <Spinner class="mr-2 size-4" />
          </span>
          {{ paymentToEdit ? 'Perbarui' : 'Buat' }} Payment
        </Button>
      </div>
    </div>
  </form>
</template>
