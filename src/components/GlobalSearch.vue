<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Building2, Users, DoorOpen, FileText, CreditCard, FileSignature } from 'lucide-vue-next'
import { useMerchantStore } from '@/stores/MerchantStore'
import { useTenantStore } from '@/stores/TenantStore'
import { usePropertyStore } from '@/stores/PropertyStore'
import { useRoomStore } from '@/stores/RoomStore'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import { usePaymentStore } from '@/stores/PaymentStore'
import { useContractStore } from '@/stores/ContractStore'

interface SearchResult {
  id: string
  type: 'merchant' | 'tenant' | 'property' | 'room' | 'invoice' | 'payment' | 'contract'
  title: string
  subtitle?: string
  route: string
    icon: any
}

const props = withDefaults(
  defineProps<{
    open?: boolean
  }>(),
  {
    open: false,
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const router = useRouter()
const searchQuery = ref('')
const showDialog = ref(false)

const merchantStore = useMerchantStore()
const tenantStore = useTenantStore()
const propertyStore = usePropertyStore()
const roomStore = useRoomStore()
const invoiceStore = useInvoiceStore()
const paymentStore = usePaymentStore()
const contractStore = useContractStore()

const isOpen = computed({
  get: () => props.open ?? showDialog.value,
  set: (value) => {
    showDialog.value = value
    emit('update:open', value)
  },
})

const searchResults = computed<SearchResult[]>(() => {
  if (!searchQuery.value || searchQuery.value.length < 2) {
    return []
  }

  const query = searchQuery.value.toLowerCase()
  const results: SearchResult[] = []

  // Search merchants
  merchantStore.merchants.forEach((merchant) => {
    if (
      merchant.name?.toLowerCase().includes(query) ||
      merchant.email?.toLowerCase().includes(query)
    ) {
      results.push({
        id: merchant.id,
        type: 'merchant',
        title: merchant.name,
        subtitle: merchant.email,
        route: `/dashboard/merchants/${merchant.id}`,
        icon: Building2,
      })
    }
  })

  // Search tenants
  tenantStore.tenants.forEach((tenant) => {
    if (
      tenant.full_name?.toLowerCase().includes(query) ||
      tenant.emergency_contact_phone?.toLowerCase().includes(query)
    ) {
      results.push({
        id: tenant.id,
        type: 'tenant',
        title: tenant.full_name,
        subtitle: tenant.emergency_contact_phone,
        route: `/dashboard/tenant/${tenant.id}`,
        icon: Users,
      })
    }
  })

  // Search properties
  propertyStore.properties.forEach((property) => {
    if (
      property.name?.toLowerCase().includes(query) ||
      property.address?.toLowerCase().includes(query)
    ) {
      results.push({
        id: property.id,
        type: 'property',
        title: property.name,
        subtitle: property.address,
        route: `/dashboard/property/${property.id}`,
        icon: Building2,
      })
    }
  })

  // Search rooms
  roomStore.rooms.forEach((room) => {
    if (
      room.room_number?.toLowerCase().includes(query)
    ) {
      results.push({
        id: room.id,
        type: 'room',
        title: room.room_number,
        subtitle: `Property: ${room.property_id}`,
        route: `/dashboard/room/${room.id}`,
        icon: DoorOpen,
      })
    }
  })

  // Search invoices
  invoiceStore.invoices.forEach((invoice) => {
    if (
      invoice.invoice_number?.toLowerCase().includes(query) ||
      String(invoice.id).includes(query)
    ) {
      results.push({
        id: invoice.id,
        type: 'invoice',
        title: invoice.invoice_number || `Invoice #${invoice.id}`,
        subtitle: `Amount: ${invoice.total_amount}`,
        route: `/dashboard/invoice/${invoice.id}`,
        icon: FileText,
      })
    }
  })

  // Search payments
  paymentStore.payments.forEach((payment) => {
    if (
      payment.payment_method?.toLowerCase().includes(query) ||
      String(payment.id).includes(query)
    ) {
      results.push({
        id: payment.id,
        type: 'payment',
        title: `Payment #${payment.id}`,
        subtitle: `Amount: ${payment.amount}`,
        route: `/dashboard/payment/${payment.id}`,
        icon: CreditCard,
      })
    }
  })

  // Search contracts
  contractStore.contracts.forEach((contract) => {
    if (
      contract.contract_number?.toLowerCase().includes(query) ||
      String(contract.id).includes(query)
    ) {
      results.push({
        id: contract.id,
        type: 'contract',
        title: contract.contract_number || `Contract #${contract.id}`,
        subtitle: `Tenant: ${contract.tenant_id}`,
        route: `/dashboard/contract/${contract.id}`,
        icon: FileSignature,
      })
    }
  })

  // Limit results to 20
  return results.slice(0, 20)
})

const getTypeLabel = (type: string) => {
  const labels: Record<string, string> = {
    merchant: 'Merchant',
    tenant: 'Tenant',
    property: 'Property',
    room: 'Room',
    invoice: 'Invoice',
    payment: 'Payment',
    contract: 'Contract',
  }
  return labels[type] || type
}

const handleSelect = (result: SearchResult) => {
  router.push(result.route)
  isOpen.value = false
  searchQuery.value = ''
}

const groupedResults = computed(() => {
  const groups: Record<string, SearchResult[]> = {}
  
  searchResults.value.forEach((result) => {
    if (!groups[result.type]) {
      groups[result.type] = []
    }
    groups[result.type].push(result)
  })
  
  return groups
})

// Keyboard shortcuts
const handleKeyDown = (e: KeyboardEvent) => {
  // Ctrl+K or Cmd+K to open search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault()
    isOpen.value = true
  }

  // Escape to close
  if (e.key === 'Escape' && isOpen.value) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown)
})
</script>

<script lang="ts">
import { onMounted, onUnmounted } from 'vue'
export default {
  name: 'GlobalSearch',
}
</script>

<template>
  <Dialog :open="isOpen" @update:open="isOpen = $event">
    <DialogContent class="p-0 overflow-hidden">
      <Command class="rounded-lg border-0">
        <CommandInput
          v-model="searchQuery"
          placeholder="Cari merchant, tenant, properti, invoice..."
          class="h-12"
        />
        <CommandList>
          <CommandEmpty v-if="searchQuery.length < 2">
            Mulai ketik untuk mencari...
          </CommandEmpty>
          <CommandEmpty v-else-if="searchResults.length === 0">
            Tidak ada hasil ditemukan.
          </CommandEmpty>
          <CommandGroup
            v-for="(results, type) in groupedResults"
            :key="type"
            :heading="getTypeLabel(type)"
          >
            <CommandItem
              v-for="result in results"
              :key="result.id"
              :value="result.id"
              @select="handleSelect(result)"
              class="flex items-center gap-3"
            >
              <component :is="result.icon" class="h-4 w-4 text-muted-foreground" />
              <div class="flex-1">
                <p class="font-medium">{{ result.title }}</p>
                <p v-if="result.subtitle" class="text-sm text-muted-foreground">
                  {{ result.subtitle }}
                </p>
              </div>
              <Badge variant="outline">{{ getTypeLabel(type) }}</Badge>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </DialogContent>
  </Dialog>
</template>

