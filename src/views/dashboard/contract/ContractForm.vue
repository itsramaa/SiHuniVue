<script setup lang="ts">
import { useContractForm } from '@/views/dashboard/contract/useContractForm'
import type { Contract } from '@/types/Contract'

import { Button } from '@/components/ui/button'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-vue-next'
import SearchableSelect from '@/components/SearchableSelect.vue'
import Select from '@/components/ui/select/Select.vue'
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const props = defineProps<{
  contractToEdit?: Contract
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'success'): void
}>()

const { onSubmit, isSubmitting, error, resetForm, tenants, rooms, properties } = useContractForm(
  props.contractToEdit,
)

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

      <FormField name="contract_number" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Nomor Kontrak</FormLabel>
          <FormControl>
            <Input placeholder="CTR-001" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="grid grid-cols-2 gap-4">
        <FormField name="tenant_id" v-slot="{ value, setValue }">
          <FormItem>
            <FormLabel>Tenant ID</FormLabel>
            <FormControl>
              <SearchableSelect
                :modelValue="value as any"
                @update:modelValue="(v) => setValue(v)"
                :options="tenants.map((t) => ({ label: `${t.full_name} (${t.id})`, value: t.id }))"
                placeholder="Pilih tenant"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField name="room_id" v-slot="{ value, setValue }">
          <FormItem>
            <FormLabel>Room ID</FormLabel>
            <FormControl>
              <SearchableSelect
                :modelValue="value as any"
                @update:modelValue="(v) => setValue(v)"
                :options="rooms.map((r) => ({ label: `${r.room_number} (${r.id})`, value: r.id }))"
                placeholder="Pilih room"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <FormField name="property_id" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>Property ID</FormLabel>
          <FormControl>
            <SearchableSelect
              :modelValue="value as any"
              @update:modelValue="(v) => setValue(v)"
              :options="properties.map((p) => ({ label: `${p.name} (${p.id})`, value: p.id }))"
              placeholder="Pilih property"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="grid grid-cols-2 gap-4">
        <FormField name="start_date" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Tanggal Mulai</FormLabel>
            <FormControl>
              <Input type="date" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField name="end_date" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Tanggal Berakhir</FormLabel>
            <FormControl>
              <Input type="date" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <FormField name="duration_months" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Durasi (Bulan)</FormLabel>
            <FormControl>
              <Input type="number" placeholder="12" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField name="monthly_rent_agreed" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Harga Sewa per Bulan</FormLabel>
            <FormControl>
              <Input type="number" placeholder="1500000" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <FormField name="deposit_amount" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Deposit</FormLabel>
            <FormControl>
              <Input type="number" placeholder="3000000" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField name="admin_fee" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Admin Fee</FormLabel>
            <FormControl>
              <Input type="number" placeholder="500000" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <FormField name="status" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Status</FormLabel>
          <FormControl>
            <Select
              v-bind="componentField"
              :modelValue="componentField.value"
              @update:modelValue="componentField.onChange"
            >
              <SelectTrigger class="w-full">
                <SelectValue placeholder="Pilih status..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
                <SelectItem value="terminated">Terminated</SelectItem>
                <SelectItem value="renewed">Renewed</SelectItem>
              </SelectContent>
            </Select>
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
          {{ contractToEdit ? 'Perbarui' : 'Buat' }} Contract
        </Button>
      </div>
    </div>
  </form>
</template>
