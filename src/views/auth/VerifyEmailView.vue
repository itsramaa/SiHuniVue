<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { AuthService } from '@/services/AuthService'
import { useAuthStore } from '@/stores/AuthStore'
import { toast } from '@/components/ui/toast'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Mail, CheckCircle2, AlertCircle, Loader2, RefreshCw } from 'lucide-vue-next'
import { useSEO } from '@/composables/useSEO'

// SEO Meta Tags
useSEO({
  title: 'Verifikasi Email',
  description: 'Verifikasi alamat email Anda untuk mengaktifkan akun SiHuni.',
  url: '/auth/verify-email',
  noindex: true,
})

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const { isAuthenticated } = useAuth()

const isLoading = ref(false)
const isVerifying = ref(false)
const isVerified = ref(false)
const isResending = ref(false)
const error = ref<string | null>(null)
const user = computed(() => authStore.authUser)

onMounted(async () => {
  // Check if user is authenticated
  if (!isAuthenticated.value || !user.value) {
    router.push('/auth/login')
    return
  }

  // Check if email already verified (if user data has this field)
  // Note: Adjust based on your User type structure
  // if (user.value.email_verified_at) {
  //   isVerified.value = true
  // }

  // If token from query params, verify automatically
  const token = route.query.token as string
  if (token) {
    await verifyEmailWithToken(token)
  }
})

const verifyEmailWithToken = async (token?: string) => {
  try {
    isVerifying.value = true
    error.value = null

    await AuthService.verifyEmail(token)
    
    // Update user data if needed
    // await authStore.fetchUser()

    isVerified.value = true
    toast({
      title: 'Email Berhasil Diverifikasi',
      description: 'Email Anda telah berhasil diverifikasi. Anda sekarang dapat menggunakan semua fitur SiHuni.',
    })

    // Redirect to dashboard after 2 seconds
    setTimeout(() => {
      router.push('/dashboard')
    }, 2000)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal memverifikasi email. Token mungkin sudah kadaluarsa.'
    toast({
      title: 'Error',
      description: error.value,
      variant: 'destructive',
    })
  } finally {
    isVerifying.value = false
  }
}

const handleVerify = async () => {
  await verifyEmailWithToken()
}

const handleResendEmail = async () => {
  try {
    isResending.value = true
    error.value = null

    await AuthService.sendVerificationEmail()
    
    toast({
      title: 'Email Terkirim',
      description: 'Link verifikasi telah dikirim ke email Anda. Silakan cek inbox atau spam folder.',
    })
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Gagal mengirim email verifikasi'
    toast({
      title: 'Error',
      description: error.value,
      variant: 'destructive',
    })
  } finally {
    isResending.value = false
  }
}
</script>


<template>
  <div class="flex min-h-screen items-center justify-center p-4">
    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle>Verifikasi Email</CardTitle>
        <CardDescription>
          Verifikasi alamat email Anda untuk mengaktifkan akun dan mengakses semua fitur SiHuni
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <Alert v-if="isVerified" class="mb-4">
          <CheckCircle2 class="h-4 w-4" />
          <AlertDescription>
            Email Anda sudah terverifikasi! Anda akan diarahkan ke dashboard...
          </AlertDescription>
        </Alert>

        <Alert v-else-if="error" variant="destructive" class="mb-4">
          <AlertCircle class="h-4 w-4" />
          <AlertDescription>{{ error }}</AlertDescription>
        </Alert>

        <div v-if="!isVerified && !error" class="space-y-4">
          <div class="flex items-center justify-center p-8 bg-muted rounded-lg">
            <Mail class="h-16 w-16 text-muted-foreground" />
          </div>

          <p class="text-center text-muted-foreground">
            Kami telah mengirimkan link verifikasi ke <strong>{{ user?.email }}</strong>.
            Silakan cek inbox atau spam folder Anda dan klik link verifikasi.
          </p>

          <div class="space-y-2">
            <Button 
              @click="handleVerify" 
              class="w-full"
              :disabled="isVerifying || isLoading"
            >
              <Loader2 v-if="isVerifying" class="mr-2 h-4 w-4 animate-spin" />
              <CheckCircle2 v-else class="mr-2 h-4 w-4" />
              {{ isVerifying ? 'Memverifikasi...' : 'Saya Sudah Klik Link Verifikasi' }}
            </Button>

            <Button 
              variant="outline" 
              @click="handleResendEmail" 
              class="w-full"
              :disabled="isResending"
            >
              <RefreshCw v-if="isResending" class="mr-2 h-4 w-4 animate-spin" />
              <Mail v-else class="mr-2 h-4 w-4" />
              {{ isResending ? 'Mengirim...' : 'Kirim Ulang Email Verifikasi' }}
            </Button>
          </div>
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

