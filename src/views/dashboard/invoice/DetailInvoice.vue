<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import type { Invoice } from '@/types/Invoice'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, Mail, Send, ArrowLeft, Edit, Trash2 } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'
import { InvoiceService } from '@/services/InvoiceService'

import InvoiceForm from './InvoiceForm.vue'
import FormDialog from '@/components/FormDialog.vue'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const route = useRoute()
const router = useRouter()
const invoiceStore = useInvoiceStore()

const invoice = ref<Invoice | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isEditing = ref(false)
const isDeleting = ref(false)
const isSendingEmail = ref(false)
const showSendEmailDialog = ref(false)

onMounted(async () => {
  try {
    const invoiceId = route.params.id as string
    invoice.value = await invoiceStore.fetchInvoiceById(invoiceId)
    isLoading.value = false
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat detail invoice'
    isLoading.value = false
  }
})

const handleEditSuccess = async () => {
  isEditing.value = false
  try {
    const invoiceId = route.params.id as string
    invoice.value = await invoiceStore.fetchInvoiceById(invoiceId)
    toast({
      title: 'Berhasil',
      description: 'Invoice berhasil diperbarui',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memperbarui invoice'
    toast({
      title: 'Gagal',
      description: error.value,
      variant: 'destructive',
    })
  }
}

const handleDelete = async () => {
  if (invoice.value) {
    try {
      isDeleting.value = true
      await invoiceStore.deleteInvoice(invoice.value.id)
      toast({
        title: 'Berhasil',
        description: 'Invoice berhasil dihapus',
      })
      router.push('/dashboard/invoice')
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus invoice'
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

const handleSendEmail = async () => {
  if (!invoice.value) return

  try {
    isSendingEmail.value = true
    const response = await InvoiceService.sendInvoiceEmail(invoice.value.id)

    if (response?.data && typeof response.data === 'object' && 'success' in response.data && response.data.success) {
      toast({
        title: 'Berhasil',
        description: 'Email invoice berhasil dikirim ke tenant',
      })
      showSendEmailDialog.value = false
    } else {
      const message = response?.data && typeof response.data === 'object' && 'message' in response.data 
        ? String(response.data.message) 
        : 'Gagal mengirim email'
      throw new Error(message)
    }
  } catch (err) {
    toast({
      title: 'Gagal',
      description: err instanceof Error ? err.message : 'Gagal mengirim email invoice',
      variant: 'destructive',
    })
  } finally {
    isSendingEmail.value = false
  }
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Back Button -->
    <Button variant="ghost" size="sm" @click="router.push('/dashboard/invoice')" class="mb-2">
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

    <template v-else-if="invoice">
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>{{ invoice.invoice_number }}</CardTitle>
              <CardDescription>Detail Invoice</CardDescription>
            </div>
            <Badge :variant="invoice.status === 'paid' ? 'default' : 'outline'">
              {{ invoice.status }}
            </Badge>
          </div>
        </CardHeader>
        
        <Separator />
        
        <CardContent class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          <div class="space-y-4">
            <h5 class="font-semibold">Ringkasan Biaya</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Tenant ID</h4>
              <p class="font-mono text-sm">{{ invoice.tenant_id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Contract ID</h4>
              <p class="font-mono text-sm">{{ invoice.contract_id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Rent Amount</h4>
              <p class="font-semibold">Rp {{ (invoice.rent_amount || 0).toLocaleString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Utility Amount</h4>
              <p class="font-semibold">Rp {{ (invoice.utility_amount || 0).toLocaleString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Other Charges</h4>
              <p class="font-semibold">Rp {{ (invoice.other_charges || 0).toLocaleString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Late Fee</h4>
              <p class="font-semibold">Rp {{ (invoice.late_fee || 0).toLocaleString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Discount Amount</h4>
              <p class="font-semibold text-green-600">- Rp {{ (invoice.discount_amount || 0).toLocaleString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Total Amount</h4>
              <p class="text-lg font-bold text-primary">Rp {{ (invoice.total_amount || 0).toLocaleString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Due Date</h4>
              <p>{{ invoice.due_date ? new Date(invoice.due_date).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }) : '-' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Invoice Date</h4>
              <p>{{ invoice.issue_date ? new Date(invoice.issue_date).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }) : '-' }}</p>
            </div>
          </div>
          
          <div class="space-y-4">
            <h5 class="font-semibold">Status & Tanggal</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Status</h4>
              <Badge :variant="invoice.status === 'paid' ? 'default' : invoice.status === 'pending' ? 'secondary' : 'destructive'">
                {{ invoice.status === 'paid' ? 'Lunas' : invoice.status === 'pending' ? 'Pending' : 'Belum Dibayar' }}
              </Badge>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Paid Amount</h4>
              <p class="font-semibold">Rp {{ (invoice.paid_amount || 0).toLocaleString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Payment Method</h4>
              <p>{{ invoice.payment_method || 'Tidak ada' }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Notes</h4>
              <p>{{ invoice.notes || 'Tidak ada catatan' }}</p>
            </div>
          </div>
        </CardContent>
        
        <Separator />
        
        <CardFooter class="flex justify-between mt-6">
          <Button
            variant="outline"
            @click="showSendEmailDialog = true"
            :disabled="!invoice || invoice.status === 'paid'"
          >
            <Send class="mr-2 h-4 w-4" />
            Kirim Email
          </Button>
          <div class="flex space-x-2">
            <FormDialog
              title="Edit Invoice"
              description="Perbarui informasi invoice"
              :formComponent="InvoiceForm"
              :formProps="{ invoiceToEdit: invoice }"
              :show-trigger="false"
              :open="isEditing"
              @update:open="isEditing = $event"
              @close="isEditing = false"
              @success="handleEditSuccess"
            />
            <Button class="w-full" variant="default" @click="isEditing = true">
              <Edit class="h-4 w-4 mr-2" />
              Edit Invoice
            </Button>
            <Button variant="destructive" @click="handleDelete" :disabled="isDeleting">
              <Trash2 class="h-4 w-4 mr-2" />
              {{ isDeleting ? 'Menghapus...' : 'Hapus' }}
            </Button>
          </div>
        </CardFooter>
      </Card>

      <!-- Send Email Dialog -->
      <Dialog :open="showSendEmailDialog" @update:open="showSendEmailDialog = $event">
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Kirim Invoice via Email</DialogTitle>
            <DialogDescription>
              Kirim invoice {{ invoice?.invoice_number }} ke email tenant
            </DialogDescription>
          </DialogHeader>
          <div class="space-y-4 py-4">
            <Alert>
              <Mail class="h-4 w-4" />
              <AlertTitle>Konfirmasi Pengiriman</AlertTitle>
              <AlertDescription>
                Invoice akan dikirim menggunakan template email yang telah dikonfigurasi. Pastikan email tenant sudah benar.
              </AlertDescription>
            </Alert>
            <div class="p-4 border rounded-lg">
              <p class="text-sm text-muted-foreground mb-2">Invoice Number:</p>
              <p class="font-medium">{{ invoice?.invoice_number }}</p>
              <p class="text-sm text-muted-foreground mt-4 mb-2">Total Amount:</p>
              <p class="font-bold text-lg">Rp {{ invoice ? (invoice.total_amount || 0).toLocaleString('id-ID') : '0' }}</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" @click="showSendEmailDialog = false">Batal</Button>
            <Button @click="handleSendEmail" :disabled="isSendingEmail">
              <Send class="mr-2 h-4 w-4" />
              {{ isSendingEmail ? 'Mengirim...' : 'Kirim Email' }}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </template>
  </div>
</template>
