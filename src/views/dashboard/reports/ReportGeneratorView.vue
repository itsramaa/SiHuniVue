<script setup lang="ts">
import { ref, computed } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  FileText,
  FileSpreadsheet,
  FileImage,
  Download,
  Calendar,
  Filter,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { toast } from '@/components/ui/toast'
import { ReportService, type ReportType, type ReportFormat } from '@/services/ReportService'
import {
  generateFinancialReport,
  generateTenantReport,
  generatePropertyReport,
  generateReportFile,
} from '@/utils/reportGenerator'
import { useInvoiceStore } from '@/stores/InvoiceStore'
import { usePaymentStore } from '@/stores/PaymentStore'
import { useTenantStore } from '@/stores/TenantStore'
import { usePropertyStore } from '@/stores/PropertyStore'
import { useContractStore } from '@/stores/ContractStore'
import { useRoomStore } from '@/stores/RoomStore'

// SEO Meta Tags
addDashboardSEO('Generate Report', 'Generate laporan keuangan, tenant, dan properti')

const invoiceStore = useInvoiceStore()
const paymentStore = usePaymentStore()
const tenantStore = useTenantStore()
const propertyStore = usePropertyStore()
const contractStore = useContractStore()
const roomStore = useRoomStore()

const isGenerating = ref(false)
const reportType = ref<ReportType>('financial')
const reportFormat = ref<ReportFormat>('pdf')
const dateRange = ref<'month' | 'quarter' | 'year' | 'custom'>('month')
const startDate = ref('')
const endDate = ref('')
const includeCharts = ref(false)
const includeDetails = ref(true)

const selectedProperties = ref<string[]>([])
const selectedTenants = ref<string[]>([])

const properties = computed(() => propertyStore.properties)
const tenants = computed(() => tenantStore.tenants)

const reportTypes = [
  { value: 'financial', label: 'Financial Report', description: 'Laporan keuangan dan invoice' },
  { value: 'tenant', label: 'Tenant Report', description: 'Laporan tenant dan kontrak' },
  { value: 'property', label: 'Property Report', description: 'Laporan performa properti' },
]

const reportFormats = [
  { value: 'pdf', label: 'PDF', icon: FileImage },
  { value: 'excel', label: 'Excel', icon: FileSpreadsheet },
  { value: 'csv', label: 'CSV', icon: FileText },
]

const handleGenerateReport = async () => {
  try {
    isGenerating.value = true

    // Calculate date range
    let calculatedStartDate: Date | undefined
    let calculatedEndDate: Date | undefined

    if (dateRange.value === 'custom') {
      calculatedStartDate = startDate.value ? new Date(startDate.value) : undefined
      calculatedEndDate = endDate.value ? new Date(endDate.value) : undefined
    } else {
      const now = new Date()
      calculatedEndDate = new Date(now)
      calculatedStartDate = new Date(now)

      switch (dateRange.value) {
        case 'month':
          calculatedStartDate.setMonth(now.getMonth() - 1)
          break
        case 'quarter':
          calculatedStartDate.setMonth(now.getMonth() - 3)
          break
        case 'year':
          calculatedStartDate.setFullYear(now.getFullYear() - 1)
          break
      }
    }

    // Load data if needed
    if (reportType.value === 'financial') {
      await invoiceStore.fetchInvoices()
      await paymentStore.fetchPayments()
    } else if (reportType.value === 'tenant') {
      await tenantStore.fetchTenants()
      await contractStore.fetchContracts()
    } else if (reportType.value === 'property') {
      await propertyStore.fetchProperties()
      await roomStore.fetchRooms()
      await contractStore.fetchContracts()
    }

    // Generate report data
    let reportData

    switch (reportType.value) {
      case 'financial':
        reportData = generateFinancialReport(
          invoiceStore.invoices,
          paymentStore.payments,
          calculatedStartDate,
          calculatedEndDate,
        )
        break
      case 'tenant':
        reportData = generateTenantReport(
          tenantStore.tenants,
          contractStore.contracts,
        )
        break
      case 'property':
        reportData = generatePropertyReport(
          propertyStore.properties,
          roomStore.rooms,
          contractStore.contracts,
        )
        break
      default:
        throw new Error('Invalid report type')
    }

    // Generate file
    const fileName = `${reportType.value}_report_${new Date().toISOString().split('T')[0]}`

    await generateReportFile(reportData, reportFormat.value, fileName)

    toast({
      title: 'Berhasil',
      description: `Report ${reportType.value} berhasil di-generate dan didownload`,
    })
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Gagal generate report',
      variant: 'destructive',
    })
  } finally {
    isGenerating.value = false
  }
}

const formatOptions = computed(() => {
  if (reportType.value === 'financial') {
    return reportFormats // All formats available
  }
  // For tenant and property reports, limit to Excel and CSV
  return reportFormats.filter((f) => f.value !== 'pdf')
})
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Generate Report</h1>
      <p class="text-muted-foreground">Generate laporan keuangan, tenant, atau properti</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Report Configuration -->
      <div class="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <FileText class="h-5 w-5" />
              Report Configuration
            </CardTitle>
            <CardDescription>Pilih tipe dan format report yang ingin di-generate</CardDescription>
          </CardHeader>
          <CardContent class="space-y-6">
            <!-- Report Type -->
            <div class="space-y-2">
              <Label>Report Type</Label>
              <Select v-model="reportType">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem
                    v-for="type in reportTypes"
                    :key="type.value"
                    :value="type.value"
                  >
                    <div class="flex flex-col">
                      <span class="font-medium">{{ type.label }}</span>
                      <span class="text-xs text-muted-foreground">{{ type.description }}</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <!-- Report Format -->
            <div class="space-y-2">
              <Label>Report Format</Label>
              <div class="grid grid-cols-3 gap-3">
                <Button
                  v-for="format in formatOptions"
                  :key="format.value"
                  variant="outline"
                  :class="[
                    'flex flex-col items-center justify-center h-20 gap-2',
                    reportFormat === format.value && 'border-primary bg-primary/5'
                  ]"
                  @click="reportFormat = format.value"
                >
                  <component :is="format.icon" class="h-5 w-5" />
                  <span class="text-sm">{{ format.label }}</span>
                </Button>
              </div>
            </div>

            <Separator />

            <!-- Date Range -->
            <div class="space-y-4">
              <Label>Date Range</Label>
              <Select v-model="dateRange">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="month">Last Month</SelectItem>
                  <SelectItem value="quarter">Last Quarter</SelectItem>
                  <SelectItem value="year">Last Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>

              <div v-if="dateRange === 'custom'" class="grid grid-cols-2 gap-4">
                <div class="space-y-2">
                  <Label>Start Date</Label>
                  <Input type="date" v-model="startDate" />
                </div>
                <div class="space-y-2">
                  <Label>End Date</Label>
                  <Input type="date" v-model="endDate" />
                </div>
              </div>
            </div>

            <!-- Options -->
            <div class="space-y-4">
              <Label>Options</Label>
              <div class="space-y-3">
                <div class="flex items-center space-x-2">
                  <Checkbox
                    id="include-charts"
                    v-model:checked="includeCharts"
                    :disabled="reportFormat !== 'pdf'"
                  />
                  <Label for="include-charts" class="cursor-pointer">
                    Include Charts (PDF only)
                  </Label>
                </div>
                <div class="flex items-center space-x-2">
                  <Checkbox id="include-details" v-model:checked="includeDetails" />
                  <Label for="include-details" class="cursor-pointer">
                    Include Detailed Data
                  </Label>
                </div>
              </div>
            </div>

            <Separator />

            <!-- Generate Button -->
            <Button
              @click="handleGenerateReport"
              :disabled="isGenerating"
              class="w-full"
              size="lg"
            >
              <template v-if="isGenerating">
                <Loader2 class="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </template>
              <template v-else>
                <Download class="mr-2 h-4 w-4" />
                Generate & Download Report
              </template>
            </Button>
          </CardContent>
        </Card>
      </div>

      <!-- Preview / Info -->
      <div class="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Report Preview</CardTitle>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="space-y-2">
              <p class="text-sm font-medium">Type:</p>
              <Badge variant="outline" class="capitalize">{{ reportType }}</Badge>
            </div>
            <div class="space-y-2">
              <p class="text-sm font-medium">Format:</p>
              <Badge variant="outline" class="uppercase">{{ reportFormat }}</Badge>
            </div>
            <div class="space-y-2">
              <p class="text-sm font-medium">Date Range:</p>
              <p class="text-sm text-muted-foreground capitalize">{{ dateRange }}</p>
            </div>
          </CardContent>
        </Card>

        <Alert>
          <AlertCircle class="h-4 w-4" />
          <AlertTitle>Tips</AlertTitle>
          <AlertDescription class="text-xs">
            <ul class="list-disc list-inside space-y-1 mt-2">
              <li>Financial reports include revenue, invoices, and payments</li>
              <li>Tenant reports show tenant status and contract information</li>
              <li>Property reports include occupancy rates and performance metrics</li>
              <li>PDF format supports charts and visualizations</li>
            </ul>
          </AlertDescription>
        </Alert>
      </div>
    </div>
  </div>
</template>

