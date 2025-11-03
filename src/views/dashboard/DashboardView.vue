<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import Spinner from '@/components/ui/spinner/Spinner.vue'
import { DonutChart } from '@/components/ui/chart-donut'
import { BarChart } from '@/components/ui/chart-bar'
import { LineChart } from '@/components/ui/chart-line'
import { AreaChart } from '@/components/ui/chart-area'
import { 
  Building2, 
  Users, 
  DoorOpen, 
  FileSignature, 
  FileText, 
  CreditCard, 
  Store,
  TrendingUp,
  ArrowUpRight
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { useDashboardFilters } from '@/composables/useDashboardFilters'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Filter } from 'lucide-vue-next'

// SEO Meta Tags (noindex for dashboard)
addDashboardSEO('Dashboard', 'Dashboard utama SiHuni untuk mengelola properti, tenant, kontrak, dan pembayaran')

// Stores
import { useMerchantStore } from '@/stores/MerchantStore'
import { useTenantStore } from '@/stores/TenantStore'
import { usePropertyStore } from '@/stores/PropertyStore'
import { useRoomStore } from '@/stores/RoomStore'
import { useContractStore } from '@/stores/ContractStore'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import { usePaymentStore } from '@/stores/PaymentStore'

const router = useRouter()

const merchantStore = useMerchantStore()
const tenantStore = useTenantStore()
const propertyStore = usePropertyStore()
const roomStore = useRoomStore()
const contractStore = useContractStore()
const invoiceStore = useInvoiceStore()
const paymentStore = usePaymentStore()

const isLoading = ref(true)

// Dashboard Filters
const allInvoices = computed(() => invoiceStore.invoices)
const allPayments = computed(() => paymentStore.payments)

const {
  quickFilter,
  filteredData: filteredInvoices,
  setQuickFilter,
  clearFilters,
  hasActiveFilters,
} = useDashboardFilters(allInvoices, { quickFilter: 'thisMonth' })

const {
  filteredData: filteredPayments,
} = useDashboardFilters(allPayments, { quickFilter: quickFilter.value })

// Statistics
const stats = computed(() => ({
  merchants: merchantStore.merchants.length,
  tenants: tenantStore.tenants.length,
  properties: propertyStore.properties.length,
  rooms: roomStore.rooms.length,
  contracts: contractStore.contracts.length,
  invoices: invoiceStore.invoices.length,
  payments: paymentStore.payments.length,
}))

// Chart data - Entity Distribution (Donut)
const entityDistributionData = computed(() => [
  { name: 'Merchants', value: stats.value.merchants },
  { name: 'Tenants', value: stats.value.tenants },
  { name: 'Properties', value: stats.value.properties },
  { name: 'Rooms', value: stats.value.rooms },
  { name: 'Contracts', value: stats.value.contracts },
])

// Chart data - Revenue Trend (Area Chart)
const revenueData = computed(() => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  return months.slice(0, 6).map((month, i) => ({
    month,
    revenue: Math.floor(Math.random() * 50000000) + 10000000,
    expense: Math.floor(Math.random() * 30000000) + 5000000,
  }))
})

// Chart data - Entity Growth (Line Chart)
const growthData = computed(() => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
  return months.map((month, i) => ({
    month,
    tenants: Math.floor(Math.random() * 20) + stats.value.tenants - 10,
    rooms: Math.floor(Math.random() * 15) + stats.value.rooms - 5,
    contracts: Math.floor(Math.random() * 10) + stats.value.contracts - 5,
  }))
})

// Chart data - Payment Status (Bar Chart)
const paymentStatusData = computed(() => {
  const paid = invoiceStore.invoices.filter(inv => inv.status === 'paid').length
  const pending = invoiceStore.invoices.filter(inv => inv.status === 'pending').length
  const overdue = invoiceStore.invoices.filter(inv => inv.status === 'overdue').length
  
  return [
    { status: 'Paid', paid, pending, overdue },
  ]
})

// Recent activity (mock data)
const recentActivities = ref([
  { type: 'contract', message: 'Kontrak baru dibuat', time: '5 menit yang lalu' },
  { type: 'payment', message: 'Pembayaran diterima', time: '1 jam yang lalu' },
  { type: 'invoice', message: 'Invoice baru diterbitkan', time: '2 jam yang lalu' },
  { type: 'tenant', message: 'Tenant baru terdaftar', time: '3 jam yang lalu' },
])

onMounted(async () => {
  try {
    isLoading.value = true
    await Promise.all([
      merchantStore.fetchMerchants(),
      tenantStore.fetchTenants(),
      propertyStore.fetchProperties(),
      roomStore.fetchRooms(),
      contractStore.fetchContracts(),
      invoiceStore.fetchInvoices(),
      paymentStore.fetchPayments(),
    ])
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error)
  } finally {
    isLoading.value = false
  }
})

const totalRevenue = computed(() => {
  return filteredPayments.value.reduce((sum: number, payment: any) => {
    const amount = parseFloat(String(payment.amount))
    return sum + (isNaN(amount) ? 0 : amount)
  }, 0)
})

const totalPending = computed(() => {
  return filteredInvoices.value
    .filter((inv: any) => inv.status === 'pending')
    .reduce((sum: number, inv: any) => {
      const totalAmount = parseFloat(String(inv.total_amount)) || 0
      const paidAmount = parseFloat(String(inv.paid_amount)) || 0
      return sum + (totalAmount - paidAmount)
    }, 0)
})
</script>

<template>
  <div class="space-y-6 p-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p class="text-muted-foreground">Ringkasan aktivitas dan statistik sistem</p>
      </div>
    </div>

    <!-- Loading State -->
    <template v-if="isLoading">
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card v-for="i in 7" :key="i">
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <Skeleton class="h-4 w-24" />
            <Skeleton class="h-4 w-4 rounded" />
          </CardHeader>
          <CardContent>
            <Skeleton class="h-8 w-16 mb-2" />
            <Skeleton class="h-4 w-32" />
          </CardContent>
        </Card>
      </div>
    </template>

    <!-- Main Content -->
    <template v-else>
      <!-- Dashboard Filters -->
      <Card>
        <CardHeader>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <Filter class="h-5 w-5" />
              <CardTitle>Filters</CardTitle>
            </div>
            <Button v-if="hasActiveFilters" variant="outline" size="sm" @click="clearFilters">
              Clear Filters
            </Button>
          </div>
          <CardDescription>Filter dashboard data by time period</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
              <Label>Quick Filter:</Label>
              <Select :model-value="quickFilter" @update:model-value="setQuickFilter">
                <SelectTrigger class="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="thisWeek">This Week</SelectItem>
                  <SelectItem value="thisMonth">This Month</SelectItem>
                  <SelectItem value="thisYear">This Year</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <!-- Statistics Cards -->
      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Merchants</CardTitle>
            <Store class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ stats.merchants }}</div>
            <p class="text-xs text-muted-foreground">Total merchant aktif</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Tenants</CardTitle>
            <Users class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ stats.tenants }}</div>
            <p class="text-xs text-muted-foreground">Total tenant terdaftar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Properties</CardTitle>
            <Building2 class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ stats.properties }}</div>
            <p class="text-xs text-muted-foreground">Total properti</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Rooms</CardTitle>
            <DoorOpen class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ stats.rooms }}</div>
            <p class="text-xs text-muted-foreground">Total ruangan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Contracts</CardTitle>
            <FileSignature class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ stats.contracts }}</div>
            <p class="text-xs text-muted-foreground">Total kontrak aktif</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Invoices</CardTitle>
            <FileText class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ stats.invoices }}</div>
            <p class="text-xs text-muted-foreground">Total invoice</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Revenue</CardTitle>
            <TrendingUp class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">Rp {{ totalRevenue.toLocaleString('id-ID') }}</div>
            <p class="text-xs text-muted-foreground">Total pendapatan</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Pending</CardTitle>
            <CreditCard class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">Rp {{ totalPending.toLocaleString('id-ID') }}</div>
            <p class="text-xs text-muted-foreground">Tagihan tertunda</p>
          </CardContent>
        </Card>
      </div>

      <!-- Charts Section -->
      <div class="grid gap-4 md:grid-cols-2">
        <!-- Entity Distribution - Donut Chart -->
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Entitas</CardTitle>
            <CardDescription>Proporsi data berdasarkan jenis entitas</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart
              :data="entityDistributionData"
              category="value"
              index="name"
              :value-formatter="(value: number) => value.toString()"
            />
          </CardContent>
        </Card>

        <!-- Payment Status - Bar Chart -->
        <Card>
          <CardHeader>
            <CardTitle>Status Pembayaran</CardTitle>
            <CardDescription>Ringkasan status pembayaran invoice</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              :data="paymentStatusData"
              :categories="['paid', 'pending', 'overdue']"
              index="status"
              :y-formatter="(value: number) => value.toString()"
            />
          </CardContent>
        </Card>

        <!-- Revenue Trend - Area Chart -->
        <Card>
          <CardHeader>
            <CardTitle>Trend Pendapatan</CardTitle>
            <CardDescription>Perkembangan pendapatan dan pengeluaran</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart
              :data="revenueData"
              :categories="['revenue', 'expense']"
              index="month"
              :y-formatter="(value: number) => `Rp ${(value / 1000000).toFixed(0)}jt`"
            />
          </CardContent>
        </Card>

        <!-- Growth Trend - Line Chart -->
        <Card>
          <CardHeader>
            <CardTitle>Pertumbuhan Entitas</CardTitle>
            <CardDescription>Perkembangan tenant, room, dan kontrak</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart
              :data="growthData"
              :categories="['tenants', 'rooms', 'contracts']"
              index="month"
              :y-formatter="(value: number) => value.toString()"
            />
          </CardContent>
        </Card>
      </div>

      <!-- Quick Actions & Recent Activity -->
      <div class="grid gap-4 md:grid-cols-2">
        <!-- Quick Actions -->
        <Card>
          <CardHeader>
            <CardTitle>Aksi Cepat</CardTitle>
            <CardDescription>Akses cepat ke fitur utama</CardDescription>
          </CardHeader>
          <CardContent class="grid gap-2">
            <Button
              variant="outline"
              class="w-full justify-start"
              @click="router.push('/dashboard/merchants')"
            >
              <Store class="mr-2 h-4 w-4" />
              Kelola Merchants
            </Button>
            <Button
              variant="outline"
              class="w-full justify-start"
              @click="router.push('/dashboard/tenant/add')"
            >
              <Users class="mr-2 h-4 w-4" />
              Tambah Tenant Baru
            </Button>
            <Button
              variant="outline"
              class="w-full justify-start"
              @click="router.push('/dashboard/property/add')"
            >
              <Building2 class="mr-2 h-4 w-4" />
              Tambah Properti Baru
            </Button>
            <Button
              variant="outline"
              class="w-full justify-start"
              @click="router.push('/dashboard/invoice/add')"
            >
              <FileText class="mr-2 h-4 w-4" />
              Buat Invoice Baru
            </Button>
          </CardContent>
        </Card>

        <!-- Recent Activity -->
        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Terkini</CardTitle>
            <CardDescription>Log aktivitas sistem terbaru</CardDescription>
          </CardHeader>
          <CardContent>
            <div class="space-y-4">
              <div
                v-for="(activity, index) in recentActivities"
                :key="index"
                class="flex items-start space-x-4"
              >
                <div class="mt-1">
                  <div
                    class="h-2 w-2 rounded-full bg-primary"
                  ></div>
                </div>
                <div class="flex-1 space-y-1">
                  <p class="text-sm font-medium leading-none">{{ activity.message }}</p>
                  <p class="text-xs text-muted-foreground">{{ activity.time }}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </template>
  </div>
</template>
