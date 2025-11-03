/**
 * Composable for importing data from CSV/Excel files
 * Supports bulk upload functionality
 */

import { ref } from 'vue'
import * as XLSX from 'xlsx'
import Papa from 'papaparse'

export interface ImportOptions {
  headers?: boolean
  skipEmptyRows?: boolean
  validateRow?: (row: any, index: number) => boolean | string
}

export interface ImportResult {
  success: boolean
  successCount: number
  totalRows: number
  errors: Array<{ row: number; message: string; data?: any }>
  data: any[]
}

/**
 * Parse CSV file
 */
export function useImportData() {
  const isImporting = ref(false)
  const importProgress = ref(0)
  const importResult = ref<ImportResult | null>(null)

  const importFromCSV = async (
    file: File,
    options: ImportOptions = {},
  ): Promise<ImportResult> => {
    isImporting.value = true
    importProgress.value = 0
    importResult.value = null

    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: options.headers ?? true,
        skipEmptyLines: options.skipEmptyRows ?? true,
        complete: (results) => {
          const errors: ImportResult['errors'] = []
          const validData: any[] = []

          results.data.forEach((row: any, index: number) => {
            if (options.validateRow) {
              const validation = options.validateRow(row, index)
              if (validation === true) {
                validData.push(row)
              } else {
                errors.push({
                  row: index + 1,
                  message: typeof validation === 'string' ? validation : 'Validation failed',
                  data: row,
                })
              }
            } else {
              validData.push(row)
            }
          })

          const result: ImportResult = {
            success: errors.length === 0,
            successCount: validData.length,
            totalRows: validData.length + errors.length,
            errors,
            data: validData,
          }

          importResult.value = result
          importProgress.value = 100
          isImporting.value = false
          resolve(result)
        },
        error: (error) => {
          isImporting.value = false
          importProgress.value = 0
          reject(error)
        },
      })
    })
  }

  const importFromExcel = async (
    file: File,
    options: ImportOptions = {},
  ): Promise<ImportResult> => {
    isImporting.value = true
    importProgress.value = 0
    importResult.value = null

    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer)
          const workbook = XLSX.read(data, { type: 'array' })
          
          // Get first sheet
          const firstSheetName = workbook.SheetNames[0]
          const worksheet = workbook.Sheets[firstSheetName]
          
          // Convert to JSON
          const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            header: options.headers ? 1 : undefined,
            defval: null,
          })

          const errors: ImportResult['errors'] = []
          const validData: any[] = []

          jsonData.forEach((row: any, index: number) => {
            if (options.validateRow) {
              const validation = options.validateRow(row, index)
              if (validation === true) {
                validData.push(row)
              } else {
                errors.push({
                  row: index + 1,
                  message: typeof validation === 'string' ? validation : 'Validation failed',
                  data: row,
                })
              }
            } else {
              validData.push(row)
            }
          })

          const result: ImportResult = {
            success: errors.length === 0,
            successCount: validData.length,
            totalRows: validData.length + errors.length,
            errors,
            data: validData,
          }

          importResult.value = result
          importProgress.value = 100
          isImporting.value = false
          resolve(result)
        } catch (error) {
          isImporting.value = false
          importProgress.value = 0
          reject(error)
        }
      }

      reader.onerror = (error) => {
        isImporting.value = false
        importProgress.value = 0
        reject(error)
      }

      reader.readAsArrayBuffer(file)
    })
  }

  const resetImport = () => {
    importResult.value = null
    importProgress.value = 0
    isImporting.value = false
  }

  return {
    isImporting,
    importProgress,
    importResult,
    importFromCSV,
    importFromExcel,
    resetImport,
  }
}

