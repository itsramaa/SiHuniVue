<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Calendar,
  Clock,
  Mail,
  Plus,
  Edit,
  Trash2,
  Play,
  Pause,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { toast } from '@/components/ui/toast'
import { useScheduledReports } from '@/composables/useScheduledReports'
import type { ScheduledReport, ReportType, ReportFormat } from '@/services/ReportService'

// SEO Meta Tags
addDashboardSEO('Scheduled Reports', 'Kelola laporan terjadwal yang otomatis di-generate dan dikirim via email')

const {
  scheduledReports,
  activeReports,
  enabledCount,
  isLoading,
  error,
  fetchScheduledReports,
  createScheduledReport,
  updateScheduledReport,
  deleteScheduledReport,
  toggleScheduledReport,
  testRunScheduledReport,
  calculateNextRun,
} = useScheduledReports()

const showDialog = ref(false)
const editingReport = ref<ScheduledReport | null>(null)
const showTestDialog = ref(false)
const testingReportId = ref<string | null>(null)

const newReport = ref<Partial<ScheduledReport>>({
  name: '',
  type: 'financial',
  format: 'pdf',
  schedule: 'monthly',
  recipients: [],
  enabled: true,
  scheduleConfig: {
    dayOfMonth: 1,
    time: '09:00',
  },
})

const recipientEmail = ref('')

const reportTypes: Array<{ value: ReportType; label: string }> = [
  { value: 'financial', label: 'Financial Report' },
  { value: 'tenant', label: 'Tenant Report' },
  { value: 'property', label: 'Property Report' },
]

const reportFormats: Array<{ value: ReportFormat; label: string }> = [
  { value: 'pdf', label: 'PDF' },
  { value: 'excel', label: 'Excel' },
  { value: 'csv', label: 'CSV' },
]

const schedules = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
]

const handleSaveReport = async () => {
  if (!newReport.value.name || !newReport.value.recipients?.length) {
    toast({
      title: 'Error',
      description: 'Nama dan recipient email harus diisi',
      variant: 'destructive',
    })
    return
  }

  if (editingReport.value) {
    const success = await updateScheduledReport(editingReport.value.id, newReport.value)
    if (success) {
      showDialog.value = false
      editingReport.value = null
      resetNewReport()
    }
  } else {
    const result = await createScheduledReport(newReport.value)
    if (result) {
      showDialog.value = false
      resetNewReport()
    }
  }
}

const handleEditReport = (report: ScheduledReport) => {
  editingReport.value = report
  newReport.value = {
    name: report.name,
    type: report.type,
    format: report.format,
    schedule: report.schedule,
    scheduleConfig: report.scheduleConfig,
    recipients: [...report.recipients],
    enabled: report.enabled,
    parameters: report.parameters,
  }
  showDialog.value = true
}

const handleDeleteReport = async (reportId: string) => {
  if (confirm('Apakah Anda yakin ingin menghapus scheduled report ini?')) {
    await deleteScheduledReport(reportId)
  }
}

const handleToggleReport = async (report: ScheduledReport) => {
  await toggleScheduledReport(report.id, !report.enabled)
}

const handleTestRun = async (reportId: string) => {
  testingReportId.value = reportId
  showTestDialog.value = true
  
  const success = await testRunScheduledReport(reportId)
  if (success) {
    setTimeout(() => {
      showTestDialog.value = false
      testingReportId.value = null
    }, 2000)
  }
}

const addRecipient = () => {
  if (recipientEmail.value && !newReport.value.recipients?.includes(recipientEmail.value)) {
    if (!newReport.value.recipients) {
      newReport.value.recipients = []
    }
    newReport.value.recipients.push(recipientEmail.value)
    recipientEmail.value = ''
  }
}

const removeRecipient = (email: string) => {
  if (newReport.value.recipients) {
    newReport.value.recipients = newReport.value.recipients.filter((e) => e !== email)
  }
}

const resetNewReport = () => {
  newReport.value = {
    name: '',
    type: 'financial',
    format: 'pdf',
    schedule: 'monthly',
    recipients: [],
    enabled: true,
    scheduleConfig: {
      dayOfMonth: 1,
      time: '09:00',
    },
  }
  recipientEmail.value = ''
}

const openNewReportDialog = () => {
  editingReport.value = null
  resetNewReport()
  showDialog.value = true
}

const closeDialog = () => {
  showDialog.value = false
  editingReport.value = null
  resetNewReport()
}

const formatSchedule = (report: ScheduledReport) => {
  switch (report.schedule) {
    case 'daily':
      return `Daily at ${report.scheduleConfig?.time || '09:00'}`
    case 'weekly':
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      const day = days[report.scheduleConfig?.dayOfWeek ?? 1]
      return `Weekly on ${day} at ${report.scheduleConfig?.time || '09:00'}`
    case 'monthly':
      return `Monthly on day ${report.scheduleConfig?.dayOfMonth || 1} at ${report.scheduleConfig?.time || '09:00'}`
    default:
      return report.schedule
  }
}

onMounted(() => {
  fetchScheduledReports()
})
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Scheduled Reports</h1>
        <p class="text-muted-foreground">
          Kelola laporan yang otomatis di-generate dan dikirim via email
        </p>
      </div>
      <Button @click="openNewReportDialog">
        <Plus class="mr-2 h-4 w-4" />
        Create Scheduled Report
      </Button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader class="pb-2">
          <CardDescription>Total Scheduled</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold">{{ scheduledReports.length }}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardDescription>Active</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-green-600">{{ enabledCount }}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="pb-2">
          <CardDescription>Inactive</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="text-2xl font-bold text-muted-foreground">
            {{ scheduledReports.length - enabledCount }}
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Scheduled Reports List -->
    <Card>
      <CardHeader>
        <CardTitle>Scheduled Reports</CardTitle>
        <CardDescription>Daftar semua laporan terjadwal</CardDescription>
      </CardHeader>
      <CardContent>
        <div v-if="isLoading" class="space-y-4 py-8">
          <Skeleton class="h-12 w-full" />
          <Skeleton class="h-12 w-full" />
          <Skeleton class="h-12 w-full" />
        </div>

        <Table v-else>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead>Recipients</TableHead>
              <TableHead>Next Run</TableHead>
              <TableHead>Status</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="report in scheduledReports" :key="report.id">
              <TableCell class="font-medium">{{ report.name }}</TableCell>
              <TableCell>
                <Badge variant="outline" class="capitalize">{{ report.type }}</Badge>
              </TableCell>
              <TableCell>
                <div class="flex items-center gap-2 text-sm">
                  <Calendar class="h-4 w-4 text-muted-foreground" />
                  {{ formatSchedule(report) }}
                </div>
              </TableCell>
              <TableCell>
                <div class="flex items-center gap-1">
                  <Mail class="h-4 w-4 text-muted-foreground" />
                  <span class="text-sm">{{ report.recipients.length }} recipient(s)</span>
                </div>
              </TableCell>
              <TableCell>
                <div class="flex items-center gap-2 text-sm">
                  <Clock class="h-4 w-4 text-muted-foreground" />
                  {{
                    report.nextRunAt
                      ? new Date(report.nextRunAt).toLocaleString('id-ID')
                      : 'Not scheduled'
                  }}
                </div>
              </TableCell>
              <TableCell>
                <Badge :variant="report.enabled ? 'default' : 'secondary'">
                  <CheckCircle2 v-if="report.enabled" class="mr-1 h-3 w-3" />
                  <XCircle v-else class="mr-1 h-3 w-3" />
                  {{ report.enabled ? 'Active' : 'Inactive' }}
                </Badge>
              </TableCell>
              <TableCell class="text-right">
                <div class="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="sm" @click="handleTestRun(report.id)">
                    <Play class="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" @click="handleEditReport(report)">
                    <Edit class="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" @click="handleToggleReport(report)">
                    <Pause v-if="report.enabled" class="h-4 w-4" />
                    <Play v-else class="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" @click="handleDeleteReport(report.id)">
                    <Trash2 class="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <div v-if="!isLoading && scheduledReports.length === 0" class="text-center py-12 text-muted-foreground">
          <FileText class="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Belum ada scheduled report yang dikonfigurasi.</p>
          <Button variant="outline" class="mt-4" @click="openNewReportDialog">
            <Plus class="mr-2 h-4 w-4" />
            Create Scheduled Report
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Create/Edit Dialog -->
    <Dialog :open="showDialog" @update:open="showDialog = $event">
      <DialogContent class="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {{ editingReport ? 'Edit Scheduled Report' : 'Create Scheduled Report' }}
          </DialogTitle>
          <DialogDescription>
            Konfigurasi laporan yang akan otomatis di-generate dan dikirim via email
          </DialogDescription>
        </DialogHeader>
        <div class="space-y-4 py-4">
          <div class="space-y-2">
            <Label for="report-name">Report Name</Label>
            <Input id="report-name" v-model="newReport.name" placeholder="Monthly Financial Report" />
          </div>

          <div class="grid md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <Label for="report-type">Report Type</Label>
              <Select v-model="newReport.type">
                <SelectTrigger id="report-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem
                    v-for="type in reportTypes"
                    :key="type.value"
                    :value="type.value"
                  >
                    {{ type.label }}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div class="space-y-2">
              <Label for="report-format">Report Format</Label>
              <Select v-model="newReport.format">
                <SelectTrigger id="report-format">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem
                    v-for="format in reportFormats"
                    :key="format.value"
                    :value="format.value"
                  >
                    {{ format.label }}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div class="space-y-2">
            <Label for="schedule">Schedule</Label>
            <Select v-model="newReport.schedule">
              <SelectTrigger id="schedule">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="schedule in schedules" :key="schedule.value" :value="schedule.value">
                  {{ schedule.label }}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div v-if="newReport.schedule === 'weekly'" class="grid md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <Label for="day-of-week">Day of Week</Label>
              <Select v-model="newReport.scheduleConfig!.dayOfWeek">
                <SelectTrigger id="day-of-week">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem :value="0">Sunday</SelectItem>
                  <SelectItem :value="1">Monday</SelectItem>
                  <SelectItem :value="2">Tuesday</SelectItem>
                  <SelectItem :value="3">Wednesday</SelectItem>
                  <SelectItem :value="4">Thursday</SelectItem>
                  <SelectItem :value="5">Friday</SelectItem>
                  <SelectItem :value="6">Saturday</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div class="space-y-2">
              <Label for="time">Time</Label>
              <Input id="time" type="time" v-model="newReport.scheduleConfig!.time" />
            </div>
          </div>

          <div v-if="newReport.schedule === 'monthly'" class="grid md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <Label for="day-of-month">Day of Month</Label>
              <Input
                id="day-of-month"
                type="number"
                min="1"
                max="31"
                v-model.number="newReport.scheduleConfig!.dayOfMonth"
              />
            </div>
            <div class="space-y-2">
              <Label for="time-monthly">Time</Label>
              <Input id="time-monthly" type="time" v-model="newReport.scheduleConfig!.time" />
            </div>
          </div>

          <div v-if="newReport.schedule === 'daily'" class="space-y-2">
            <Label for="time-daily">Time</Label>
            <Input id="time-daily" type="time" v-model="newReport.scheduleConfig!.time" />
          </div>

          <Separator />

          <div class="space-y-2">
            <Label>Recipients</Label>
            <div class="flex gap-2">
              <Input
                v-model="recipientEmail"
                type="email"
                placeholder="recipient@example.com"
                @keyup.enter="addRecipient"
              />
              <Button type="button" @click="addRecipient" variant="outline">
                Add
              </Button>
            </div>
            <div v-if="newReport.recipients && newReport.recipients.length > 0" class="flex flex-wrap gap-2 mt-2">
              <Badge
                v-for="email in newReport.recipients"
                :key="email"
                variant="secondary"
                class="flex items-center gap-1"
              >
                {{ email }}
                <button
                  type="button"
                  @click="removeRecipient(email)"
                  class="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Enabled</Label>
              <p class="text-sm text-muted-foreground">Aktifkan scheduled report ini</p>
            </div>
            <Switch v-model:checked="newReport.enabled" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="closeDialog">Cancel</Button>
          <Button @click="handleSaveReport">
            {{ editingReport ? 'Update' : 'Create' }} Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- Test Run Dialog -->
    <Dialog :open="showTestDialog" @update:open="showTestDialog = $event">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Test Run Scheduled Report</DialogTitle>
          <DialogDescription>
            Generate report immediately untuk menguji konfigurasi
          </DialogDescription>
        </DialogHeader>
        <div class="space-y-4 py-4">
          <Alert>
            <AlertCircle class="h-4 w-4" />
            <AlertTitle>Test Run</AlertTitle>
            <AlertDescription>
              Report akan di-generate sekarang dan dikirim ke email recipient yang dikonfigurasi.
            </AlertDescription>
          </Alert>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showTestDialog = false">Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>

