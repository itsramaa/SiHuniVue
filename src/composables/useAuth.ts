import { useAuthStore } from '@/stores/AuthStore'
import { computed } from 'vue'

/**
 * Composable for authentication state and user data
 * Implements Single Responsibility Principle - only handles auth logic
 */
export function useAuth() {
  const authStore = useAuthStore()

  const authUser = computed(() => authStore.authUser)
  const token = computed(() => authStore.token)
  const isAuthenticated = computed(() => !!token.value)

  const id = computed(() => authUser.value?.id || '')
  const username = computed(() => authUser.value?.username || '')
  const email = computed(() => authUser.value?.email || '')

  return {
    id,
    username,
    email,
    isAuthenticated,
    authUser,
    token,
  }
}
