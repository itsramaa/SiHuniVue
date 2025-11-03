<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Lock,
  Key,
  Shield,
  Smartphone,
  Monitor,
  Tablet,
  Globe,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Trash2,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { useAuthStore } from '@/stores/AuthStore'
import { AuthService } from '@/services/AuthService'
import { toast } from '@/components/ui/toast'

// SEO Meta Tags
addDashboardSEO('Pengaturan Keamanan', 'Kelola keamanan akun, password, dan sesi aktif')

const router = useRouter()
const authStore = useAuthStore()

// Change Password
const oldPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const showOldPassword = ref(false)
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)
const isChangingPassword = ref(false)
const changePasswordError = ref<string | null>(null)

// 2FA
const is2FAEnabled = ref(false)
const is2FALoading = ref(false)
const twoFactorCode = ref('')

// Active Sessions (dummy data for now)
const activeSessions = ref([
  {
    id: '1',
    device: 'Chrome on Windows',
    location: 'Jakarta, Indonesia',
    lastActive: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    current: true,
    ip: '192.168.1.1',
  },
  {
    id: '2',
    device: 'Safari on iPhone',
    location: 'Bandung, Indonesia',
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    current: false,
    ip: '192.168.1.2',
  },
])

const handleChangePassword = async () => {
  if (!oldPassword.value || !newPassword.value || !confirmPassword.value) {
    changePasswordError.value = 'Semua field harus diisi'
    return
  }

  if (newPassword.value.length < 8) {
    changePasswordError.value = 'Password baru harus minimal 8 karakter'
    return
  }

  if (newPassword.value !== confirmPassword.value) {
    changePasswordError.value = 'Password baru dan konfirmasi tidak cocok'
    return
  }

  try {
    isChangingPassword.value = true
    changePasswordError.value = null

    // Call API to change password
    // await AuthService.changePassword({
    //   old_password: oldPassword.value,
    //   new_password: newPassword.value,
    //   new_password_confirmation: confirmPassword.value,
    // })

    // For now, show success message
    toast({
      title: 'Password Berhasil Diubah',
      description: 'Password Anda telah berhasil diubah. Silakan login ulang.',
    })

    // Reset form
    oldPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''

    // Optionally logout after password change
    // await AuthService.logout()
    // router.push('/auth/login')
  } catch (err) {
    changePasswordError.value = err instanceof Error ? err.message : 'Gagal mengubah password'
    toast({
      title: 'Error',
      description: changePasswordError.value,
      variant: 'destructive',
    })
  } finally {
    isChangingPassword.value = false
  }
}

const handleToggle2FA = async () => {
  try {
    is2FALoading.value = true
    
    if (!is2FAEnabled.value) {
      // Enable 2FA
      // await AuthService.enable2FA()
      toast({
        title: '2FA Diaktifkan',
        description: 'Two-factor authentication telah diaktifkan untuk akun Anda.',
      })
      is2FAEnabled.value = true
    } else {
      // Disable 2FA
      if (!twoFactorCode.value) {
        toast({
          title: 'Error',
          description: 'Masukkan kode 2FA untuk menonaktifkan',
          variant: 'destructive',
        })
        return
      }
      
      // await AuthService.disable2FA(twoFactorCode.value)
      toast({
        title: '2FA Dinonaktifkan',
        description: 'Two-factor authentication telah dinonaktifkan.',
      })
      is2FAEnabled.value = false
      twoFactorCode.value = ''
    }
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal mengubah pengaturan 2FA',
      variant: 'destructive',
    })
  } finally {
    is2FALoading.value = false
  }
}

const handleRevokeSession = async (sessionId: string) => {
  try {
    // await AuthService.revokeSession(sessionId)
    activeSessions.value = activeSessions.value.filter((s) => s.id !== sessionId)
    
    toast({
      title: 'Sesi Dicabut',
      description: 'Sesi telah berhasil dicabut.',
    })
  } catch (err) {
    toast({
      title: 'Error',
      description: err instanceof Error ? err.message : 'Gagal mencabut sesi',
      variant: 'destructive',
    })
  }
}

const formatLastActive = (date: Date) => {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Baru saja'
  if (diffMins < 60) return `${diffMins} menit lalu`
  if (diffHours < 24) return `${diffHours} jam lalu`
  return `${diffDays} hari lalu`
}

const getDeviceIcon = (device: string) => {
  if (device.toLowerCase().includes('iphone') || device.toLowerCase().includes('android')) {
    return Smartphone
  }
  if (device.toLowerCase().includes('ipad') || device.toLowerCase().includes('tablet')) {
    return Tablet
  }
  return Monitor
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Pengaturan Keamanan</h1>
      <p class="text-muted-foreground">
        Kelola keamanan akun, password, dan sesi aktif Anda
      </p>
    </div>

    <!-- Change Password -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Lock class="h-5 w-5" />
          Ubah Password
        </CardTitle>
        <CardDescription>
          Pastikan password Anda kuat dan unik. Minimal 8 karakter.
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <Alert v-if="changePasswordError" variant="destructive">
          <AlertCircle class="h-4 w-4" />
          <AlertDescription>{{ changePasswordError }}</AlertDescription>
        </Alert>

        <div class="space-y-4">
          <div class="space-y-2">
            <Label>Password Lama</Label>
            <div class="relative">
              <Input
                :type="showOldPassword ? 'text' : 'password'"
                v-model="oldPassword"
                placeholder="Masukkan password lama"
              />
              <Button
                variant="ghost"
                size="sm"
                class="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                @click="showOldPassword = !showOldPassword"
              >
                <Eye v-if="!showOldPassword" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div class="space-y-2">
            <Label>Password Baru</Label>
            <div class="relative">
              <Input
                :type="showNewPassword ? 'text' : 'password'"
                v-model="newPassword"
                placeholder="Masukkan password baru (min. 8 karakter)"
              />
              <Button
                variant="ghost"
                size="sm"
                class="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                @click="showNewPassword = !showNewPassword"
              >
                <Eye v-if="!showNewPassword" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div class="space-y-2">
            <Label>Konfirmasi Password Baru</Label>
            <div class="relative">
              <Input
                :type="showConfirmPassword ? 'text' : 'password'"
                v-model="confirmPassword"
                placeholder="Konfirmasi password baru"
              />
              <Button
                variant="ghost"
                size="sm"
                class="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                <Eye v-if="!showConfirmPassword" class="h-4 w-4" />
                <EyeOff v-else class="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Button @click="handleChangePassword" :disabled="isChangingPassword">
            <Key class="mr-2 h-4 w-4" />
            {{ isChangingPassword ? 'Mengubah...' : 'Ubah Password' }}
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Two-Factor Authentication -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Shield class="h-5 w-5" />
          Two-Factor Authentication (2FA)
        </CardTitle>
        <CardDescription>
          Tambahkan lapisan keamanan ekstra dengan autentikasi dua faktor
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium">Status 2FA</p>
            <p class="text-sm text-muted-foreground">
              {{ is2FAEnabled ? 'Diaktifkan' : 'Dinonaktifkan' }}
            </p>
          </div>
          <Switch
            v-model="is2FAEnabled"
            @update:model-value="handleToggle2FA"
            :disabled="is2FALoading"
          />
        </div>

        <Alert v-if="is2FAEnabled">
          <CheckCircle2 class="h-4 w-4" />
          <AlertDescription>
            Two-factor authentication aktif. Anda perlu memasukkan kode dari aplikasi authenticator setiap kali login.
          </AlertDescription>
        </Alert>

        <div v-if="!is2FAEnabled" class="space-y-2">
          <Label>Kode 2FA (jika menonaktifkan)</Label>
          <Input v-model="twoFactorCode" placeholder="Masukkan kode 2FA" />
        </div>
      </CardContent>
    </Card>

    <!-- Active Sessions -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Monitor class="h-5 w-5" />
          Sesi Aktif
        </CardTitle>
        <CardDescription>
          Kelola perangkat yang telah login ke akun Anda
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <div
            v-for="session in activeSessions"
            :key="session.id"
            class="flex items-center justify-between p-4 border rounded-lg"
          >
            <div class="flex items-center gap-4">
              <component :is="getDeviceIcon(session.device)" class="h-8 w-8 text-muted-foreground" />
              <div>
                <div class="flex items-center gap-2">
                  <p class="font-medium">{{ session.device }}</p>
                  <Badge v-if="session.current" variant="default">Sesi Saat Ini</Badge>
                </div>
                <p class="text-sm text-muted-foreground">{{ session.location }}</p>
                <p class="text-xs text-muted-foreground">
                  {{ formatLastActive(session.lastActive) }} · {{ session.ip }}
                </p>
              </div>
            </div>
            <Button
              v-if="!session.current"
              variant="ghost"
              size="sm"
              @click="handleRevokeSession(session.id)"
            >
              <Trash2 class="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- API Keys (Future) -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Key class="h-5 w-5" />
          API Keys
        </CardTitle>
        <CardDescription>
          Kelola API keys untuk integrasi dengan aplikasi lain
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Alert>
          <Globe class="h-4 w-4" />
          <AlertDescription>
            Fitur API Keys akan segera tersedia. Gunakan untuk integrasi dengan aplikasi pihak ketiga.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  </div>
</template>

