<script setup lang="ts">
import { useRouter } from 'vue-router'
import LoginForm from '@/components/LoginForm.vue'
import { AuthService } from '@/services/AuthService'
import { toast } from '@/components/ui/toast'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Login',
  description: 'Login ke akun SiHuni Anda untuk mengakses dashboard dan mengelola properti Anda.',
  keywords: ['login sihuni', 'sign in', 'user login'],
  url: '/auth/login',
  noindex: true, // Auth pages tidak perlu di-index
})

const router = useRouter()

const handleLogin = async (credentials: { email: string; password: string }) => {
  try {
    const resp = await AuthService.login(credentials)
    if (resp?.success) {
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
      })

      // Navigate immediately after successful login
      router.push('/dashboard')
    } else {
      toast({
        title: 'Login Failed',
        description: 'Invalid email or password. Please try again.',
      })
    }
  } catch (error) {
    toast({
      title: 'Login Failed',
      description: 'Invalid email or password. Please try again.',
    })
    console.error('Login error:', error)
  }
}
</script>

<template>
  <LoginForm @submit="handleLogin" class="w-full max-w-md" />
</template>
