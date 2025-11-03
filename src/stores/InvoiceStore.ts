import { defineStore } from 'pinia'
import { InvoiceService } from '@/services/InvoiceService'
import type { Invoice } from '@/types'
import { executeApiCall } from '@/lib/utils'

interface InvoiceState {
  invoices: Invoice[]
  currentInvoice: Invoice | null
  isLoading: boolean
  error: string | null
}

export const useInvoiceStore = defineStore('invoice', {
  state: (): InvoiceState => ({
    invoices: [],
    currentInvoice: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchInvoices() {
      return executeApiCall(
        this,
        async () => {
          const response = await InvoiceService.getAllInvoices()
          this.invoices = response?.data?.data || []
          return this.invoices
        },
        'Invoices fetched successfully',
        'Failed to fetch invoices',
      )
    },

    async fetchInvoiceById(id: string) {
      return executeApiCall(
        this,
        async () => {
          const response = await InvoiceService.getInvoiceById(id)
          this.currentInvoice = response?.data || null
          return this.currentInvoice
        },
        'Invoice details fetched successfully',
        'Failed to fetch invoice details',
      )
    },

    async createInvoice(invoiceData: Partial<Invoice>) {
      return executeApiCall(
        this,
        async () => {
          const response = await InvoiceService.createInvoice(invoiceData)
          if (response?.data) {
            this.invoices.push(response.data)
            return response.data
          }
          return null
        },
        'Invoice created successfully',
        'Failed to create invoice',
      )
    },

    async updateInvoice(id: string, invoiceData: Partial<Invoice>) {
      return executeApiCall(
        this,
        async () => {
          await InvoiceService.updateInvoice(id, invoiceData)
          await this.fetchInvoices()
          return true
        },
        'Invoice updated successfully',
        'Failed to update invoice',
      )
    },

    async deleteInvoice(id: string) {
      return executeApiCall(
        this,
        async () => {
          await InvoiceService.deleteInvoice(id)
          this.invoices = this.invoices.filter((i) => i.id !== id)
          return true
        },
        'Invoice deleted successfully',
        'Failed to delete invoice',
      )
    },
  },
})
