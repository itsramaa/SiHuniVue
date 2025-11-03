import { defineStore } from 'pinia'
import { MerchantService } from '@/services/MerchantService'
import type { Merchant } from '@/types'
import { executeApiCall } from '@/lib/utils'

interface MerchantState {
  merchants: Merchant[]
  currentMerchant: Merchant | null
  isLoading: boolean
  error: string | null
}

export const useMerchantStore = defineStore('merchant', {
  state: (): MerchantState => ({
    merchants: [],
    currentMerchant: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchMerchants() {
      return executeApiCall(
        this,
        async () => {
          const response = await MerchantService.getAllMerchants()
          this.merchants = response?.data?.data || []
          return this.merchants
        },
        'Merchants fetched successfully',
        'Failed to fetch merchants',
      )
    },

    async fetchMerchantById(id: string) {
      return executeApiCall(
        this,
        async () => {
          const response = await MerchantService.getMerchantById(id)
          const merchant = response?.data || null
          this.currentMerchant = merchant
          return merchant
        },
        'Merchant details fetched successfully',
        'Failed to fetch merchant details',
      )
    },

    async createMerchant(merchantData: Partial<Merchant>) {
      return executeApiCall(
        this,
        async () => {
          const response = await MerchantService.createMerchant(merchantData)
          if (response?.data) {
            this.merchants.push(response.data)
            return response.data
          }
          return null
        },
        'Merchant created successfully',
        'Failed to create merchant',
      )
    },

    async updateMerchant(id: string, merchantData: Partial<Merchant>) {
      return executeApiCall(
        this,
        async () => {
          await MerchantService.updateMerchant(id, merchantData)
          await this.fetchMerchants()
          return true
        },
        'Merchant updated successfully',
        'Failed to update merchant',
      )
    },

    async deleteMerchant(id: string) {
      return executeApiCall(
        this,
        async () => {
          await MerchantService.deleteMerchant(id)
          this.merchants = this.merchants.filter((m) => m.id !== id)
          return true
        },
        'Merchant deleted successfully',
        'Failed to delete merchant',
      )
    },
  },
})
