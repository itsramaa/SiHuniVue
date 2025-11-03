import { defineStore } from 'pinia'
import { TenantService } from '@/services/TenantService'
import type { Tenant, TenantRequest } from '@/types/Tenant'
import { executeApiCall } from '@/lib/utils'

interface TenantState {
  tenants: Tenant[]
  currentTenant: Tenant | null
  isLoading: boolean
  error: string | null
}

export const useTenantStore = defineStore('tenant', {
  state: (): TenantState => ({
    tenants: [],
    currentTenant: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchTenants() {
      return executeApiCall(
        this,
        async () => {
          const response = await TenantService.getAllTenants()
          this.tenants = response?.data?.data || []
          return this.tenants
        },
        'Tenants fetched successfully',
        'Failed to fetch tenants',
      )
    },

    async fetchTenantById(id: string) {
      return executeApiCall(
        this,
        async () => {
          const response = await TenantService.getTenantById(id)
          this.currentTenant = response?.data || null
          return this.currentTenant
        },
        'Tenant details fetched successfully',
        'Failed to fetch tenant details',
      )
    },

    async createTenant(tenantData: TenantRequest): Promise<boolean> {
      return executeApiCall(
        this,
        async () => {
          const response = await TenantService.createTenant(tenantData)
          if (response?.data) {
            this.tenants.push(response.data)
            return true
          }
          return false
        },
        'Tenant created successfully',
        'Failed to create tenant',
      )
    },

    async updateTenant(id: string, tenantData: TenantRequest): Promise<boolean> {
      return executeApiCall(
        this,
        async () => {
          await TenantService.updateTenant(id, tenantData)
          await this.fetchTenants()
          return true
        },
        'Tenant updated successfully',
        'Failed to update tenant',
      )
    },

    async deleteTenant(id: string) {
      return executeApiCall(
        this,
        async () => {
          await TenantService.deleteTenant(id)
          this.tenants = this.tenants.filter((t) => t.id !== id)
          return true
        },
        'Tenant deleted successfully',
        'Failed to delete tenant',
      )
    },
  },
})
