<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { AuthService } from '@/services/AuthService'
import { toast } from '@/components/ui/toast'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowLeft, Mail, CheckCircle2 } from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Lupa Password',
  description: 'Reset password akun SiHuni Anda dengan mudah melalui email.',
  url: '/auth/forgot-password',
  noindex: true,
})

const router = useRouter()

const email = ref('')
const isLoading = ref(false)
const isSuccess = ref(false)
const error = ref<string | null>(null)

const handleSubmit = async (e: Event) => {
  e.preventDefault()
  
  if (!email.value) {
    error.value = 'Email harus diisi'
    return
  }

  try {
    isLoading.value = true
    error.value = null
    
    await AuthService.sendPasswordResetLink(email.value)
    
    isSuccess.value = true
    toast({
      title: 'Email Terkirim',
      description: 'Silakan cek email Anda untuk instruksi reset password.',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal mengirim email reset password'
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
        <div class="mb-4 flex items-center gap-2">
          <Button variant="ghost" size="icon" @click="router.push('/auth/login')">
            <ArrowLeft class="h-4 w-4" />
          </Button>
          <div>
            <CardTitle>Lupa Password</CardTitle>
            <CardDescription>
              Masukkan email Anda untuk menerima link reset password
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Alert v-if="isSuccess" class="mb-4">
          <CheckCircle2 class="h-4 w-4" />
          <AlertDescription>
            Link reset password telah dikirim ke <strong>{{ email }}</strong>. 
            Silakan cek inbox atau spam folder Anda.
          </AlertDescription>
        </Alert>

        <Alert v-else-if="error" variant="destructive" class="mb-4">
          <AlertDescription>{{ error }}</AlertDescription>
        </Alert>

        <form v-if="!isSuccess" @submit="handleSubmit" class="space-y-4">
          <div class="space-y-2">
            <Label for="email">Email</Label>
            <div class="relative">
              <Mail class="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="nama@example.com"
                v-model="email"
                class="pl-9"
                required
                :disabled="isLoading"
              />
            </div>
          </div>

          <Button type="submit" class="w-full" :disabled="isLoading">
            {{ isLoading ? 'Mengirim...' : 'Kirim Link Reset Password' }}
          </Button>
        </form>

        <div v-else class="space-y-4">
          <Button @click="router.push('/auth/login')" class="w-full" variant="outline">
            Kembali ke Login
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

