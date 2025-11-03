<script setup lang="ts">
import { useTenantForm } from '@/views/dashboard/tenant/useTenantForm'
import type { Tenant } from '@/types/Tenant'
import { Button } from '@/components/ui/button'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import SearchableSelect from '@/components/SearchableSelect.vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-vue-next'
import { onMounted } from 'vue'
import { Spinner } from '@/components/ui/spinner'
import { useMerchantStore } from '@/stores/MerchantStore'
import { useAuthStore } from '@/stores/AuthStore'
import { useUserStore } from '@/stores/UserStore' // Import UserStore

const props = defineProps<{ tenantToEdit?: Tenant }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'success'): void }>()

const merchantStore = useMerchantStore()
const authStore = useAuthStore()
const userStore = useUserStore() // Use the UserStore

const { onSubmit, isSubmitting, error, resetForm, setValues } = useTenantForm(props.tenantToEdit)

onMounted(async () => {
  if (!props.tenantToEdit) {
    setValues({
      merchant_id: merchantStore.currentMerchant?.id || merchantStore.merchants[0]?.id || '',
      user_id: authStore.authUser?.id || '', // default fallback OK
      status: 'active',
      country: 'Indonesia',
      gender: 'male',
    })
  }
  if (merchantStore.merchants.length === 0) {
    await merchantStore.fetchMerchants()
  }
  if (!userStore.users.length) {
    await userStore.fetchUsers()
  }
})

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

      <FormField v-if="!tenantToEdit" name="merchant_id" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>Merchant</FormLabel>
          <FormControl>
            <SearchableSelect
              :modelValue="value as any"
              @update:modelValue="(v) => setValue(v)"
              :options="merchantStore.merchants.map(m => ({ label: m.name, value: m.id }))"
              placeholder="Pilih Merchant"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField v-if="!tenantToEdit" name="user_id" v-slot="{ value, setValue }">
        <FormItem>
          <FormLabel>User</FormLabel>
          <FormControl>
            <SearchableSelect
              :modelValue="value as any"
              @update:modelValue="(v) => setValue(v)"
              :options="userStore.users.map(u => ({ label: `${u.name} (${u.id})`, value: u.id }))"
              placeholder="Pilih User"
            />
          </FormControl>
          <FormDescription>User yang terkait dengan tenant ini</FormDescription>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="full_name" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Nama Lengkap *</FormLabel>
          <FormControl>
            <Input placeholder="Nama lengkap tenant" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="id_card_number" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Nomor KTP/NIK *</FormLabel>
          <FormControl>
            <Input placeholder="16 digit nomor KTP" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="id_card_photo_url" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>URL Foto KTP</FormLabel>
          <FormControl>
            <Input type="url" placeholder="https://example.com/photo.jpg" v-bind="componentField" />
          </FormControl>
          <FormDescription>URL foto KTP tenant (opsional)</FormDescription>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="grid grid-cols-2 gap-4">
        <FormField name="date_of_birth" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Tanggal Lahir *</FormLabel>
            <FormControl>
              <Input type="date" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField name="gender" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Jenis Kelamin *</FormLabel>
            <FormControl>
              <Select v-bind="componentField">
                <SelectTrigger>
                  <SelectValue placeholder="Pilih jenis kelamin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Laki-laki</SelectItem>
                  <SelectItem value="female">Perempuan</SelectItem>
                  <SelectItem value="other">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <FormField name="occupation" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Pekerjaan</FormLabel>
          <FormControl>
            <Input placeholder="Pekerjaan tenant" v-bind="componentField" />
          </FormControl>
          <FormDescription>Pekerjaan tenant (opsional)</FormDescription>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="emergency_contact_name" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Nama Kontak Darurat *</FormLabel>
          <FormControl>
            <Input placeholder="Nama kontak darurat" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="grid grid-cols-2 gap-4">
        <FormField name="emergency_contact_phone" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Nomor Telepon Kontak Darurat *</FormLabel>
            <FormControl>
              <Input type="tel" placeholder="+62 123 4567 890" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField name="emergency_contact_relation" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Hubungan *</FormLabel>
            <FormControl>
              <Input placeholder="Ayah, Ibu, Suami, Istri, dll" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <FormField name="address" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Alamat Lengkap *</FormLabel>
          <FormControl>
            <Input placeholder="Jl. Contoh No. 123" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <div class="grid grid-cols-2 gap-4">
        <FormField name="city" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Kota *</FormLabel>
            <FormControl>
              <Input placeholder="Jakarta" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>

        <FormField name="postal_code" v-slot="{ componentField }">
          <FormItem>
            <FormLabel>Kode Pos *</FormLabel>
            <FormControl>
              <Input placeholder="12345" v-bind="componentField" />
            </FormControl>
            <FormMessage />
          </FormItem>
        </FormField>
      </div>

      <FormField name="country" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Negara *</FormLabel>
          <FormControl>
            <Input placeholder="Indonesia" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField name="status" v-slot="{ componentField }">
        <FormItem>
          <FormLabel>Status *</FormLabel>
          <FormControl>
            <Select v-bind="componentField">
              <SelectTrigger class="w-full">
                <SelectValue placeholder="Pilih status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Aktif</SelectItem>
                <SelectItem value="inactive">Tidak Aktif</SelectItem>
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
          {{ tenantToEdit ? 'Perbarui' : 'Buat' }} Tenant
        </Button>
      </div>
    </div>
  </form>
</template>
