<script setup lang="ts">
import { useRoomForm } from './useRoomForm'
import { watch, ref, onMounted, computed } from 'vue'
import type { Room } from '@/types'
import { usePropertyStore } from '@/stores/PropertyStore'
import SearchableSelect from '@/components/SearchableSelect.vue'
import MultipleSelect from '@/components/MultipleSelect.vue'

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
  roomToEdit?: Room
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'success'): void
}>()

const { onSubmit, isSubmitting, error, resetForm, values } = useRoomForm(props.roomToEdit)

// Load properties for property_id dropdown
const propertyStore = usePropertyStore()
const properties = computed(() => propertyStore.properties)
const propertySearch = ref('')
const filteredProperties = computed(() => {
  const q = propertySearch.value.trim().toLowerCase()
  if (!q) return properties.value
  return properties.value.filter(p =>
    (p.name?.toLowerCase().includes(q)) || p.id?.toLowerCase().includes(q)
  )
})
onMounted(async () => {
  if (propertyStore.properties.length === 0) {
    await propertyStore.fetchProperties()
  }
})

// For facilities (array of strings, optional)
const allFacilities = [
  'WiFi',
  'AC',
  'TV',
  'Kamar Mandi Dalam',
  'Meja',
  'Lemari',
  'Air Panas'
]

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

      <!-- property_id -->
      <FormField name="property_id" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>Property</FormLabel>
          <FormControl>
            <SearchableSelect
              :modelValue="value as any"
              @update:modelValue="(v) => setValue(v)"
              :options="properties.map(p => ({ label: `${p.name} (${p.id})`, value: p.id }))"
              placeholder="Select Property"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- room_number -->
      <FormField name="room_number" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Room Number</FormLabel>
          <FormControl>
            <Input placeholder="101" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- floor_number (minimal 0, number, REQUIRED by schema) -->
      <FormField name="floor_number" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Floor</FormLabel>
          <FormControl>
            <Input
              type="number"
              min="0"
              placeholder="1"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- room_type -->
      <FormField name="room_type" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Room Type</FormLabel>
          <FormControl>
            <Input placeholder="Standard, Deluxe, Suite" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- capacity (number >=1) -->
      <FormField name="capacity" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Capacity</FormLabel>
          <FormControl>
            <Input
              type="number"
              min="1"
              placeholder="2"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- size_sqm (number >=0) -->
      <FormField name="size_sqm" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Size (m²)</FormLabel>
          <FormControl>
            <Input
              type="number"
              min="0"
              placeholder="25"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- monthly_rent (number >=0) -->
      <FormField name="monthly_rent" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Monthly Rent</FormLabel>
          <FormControl>
            <Input
              type="number"
              min="0"
              placeholder="1500000"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- deposit_amount (number >=0) -->
      <FormField name="deposit_amount" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Deposit</FormLabel>
          <FormControl>
            <Input
              type="number"
              min="0"
              placeholder="3000000"
              v-bind="componentField"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- facilities (array of string, optional; searchable multi-select) -->
      <FormField name="facilities" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>Facilities</FormLabel>
          <FormControl>
            <MultipleSelect
              :modelValue="(value as any) || []"
              @update:modelValue="(v) => setValue(v)"
              :options="allFacilities.map(f => ({ label: f, value: f }))"
              placeholder="Select Facilities"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <!-- occupancy_status (string, optional, z.enum(['vacant', 'occupied', 'reserved', 'maintenance']).default('vacant')) -->
      <FormField name="occupancy_status" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>Occupancy Status</FormLabel>
          <FormControl>
            <SearchableSelect
              :modelValue="value"
              @update:modelValue="(v) => setValue(v)"
              :options="[
                { label: 'Vacant', value: 'vacant' },
                { label: 'Occupied', value: 'occupied' },
                { label: 'Reserved', value: 'reserved' },
                { label: 'Maintenance', value: 'maintenance' },
              ]"
              placeholder="Select status"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="flex justify-end space-x-2">
        <Button type="button" variant="outline" @click="handleCancel" :disabled="isSubmitting">
          Cancel
        </Button>
        <Button type="submit" :disabled="isSubmitting">
          <template v-if="isSubmitting" class="flex items-center">
            <Spinner class="mr-2 size-4" />
          </template>
          {{ roomToEdit ? 'Update' : 'Create' }} Room
        </Button>
      </div>
    </div>
  </form>
</template>
