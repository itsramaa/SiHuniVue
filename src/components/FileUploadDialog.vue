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
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { useFileUpload, type UploadOptions, type UploadResult } from '@/composables/useFileUpload'
import { Upload, FileText, Image, File, X, CheckCircle2, AlertCircle } from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'

const props = withDefaults(
  defineProps<{
    open?: boolean
    entityType?: string
    entityId?: string
    accept?: string
    maxSize?: number
    multiple?: boolean
    uploadOptions?: UploadOptions
  }>(),
  {
    open: false,
    entityType: 'file',
    accept: '*/*',
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
    uploadOptions: () => ({}),
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  'upload-success': [results: UploadResult[]]
  'upload-error': [error: Error]
}>()

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
})

const fileInput = ref<HTMLInputElement | null>(null)
const selectedFiles = ref<File[]>([])
const uploadProgress = ref<Record<string, number>>({})
const uploadResults = ref<UploadResult[]>([])
const isUploading = ref(false)
const uploadError = ref<string | null>(null)

const { uploadFiles } = useFileUpload()

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    const files = Array.from(target.files)
    
    // Validate file size
    const invalidFiles = files.filter((file) => file.size > props.maxSize)
    if (invalidFiles.length > 0) {
      toast({
        title: 'File Too Large',
        description: `Some files exceed the maximum size of ${(props.maxSize / 1024 / 1024).toFixed(2)}MB`,
        variant: 'destructive',
      })
      return
    }

    selectedFiles.value = props.multiple ? [...selectedFiles.value, ...files] : files
    uploadError.value = null
    uploadResults.value = []
  }
}

const removeFile = (index: number) => {
  selectedFiles.value.splice(index, 1)
}

const handleUpload = async () => {
  if (selectedFiles.value.length === 0) {
    toast({
      title: 'No Files Selected',
      description: 'Please select at least one file to upload',
      variant: 'destructive',
    })
    return
  }

  isUploading.value = true
  uploadProgress.value = {}
  uploadError.value = null
  uploadResults.value = []

  try {
    const results = await uploadFiles(selectedFiles.value, {
      ...props.uploadOptions,
      onProgress: (fileId, progress) => {
        uploadProgress.value = {
          ...uploadProgress.value,
          [fileId]: progress,
        }
      },
    })

    uploadResults.value = results

    const successCount = results.filter((r) => r.success).length
    const errorCount = results.filter((r) => !r.success).length

    if (errorCount > 0) {
      toast({
        title: 'Upload Completed with Errors',
        description: `${successCount} files uploaded, ${errorCount} failed`,
        variant: 'warning',
      })
    } else {
      toast({
        title: 'Upload Successful',
        description: `${successCount} file(s) uploaded successfully`,
      })
    }

    emit('upload-success', results)
    
    // Auto close after successful upload
    setTimeout(() => {
      if (errorCount === 0) {
        isOpen.value = false
        resetDialog()
      }
    }, 2000)
  } catch (error) {
    uploadError.value = error instanceof Error ? error.message : 'Upload failed'
    toast({
      title: 'Upload Failed',
      description: uploadError.value,
      variant: 'destructive',
    })
    emit('upload-error', error as Error)
  } finally {
    isUploading.value = false
  }
}

const resetDialog = () => {
  selectedFiles.value = []
  uploadProgress.value = {}
  uploadResults.value = []
  uploadError.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const handleClose = () => {
  if (!isUploading.value) {
    resetDialog()
    isOpen.value = false
  }
}

const getFileIcon = (file: File) => {
  if (file.type.startsWith('image/')) return Image
  if (file.type.includes('pdf')) return FileText
  return File
}

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}
</script>

<template>
  <Dialog :open="isOpen" @update:open="handleClose">
    <DialogContent class="max-w-md max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle class="flex items-center gap-2">
          <Upload class="h-5 w-5" />
          Upload {{ entityType }}
        </DialogTitle>
        <DialogDescription>
          Upload files untuk {{ entityType }}
        </DialogDescription>
      </DialogHeader>

      <div class="space-y-4 py-4">
        <!-- File Input -->
        <div class="space-y-2">
          <Label>Select Files</Label>
          <Input
            ref="fileInput"
            type="file"
            :accept="accept"
            :multiple="multiple"
            @change="handleFileSelect"
            :disabled="isUploading"
          />
          <p class="text-xs text-muted-foreground">
            Max size: {{ (maxSize / 1024 / 1024).toFixed(2) }}MB per file
          </p>
        </div>

        <!-- Selected Files -->
        <div v-if="selectedFiles.length > 0" class="space-y-2">
          <Label>Selected Files ({{ selectedFiles.length }})</Label>
          <div class="space-y-2 max-h-48 overflow-y-auto">
            <div
              v-for="(file, index) in selectedFiles"
              :key="index"
              class="flex items-center gap-3 p-2 border rounded-lg bg-muted/50"
            >
              <component :is="getFileIcon(file)" class="h-5 w-5 text-muted-foreground shrink-0" />
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium truncate">{{ file.name }}</p>
                <p class="text-xs text-muted-foreground">
                  {{ formatFileSize(file.size) }}
                </p>
                <!-- Upload Progress -->
                <div v-if="uploadProgress[file.name] !== undefined" class="mt-2">
                  <Progress :model-value="uploadProgress[file.name]" class="h-1" />
                </div>
                <!-- Upload Result -->
                <div v-else-if="uploadResults.find((r) => r.fileName === file.name)" class="mt-1">
                  <div
                    v-for="result in uploadResults.filter((r) => r.fileName === file.name)"
                    :key="result.fileId"
                    class="flex items-center gap-1 text-xs"
                  >
                    <CheckCircle2
                      v-if="result.success"
                      class="h-3 w-3 text-green-600"
                    />
                    <AlertCircle
                      v-else
                      class="h-3 w-3 text-red-600"
                    />
                    <span :class="result.success ? 'text-green-600' : 'text-red-600'">
                      {{ result.success ? 'Uploaded' : result.error }}
                    </span>
                  </div>
                </div>
              </div>
              <Button
                v-if="!isUploading && uploadProgress[file.name] === undefined"
                variant="ghost"
                size="icon"
                class="h-6 w-6"
                @click="removeFile(index)"
              >
                <X class="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <!-- Upload Error -->
        <Alert v-if="uploadError" variant="destructive">
          <AlertCircle class="h-4 w-4" />
          <AlertTitle>Upload Failed</AlertTitle>
          <AlertDescription>{{ uploadError }}</AlertDescription>
        </Alert>
      </div>

      <DialogFooter>
        <Button variant="outline" @click="handleClose" :disabled="isUploading">
          Cancel
        </Button>
        <Button
          @click="handleUpload"
          :disabled="selectedFiles.length === 0 || isUploading"
        >
          <Upload class="h-4 w-4 mr-2" />
          {{ isUploading ? 'Uploading...' : `Upload ${selectedFiles.length} File(s)` }}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<script lang="ts">
import { Progress } from '@/components/ui/progress'
</script>

