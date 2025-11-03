<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Database,
  Download,
  Upload,
  FileDown,
  FileUp,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  HardDrive,
  Trash2,
  RefreshCw,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { exportToCSV, exportToExcel, exportToPDF } from '@/utils/exportData'
import { toast } from '@/components/ui/toast'
import { useFormat } from '@/composables/useFormat'

// SEO Meta Tags
addDashboardSEO('Backup & Export', 'Kelola backup data dan export data SiHuni')

const { formatDateTime, formatDate } = useFormat()

const isLoading = ref(false)

// Backup History (dummy data)
const backupHistory = ref([
  {
    id: '1',
    type: 'full',
    size: '45.2 MB',
    entities: ['merchants', 'tenants', 'properties', 'contracts', 'invoices', 'payments'],
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    status: 'completed',
  },
  {
    id: '2',
    type: 'incremental',
    size: '2.1 MB',
    entities: ['invoices', 'payments'],
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    status: 'completed',
  },
  {
    id: '3',
    type: 'full',
    size: '42.8 MB',
    entities: ['merchants', 'tenants', 'properties', 'contracts', 'invoices', 'payments'],
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    status: 'completed',
  },
])

// Export Options
const exportFormat = ref<'csv' | 'excel' | 'pdf'>('excel')
const exportEntities = ref<string[]>(['merchants', 'tenants', 'properties', 'contracts', 'invoices', 'payments'])
const includeMedia = ref(false)

const handleCreateBackup = async () => {
  try {
    isLoading.value = true
    toast({
      title: 'Membuat Backup',
      description: 'Sedang membuat backup data...',
    })

    // Simulate backup creation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Add to history
    backupHistory.value.unshift({
      id: Date.now().toString(),
      type: 'full',
      size: `${(Math.random() * 50 + 30).toFixed(1)} MB`,
      entities: exportEntities.value,
      created_at: new Date(),
      status: 'completed',
    })

    toast({
      title: 'Backup Berhasil',
      description: 'Backup data berhasil dibuat.',
    })
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Gagal membuat backup',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}

const handleExportData = async () => {
  try {
    isLoading.value = true

    // Get data from stores (dummy for now)
    const data = [] // This would be actual data from stores

    switch (exportFormat.value) {
      case 'csv':
        exportToCSV(data, `sihuni_backup_${new Date().toISOString().split('T')[0]}.csv`)
        break
      case 'excel':
        exportToExcel(data, { filename: `sihuni_backup_${new Date().toISOString().split('T')[0]}.xlsx` })
        break
      case 'pdf':
        exportToPDF(data, { filename: `sihuni_backup_${new Date().toISOString().split('T')[0]}.pdf` })
        break
    }

    toast({
      title: 'Export Berhasil',
      description: `Data berhasil diekspor ke format ${exportFormat.value.toUpperCase()}.`,
    })
  } catch (error) {
    toast({
      title: 'Error',
      description: error instanceof Error ? error.message : 'Gagal mengekspor data',
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}

const handleDownloadBackup = (backupId: string) => {
  toast({
    title: 'Download Backup',
    description: 'Fitur download backup akan segera tersedia.',
  })
}

const handleRestoreBackup = (backupId: string) => {
  toast({
    title: 'Restore Backup',
    description: 'Fitur restore backup akan segera tersedia.',
    variant: 'warning',
  })
}

const handleDeleteBackup = (backupId: string) => {
  backupHistory.value = backupHistory.value.filter((b) => b.id !== backupId)
  toast({
    title: 'Backup Dihapus',
    description: 'Backup berhasil dihapus.',
  })
}

const entityOptions = [
  { value: 'merchants', label: 'Merchants' },
  { value: 'tenants', label: 'Tenants' },
  { value: 'properties', label: 'Properties' },
  { value: 'rooms', label: 'Rooms' },
  { value: 'contracts', label: 'Contracts' },
  { value: 'invoices', label: 'Invoices' },
  { value: 'payments', label: 'Payments' },
]
</script>

<script lang="ts">
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
export default {
  name: 'BackupView',
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Backup & Export</h1>
      <p class="text-muted-foreground">
        Kelola backup data dan export data SiHuni
      </p>
    </div>

    <!-- Backup Section -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Database class="h-5 w-5" />
          Buat Backup
        </CardTitle>
        <CardDescription>
          Buat backup lengkap data SiHuni Anda untuk keamanan
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <Label>Entitas yang Di-backup</Label>
            <div class="space-y-2 max-h-48 overflow-y-auto border rounded-md p-3">
              <div
                v-for="entity in entityOptions"
                :key="entity.value"
                class="flex items-center space-x-2"
              >
                <Checkbox
                  :id="entity.value"
                  :checked="exportEntities.includes(entity.value)"
                  @update:checked="
                    exportEntities = exportEntities.includes(entity.value)
                      ? exportEntities.filter((e) => e !== entity.value)
                      : [...exportEntities, entity.value]
                  "
                />
                <Label :for="entity.value" class="text-sm font-normal cursor-pointer">
                  {{ entity.label }}
                </Label>
              </div>
            </div>
          </div>

          <div class="space-y-4">
            <div class="space-y-2">
              <Label>Format Export</Label>
              <Select v-model="exportFormat">
                <SelectTrigger>
                  <SelectValue placeholder="Pilih format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="csv">CSV</SelectItem>
                  <SelectItem value="excel">Excel (XLSX)</SelectItem>
                  <SelectItem value="pdf">PDF</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div class="flex items-center space-x-2">
              <Checkbox
                id="include-media"
                v-model:checked="includeMedia"
              />
              <Label for="include-media" class="text-sm font-normal cursor-pointer">
                Sertakan media (gambar, dokumen)
              </Label>
            </div>

            <Separator />

            <Button
              @click="handleCreateBackup"
              :disabled="isLoading || exportEntities.length === 0"
              class="w-full"
            >
              <Database class="mr-2 h-4 w-4" />
              {{ isLoading ? 'Membuat Backup...' : 'Buat Backup Sekarang' }}
            </Button>

            <Button
              variant="outline"
              @click="handleExportData"
              :disabled="isLoading"
              class="w-full"
            >
              <Download class="mr-2 h-4 w-4" />
              Export Data
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Backup History -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Clock class="h-5 w-5" />
          Riwayat Backup
        </CardTitle>
        <CardDescription>
          Daftar backup yang pernah dibuat
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div v-if="isLoading" class="space-y-4">
          <Skeleton class="h-20 w-full" />
          <Skeleton class="h-20 w-full" />
        </div>

        <div v-else-if="backupHistory.length === 0" class="text-center py-12">
          <Database class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p class="text-muted-foreground">Belum ada backup yang dibuat</p>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="backup in backupHistory"
            :key="backup.id"
            class="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div class="p-2 rounded-full bg-primary/10">
              <Database class="h-5 w-5 text-primary" />
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-2">
                <Badge :variant="backup.type === 'full' ? 'default' : 'outline'">
                  {{ backup.type === 'full' ? 'Full Backup' : 'Incremental' }}
                </Badge>
                <Badge variant="outline" class="flex items-center gap-1">
                  <HardDrive class="h-3 w-3" />
                  {{ backup.size }}
                </Badge>
                <Badge variant="outline" class="flex items-center gap-1">
                  <CheckCircle2 class="h-3 w-3 text-green-600" />
                  {{ backup.status }}
                </Badge>
              </div>

              <div class="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                <div class="flex items-center gap-1">
                  <Calendar class="h-3 w-3" />
                  {{ formatDate(backup.created_at) }}
                </div>
                <div class="flex items-center gap-1">
                  <Clock class="h-3 w-3" />
                  {{ formatDateTime(backup.created_at) }}
                </div>
              </div>

              <div class="flex flex-wrap gap-2 mt-2">
                <span class="text-sm text-muted-foreground">Entities:</span>
                <Badge
                  v-for="entity in backup.entities"
                  :key="entity"
                  variant="secondary"
                  class="text-xs"
                >
                  {{ entity }}
                </Badge>
              </div>
            </div>

            <div class="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                @click="handleDownloadBackup(backup.id)"
              >
                <Download class="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                @click="handleRestoreBackup(backup.id)"
              >
                <RefreshCw class="h-4 w-4" />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger as-child>
                  <Button variant="ghost" size="sm">
                    <Trash2 class="h-4 w-4 text-destructive" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Hapus Backup?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Apakah Anda yakin ingin menghapus backup ini? Tindakan ini tidak dapat dibatalkan.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Batal</AlertDialogCancel>
                    <AlertDialogAction @click="handleDeleteBackup(backup.id)">
                      Hapus
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Info Alert -->
    <Alert>
      <AlertCircle class="h-4 w-4" />
      <AlertTitle>Tips Backup</AlertTitle>
      <AlertDescription>
        Disarankan untuk membuat backup secara rutin (mingguan atau bulanan) untuk menjaga keamanan data. 
        Backup lengkap mencakup semua data, sedangkan backup incremental hanya mencakup data yang berubah sejak backup terakhir.
      </AlertDescription>
    </Alert>
  </div>
</template>

