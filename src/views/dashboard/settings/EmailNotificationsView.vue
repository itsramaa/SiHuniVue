<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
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
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Mail,
  Plus,
  Edit,
  Trash2,
  Send,
  Eye,
  FileText,
  AlertCircle,
  CheckCircle2,
  Settings,
  Bell,
  Save,
  X,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { toast } from '@/components/ui/toast'

// SEO Meta Tags
addDashboardSEO('Email Notifications', 'Kelola template email dan konfigurasi notifikasi SiHuni')

// Email Template Types
type EmailTemplateType =
  | 'invoice_created'
  | 'invoice_paid'
  | 'invoice_overdue'
  | 'payment_received'
  | 'contract_created'
  | 'contract_expiring'
  | 'tenant_welcome'
  | 'tenant_reminder'
  | 'system_alert'

interface EmailTemplate {
  id: string
  type: EmailTemplateType
  name: string
  subject: string
  body: string
  enabled: boolean
  variables: string[]
  createdAt: Date
  updatedAt: Date
}

// Dummy email templates
const emailTemplates = ref<EmailTemplate[]>([
  {
    id: '1',
    type: 'invoice_created',
    name: 'Invoice Created',
    subject: 'Invoice Baru untuk {{invoice_number}}',
    body: 'Halo {{tenant_name}},\n\nInvoice baru telah dibuat untuk Anda.\n\nNomor Invoice: {{invoice_number}}\nJumlah: {{invoice_amount}}\nJatuh Tempo: {{due_date}}\n\nSilakan lakukan pembayaran sebelum jatuh tempo.\n\nTerima kasih.',
    enabled: true,
    variables: ['tenant_name', 'invoice_number', 'invoice_amount', 'due_date'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    type: 'invoice_paid',
    name: 'Invoice Paid',
    subject: 'Pembayaran Invoice {{invoice_number}} Diterima',
    body: 'Halo {{tenant_name}},\n\nTerima kasih! Pembayaran untuk invoice {{invoice_number}} telah diterima.\n\nJumlah: {{payment_amount}}\nTanggal Pembayaran: {{payment_date}}\n\nTerima kasih atas pembayaran tepat waktu Anda.',
    enabled: true,
    variables: ['tenant_name', 'invoice_number', 'payment_amount', 'payment_date'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    type: 'invoice_overdue',
    name: 'Invoice Overdue',
    subject: 'Pengingat: Invoice {{invoice_number}} Terlambat',
    body: 'Halo {{tenant_name}},\n\nKami ingin mengingatkan bahwa invoice {{invoice_number}} telah melewati jatuh tempo.\n\nNomor Invoice: {{invoice_number}}\nJumlah: {{invoice_amount}}\nJatuh Tempo: {{due_date}}\nHari Terlambat: {{days_overdue}}\n\nSilakan lakukan pembayaran segera untuk menghindari denda.\n\nTerima kasih.',
    enabled: true,
    variables: ['tenant_name', 'invoice_number', 'invoice_amount', 'due_date', 'days_overdue'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    type: 'contract_expiring',
    name: 'Contract Expiring',
    subject: 'Kontrak Anda Akan Berakhir - {{contract_number}}',
    body: 'Halo {{tenant_name}},\n\nKami ingin memberitahu bahwa kontrak {{contract_number}} akan berakhir dalam {{days_until_expiry}} hari.\n\nSilakan hubungi kami jika Anda ingin memperpanjang kontrak.\n\nTerima kasih.',
    enabled: true,
    variables: ['tenant_name', 'contract_number', 'days_until_expiry'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
])

// Email Notification Settings
const notificationSettings = ref({
  invoiceCreated: true,
  invoicePaid: true,
  invoiceOverdue: true,
  paymentReceived: true,
  contractCreated: true,
  contractExpiring: true,
  contractExpiringDays: 30,
  tenantWelcome: true,
  tenantReminder: true,
  systemAlerts: true,
})

const isLoading = ref(false)
const showTemplateDialog = ref(false)
const editingTemplate = ref<EmailTemplate | null>(null)

const templateTypes: Array<{ value: EmailTemplateType; label: string; description: string }> = [
  {
    value: 'invoice_created',
    label: 'Invoice Created',
    description: 'Dikirim saat invoice baru dibuat',
  },
  { value: 'invoice_paid', label: 'Invoice Paid', description: 'Dikirim saat invoice dibayar' },
  { value: 'invoice_overdue', description: 'Dikirim saat invoice terlambat' },
  {
    value: 'payment_received',
    label: 'Payment Received',
    description: 'Dikirim saat pembayaran diterima',
  },
  {
    value: 'contract_created',
    label: 'Contract Created',
    description: 'Dikirim saat kontrak baru dibuat',
  },
  {
    value: 'contract_expiring',
    label: 'Contract Expiring',
    description: 'Dikirim saat kontrak akan berakhir',
  },
  { value: 'tenant_welcome', label: 'Tenant Welcome', description: 'Dikirim ke tenant baru' },
  { value: 'tenant_reminder', label: 'Tenant Reminder', description: 'Reminder untuk tenant' },
  { value: 'system_alert', label: 'System Alert', description: 'Alert sistem penting' },
]

const newTemplate = ref({
  type: 'invoice_created' as EmailTemplateType,
  name: '',
  subject: '',
  body: '',
})

const handleSaveTemplate = async () => {
  if (!newTemplate.value.name || !newTemplate.value.subject || !newTemplate.value.body) {
    toast({
      title: 'Error',
      description: 'Semua field harus diisi',
      variant: 'destructive',
    })
    return
  }

  try {
    isLoading.value = true
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (editingTemplate.value) {
      // Update existing template
      const index = emailTemplates.value.findIndex((t) => t.id === editingTemplate.value!.id)
      if (index !== -1) {
        emailTemplates.value[index] = {
          ...emailTemplates.value[index],
          ...newTemplate.value,
          updatedAt: new Date(),
        }
      }
      toast({
        title: 'Berhasil',
        description: 'Template berhasil diperbarui',
      })
    } else {
      // Create new template
      const template: EmailTemplate = {
        id: Date.now().toString(),
        ...newTemplate.value,
        enabled: true,
        variables: extractVariables(newTemplate.value.body),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      emailTemplates.value.push(template)
      toast({
        title: 'Berhasil',
        description: 'Template berhasil dibuat',
      })
    }

    showTemplateDialog.value = false
    editingTemplate.value = null
    resetNewTemplate()
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Gagal menyimpan template',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}

const handleEditTemplate = (template: EmailTemplate) => {
  editingTemplate.value = template
  newTemplate.value = {
    type: template.type,
    name: template.name,
    subject: template.subject,
    body: template.body,
  }
  showTemplateDialog.value = true
}

const handleDeleteTemplate = async (templateId: string) => {
  if (confirm('Apakah Anda yakin ingin menghapus template ini?')) {
    try {
      emailTemplates.value = emailTemplates.value.filter((t) => t.id !== templateId)
      toast({
        title: 'Berhasil',
        description: 'Template berhasil dihapus',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Gagal menghapus template',
        variant: 'destructive',
      })
    }
  }
}

const handleToggleTemplate = async (templateId: string) => {
  const template = emailTemplates.value.find((t) => t.id === templateId)
  if (template) {
    template.enabled = !template.enabled
    toast({
      title: 'Berhasil',
      description: `Template ${template.enabled ? 'diaktifkan' : 'dinonaktifkan'}`,
    })
  }
}

const handleSaveSettings = async () => {
  try {
    isLoading.value = true
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Save to localStorage or API
    localStorage.setItem('email_notification_settings', JSON.stringify(notificationSettings.value))

    toast({
      title: 'Berhasil',
      description: 'Pengaturan email notifikasi berhasil disimpan',
    })
  } catch (error) {
    toast({
      title: 'Error',
      description: 'Gagal menyimpan pengaturan',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}

const extractVariables = (text: string): string[] => {
  const regex = /\{\{(\w+)\}\}/g
  const matches = [...text.matchAll(regex)]
  return [...new Set(matches.map((m) => m[1]))]
}

const resetNewTemplate = () => {
  newTemplate.value = {
    type: 'invoice_created',
    name: '',
    subject: '',
    body: '',
  }
}

const openNewTemplateDialog = () => {
  editingTemplate.value = null
  resetNewTemplate()
  showTemplateDialog.value = true
}

const closeTemplateDialog = () => {
  showTemplateDialog.value = false
  editingTemplate.value = null
  resetNewTemplate()
}

onMounted(() => {
  // Load settings from localStorage
  const saved = localStorage.getItem('email_notification_settings')
  if (saved) {
    try {
      notificationSettings.value = { ...notificationSettings.value, ...JSON.parse(saved) }
    } catch {
      // Ignore parse errors
    }
  }
})
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Email Notifications</h1>
        <p class="text-muted-foreground">Kelola template email dan konfigurasi notifikasi</p>
      </div>
      <Button @click="openNewTemplateDialog">
        <Plus class="mr-2 h-4 w-4" />
        Buat Template
      </Button>
    </div>

    <!-- Notification Settings -->
    <Card>
      <CardHeader>
        <div class="flex items-center gap-2">
          <Settings class="h-5 w-5" />
          <CardTitle>Pengaturan Notifikasi</CardTitle>
        </div>
        <CardDescription>
          Aktifkan atau nonaktifkan jenis email notifikasi yang ingin Anda terima
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-6">
        <div class="grid md:grid-cols-2 gap-6">
          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Invoice Created</Label>
              <p class="text-sm text-muted-foreground">Email saat invoice baru dibuat</p>
            </div>
            <Switch v-model:checked="notificationSettings.invoiceCreated" />
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Invoice Paid</Label>
              <p class="text-sm text-muted-foreground">Email saat invoice dibayar</p>
            </div>
            <Switch v-model:checked="notificationSettings.invoicePaid" />
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Invoice Overdue</Label>
              <p class="text-sm text-muted-foreground">Email saat invoice terlambat</p>
            </div>
            <Switch v-model:checked="notificationSettings.invoiceOverdue" />
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Payment Received</Label>
              <p class="text-sm text-muted-foreground">Email saat pembayaran diterima</p>
            </div>
            <Switch v-model:checked="notificationSettings.paymentReceived" />
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Contract Created</Label>
              <p class="text-sm text-muted-foreground">Email saat kontrak baru dibuat</p>
            </div>
            <Switch v-model:checked="notificationSettings.contractCreated" />
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Contract Expiring</Label>
              <p class="text-sm text-muted-foreground">Email saat kontrak akan berakhir</p>
            </div>
            <Switch v-model:checked="notificationSettings.contractExpiring" />
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Tenant Welcome</Label>
              <p class="text-sm text-muted-foreground">Email selamat datang untuk tenant baru</p>
            </div>
            <Switch v-model:checked="notificationSettings.tenantWelcome" />
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>System Alerts</Label>
              <p class="text-sm text-muted-foreground">Alert sistem penting</p>
            </div>
            <Switch v-model:checked="notificationSettings.systemAlerts" />
          </div>
        </div>

        <Separator />

        <div class="flex items-center justify-between">
          <div class="space-y-0.5">
            <Label>Contract Expiring Reminder (Days)</Label>
            <p class="text-sm text-muted-foreground">
              Kirim reminder berapa hari sebelum kontrak berakhir
            </p>
          </div>
          <Input
            v-model.number="notificationSettings.contractExpiringDays"
            type="number"
            min="1"
            max="90"
            class="w-24"
          />
        </div>

        <Button @click="handleSaveSettings" :disabled="isLoading">
          <Save class="mr-2 h-4 w-4" />
          Simpan Pengaturan
        </Button>
      </CardContent>
    </Card>

    <!-- Email Templates -->
    <Card>
      <CardHeader>
        <div class="flex items-center gap-2">
          <FileText class="h-5 w-5" />
          <CardTitle>Email Templates</CardTitle>
        </div>
        <CardDescription>
          Kelola template email yang digunakan untuk berbagai notifikasi
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div v-if="isLoading" class="space-y-4">
          <Skeleton class="h-12 w-full" />
          <Skeleton class="h-12 w-full" />
          <Skeleton class="h-12 w-full" />
        </div>

        <Table v-else>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Variables</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="template in emailTemplates" :key="template.id">
              <TableCell>
                <Badge variant="outline">{{ template.type }}</Badge>
              </TableCell>
              <TableCell class="font-medium">{{ template.name }}</TableCell>
              <TableCell class="max-w-xs truncate">{{ template.subject }}</TableCell>
              <TableCell>
                <Badge :variant="template.enabled ? 'default' : 'secondary'">
                  <CheckCircle2 v-if="template.enabled" class="mr-1 h-3 w-3" />
                  <X v-else class="mr-1 h-3 w-3" />
                  {{ template.enabled ? 'Enabled' : 'Disabled' }}
                </Badge>
              </TableCell>
              <TableCell>
                <div class="flex flex-wrap gap-1">
                  <Badge
                    v-for="variable in template.variables.slice(0, 3)"
                    :key="variable"
                    variant="secondary"
                    class="text-xs"
                  >
                    {{ variable }}
                  </Badge>
                  <Badge v-if="template.variables.length > 3" variant="secondary" class="text-xs">
                    +{{ template.variables.length - 3 }}
                  </Badge>
                </div>
              </TableCell>
              <TableCell class="text-right">
                <div class="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="sm" @click="handleToggleTemplate(template.id)">
                    <Eye class="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" @click="handleEditTemplate(template)">
                    <Edit class="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" @click="handleDeleteTemplate(template.id)">
                    <Trash2 class="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    <!-- Template Editor Dialog -->
    <Dialog v-model:open="showTemplateDialog">
      <DialogContent class="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {{ editingTemplate ? 'Edit Template' : 'Buat Template Baru' }}
          </DialogTitle>
          <DialogDescription>
            Buat atau edit template email dengan menggunakan variables untuk personalisasi
          </DialogDescription>
        </DialogHeader>
        <div class="space-y-4 py-4">
          <div class="space-y-2">
            <Label for="template-type">Template Type</Label>
            <Select v-model="newTemplate.type">
              <SelectTrigger id="template-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="type in templateTypes" :key="type.value" :value="type.value">
                  <div class="flex flex-col">
                    <span class="font-medium">{{ type.label || type.value }}</span>
                    <span class="text-xs text-muted-foreground">{{ type.description }}</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="space-y-2">
            <Label for="template-name">Template Name</Label>
            <Input
              id="template-name"
              v-model="newTemplate.name"
              placeholder="e.g., Invoice Created Notification"
            />
          </div>

          <div class="space-y-2">
            <Label for="template-subject">Subject</Label>
            <Input
              id="template-subject"
              v-model="newTemplate.subject"
              placeholder="e.g., Invoice Baru untuk {{invoice_number}}"
            />
            <p class="text-xs text-muted-foreground">
              Gunakan variables seperti {{ 'variable_name' }} untuk personalisasi
            </p>
          </div>

          <div class="space-y-2">
            <Label for="template-body">Email Body</Label>
            <Textarea
              id="template-body"
              v-model="newTemplate.body"
              rows="10"
              placeholder="Email body content..."
            />
            <p class="text-xs text-muted-foreground">
              Variables yang terdeteksi:
              {{ extractVariables(newTemplate.body).join(', ') || 'None' }}
            </p>
          </div>

          <Alert>
            <Mail class="h-4 w-4" />
            <AlertTitle>Available Variables</AlertTitle>
            <AlertDescription>
              Common variables: tenant_name, invoice_number, invoice_amount, due_date,
              payment_amount, payment_date, contract_number, days_overdue, days_until_expiry
            </AlertDescription>
          </Alert>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="closeTemplateDialog">Cancel</Button>
          <Button @click="handleSaveTemplate" :disabled="isLoading">
            <Save class="mr-2 h-4 w-4" />
            {{ editingTemplate ? 'Update' : 'Create' }} Template
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
