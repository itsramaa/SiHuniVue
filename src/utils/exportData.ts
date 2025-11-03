/**
 * Utility functions for exporting data to various formats
 * Supports CSV, Excel, and PDF export
 */

import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export interface ExportOptions {
  filename?: string
  sheetName?: string
}

/**
 * Export data to CSV format
 */
export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string = 'export.csv',
  headers?: string[],
): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export')
  }

  // Get headers from first object if not provided
  const headerRow = headers || Object.keys(data[0])
  
  // Create CSV content
  const csvContent = [
    headerRow.join(','), // Header row
    ...data.map((row) =>
      headerRow.map((header) => {
        const value = row[header] ?? ''
        // Handle values that contain commas, quotes, or newlines
        if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
          return `"${value.replace(/"/g, '""')}"`
        }
        return value
      }).join(','),
    ),
  ].join('\n')

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  
  URL.revokeObjectURL(url)
}

/**
 * Export data to Excel format (.xlsx)
 */
export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  options: ExportOptions = {},
): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export')
  }

  const { filename = 'export.xlsx', sheetName = 'Sheet1' } = options

  // Create workbook and worksheet
  const workbook = XLSX.utils.book_new()
  const worksheet = XLSX.utils.json_to_sheet(data)
  
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName)
  
  // Generate file and download
  XLSX.writeFile(workbook, filename)
}

/**
 * Export data to PDF format
 */
export function exportToPDF<T extends Record<string, any>>(
  data: T[],
  options: {
    filename?: string
    title?: string
    headers?: string[]
    columnWidths?: number[]
  } = {},
): void {
  if (!data || data.length === 0) {
    throw new Error('No data to export')
  }

  const {
    filename = 'export.pdf',
    title = 'Export Data',
    headers,
    columnWidths,
  } = options

  const doc = new jsPDF()
  
  // Add title
  doc.setFontSize(16)
  doc.text(title, 14, 20)
  
  // Prepare table data
  const tableHeaders = headers || Object.keys(data[0])
  const tableRows = data.map((row) =>
    tableHeaders.map((header) => String(row[header] ?? '')),
  )

  // Add table
  autoTable(doc, {
    head: [tableHeaders],
    body: tableRows,
    startY: 30,
    styles: { fontSize: 8 },
    columnStyles: columnWidths
      ? tableHeaders.reduce((acc, _, index) => {
          acc[index] = { cellWidth: columnWidths[index] }
          return acc
        }, {} as Record<number, { cellWidth: number }>)
      : undefined,
  })

  // Save PDF
  doc.save(filename)
}

/**
 * Export table data with selected rows
 */
export function exportSelectedRows<T extends Record<string, any>>(
  data: T[],
  selectedIndices: number[],
  format: 'csv' | 'excel' | 'pdf',
  options: ExportOptions & { headers?: string[] } = {},
): void {
  const selectedData = selectedIndices.map((index) => data[index]).filter(Boolean)
  
  if (selectedData.length === 0) {
    throw new Error('No rows selected')
  }

  const { filename = `export.${format === 'csv' ? 'csv' : format === 'excel' ? 'xlsx' : 'pdf'}` } = options

  switch (format) {
    case 'csv':
      exportToCSV(selectedData, filename, options.headers)
      break
    case 'excel':
      exportToExcel(selectedData, { filename, ...options })
      break
    case 'pdf':
      exportToPDF(selectedData, { filename, ...options })
      break
  }
}

/**
 * Format data for export (handle dates, numbers, etc.)
 */
export function formatDataForExport<T extends Record<string, any>>(
  data: T[],
  formatters?: Partial<Record<keyof T, (value: any) => string>>,
): Record<string, any>[] {
  return data.map((row) => {
    const formatted: Record<string, any> = {}
    
    Object.keys(row).forEach((key) => {
      const value = row[key]
      const formatter = formatters?.[key as keyof T]
      
      if (formatter) {
        formatted[key] = formatter(value)
      } else if (value instanceof Date) {
        formatted[key] = value.toLocaleDateString('id-ID')
      } else {
        formatted[key] = value
      }
    })
    
    return formatted
  })
}

