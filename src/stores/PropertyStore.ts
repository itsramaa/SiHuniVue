import { defineStore } from 'pinia'
import { PropertyService } from '@/services/PropertyService'
import type { Property } from '@/types'
import { executeApiCall } from '@/lib/utils'

interface PropertyState {
  properties: Property[]
  currentProperty: Property | null
  isLoading: boolean
  error: string | null
}

export const usePropertyStore = defineStore('property', {
  state: (): PropertyState => ({
    properties: [],
    currentProperty: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchProperties() {
      return executeApiCall(
        this,
        async () => {
          const response = await PropertyService.getAllProperties()
          this.properties = response?.data?.data || []
          return this.properties
        },
        'Properties fetched successfully',
        'Failed to fetch properties',
      )
    },

    async fetchPropertyById(id: string) {
      return executeApiCall(
        this,
        async () => {
          const response = await PropertyService.getPropertyById(id)
          this.currentProperty = response?.data || null
          return this.currentProperty
        },
        'Property details fetched successfully',
        'Failed to fetch property details',
      )
    },

    async createProperty(propertyData: Partial<Property>) {
      return executeApiCall(
        this,
        async () => {
          const response = await PropertyService.createProperty(propertyData)
          if (response?.data) {
            this.properties.push(response.data)
            return response.data
          }
          return null
        },
        'Property created successfully',
        'Failed to create property',
      )
    },

    async updateProperty(id: string, propertyData: Partial<Property>) {
      return executeApiCall(
        this,
        async () => {
          await PropertyService.updateProperty(id, propertyData)
          await this.fetchProperties()
          return true
        },
        'Property updated successfully',
        'Failed to update property',
      )
    },

    async deleteProperty(id: string) {
      return executeApiCall(
        this,
        async () => {
          await PropertyService.deleteProperty(id)
          this.properties = this.properties.filter((p) => p.id !== id)
          return true
        },
        'Property deleted successfully',
        'Failed to delete property',
      )
    },
  },
})
