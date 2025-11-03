import { defineStore } from 'pinia'
import { UserService } from '@/services/UserService'
import type { User } from '@/types'
import { executeApiCall } from '@/lib/utils'

interface UserState {
  users: User[]
  currentUser: User | null
  isLoading: boolean
  error: string | null
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    users: [],
    currentUser: null,
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchUsers() {
      return executeApiCall(
        this,
        async () => {
          const response = await UserService.getAllUsers()
          this.users = response?.data?.data || []
          return this.users
        },
        'Users fetched successfully',
        'Failed to fetch users',
      )
    },

    async fetchUserById(id: string) {
      return executeApiCall(
        this,
        async () => {
          const response = await UserService.getUserById(id)
          this.currentUser = response?.data || null
          return this.currentUser
        },
        'User details fetched successfully',
        'Failed to fetch user details',
      )
    },

    async createUser(userData: Partial<User>) {
      return executeApiCall(
        this,
        async () => {
          const response = await UserService.createUser(userData)
          if (response?.data) {
            this.users.push(response.data)
            return response.data
          }
          return null
        },
        'User created successfully',
        'Failed to create user',
      )
    },

    async updateUser(id: string, userData: Partial<User>) {
      return executeApiCall(
        this,
        async () => {
          await UserService.updateUser(id, userData)
          await this.fetchUsers()
          return true
        },
        'User updated successfully',
        'Failed to update user',
      )
    },

    async deleteUser(id: string) {
      return executeApiCall(
        this,
        async () => {
          await UserService.deleteUser(id)
          this.users = this.users.filter((u) => u.id !== id)
          return true
        },
        'User deleted successfully',
        'Failed to delete user',
      )
    },
  },
})
