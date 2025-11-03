<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
// import { Progress } from '@/components/ui/progress'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  ChevronRight,
  ChevronLeft,
  X,
  CheckCircle2,
  Building2,
  Users,
  FileText,
  CreditCard,
  BarChart3,
  Settings,
} from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    open?: boolean
    skipOnMount?: boolean
  }>(),
  {
    open: false,
    skipOnMount: false,
  },
)

const emit = defineEmits<{
  'update:open': [value: boolean]
  'complete': []
  'skip': []
}>()

const router = useRouter()

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
})

const currentStep = ref(0)

const steps = [
  {
    id: 'welcome',
    title: 'Selamat Datang di SiHuni!',
    description: 'Mari kita mulai dengan perkenalan singkat tentang SiHuni.',
    icon: Building2,
    content: `
      <p class="mb-4">SiHuni adalah sistem manajemen properti yang membantu Anda mengelola:</p>
      <ul class="list-disc list-inside space-y-2 mb-4">
        <li>Properti dan kamar</li>
        <li>Tenant dan kontrak</li>
        <li>Invoice dan pembayaran</li>
        <li>Laporan keuangan</li>
      </ul>
      <p>Mari kita mulai dengan setup awal!</p>
    `,
  },
  {
    id: 'properties',
    title: 'Kelola Properti',
    description: 'Tambahkan properti pertama Anda',
    icon: Building2,
    content: `
      <p class="mb-4">Mulai dengan menambahkan properti Anda:</p>
      <ol class="list-decimal list-inside space-y-2 mb-4">
        <li>Klik menu <strong>Property</strong> di sidebar</li>
        <li>Klik tombol <strong>Tambah Property</strong></li>
        <li>Isi informasi properti Anda</li>
        <li>Simpan dan mulai tambahkan kamar</li>
      </ol>
    `,
    action: () => router.push('/dashboard/property/add'),
  },
  {
    id: 'tenants',
    title: 'Kelola Tenant',
    description: 'Tambahkan tenant dan buat kontrak',
    icon: Users,
    content: `
      <p class="mb-4">Setelah properti dan kamar siap, tambahkan tenant:</p>
      <ol class="list-decimal list-inside space-y-2 mb-4">
        <li>Klik menu <strong>Tenant</strong> di sidebar</li>
        <li>Klik tombol <strong>Tambah Tenant</strong></li>
        <li>Isi informasi tenant</li>
        <li>Buat kontrak untuk tenant tersebut</li>
      </ol>
    `,
    action: () => router.push('/dashboard/tenant/add'),
  },
  {
    id: 'invoices',
    title: 'Invoice & Pembayaran',
    description: 'Buat invoice dan kelola pembayaran',
    icon: CreditCard,
    content: `
      <p class="mb-4">Sistem akan membantu Anda mengelola invoice dan pembayaran:</p>
      <ul class="list-disc list-inside space-y-2 mb-4">
        <li>Invoice otomatis dibuat berdasarkan kontrak</li>
        <li>Reminder otomatis ke tenant</li>
        <li>Tracking pembayaran real-time</li>
        <li>Laporan keuangan lengkap</li>
      </ul>
    `,
    action: () => router.push('/dashboard/invoice'),
  },
  {
    id: 'reports',
    title: 'Laporan & Analytics',
    description: 'Lihat laporan dan analytics',
    icon: BarChart3,
    content: `
      <p class="mb-4">Gunakan laporan dan analytics untuk insights:</p>
      <ul class="list-disc list-inside space-y-2 mb-4">
        <li>Laporan keuangan di menu <strong>Reports</strong></li>
        <li>Analytics mendalam di menu <strong>Analytics</strong></li>
        <li>Export data untuk keperluan lain</li>
      </ul>
    `,
    action: () => router.push('/dashboard/reports'),
  },
  {
    id: 'settings',
    title: 'Pengaturan',
    description: 'Atur preferensi dan keamanan akun',
    icon: Settings,
    content: `
      <p class="mb-4">Kelola pengaturan akun Anda:</p>
      <ul class="list-disc list-inside space-y-2 mb-4">
        <li><strong>Account Settings</strong> - Update profil</li>
        <li><strong>Security Settings</strong> - Password, 2FA, sessions</li>
        <li><strong>Billing Settings</strong> - Paket dan pembayaran</li>
        <li><strong>Preferences</strong> - Bahasa, format, tema</li>
      </ul>
    `,
    action: () => router.push('/dashboard/settings/account'),
  },
]

const progress = computed(() => {
  return ((currentStep.value + 1) / steps.length) * 100
})

const isFirstStep = computed(() => currentStep.value === 0)
const isLastStep = computed(() => currentStep.value === steps.length - 1)

const nextStep = () => {
  if (!isLastStep.value) {
    currentStep.value++
  } else {
    handleComplete()
  }
}

const previousStep = () => {
  if (!isFirstStep.value) {
    currentStep.value--
  }
}

const handleComplete = () => {
  // Mark tutorial as completed
  localStorage.setItem('tutorial_completed', 'true')
  isOpen.value = false
  emit('complete')
  toast({
    title: 'Tutorial Selesai',
    description: 'Selamat! Anda sekarang siap menggunakan SiHuni.',
  })
}

const handleSkip = () => {
  // Mark tutorial as skipped
  localStorage.setItem('tutorial_completed', 'true')
  isOpen.value = false
  emit('skip')
}

const handleAction = () => {
  const step = steps[currentStep.value]
  if (step && step.action) {
    step.action()
    handleComplete()
  }
}

onMounted(() => {
  if (!props.skipOnMount) {
    // Check if tutorial already completed
    const tutorialCompleted = localStorage.getItem('tutorial_completed')
    if (!tutorialCompleted) {
      // Show tutorial after a short delay
      setTimeout(() => {
        isOpen.value = true
      }, 1000)
    }
  }
})
</script>

<script lang="ts">
import { toast } from '@/components/ui/toast'
import { onUnmounted } from 'vue'
export default {
  name: 'WelcomeTutorial',
}
</script>

<template>
  <Dialog :open="isOpen" @update:open="isOpen = $event">
    <DialogContent class="sm:max-w-[600px]">
      <DialogHeader>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <component :is="steps[currentStep]?.icon || Building2" class="h-6 w-6 text-primary" />
            <DialogTitle>{{ steps[currentStep]?.title || 'Welcome' }}</DialogTitle>
          </div>
          <Button variant="ghost" size="sm" @click="handleSkip">
            <X class="h-4 w-4" />
          </Button>
        </div>
        <DialogDescription>
          {{ steps[currentStep]?.description || '' }}
        </DialogDescription>
      </DialogHeader>

      <div class="my-6">
        <!-- Progress Bar -->
        <div class="mb-4">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm text-muted-foreground">
              Langkah {{ currentStep + 1 }} dari {{ steps.length }}
            </span>
            <span class="text-sm font-medium">{{ Math.round(progress) }}%</span>
          </div>
          <div class="w-full bg-secondary rounded-full h-2">
            <div
              class="bg-primary h-2 rounded-full transition-all duration-300"
              :style="{ width: `${progress}%` }"
            ></div>
          </div>
        </div>

        <!-- Step Content -->
        <Card>
          <CardContent class="pt-6">
            <div v-html="steps[currentStep]?.content || ''" class="prose prose-sm max-w-none"></div>
            
            <!-- Action Button -->
            <div v-if="steps[currentStep]?.action" class="mt-6">
              <Button @click="handleAction" class="w-full">
                {{ currentStep === 0 ? 'Mulai Setup' : 'Buka ' + (steps[currentStep]?.title || '') }}
                <ChevronRight class="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <DialogFooter class="flex items-center justify-between">
        <Button
          v-if="!isFirstStep"
          variant="outline"
          @click="previousStep"
        >
          <ChevronLeft class="mr-2 h-4 w-4" />
          Sebelumnya
        </Button>
        <div class="flex gap-2 ml-auto">
          <Button variant="ghost" @click="handleSkip">
            Lewati
          </Button>
          <Button @click="nextStep">
            {{ isLastStep ? 'Selesai' : 'Selanjutnya' }}
            <ChevronRight v-if="!isLastStep" class="ml-2 h-4 w-4" />
            <CheckCircle2 v-else class="ml-2 h-4 w-4" />
          </Button>
        </div>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

