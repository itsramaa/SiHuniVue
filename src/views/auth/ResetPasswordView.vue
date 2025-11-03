<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { AuthService } from '@/services/AuthService'
import { toast } from '@/components/ui/toast'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Eye, EyeOff, Lock, CheckCircle2, AlertCircle } from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Reset Password',
  description: 'Buat password baru untuk akun SiHuni Anda.',
  url: '/auth/reset-password',
  noindex: true,
})

const route = useRoute()
const router = useRouter()

const token = ref('')
const email = ref('')
const password = ref('')
const passwordConfirmation = ref('')
const showPassword = ref(false)
const showPasswordConfirmation = ref(false)
const isLoading = ref(false)
const isSuccess = ref(false)
const error = ref<string | null>(null)

onMounted(() => {
  // Get token and email from query params
  token.value = (route.query.token as string) || ''
  email.value = (route.query.email as string) || ''
  
  if (!token.value || !email.value) {
    error.value = 'Token atau email tidak valid. Silakan minta link reset password baru.'
  }
})

const validatePassword = (): boolean => {
  if (password.value.length < 8) {
    error.value = 'Password minimal 8 karakter'
    return false
  }
  
  if (password.value !== passwordConfirmation.value) {
    error.value = 'Password dan konfirmasi password tidak cocok'
    return false
  }
  
  return true
}

const handleSubmit = async (e: Event) => {
  e.preventDefault()
  
  if (!token.value || !email.value) {
    error.value = 'Token atau email tidak valid'
    return
  }
  
  if (!validatePassword()) {
    return
  }

  try {
    isLoading.value = true
    error.value = null
    
    await AuthService.resetPassword({
      token: token.value,
      email: email.value,
      password: password.value,
      password_confirmation: passwordConfirmation.value,
    })
    
    isSuccess.value = true
    toast({
      title: 'Password Berhasil Direset',
      description: 'Password Anda telah berhasil diubah. Silakan login dengan password baru.',
    })
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
      router.push('/auth/login')
    }, 2000)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal reset password. Token mungkin sudah kadaluarsa.'
    toast({
      title: 'Error',
      description: error.value,
      variant: 'destructive',
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center p-4">
    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle>Reset Password</CardTitle>
        <CardDescription>
          Masukkan password baru Anda
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Alert v-if="isSuccess" class="mb-4">
          <CheckCircle2 class="h-4 w-4" />
          <AlertDescription>
            Password berhasil direset! Anda akan diarahkan ke halaman login...
          </AlertDescription>
        </Alert>

        <Alert v-else-if="error" variant="destructive" class="mb-4">
          <AlertCircle class="h-4 w-4" />
          <AlertDescription>{{ error }}</AlertDescription>
        </Alert>

        <form v-if="!isSuccess && token && email" @submit="handleSubmit" class="space-y-4">
          <div class="space-y-2">
            <Label for="email">Email</Label>
            <Input
              id="email"
              type="email"
              :value="email"
              disabled
              class="bg-muted"
            />
          </div>

          <div class="space-y-2">
            <Label for="password">Password Baru</Label>
            <div class="relative">
              <Lock class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Minimal 8 karakter"
                v-model="password"
                class="pl-9 pr-9"
                required
                :disabled="isLoading"
              />
              <button
                type="button"
                class="absolute right-3 top-3 text-muted-foreground"
                @click="showPassword = !showPassword"
              >
                <Eye v-if="showPassword" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </button>
            </div>
          </div>

          <div class="space-y-2">
            <Label for="password_confirmation">Konfirmasi Password</Label>
            <div class="relative">
              <Lock class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="password_confirmation"
                :type="showPasswordConfirmation ? 'text' : 'password'"
                placeholder="Ulangi password baru"
                v-model="passwordConfirmation"
                class="pl-9 pr-9"
                required
                :disabled="isLoading"
              />
              <button
                type="button"
                class="absolute right-3 top-3 text-muted-foreground"
                @click="showPasswordConfirmation = !showPasswordConfirmation"
              >
                <Eye v-if="showPasswordConfirmation" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </button>
            </div>
          </div>

          <Button type="submit" class="w-full" :disabled="isLoading">
            {{ isLoading ? 'Menyimpan...' : 'Reset Password' }}
          </Button>
        </form>

        <div v-if="!token || !email" class="space-y-4">
          <Alert variant="destructive">
            <AlertCircle class="h-4 w-4" />
            <AlertDescription>
              Link reset password tidak valid atau sudah kadaluarsa.
            </AlertDescription>
          </Alert>
          <Button @click="router.push('/auth/forgot-password')" class="w-full">
            Minta Link Reset Password Baru
          </Button>
        </div>

        <div class="mt-4 text-center text-sm">
          <Button variant="link" @click="router.push('/auth/login')" class="p-0">
            Kembali ke Login
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

