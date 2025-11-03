/**
 * Composable for file upload and download functionality
 * Supports multiple file types and upload progress
 */

import { ref } from 'vue'
import type { Ref } from 'vue'

export interface UploadOptions {
  maxSize?: number // in bytes
  allowedTypes?: string[]
  multiple?: boolean
  onProgress?: (progress: number) => void
}

export interface UploadResult {
  success: boolean
  url?: string
  file?: File
  error?: string
}

export function useFileUpload() {
  const isUploading = ref(false)
  const uploadProgress = ref(0)
  const uploadedFiles = ref<File[]>([])

  const uploadFile = async (
    file: File,
    endpoint: string,
    options: UploadOptions = {},
  ): Promise<UploadResult> => {
    // Validate file size
    if (options.maxSize && file.size > options.maxSize) {
      return {
        success: false,
        error: `File size exceeds maximum allowed size of ${options.maxSize / 1024 / 1024}MB`,
      }
    }

    // Validate file type
    if (options.allowedTypes && !options.allowedTypes.includes(file.type)) {
      return {
        success: false,
        error: `File type ${file.type} is not allowed. Allowed types: ${options.allowedTypes.join(', ')}`,
      }
    }

    isUploading.value = true
    uploadProgress.value = 0

    try {
      const formData = new FormData()
      formData.append('file', file)

      const xhr = new XMLHttpRequest()

      return new Promise((resolve, reject) => {
        // Track upload progress
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            const progress = Math.round((e.loaded / e.total) * 100)
            uploadProgress.value = progress
            options.onProgress?.(progress)
          }
        })

        xhr.addEventListener('load', () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const response = JSON.parse(xhr.responseText)
            uploadedFiles.value.push(file)
            isUploading.value = false
            uploadProgress.value = 100
            resolve({
              success: true,
              url: response.url || response.data?.url,
              file,
            })
          } else {
            isUploading.value = false
            uploadProgress.value = 0
            resolve({
              success: false,
              error: `Upload failed with status ${xhr.status}`,
            })
          }
        })

        xhr.addEventListener('error', () => {
          isUploading.value = false
          uploadProgress.value = 0
          resolve({
            success: false,
            error: 'Upload failed due to network error',
          })
        })

        // Add auth token if available
        const authToken = localStorage.getItem('auth_token')
        if (authToken) {
          xhr.setRequestHeader('Authorization', `Bearer ${authToken}`)
        }

        xhr.open('POST', endpoint)
        xhr.send(formData)
      })
    } catch (error) {
      isUploading.value = false
      uploadProgress.value = 0
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      }
    }
  }

  const uploadMultiple = async (
    files: File[],
    endpoint: string,
    options: UploadOptions = {},
  ): Promise<UploadResult[]> => {
    const results: UploadResult[] = []
    
    for (const file of files) {
      const result = await uploadFile(file, endpoint, options)
      results.push(result)
    }

    return results
  }

  const downloadFile = async (url: string, filename?: string) => {
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      
      const downloadUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = filename || url.split('/').pop() || 'download'
      
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      window.URL.revokeObjectURL(downloadUrl)
    } catch (error) {
      console.error('Download failed:', error)
      throw error
    }
  }

  const resetUpload = () => {
    uploadedFiles.value = []
    uploadProgress.value = 0
    isUploading.value = false
  }

  return {
    isUploading,
    uploadProgress,
    uploadedFiles,
    uploadFile,
    uploadMultiple,
    downloadFile,
    resetUpload,
  }
}

