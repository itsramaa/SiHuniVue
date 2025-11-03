<script setup lang="ts">
import { ref, computed } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { useImportData, type ImportOptions, type ImportResult } from '@/composables/useImportData'
import { Upload, FileText, FileSpreadsheet, AlertCircle, CheckCircle2, X } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'

const props = withDefaults(
  defineProps<{
    open?: boolean
    entityType?: string
    importOptions?: ImportOptions
  }>(),
  {
    open: false,
    entityType: 'data',
    importOptions: () => ({}),
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  'import-success': [result: ImportResult]
  'import-error': [error: Error]
}>()

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
})

const fileInput = ref<HTMLInputElement | null>(null)
const selectedFile = ref<File | null>(null)
const importProgress = ref(0)
const importResult = ref<ImportResult | null>(null)
const isImporting = ref(false)
const importError = ref<string | null>(null)

const { importFromCSV, importFromExcel } = useImportData()

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0]
    importError.value = null
    importResult.value = null
  }
}

const handleImport = async () => {
  if (!selectedFile.value) {
    toast({
      title: 'No File Selected',
      description: 'Please select a file to import',
      variant: 'destructive',
    })
    return
  }

  isImporting.value = true
  importProgress.value = 0
  importError.value = null
  importResult.value = null

  try {
    let result: ImportResult

    const fileName = selectedFile.value.name.toLowerCase()
    const fileExtension = fileName.split('.').pop()

    if (fileExtension === 'csv') {
      result = await importFromCSV(selectedFile.value, {
        ...props.importOptions,
        onProgress: (progress) => {
          importProgress.value = progress
        },
      })
    } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
      result = await importFromExcel(selectedFile.value, {
        ...props.importOptions,
        onProgress: (progress) => {
          importProgress.value = progress
        },
      })
    } else {
      throw new Error('Unsupported file format. Please use CSV or Excel files.')
    }

    importResult.value = result
    importProgress.value = 100

    if (result.errors.length > 0) {
      toast({
        title: 'Import Completed with Errors',
        description: `${result.successCount} rows imported, ${result.errors.length} errors`,
        variant: 'warning',
      })
    } else {
      toast({
        title: 'Import Successful',
        description: `${result.successCount} rows imported successfully`,
      })
    }

    emit('import-success', result)
    
    // Auto close after successful import
    setTimeout(() => {
      isOpen.value = false
      resetDialog()
    }, 2000)
  } catch (error) {
    importError.value = error instanceof Error ? error.message : 'Import failed'
    toast({
      title: 'Import Failed',
      description: importError.value,
      variant: 'destructive',
    })
    emit('import-error', error as Error)
  } finally {
    isImporting.value = false
  }
}

const resetDialog = () => {
  selectedFile.value = null
  importProgress.value = 0
  importResult.value = null
  importError.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const handleClose = () => {
  if (!isImporting.value) {
    resetDialog()
    isOpen.value = false
  }
}
</script>

<template>
  <Dialog :open="isOpen" @update:open="handleClose">
    <DialogContent class="max-w-md">
      <DialogHeader>
        <DialogTitle class="flex items-center gap-2">
          <Upload class="h-5 w-5" />
          Import {{ entityType }}
        </DialogTitle>
        <DialogDescription>
          Upload CSV or Excel file to import data
        </DialogDescription>
      </DialogHeader>

      <div class="space-y-4 py-4">
        <!-- File Input -->
        <div class="space-y-2">
          <Label>Select File</Label>
          <div class="flex items-center gap-2">
            <Input
              ref="fileInput"
              type="file"
              accept=".csv,.xlsx,.xls"
              @change="handleFileSelect"
              :disabled="isImporting"
              class="flex-1"
            />
          </div>
          <p class="text-xs text-muted-foreground">
            Supported formats: CSV, Excel (.xlsx, .xls)
          </p>
        </div>

        <!-- Selected File Info -->
        <div v-if="selectedFile" class="p-3 border rounded-lg bg-muted/50">
          <div class="flex items-center gap-2">
            <FileSpreadsheet
              v-if="selectedFile.name.endsWith('.xlsx') || selectedFile.name.endsWith('.xls')"
              class="h-5 w-5 text-blue-600"
            />
            <FileText v-else class="h-5 w-5 text-green-600" />
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium truncate">{{ selectedFile.name }}</p>
              <p class="text-xs text-muted-foreground">
                {{ (selectedFile.size / 1024).toFixed(2) }} KB
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              class="h-6 w-6"
              @click="selectedFile = null"
              :disabled="isImporting"
            >
              <X class="h-4 w-4" />
            </Button>
          </div>
        </div>

        <!-- Progress -->
        <div v-if="isImporting" class="space-y-2">
          <div class="flex items-center justify-between text-sm">
            <span>Importing...</span>
            <span>{{ importProgress }}%</span>
          </div>
          <Progress :model-value="importProgress" />
        </div>

        <!-- Import Result -->
        <div v-if="importResult" class="space-y-2">
          <Alert variant="success">
            <CheckCircle2 class="h-4 w-4" />
            <AlertTitle>Import Completed</AlertTitle>
            <AlertDescription>
              <div class="space-y-1 mt-2">
                <p>✅ Success: {{ importResult.successCount }} rows</p>
                <p v-if="importResult.errors.length > 0" class="text-warning">
                  ⚠️ Errors: {{ importResult.errors.length }} rows
                </p>
                <p>📊 Total: {{ importResult.totalRows }} rows</p>
              </div>
            </AlertDescription>
          </Alert>

          <!-- Error Details -->
          <div v-if="importResult.errors.length > 0" class="max-h-32 overflow-y-auto space-y-1">
            <p class="text-xs font-medium">Error Details:</p>
            <div
              v-for="(error, index) in importResult.errors.slice(0, 5)"
              :key="index"
              class="text-xs text-muted-foreground p-2 bg-destructive/10 rounded"
            >
              Row {{ error.row }}: {{ error.message }}
            </div>
            <p v-if="importResult.errors.length > 5" class="text-xs text-muted-foreground">
              ... and {{ importResult.errors.length - 5 }} more errors
            </p>
          </div>
        </div>

        <!-- Import Error -->
        <Alert v-if="importError" variant="destructive">
          <AlertCircle class="h-4 w-4" />
          <AlertTitle>Import Failed</AlertTitle>
          <AlertDescription>{{ importError }}</AlertDescription>
        </Alert>
      </div>

      <DialogFooter>
        <Button variant="outline" @click="handleClose" :disabled="isImporting">
          Cancel
        </Button>
        <Button
          @click="handleImport"
          :disabled="!selectedFile || isImporting"
        >
          <Upload class="h-4 w-4 mr-2" />
          {{ isImporting ? 'Importing...' : 'Import' }}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script lang="ts">
import { Progress } from '@/components/ui/progress'
</script>

