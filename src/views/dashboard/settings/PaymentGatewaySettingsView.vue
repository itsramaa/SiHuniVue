<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  CreditCard,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Settings,
  Key,
  Link,
  TestTube,
  Save,
  Eye,
  EyeOff,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { toast } from '@/components/ui/toast'
import { PaymentGatewayService, type PaymentGateway } from '@/services/PaymentGatewayService'

// SEO Meta Tags
addDashboardSEO('Payment Gateway Settings', 'Kelola integrasi payment gateway untuk pembayaran otomatis')

const gateways = ref<PaymentGateway[]>([])
const isLoading = ref(false)
const showGatewayDialog = ref(false)
const editingGateway = ref<PaymentGateway | null>(null)
const showTestDialog = ref(false)
const testingGateway = ref<PaymentGateway | null>(null)
const testResult = ref<{ success: boolean; message: string } | null>(null)

const gatewayTypes = [
  { value: 'midtrans', label: 'Midtrans', description: 'Payment gateway Indonesia yang populer' },
  { value: 'xendit', label: 'Xendit', description: 'Payment gateway untuk Southeast Asia' },
  { value: 'doku', label: 'Doku', description: 'Payment gateway Indonesia' },
  { value: 'stripe', label: 'Stripe', description: 'Payment gateway internasional' },
  { value: 'custom', label: 'Custom', description: 'Payment gateway custom' },
]

const newGateway = ref<Partial<PaymentGateway>>({
  name: '',
  type: 'midtrans',
  status: 'inactive',
  testMode: true,
  apiKey: '',
  secretKey: '',
  merchantId: '',
  webhookUrl: '',
  supportedMethods: [],
})

const showApiKey = ref(false)
const showSecretKey = ref(false)

// Dummy gateways untuk development
const dummyGateways: PaymentGateway[] = [
  {
    id: '1',
    name: 'Midtrans Production',
    type: 'midtrans',
    status: 'active',
    testMode: false,
    apiKey: 'sk_live_***',
    secretKey: '***',
    merchantId: 'M123456',
    webhookUrl: 'https://api.sihuni.com/webhooks/midtrans',
    supportedMethods: ['credit_card', 'bank_transfer', 'e_wallet'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Xendit Testing',
    type: 'xendit',
    status: 'testing',
    testMode: true,
    apiKey: 'xnd_development_***',
    secretKey: '***',
    webhookUrl: 'https://api.sihuni.com/webhooks/xendit',
    supportedMethods: ['credit_card', 'bank_transfer', 'e_wallet', 'virtual_account'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

onMounted(async () => {
  await loadGateways()
})

const loadGateways = async () => {
  try {
    isLoading.value = true
    // In production, use: const response = await PaymentGatewayService.getAllGateways()
    // For now, use dummy data
    await new Promise((resolve) => setTimeout(resolve, 500))
    gateways.value = [...dummyGateways]
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Gagal memuat payment gateways',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}

const handleSaveGateway = async () => {
  if (!newGateway.value.name || !newGateway.value.type) {
    toast({
      title: 'Error',
      description: 'Nama dan tipe gateway harus diisi',
      variant: 'destructive',
    })
    return
  }

  try {
    isLoading.value = true
    
    if (editingGateway.value) {
      // Update existing gateway
      // await PaymentGatewayService.updateGateway(editingGateway.value.id, newGateway.value)
      const index = gateways.value.findIndex((g) => g.id === editingGateway.value!.id)
      if (index !== -1) {
        gateways.value[index] = {
          ...gateways.value[index],
          ...newGateway.value,
          updatedAt: new Date(),
        } as PaymentGateway
      }
      toast({
        title: 'Berhasil',
        description: 'Payment gateway berhasil diperbarui',
      })
    } else {
      // Create new gateway
      const gateway: PaymentGateway = {
        id: Date.now().toString(),
        name: newGateway.value.name,
        type: newGateway.value.type as PaymentGateway['type'],
        status: (newGateway.value.status || 'inactive') as PaymentGateway['status'],
        testMode: newGateway.value.testMode ?? true,
        apiKey: newGateway.value.apiKey,
        secretKey: newGateway.value.secretKey,
        merchantId: newGateway.value.merchantId,
        webhookUrl: newGateway.value.webhookUrl,
        supportedMethods: newGateway.value.supportedMethods || [],
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      // await PaymentGatewayService.createGateway(gateway)
      gateways.value.push(gateway)
      toast({
        title: 'Berhasil',
        description: 'Payment gateway berhasil dibuat',
      })
    }

    showGatewayDialog.value = false
    editingGateway.value = null
    resetNewGateway()
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Gagal menyimpan payment gateway',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}

const handleEditGateway = (gateway: PaymentGateway) => {
  editingGateway.value = gateway
  newGateway.value = {
    name: gateway.name,
    type: gateway.type,
    status: gateway.status,
    testMode: gateway.testMode,
    apiKey: gateway.apiKey,
    secretKey: gateway.secretKey,
    merchantId: gateway.merchantId,
    webhookUrl: gateway.webhookUrl,
    supportedMethods: gateway.supportedMethods,
  }
  showGatewayDialog.value = true
}

const handleDeleteGateway = async (gatewayId: string) => {
  if (confirm('Apakah Anda yakin ingin menghapus payment gateway ini?')) {
    try {
      // await PaymentGatewayService.deleteGateway(gatewayId)
      gateways.value = gateways.value.filter((g) => g.id !== gatewayId)
      toast({
        title: 'Berhasil',
        description: 'Payment gateway berhasil dihapus',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Gagal menghapus payment gateway',
        variant: 'destructive',
      })
    }
  }
}

const handleToggleGateway = async (gateway: PaymentGateway) => {
  try {
    const newStatus = gateway.status === 'active' ? 'inactive' : 'active'
    // await PaymentGatewayService.updateGateway(gateway.id, { status: newStatus })
    gateway.status = newStatus
    toast({
      title: 'Berhasil',
      description: `Payment gateway ${newStatus === 'active' ? 'diaktifkan' : 'dinonaktifkan'}`,
    })
  } catch (error) {
    toast({
      title: 'Error',
      description: 'Gagal mengubah status gateway',
      variant: 'destructive',
    })
  }
}

const handleTestGateway = async (gateway: PaymentGateway) => {
  testingGateway.value = gateway
  testResult.value = null
  showTestDialog.value = true

  try {
    // const response = await PaymentGatewayService.testGateway(gateway.id)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    testResult.value = {
      success: Math.random() > 0.3, // Simulate success/failure
      message: Math.random() > 0.3
        ? 'Koneksi berhasil! Gateway siap digunakan.'
        : 'Koneksi gagal. Periksa API key dan secret key Anda.',
    }
  } catch (error) {
    testResult.value = {
      success: false,
      message: error instanceof Error ? error.message : 'Gagal menguji gateway',
    }
  }
}

const resetNewGateway = () => {
  newGateway.value = {
    name: '',
    type: 'midtrans',
    status: 'inactive',
    testMode: true,
    apiKey: '',
    secretKey: '',
    merchantId: '',
    webhookUrl: '',
    supportedMethods: [],
  }
}

const openNewGatewayDialog = () => {
  editingGateway.value = null
  resetNewGateway()
  showGatewayDialog.value = true
}

const closeGatewayDialog = () => {
  showGatewayDialog.value = false
  editingGateway.value = null
  resetNewGateway()
}

const getStatusBadgeVariant = (status: PaymentGateway['status']) => {
  switch (status) {
    case 'active':
      return 'default'
    case 'testing':
      return 'secondary'
    case 'inactive':
      return 'outline'
    default:
      return 'outline'
  }
}

const maskSensitiveValue = (value?: string) => {
  if (!value) return ''
  if (value.length <= 8) return '***'
  return `${value.substring(0, 4)}***${value.substring(value.length - 4)}`
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Payment Gateway Settings</h1>
        <p class="text-muted-foreground">
          Kelola integrasi payment gateway untuk pembayaran otomatis
        </p>
      </div>
      <Button @click="openNewGatewayDialog">
        <Plus class="mr-2 h-4 w-4" />
        Tambah Gateway
      </Button>
    </div>

    <!-- Info Alert -->
    <Alert>
      <AlertCircle class="h-4 w-4" />
      <AlertTitle>Penting</AlertTitle>
      <AlertDescription>
        Payment gateway akan digunakan untuk memproses pembayaran invoice secara otomatis. Pastikan kredensial yang Anda masukkan valid dan aman.
      </AlertDescription>
    </Alert>

    <!-- Gateways List -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <CreditCard class="h-5 w-5" />
          Payment Gateways
        </CardTitle>
        <CardDescription>
          Daftar semua payment gateway yang terintegrasi
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div v-if="isLoading" class="space-y-4 py-8">
          <div class="h-12 bg-muted animate-pulse rounded" />
          <div class="h-12 bg-muted animate-pulse rounded" />
        </div>

        <Table v-else>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Mode</TableHead>
              <TableHead>Supported Methods</TableHead>
              <TableHead class="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="gateway in gateways" :key="gateway.id">
              <TableCell class="font-medium">{{ gateway.name }}</TableCell>
              <TableCell>
                <Badge variant="outline" class="capitalize">{{ gateway.type }}</Badge>
              </TableCell>
              <TableCell>
                <Badge :variant="getStatusBadgeVariant(gateway.status)" class="capitalize">
                  <CheckCircle2 v-if="gateway.status === 'active'" class="mr-1 h-3 w-3" />
                  <TestTube v-else-if="gateway.status === 'testing'" class="mr-1 h-3 w-3" />
                  <XCircle v-else class="mr-1 h-3 w-3" />
                  {{ gateway.status }}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge :variant="gateway.testMode ? 'secondary' : 'default'">
                  {{ gateway.testMode ? 'Test' : 'Production' }}
                </Badge>
              </TableCell>
              <TableCell>
                <div class="flex flex-wrap gap-1">
                  <Badge
                    v-for="method in gateway.supportedMethods.slice(0, 2)"
                    :key="method"
                    variant="secondary"
                    class="text-xs capitalize"
                  >
                    {{ method.replace('_', ' ') }}
                  </Badge>
                  <Badge
                    v-if="gateway.supportedMethods.length > 2"
                    variant="secondary"
                    class="text-xs"
                  >
                    +{{ gateway.supportedMethods.length - 2 }}
                  </Badge>
                </div>
              </TableCell>
              <TableCell class="text-right">
                <div class="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="sm" @click="handleTestGateway(gateway)">
                    <TestTube class="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" @click="handleEditGateway(gateway)">
                    <Edit class="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    @click="handleToggleGateway(gateway)"
                  >
                    <CheckCircle2 v-if="gateway.status === 'active'" class="h-4 w-4 text-green-600" />
                    <XCircle v-else class="h-4 w-4 text-muted-foreground" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    @click="handleDeleteGateway(gateway.id)"
                  >
                    <Trash2 class="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        <div v-if="!isLoading && gateways.length === 0" class="text-center py-12 text-muted-foreground">
          <CreditCard class="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Belum ada payment gateway yang dikonfigurasi.</p>
          <Button variant="outline" class="mt-4" @click="openNewGatewayDialog">
            <Plus class="mr-2 h-4 w-4" />
            Tambah Gateway Pertama
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Gateway Editor Dialog -->
    <Dialog :open="showGatewayDialog" @update:open="showGatewayDialog = $event">
      <DialogContent class="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {{ editingGateway ? 'Edit Payment Gateway' : 'Tambah Payment Gateway Baru' }}
          </DialogTitle>
          <DialogDescription>
            Konfigurasi payment gateway untuk memproses pembayaran otomatis
          </DialogDescription>
        </DialogHeader>
        <div class="space-y-4 py-4">
          <div class="grid md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <Label for="gateway-name">Nama Gateway</Label>
              <Input
                id="gateway-name"
                v-model="newGateway.name"
                placeholder="e.g., Midtrans Production"
              />
            </div>
            <div class="space-y-2">
              <Label for="gateway-type">Tipe Gateway</Label>
              <Select v-model="newGateway.type">
                <SelectTrigger id="gateway-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem
                    v-for="type in gatewayTypes"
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
          </div>

          <div class="grid md:grid-cols-2 gap-4">
            <div class="space-y-2">
              <Label for="gateway-status">Status</Label>
              <Select v-model="newGateway.status">
                <SelectTrigger id="gateway-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="testing">Testing</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div class="space-y-2">
              <Label for="gateway-merchant-id">Merchant ID</Label>
              <Input
                id="gateway-merchant-id"
                v-model="newGateway.merchantId"
                placeholder="Merchant ID dari provider"
              />
            </div>
          </div>

          <Separator />

          <div class="space-y-2">
            <Label for="gateway-api-key">API Key</Label>
            <div class="flex items-center gap-2">
              <Input
                id="gateway-api-key"
                :type="showApiKey ? 'text' : 'password'"
                v-model="newGateway.apiKey"
                placeholder="Masukkan API Key"
              />
              <Button variant="ghost" size="icon" @click="showApiKey = !showApiKey">
                <Eye v-if="!showApiKey" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div class="space-y-2">
            <Label for="gateway-secret-key">Secret Key</Label>
            <div class="flex items-center gap-2">
              <Input
                id="gateway-secret-key"
                :type="showSecretKey ? 'text' : 'password'"
                v-model="newGateway.secretKey"
                placeholder="Masukkan Secret Key"
              />
              <Button variant="ghost" size="icon" @click="showSecretKey = !showSecretKey">
                <Eye v-if="!showSecretKey" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div class="space-y-2">
            <Label for="gateway-webhook">Webhook URL</Label>
            <Input
              id="gateway-webhook"
              v-model="newGateway.webhookUrl"
              placeholder="https://api.sihuni.com/webhooks/gateway"
            />
            <p class="text-xs text-muted-foreground">
              URL untuk menerima notifikasi pembayaran dari gateway
            </p>
          </div>

          <div class="flex items-center justify-between">
            <div class="space-y-0.5">
              <Label>Test Mode</Label>
              <p class="text-sm text-muted-foreground">Gunakan mode testing untuk development</p>
            </div>
            <Switch v-model:checked="newGateway.testMode" />
          </div>

          <Alert>
            <Key class="h-4 w-4" />
            <AlertTitle>Keamanan</AlertTitle>
            <AlertDescription>
              Kredensial API akan dienkripsi dan disimpan dengan aman. Jangan bagikan kredensial Anda kepada siapapun.
            </AlertDescription>
          </Alert>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="closeGatewayDialog">Cancel</Button>
          <Button @click="handleSaveGateway" :disabled="isLoading">
            <Save class="mr-2 h-4 w-4" />
            {{ editingGateway ? 'Update' : 'Create' }} Gateway
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- Test Gateway Dialog -->
    <Dialog :open="showTestDialog" @update:open="showTestDialog = $event">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Test Payment Gateway</DialogTitle>
          <DialogDescription>
            Menguji koneksi ke {{ testingGateway?.name }}
          </DialogDescription>
        </DialogHeader>
        <div class="space-y-4 py-4">
          <div v-if="!testResult" class="flex items-center justify-center py-8">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span class="ml-3">Menguji koneksi...</span>
          </div>
          <Alert v-else :variant="testResult.success ? 'default' : 'destructive'">
            <CheckCircle2 v-if="testResult.success" class="h-4 w-4" />
            <XCircle v-else class="h-4 w-4" />
            <AlertTitle>{{ testResult.success ? 'Berhasil' : 'Gagal' }}</AlertTitle>
            <AlertDescription>{{ testResult.message }}</AlertDescription>
          </Alert>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showTestDialog = false">Close</Button>
          <Button v-if="testResult && !testResult.success" @click="testingGateway && handleTestGateway(testingGateway)">
            Coba Lagi
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>

