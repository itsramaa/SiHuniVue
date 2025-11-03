import { reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Authenticated } from '@/types/Authentication'

export const useAuthStore = defineStore(
  'auth',
  () => {
    const defaultState = () => ({
      authUser: { id: '', username: '', email: '' },
      token: '',
      intendedRoute: null as string | null,
    })

    const state = reactive(defaultState())
    const authUser = ref(state.authUser)
    const token = ref(state.token)
    const intendedRoute = ref<string | null>(state.intendedRoute)

    function setUser(user: Authenticated) {
      authUser.value = {
        ...user,
      }
    }

    function setToken(newToken: string) {
      token.value = newToken
    }

    function setIntendedRoute(route: string) {
      intendedRoute.value = route
      state.intendedRoute = route
    }

    function clearIntendedRoute() {
      intendedRoute.value = null
      state.intendedRoute = null
    }

    function reset() {
      Object.assign(state, defaultState())
      authUser.value = state.authUser
      token.value = state.token
      intendedRoute.value = null
      localStorage.removeItem('auth')
    }

    return {
      authUser,
      token,
      intendedRoute,
      setUser,
      setToken,
      setIntendedRoute,
      clearIntendedRoute,
      reset,
    }
  },
  {
    persist: true,
  },
)
