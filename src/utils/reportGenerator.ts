import { exportToPDF, exportToExcel, exportToCSV } from './exportData'
import type { ReportType, ReportFormat } from '@/services/ReportService'

export interface ReportData {
  title: string
  headers: string[]
  rows: Array<Record<string, any>>
  summary?: Array<{ label: string; value: string | number }>
  metadata?: Record<string, any>
}

/**
 * Generate report based on type and format
 */
export async function generateReportFile(
  reportData: ReportData,
  format: ReportFormat,
  fileName: string,
): Promise<void> {
  // Prepare data for export - convert rows to array of objects
  const exportData = reportData.rows

  switch (format) {
    case 'pdf':
      exportToPDF(exportData, {
        filename: `${fileName}.pdf`,
        title: reportData.title,
        headers: reportData.headers,
      })
      break
    case 'excel':
      exportToExcel(exportData, {
        filename: `${fileName}.xlsx`,
      })
      break
    case 'csv':
      exportToCSV(exportData, `${fileName}.csv`, reportData.headers)
      break
  }
}

/**
 * Generate financial report data
 */
export function generateFinancialReport(
  invoices: any[],
  payments: any[],
  startDate?: Date,
  endDate?: Date,
): ReportData {
  // Filter by date range if provided
  let filteredInvoices = invoices
  let filteredPayments = payments

  if (startDate && endDate) {
    filteredInvoices = invoices.filter((inv) => {
      const invDate = new Date(inv.issue_date || inv.created_at)
      return invDate >= startDate && invDate <= endDate
    })
    filteredPayments = payments.filter((pay) => {
      const payDate = new Date(pay.paid_at || pay.created_at)
      return payDate >= startDate && payDate <= endDate
    })
  }

  // Calculate summary
  const totalRevenue = filteredPayments
    .filter((p) => p.payment_status === 'completed')
    .reduce((sum, p) => sum + (parseFloat(String(p.amount)) || 0), 0)

  const pendingAmount = filteredInvoices
    .filter((i) => i.status === 'pending')
    .reduce((sum, i) => sum + (parseFloat(String(i.total_amount)) || 0), 0)

  const overdueAmount = filteredInvoices
    .filter((i) => i.status === 'overdue')
    .reduce((sum, i) => sum + (parseFloat(String(i.total_amount)) || 0), 0)

  const paidInvoices = filteredInvoices.filter((i) => i.status === 'paid').length

  // Prepare rows
  const rows = filteredInvoices.map((inv) => ({
    'Invoice Number': inv.invoice_number,
    'Tenant ID': inv.tenant_id,
    'Issue Date': new Date(inv.issue_date || inv.created_at).toLocaleDateString('id-ID'),
    'Due Date': new Date(inv.due_date).toLocaleDateString('id-ID'),
    'Total Amount': parseFloat(String(inv.total_amount)) || 0,
    'Paid Amount': parseFloat(String(inv.paid_amount)) || 0,
    Status: inv.status,
  }))

  return {
    title: 'Financial Report',
    headers: ['Invoice Number', 'Tenant ID', 'Issue Date', 'Due Date', 'Total Amount', 'Paid Amount', 'Status'],
    rows,
    summary: [
      { label: 'Total Revenue', value: totalRevenue },
      { label: 'Pending Amount', value: pendingAmount },
      { label: 'Overdue Amount', value: overdueAmount },
      { label: 'Total Invoices', value: filteredInvoices.length },
      { label: 'Paid Invoices', value: paidInvoices },
    ],
    metadata: {
      generatedAt: new Date().toISOString(),
      period: startDate && endDate ? `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}` : 'All Time',
    },
  }
}

/**
 * Generate tenant report data
 */
export function generateTenantReport(
  tenants: any[],
  contracts: any[],
): ReportData {
  const rows = tenants.map((tenant) => {
    const tenantContracts = contracts.filter((c) => c.tenant_id === tenant.id)
    const activeContracts = tenantContracts.filter((c) => c.status === 'active').length

    return {
      'Tenant Name': tenant.full_name || tenant.name,
      'Email': tenant.email || '',
      'Phone': tenant.phone || tenant.emergency_contact_phone || '',
      'City': tenant.city || '',
      'Status': tenant.status,
      'Total Contracts': tenantContracts.length,
      'Active Contracts': activeContracts,
      'Joined Date': new Date(tenant.created_at || new Date()).toLocaleDateString('id-ID'),
    }
  })

  const activeTenants = tenants.filter((t) => t.status === 'active').length

  return {
    title: 'Tenant Report',
    headers: ['Tenant Name', 'Email', 'Phone', 'City', 'Status', 'Total Contracts', 'Active Contracts', 'Joined Date'],
    rows,
    summary: [
      { label: 'Total Tenants', value: tenants.length },
      { label: 'Active Tenants', value: activeTenants },
      { label: 'Inactive Tenants', value: tenants.length - activeTenants },
    ],
  }
}

/**
 * Generate property report data
 */
export function generatePropertyReport(
  properties: any[],
  rooms: any[],
  contracts: any[],
): ReportData {
  const rows = properties.map((property) => {
    const propertyRooms = rooms.filter((r) => r.property_id === property.id)
    const propertyContracts = contracts.filter((c) => c.property_id === property.id)
    const occupiedRooms = propertyRooms.filter((r) => r.occupancy_status === 'occupied').length

    return {
      'Property Name': property.name,
      'Address': property.address,
      'City': property.city,
      'Property Type': property.property_type,
      'Total Units': property.total_units || propertyRooms.length,
      'Occupied Units': occupiedRooms,
      'Vacant Units': (property.total_units || propertyRooms.length) - occupiedRooms,
      'Total Contracts': propertyContracts.length,
      'Occupancy Rate': `${((occupiedRooms / (property.total_units || propertyRooms.length || 1)) * 100).toFixed(1)}%`,
    }
  })

  return {
    title: 'Property Performance Report',
    headers: ['Property Name', 'Address', 'City', 'Property Type', 'Total Units', 'Occupied Units', 'Vacant Units', 'Total Contracts', 'Occupancy Rate'],
    rows,
    summary: [
      { label: 'Total Properties', value: properties.length },
      { label: 'Total Units', value: properties.reduce((sum, p) => sum + (p.total_units || 0), 0) },
      { label: 'Occupied Units', value: rooms.filter((r) => r.occupancy_status === 'occupied').length },
    ],
  }
}

