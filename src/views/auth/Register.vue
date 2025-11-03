<script setup lang="ts">
import { useRouter } from 'vue-router'
import RegisterForm from '@/components/RegisterForm.vue'
import { AuthService } from '@/services/AuthService'
import { toast } from '@/components/ui/toast'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Daftar',
  description: 'Daftar akun SiHuni sekarang dan mulai kelola properti Anda dengan mudah. Trial 14 hari gratis!',
  keywords: ['daftar sihuni', 'register', 'sign up', 'free trial'],
  url: '/auth/register',
  noindex: true, // Auth pages tidak perlu di-index
})

const router = useRouter()

const handleRegister = async (credentials: {
  username: string
  email: string
  password: string
  password_confirmation: string
}) => {
  try {
    const response = await AuthService.register(credentials)
    if (response?.success) {
      toast({
        title: 'Registration Successful',
        description: 'Welcome to SiHuni! Please login to continue.',
      })

      // Navigate to login page after successful registration
      router.push('/auth/login')
    } else {
      toast({
        title: 'Registration Failed',
        description: response?.message || 'Please check your details and try again.',
      })
    }
  } catch (error) {
    toast({
      title: 'Registration Failed',
      description:
        error instanceof Error ? error.message : 'Please check your details and try again.',
    })
    console.error('Registration error:', error)
  }
}
</script>

<template>
  <RegisterForm @submit="handleRegister" class="w-full max-w-md" />
</template>
