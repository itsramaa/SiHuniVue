<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { DonutChart } from '@/components/ui/chart-donut'
import { BarChart } from '@/components/ui/chart-bar'
import { LineChart } from '@/components/ui/chart-line'
import { AreaChart } from '@/components/ui/chart-area'
import { 
  TrendingUp,
  Users,
  Building2,
  DollarSign,
  FileText,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { useFormat } from '@/composables/useFormat'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import { usePaymentStore } from '@/stores/PaymentStore'
import { useTenantStore } from '@/stores/TenantStore'
import { usePropertyStore } from '@/stores/PropertyStore'
import { useContractStore } from '@/stores/ContractStore'

// SEO Meta Tags
addDashboardSEO('Analitik', 'Analitik mendalam untuk properti, tenant, dan keuangan SiHuni')

const { formatCurrency, formatNumber } = useFormat()

const invoiceStore = useInvoiceStore()
const paymentStore = usePaymentStore()
const tenantStore = useTenantStore()
const propertyStore = usePropertyStore()
const contractStore = useContractStore()

const isLoading = ref(false)
const timeRange = ref<'week' | 'month' | 'quarter' | 'year'>('month')

// Analytics data
const revenueData = computed(() => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  return months.slice(0, 6).map((month) => ({
    month,
    revenue: Math.floor(Math.random() * 50000000) + 10000000,
    expenses: Math.floor(Math.random() * 20000000) + 5000000,
    profit: Math.floor(Math.random() * 30000000) + 8000000,
  }))
})

const tenantGrowthData = computed(() => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun']
  return months.map((month) => ({
    month,
    new: Math.floor(Math.random() * 10) + 2,
    active: Math.floor(Math.random() * 20) + 15,
    inactive: Math.floor(Math.random() * 5) + 1,
  }))
})

const propertyPerformanceData = computed(() => {
  return propertyStore.properties.map((property) => ({
    name: property.name,
    occupancy: ((property.total_units || 0) > 0 ? Math.floor(Math.random() * 80) + 20 : 0),
    revenue: Math.floor(Math.random() * 20000000) + 5000000,
    tenants: Math.floor(Math.random() * 10) + 1,
  }))
})

const contractStatusData = computed(() => {
  const contracts = contractStore.contracts
  const active = contracts.filter(c => c.status === 'active').length
  const expired = contracts.filter(c => c.status === 'expired').length
  const pending = contracts.filter(c => c.status === 'pending').length
  
  return [
    { name: 'Aktif', value: active },
    { name: 'Kadaluarsa', value: expired },
    { name: 'Pending', value: pending },
  ]
})

const keyMetrics = computed(() => {
  const totalRevenue = paymentStore.payments
    .filter(p => p.payment_status === 'completed')
    .reduce((sum, p) => {
      const amount = parseFloat(String(p.amount || 0)) || 0
      return sum + amount
    }, 0)
  
  const totalTenants = tenantStore.tenants.length
  const totalProperties = propertyStore.properties.length
  const activeContracts = contractStore.contracts.filter(c => c.status === 'active').length
  
  const growthRate = 12.5 // Dummy data
  const avgOccupancy = propertyStore.properties.length > 0
    ? propertyStore.properties.reduce((sum) => {
        return sum + (Math.floor(Math.random() * 80) + 20)
      }, 0) / propertyStore.properties.length
    : 0

  return {
    totalRevenue,
    totalTenants,
    totalProperties,
    activeContracts,
    growthRate,
    avgOccupancy: avgOccupancy.toFixed(1),
  }
})

onMounted(async () => {
  isLoading.value = true
  try {
    await Promise.all([
      invoiceStore.fetchInvoices(),
      paymentStore.fetchPayments(),
      tenantStore.fetchTenants(),
      propertyStore.fetchProperties(),
      contractStore.fetchContracts(),
    ])
  } catch (error) {
    console.error('Failed to load analytics data:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Analitik</h1>
        <p class="text-muted-foreground">
          Analisis mendalam performa properti, tenant, dan keuangan
        </p>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2">
          <Label>Periode</Label>
          <Select v-model="timeRange">
            <SelectTrigger class="w-[180px]">
              <SelectValue placeholder="Pilih periode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Minggu Ini</SelectItem>
              <SelectItem value="month">Bulan Ini</SelectItem>
              <SelectItem value="quarter">Kuartal Ini</SelectItem>
              <SelectItem value="year">Tahun Ini</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>

    <!-- Key Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Total Pendapatan</CardTitle>
          <DollarSign class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ formatCurrency(keyMetrics.totalRevenue) }}</div>
          <p class="text-xs text-muted-foreground flex items-center gap-1">
            <TrendingUp class="h-3 w-3 text-green-600" />
            <span class="text-green-600">{{ keyMetrics.growthRate }}%</span> dari periode sebelumnya
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Total Tenant</CardTitle>
          <Users class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ formatNumber(keyMetrics.totalTenants) }}</div>
          <p class="text-xs text-muted-foreground">
            {{ keyMetrics.activeContracts }} kontrak aktif
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Total Properti</CardTitle>
          <Building2 class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ formatNumber(keyMetrics.totalProperties) }}</div>
          <p class="text-xs text-muted-foreground">
            Rata-rata {{ keyMetrics.avgOccupancy }}% occupancy
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle class="text-sm font-medium">Kontrak Aktif</CardTitle>
          <FileText class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ formatNumber(keyMetrics.activeContracts) }}</div>
          <p class="text-xs text-muted-foreground">
            {{ contractStatusData.length }} total kontrak
          </p>
        </CardContent>
      </Card>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- Revenue Trend -->
      <Card>
        <CardHeader>
          <CardTitle>Trend Pendapatan</CardTitle>
          <CardDescription>Pendapatan, pengeluaran, dan profit (6 bulan terakhir)</CardDescription>
        </CardHeader>
        <CardContent>
          <AreaChart
            :data="revenueData"
            :keys="['revenue', 'expenses', 'profit']"
            :colors="['#10b981', '#ef4444', '#3b82f6']"
            :height="300"
          />
        </CardContent>
      </Card>

      <!-- Tenant Growth -->
      <Card>
        <CardHeader>
          <CardTitle>Pertumbuhan Tenant</CardTitle>
          <CardDescription>Tenant baru, aktif, dan inaktif per bulan</CardDescription>
        </CardHeader>
        <CardContent>
          <LineChart
            :data="tenantGrowthData"
            :keys="['new', 'active', 'inactive']"
            :colors="['#3b82f6', '#10b981', '#f59e0b']"
            :height="300"
          />
        </CardContent>
      </Card>

      <!-- Contract Status -->
      <Card>
        <CardHeader>
          <CardTitle>Status Kontrak</CardTitle>
          <CardDescription>Distribusi status kontrak</CardDescription>
        </CardHeader>
        <CardContent>
          <DonutChart
            :data="contractStatusData"
            :height="300"
          />
        </CardContent>
      </Card>

      <!-- Property Performance -->
      <Card>
        <CardHeader>
          <CardTitle>Performa Properti</CardTitle>
          <CardDescription>Pendapatan per properti</CardDescription>
        </CardHeader>
        <CardContent>
          <BarChart
            :data="propertyPerformanceData"
            :keys="['revenue']"
            :colors="['#10b981']"
            :height="300"
          />
        </CardContent>
      </Card>
    </div>
  </div>
</template>

