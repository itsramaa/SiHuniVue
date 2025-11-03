<script setup lang="ts">
import { useMerchantForm } from '@/views/dashboard/merchant/useMerchantForm'
import type { Merchant } from '@/types/Merchant'

import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Spinner } from '@/components/ui/spinner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-vue-next'

const props = defineProps<{
  merchantToEdit?: Merchant
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'success'): void
}>()

const { onSubmit, isSubmitting, error, resetForm } = useMerchantForm(props.merchantToEdit)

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

      <FormField name="name" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Nama</FormLabel>
          <FormControl>
            <Input placeholder="Nama Merchant" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="email" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl>
            <Input type="email" placeholder="merchant@contoh.com" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="phone" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Telepon</FormLabel>
          <FormControl>
            <Input type="tel" placeholder="+62 123 4567 890" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="business_type" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Jenis Usaha</FormLabel>
          <FormControl>
            <Input placeholder="Real Estate, Manajemen Properti" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="address" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Alamat</FormLabel>
          <FormControl>
            <Textarea placeholder="Alamat lengkap bisnis" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="is_verified" v-slot="{ value, handleChange }">
        <FormItem class="flex flex-row items-start space-x-3 space-y-0 p-4">
          <FormControl>
            <Checkbox :checked="value" @update:checked="handleChange" />
          </FormControl>
          <div class="space-y-1 leading-none">
            <FormLabel>Merchant Terverifikasi</FormLabel>
            <FormDescription>Tandai merchant ini sebagai terverifikasi</FormDescription>
          </div>
        </FormItem>
      </FormField>

      <div class="flex justify-end space-x-2">
        <Button type="button" variant="outline" @click="handleCancel" :disabled="isSubmitting">
          Batal
        </Button>
        <Button type="submit" :disabled="isSubmitting">
          <template v-if="isSubmitting" class="flex items-center">
            <Spinner class="mr-2 size-4" />
          </template>
          {{ merchantToEdit ? 'Perbarui' : 'Buat' }} Merchant
        </Button>
      </div>
    </div>
  </form>
</template>
