import { defineStore } from 'pinia'
import { PaymentService } from '@/services/PaymentService'
import type { Payment } from '@/types'
import { executeApiCall } from '@/lib/utils'

interface PaymentState {
  payments: Payment[]
  currentPayment: Payment | null
  isLoading: boolean
  error: string | null
}

export const usePaymentStore = defineStore('payment', {
  state: (): PaymentState => ({
    payments: [],
    currentPayment: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchPayments() {
      return executeApiCall(
        this,
        async () => {
          const response = await PaymentService.getAllPayments()
          this.payments = response?.data?.data || []
          return this.payments
        },
        'Payments fetched successfully',
        'Failed to fetch payments',
      )
    },

    async fetchPaymentById(id: string) {
      return executeApiCall(
        this,
        async () => {
          const response = await PaymentService.getPaymentById(id)
          this.currentPayment = response?.data || null
          return this.currentPayment
        },
        'Payment details fetched successfully',
        'Failed to fetch payment details',
      )
    },

    async createPayment(paymentData: Partial<Payment>) {
      return executeApiCall(
        this,
        async () => {
          const response = await PaymentService.createPayment(paymentData)
          if (response?.data) {
            this.payments.push(response.data)
            return response.data
          }
          return null
        },
        'Payment created successfully',
        'Failed to create payment',
      )
    },

    async updatePayment(id: string, paymentData: Partial<Payment>) {
      return executeApiCall(
        this,
        async () => {
          await PaymentService.updatePayment(id, paymentData)
          await this.fetchPayments()
          return true
        },
        'Payment updated successfully',
        'Failed to update payment',
      )
    },

    async deletePayment(id: string) {
      return executeApiCall(
        this,
        async () => {
          await PaymentService.deletePayment(id)
          this.payments = this.payments.filter((p) => p.id !== id)
          return true
        },
        'Payment deleted successfully',
        'Failed to delete payment',
      )
    },
  },
})
