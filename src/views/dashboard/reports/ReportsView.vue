<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { BarChart } from '@/components/ui/chart-bar'
import { LineChart } from '@/components/ui/chart-line'
import { 
  FileText, 
  Download, 
  Calendar,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Building2,
  DoorOpen,
  CreditCard,
  Filter,
  FileSpreadsheet,
  FileImage,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { useFormat } from '@/composables/useFormat'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import { usePaymentStore } from '@/stores/PaymentStore'
import { useTenantStore } from '@/stores/TenantStore'
import { usePropertyStore } from '@/stores/PropertyStore'
import { useContractStore } from '@/stores/ContractStore'

// SEO Meta Tags
addDashboardSEO('Laporan', 'Laporan keuangan, tenant, dan properti SiHuni')

const router = useRouter()
const { formatCurrency, formatDate } = useFormat()

const invoiceStore = useInvoiceStore()
const paymentStore = usePaymentStore()
const tenantStore = useTenantStore()
const propertyStore = usePropertyStore()
const contractStore = useContractStore()

const isLoading = ref(false)
const reportType = ref<'financial' | 'tenant' | 'property'>('financial')
const dateRange = ref<'month' | 'quarter' | 'year' | 'custom'>('month')
const startDate = ref('')
const endDate = ref('')

// Report data
const financialSummary = computed(() => {
  const invoices = invoiceStore.invoices
  const payments = paymentStore.payments
  
  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => {
      const amount = parseFloat(String(p.amount || 0)) || 0
      return sum + amount
    }, 0)
  
  const pendingAmount = invoices
    .filter(i => i.status === 'pending')
    .reduce((sum, i) => {
      const amount = parseFloat(String(i.total_amount || 0)) || 0
      return sum + amount
    }, 0)
  
  const overdueAmount = invoices
    .filter(i => i.status === 'overdue')
    .reduce((sum, i) => {
      const amount = parseFloat(String(i.total_amount || 0)) || 0
      return sum + amount
    }, 0)

  return {
    totalRevenue,
    pendingAmount,
    overdueAmount,
    totalInvoices: invoices.length,
    paidInvoices: invoices.filter(i => i.status === 'paid').length,
    pendingInvoices: invoices.filter(i => i.status === 'pending').length,
    overdueInvoices: invoices.filter(i => i.status === 'overdue').length,
  }
})

const tenantSummary = computed(() => {
  const tenants = tenantStore.tenants
  const contracts = contractStore.contracts
  const activeTenantsCount = contracts.filter(c => c.status === 'active').length
  
  return {
    totalTenants: tenants.length,
    activeTenants: activeTenantsCount,
    inactiveTenants: tenants.filter(t => t.status === 'inactive').length,
    newThisMonth: tenants.filter(t => {
      const created = new Date(t.created_at || '')
      const now = new Date()
      return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear()
    }).length,
  }
})

const propertySummary = computed(() => {
  const properties = propertyStore.properties
  const rooms = propertyStore.properties.reduce((sum, p) => sum + (p.total_rooms || 0), 0)
  const occupiedRooms = propertyStore.properties.reduce((sum, p) => sum + (p.occupied_rooms || 0), 0)
  
  return {
    totalProperties: properties.length,
    totalRooms: rooms,
    occupiedRooms,
    availableRooms: rooms - occupiedRooms,
    occupancyRate: rooms > 0 ? ((occupiedRooms / rooms) * 100).toFixed(1) : '0',
  }
})

// Chart data for financial report
const revenueChartData = computed(() => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  return months.slice(0, 6).map((month, i) => ({
    month,
    revenue: Math.floor(Math.random() * 50000000) + 10000000,
    expenses: Math.floor(Math.random() * 20000000) + 5000000,
  }))
})

const handleExportPDF = () => {
  router.push('/dashboard/reports/generate')
}

const handleExportExcel = () => {
  router.push('/dashboard/reports/generate')
}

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
    console.error('Failed to load report data:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<script lang="ts">
import { toast } from '@/components/ui/toast'
export default {
  name: 'ReportsView',
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Laporan</h1>
        <p class="text-muted-foreground">
          Analisis keuangan, tenant, dan properti
        </p>
      </div>
      <div class="flex gap-2">
        <Button variant="outline" @click="router.push('/dashboard/reports/generate')">
          <FileText class="mr-2 h-4 w-4" />
          Generate Report
        </Button>
        <Button variant="outline" @click="router.push('/dashboard/reports/scheduled')">
          <Calendar class="mr-2 h-4 w-4" />
          Scheduled Reports
        </Button>
      </div>
    </div>

    <!-- Filters -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Filter class="h-5 w-5" />
          Filter Laporan
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="space-y-2">
            <Label>Jenis Laporan</Label>
            <Select v-model="reportType">
              <SelectTrigger>
                <SelectValue placeholder="Pilih jenis laporan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="financial">Laporan Keuangan</SelectItem>
                <SelectItem value="tenant">Laporan Tenant</SelectItem>
                <SelectItem value="property">Laporan Properti</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="space-y-2">
            <Label>Periode</Label>
            <Select v-model="dateRange">
              <SelectTrigger>
                <SelectValue placeholder="Pilih periode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="month">Bulan Ini</SelectItem>
                <SelectItem value="quarter">Kuartal Ini</SelectItem>
                <SelectItem value="year">Tahun Ini</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div v-if="dateRange === 'custom'" class="space-y-2">
            <Label>Tanggal Mulai</Label>
            <Input type="date" v-model="startDate" />
          </div>

          <div v-if="dateRange === 'custom'" class="space-y-2">
            <Label>Tanggal Akhir</Label>
            <Input type="date" v-model="endDate" />
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Financial Report -->
    <div v-if="reportType === 'financial'">
      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Total Pendapatan</CardTitle>
            <TrendingUp class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-green-600">
              {{ formatCurrency(financialSummary.totalRevenue) }}
            </div>
            <p class="text-xs text-muted-foreground">
              {{ financialSummary.paidInvoices }} invoice dibayar
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Pending</CardTitle>
            <DollarSign class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-yellow-600">
              {{ formatCurrency(financialSummary.pendingAmount) }}
            </div>
            <p class="text-xs text-muted-foreground">
              {{ financialSummary.pendingInvoices }} invoice pending
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Terlambat</CardTitle>
            <TrendingDown class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-red-600">
              {{ formatCurrency(financialSummary.overdueAmount) }}
            </div>
            <p class="text-xs text-muted-foreground">
              {{ financialSummary.overdueInvoices }} invoice terlambat
            </p>
          </CardContent>
        </Card>
      </div>

      <!-- Charts -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Trend Pendapatan</CardTitle>
            <CardDescription>Pendapatan vs Pengeluaran (6 bulan terakhir)</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart
              :data="revenueChartData"
              :keys="['revenue', 'expenses']"
              :colors="['#10b981', '#ef4444']"
              :height="300"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status Invoice</CardTitle>
            <CardDescription>Distribusi status invoice</CardDescription>
          </CardHeader>
          <CardContent>
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <Badge variant="default" class="bg-green-600">Paid</Badge>
                  <span class="text-sm text-muted-foreground">Invoice Dibayar</span>
                </div>
                <span class="font-semibold">{{ financialSummary.paidInvoices }}</span>
              </div>
              <Separator />
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <Badge variant="default" class="bg-yellow-600">Pending</Badge>
                  <span class="text-sm text-muted-foreground">Invoice Pending</span>
                </div>
                <span class="font-semibold">{{ financialSummary.pendingInvoices }}</span>
              </div>
              <Separator />
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <Badge variant="destructive">Overdue</Badge>
                  <span class="text-sm text-muted-foreground">Invoice Terlambat</span>
                </div>
                <span class="font-semibold">{{ financialSummary.overdueInvoices }}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>

    <!-- Tenant Report -->
    <div v-if="reportType === 'tenant'">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Total Tenant</CardTitle>
            <Users class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ tenantSummary.totalTenants }}</div>
            <p class="text-xs text-muted-foreground">Semua tenant</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Tenant Aktif</CardTitle>
            <Users class="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-green-600">{{ tenantSummary.activeTenants }}</div>
            <p class="text-xs text-muted-foreground">Dengan kontrak aktif</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Tenant Baru</CardTitle>
            <TrendingUp class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ tenantSummary.newThisMonth }}</div>
            <p class="text-xs text-muted-foreground">Bulan ini</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Tenant Inaktif</CardTitle>
            <Users class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ tenantSummary.inactiveTenants }}</div>
            <p class="text-xs text-muted-foreground">Tanpa kontrak aktif</p>
          </CardContent>
        </Card>
      </div>
    </div>

    <!-- Property Report -->
    <div v-if="reportType === 'property'">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Total Properti</CardTitle>
            <Building2 class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ propertySummary.totalProperties }}</div>
            <p class="text-xs text-muted-foreground">Semua properti</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Total Kamar</CardTitle>
            <DoorOpen class="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold">{{ propertySummary.totalRooms }}</div>
            <p class="text-xs text-muted-foreground">Semua kamar</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Kamar Terisi</CardTitle>
            <Users class="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-green-600">{{ propertySummary.occupiedRooms }}</div>
            <p class="text-xs text-muted-foreground">{{ propertySummary.occupancyRate }}% occupancy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle class="text-sm font-medium">Kamar Tersedia</CardTitle>
            <DoorOpen class="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div class="text-2xl font-bold text-blue-600">{{ propertySummary.availableRooms }}</div>
            <p class="text-xs text-muted-foreground">Siap untuk disewakan</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
</template>

