import { defineStore } from 'pinia'
import { ContractService } from '@/services/ContractService'
import type { Contract } from '@/types'
import { executeApiCall } from '@/lib/utils'

interface ContractState {
  contracts: Contract[]
  currentContract: Contract | null
  isLoading: boolean
  error: string | null
}

export const useContractStore = defineStore('contract', {
  state: (): ContractState => ({
    contracts: [],
    currentContract: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchContracts() {
      return executeApiCall(
        this,
        async () => {
          const response = await ContractService.getAllContracts()
          this.contracts = response?.data?.data || []
          return this.contracts
        },
        'Contracts fetched successfully',
        'Failed to fetch contracts',
      )
    },

    async fetchContractById(id: string) {
      return executeApiCall(
        this,
        async () => {
          const response = await ContractService.getContractById(id)
          this.currentContract = response?.data || null
          return this.currentContract
        },
        'Contract details fetched successfully',
        'Failed to fetch contract details',
      )
    },

    async createContract(contractData: Partial<Contract>) {
      return executeApiCall(
        this,
        async () => {
          const response = await ContractService.createContract(contractData)
          if (response?.data) {
            this.contracts.push(response.data)
            return response.data
          }
          return null
        },
        'Contract created successfully',
        'Failed to create contract',
      )
    },

    async updateContract(id: string, contractData: Partial<Contract>) {
      return executeApiCall(
        this,
        async () => {
          await ContractService.updateContract(id, contractData)
          await this.fetchContracts()
          return true
        },
        'Contract updated successfully',
        'Failed to update contract',
      )
    },

    async deleteContract(id: string) {
      return executeApiCall(
        this,
        async () => {
          await ContractService.deleteContract(id)
          this.contracts = this.contracts.filter((c) => c.id !== id)
          return true
        },
        'Contract deleted successfully',
        'Failed to delete contract',
      )
    },
  },
})
