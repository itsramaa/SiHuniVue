<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePaymentStore } from '@/stores/PaymentStore'
import type { Payment } from '@/types/Payment'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, ArrowLeft, Edit, Trash2 } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'

import PaymentForm from './PaymentForm.vue'
import FormDialog from '@/components/FormDialog.vue'

const route = useRoute()
const router = useRouter()
const paymentStore = usePaymentStore()

const payment = ref<Payment | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isEditing = ref(false)
const isDeleting = ref(false)

onMounted(async () => {
  try {
    const paymentId = route.params.id as string
    payment.value = await paymentStore.fetchPaymentById(paymentId)
    isLoading.value = false
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat detail payment'
    isLoading.value = false
  }
})

const handleEditSuccess = async () => {
  isEditing.value = false
  try {
    const paymentId = route.params.id as string
    payment.value = await paymentStore.fetchPaymentById(paymentId)
    toast({
      title: 'Berhasil',
      description: 'Payment berhasil diperbarui',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memperbarui payment'
    toast({
      title: 'Gagal',
      description: error.value,
      variant: 'destructive',
    })
  }
}

const handleDelete = async () => {
  if (payment.value) {
    try {
      isDeleting.value = true
      await paymentStore.deletePayment(payment.value.id)
      toast({
        title: 'Berhasil',
        description: 'Payment berhasil dihapus',
      })
      router.push('/dashboard/payment')
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus payment'
      toast({
        title: 'Gagal',
        description: error.value,
        variant: 'destructive',
      })
    } finally {
      isDeleting.value = false
    }
  }
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Back Button -->
    <Button variant="ghost" size="sm" @click="router.push('/dashboard/payment')" class="mb-2">
      <ArrowLeft class="h-4 w-4 mr-2" />
      Kembali ke Daftar
    </Button>
    <template v-if="isLoading">
      <div class="space-y-4">
        <Skeleton class="h-[200px] w-full" />
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton class="h-[150px]" />
          <Skeleton class="h-[150px]" />
          <Skeleton class="h-[150px]" />
        </div>
      </div>
    </template>

    <template v-else-if="error">
      <Alert variant="destructive">
        <AlertCircle class="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>
    </template>

    <template v-else-if="payment">
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>Payment #{{ payment.id }}</CardTitle>
              <CardDescription>Detail Pembayaran</CardDescription>
            </div>
            <Badge :variant="payment.payment_status === 'paid' ? 'default' : 'outline'">
              {{ payment.payment_status }}
            </Badge>
          </div>
        </CardHeader>
        
        <Separator />
        
        <CardContent class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          <div class="space-y-4">
            <h5 class="font-semibold">Informasi Pembayaran</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Invoice ID</h4>
              <p class="font-mono text-sm">{{ payment.invoice_id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Tenant ID</h4>
              <p class="font-mono text-sm">{{ payment.tenant_id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Metode Pembayaran</h4>
              <p>{{ payment.payment_method }}</p>
            </div>
          </div>
          
          <div class="space-y-4">
            <h5 class="font-semibold">Status & Metadata</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Jumlah</h4>
              <p class="text-lg font-bold text-primary">Rp {{ (payment.amount || 0).toLocaleString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Status</h4>
              <Badge 
                :variant="payment.payment_status === 'completed' ? 'default' : payment.payment_status === 'pending' ? 'secondary' : 'destructive'"
              >
                {{ payment.payment_status === 'completed' ? 'Selesai' : payment.payment_status === 'pending' ? 'Pending' : 'Gagal' }}
              </Badge>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Tanggal Bayar</h4>
              <p>{{ payment.paid_at ? new Date(payment.paid_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Belum dibayar' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Referensi</h4>
              <p class="font-mono text-sm">{{ payment.reference_number || 'Tidak ada' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Catatan</h4>
              <p>{{ payment.notes || 'Tidak ada catatan' }}</p>
            </div>
          </div>
        </CardContent>
        
        <Separator />
        
        <CardFooter class="flex justify-between mt-6">
          <div />
          <div class="flex space-x-2">
            <FormDialog
              title="Edit Payment"
              description="Perbarui informasi payment"
              :formComponent="PaymentForm"
              :formProps="{ paymentToEdit: payment }"
              :show-trigger="false"
              :open="isEditing"
              @update:open="isEditing = $event"
              @close="isEditing = false"
              @success="handleEditSuccess"
            />
            <Button class="w-full" variant="default" @click="isEditing = true">
              <Edit class="h-4 w-4 mr-2" />
              Edit Payment
            </Button>
            <Button variant="destructive" @click="handleDelete" :disabled="isDeleting">
              <Trash2 class="h-4 w-4 mr-2" />
              {{ isDeleting ? 'Menghapus...' : 'Hapus' }}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </template>
  </div>
</template>
