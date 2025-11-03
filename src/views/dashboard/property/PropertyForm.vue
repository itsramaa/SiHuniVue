<script setup lang="ts">
import { usePropertyForm } from '@/views/dashboard/property/usePropertyForm'
import type { Property } from '@/types/Property'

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

const props = defineProps<{
  propertyToEdit?: Property
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'success'): void
}>()

const { onSubmit, isSubmitting, error, resetForm } = usePropertyForm(props.propertyToEdit)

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
          <FormLabel>Nama Properti</FormLabel>
          <FormControl>
            <Input placeholder="Nama Properti" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="address" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Alamat</FormLabel>
          <FormControl>
            <Input placeholder="Alamat lengkap" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="city" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Kota</FormLabel>
          <FormControl>
            <Input placeholder="Kota" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="property_type" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Tipe Properti</FormLabel>
          <FormControl>
            <Input placeholder="Apartment, House, etc" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="total_units" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Total Unit</FormLabel>
          <FormControl>
            <Input type="number" placeholder="10" v-bind="componentField" />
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
          {{ propertyToEdit ? 'Perbarui' : 'Buat' }} Property
        </Button>
      </div>
    </div>
  </form>
</template>
