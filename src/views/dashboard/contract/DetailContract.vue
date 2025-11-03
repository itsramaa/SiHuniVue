<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useContractStore } from '@/stores/ContractStore'
import type { Contract } from '@/types/Contract'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { AlertCircle, ArrowLeft, Edit, Trash2 } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'

import ContractForm from './ContractForm.vue'
import FormDialog from '@/components/FormDialog.vue'

const route = useRoute()
const router = useRouter()
const contractStore = useContractStore()

const contract = ref<Contract | null>(null)
const isLoading = ref(true)
const error = ref<string | null>(null)
const isEditing = ref(false)
const isDeleting = ref(false)

onMounted(async () => {
  try {
    const contractId = route.params.id as string
    contract.value = await contractStore.fetchContractById(contractId)
    isLoading.value = false
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memuat detail contract'
    isLoading.value = false
  }
})

const handleEditSuccess = async () => {
  isEditing.value = false
  try {
    const contractId = route.params.id as string
    contract.value = await contractStore.fetchContractById(contractId)
    toast({
      title: 'Berhasil',
      description: 'Contract berhasil diperbarui',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memperbarui contract'
    toast({
      title: 'Gagal',
      description: error.value,
      variant: 'destructive',
    })
  }
}

const handleDelete = async () => {
  if (contract.value) {
    try {
      isDeleting.value = true
      await contractStore.deleteContract(contract.value.id)
      toast({
        title: 'Berhasil',
        description: 'Contract berhasil dihapus',
      })
      router.push('/dashboard/contract')
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus contract'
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
    <Button variant="ghost" size="sm" @click="router.push('/dashboard/contract')" class="mb-2">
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

    <template v-else-if="contract">
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>{{ contract.contract_number }}</CardTitle>
              <CardDescription>Detail Kontrak</CardDescription>
            </div>
            <Badge :variant="contract.status === 'active' ? 'default' : 'outline'">
              {{ contract.status }}
            </Badge>
          </div>
        </CardHeader>
        
        <Separator />
        
        <CardContent class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          <div class="space-y-4">
            <h5 class="font-semibold">Relasi & Harga</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Tenant ID</h4>
              <p class="font-mono text-sm">{{ contract.tenant_id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Room ID</h4>
              <p class="font-mono text-sm">{{ contract.room_id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Property ID</h4>
              <p class="font-mono text-sm">{{ contract.property_id }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Monthly Rent</h4>
              <p>Rp {{ contract.monthly_rent_agreed.toLocaleString('id-ID') }}</p>
            </div>
          </div>
          
          <div class="space-y-4">
            <h5 class="font-semibold">Periode & Deposito</h5>
            <Separator />
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Start Date</h4>
              <p>{{ new Date(contract.start_date).toLocaleDateString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">End Date</h4>
              <p>{{ new Date(contract.end_date).toLocaleDateString('id-ID') }}</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Duration</h4>
              <p>{{ contract.duration_months }} Bulan</p>
            </div>
            <div>
              <h4 class="text-sm font-medium text-muted-foreground">Deposit</h4>
              <p>Rp {{ contract.deposit_amount.toLocaleString('id-ID') }}</p>
            </div>
          </div>
        </CardContent>
        
        <Separator />
        
        <CardFooter class="flex justify-between mt-6">
          <div />
          <div class="flex space-x-2">
            <FormDialog
              title="Edit Contract"
              description="Perbarui informasi contract"
              :formComponent="ContractForm"
              :formProps="{ contractToEdit: contract }"
              :show-trigger="false"
              :open="isEditing"
              @update:open="isEditing = $event"
              @close="isEditing = false"
              @success="handleEditSuccess"
            />
            <Button class="w-full" variant="default" @click="isEditing = true">
              <Edit class="h-4 w-4 mr-2" />
              Edit Contract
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
