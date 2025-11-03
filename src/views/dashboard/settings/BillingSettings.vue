<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { 
  CreditCard, 
  CheckCircle2, 
  XCircle, 
  Download,
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  Sparkles,
  Zap,
  Crown,
  Receipt,
  ArrowRight,
} from 'lucide-vue-next'
import { toast } from '@/components/ui/toast'
import type { SubscriptionPlan, Subscription, PaymentMethod, Invoice } from '@/types/Subscription'

// Dummy data
const currentSubscription = ref<Subscription | null>(null)
const subscriptionPlans = ref<SubscriptionPlan[]>([
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect untuk pengelola properti kecil',
    price: 99000,
    priceLabel: 'Rp 99.000',
    interval: 'monthly',
    features: [
      'Hingga 5 properti',
      'Hingga 50 tenant',
      'Manajemen kontrak digital',
      'Invoice otomatis',
      'Laporan dasar',
      'Email support',
    ],
    trialDays: 14,
    maxProperties: 5,
    maxTenants: 50,
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Ideal untuk pengelola properti menengah',
    price: 249000,
    priceLabel: 'Rp 249.000',
    interval: 'monthly',
    features: [
      'Hingga 20 properti',
      'Hingga 200 tenant',
      'Semua fitur Starter',
      'Otomasi pembayaran',
      'Utility billing',
      'Laporan advanced',
      'Priority support',
      'API access',
    ],
    popular: true,
    trialDays: 14,
    maxProperties: 20,
    maxTenants: 200,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Solusi lengkap untuk bisnis properti besar',
    price: 499000,
    priceLabel: 'Rp 499.000',
    interval: 'monthly',
    features: [
      'Properti unlimited',
      'Tenant unlimited',
      'Semua fitur Professional',
      'Multi-user management',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
      'Training & onboarding',
    ],
    trialDays: 14,
  },
])

const paymentMethods = ref<PaymentMethod[]>([
  {
    id: 'pm_1',
    type: 'card',
    last4: '4242',
    brand: 'visa',
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true,
  },
])

const invoices = ref<Invoice[]>([
  {
    id: 'inv_1',
    amount: 249000,
    status: 'paid',
    createdAt: '2025-01-15',
    paidAt: '2025-01-15',
    description: 'Professional Plan - January 2025',
    downloadUrl: '#',
  },
  {
    id: 'inv_2',
    amount: 249000,
    status: 'paid',
    createdAt: '2024-12-15',
    paidAt: '2024-12-15',
    description: 'Professional Plan - December 2024',
    downloadUrl: '#',
  },
  {
    id: 'inv_3',
    amount: 99000,
    status: 'paid',
    createdAt: '2024-11-15',
    paidAt: '2024-11-15',
    description: 'Starter Plan - November 2024',
    downloadUrl: '#',
  },
])

const isLoading = ref(true)
const isUpgrading = ref(false)
const showAddPaymentMethod = ref(false)

onMounted(async () => {
  // Simulate loading
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Set current subscription (dummy)
  currentSubscription.value = {
    id: 'sub_1',
    planId: 'professional',
    status: 'active',
    currentPeriodStart: '2025-01-15',
    currentPeriodEnd: '2025-02-15',
    cancelAtPeriodEnd: false,
    trialEnd: '2025-01-29',
    plan: subscriptionPlans.value.find(p => p.id === 'professional')!,
  }
  
  isLoading.value = false
})

const isTrialing = computed(() => {
  if (!currentSubscription.value) return false
  return currentSubscription.value.status === 'trialing' || 
         (currentSubscription.value.trialEnd && new Date(currentSubscription.value.trialEnd) > new Date())
})

const daysLeftInTrial = computed(() => {
  if (!currentSubscription.value?.trialEnd) return 0
  const trialEnd = new Date(currentSubscription.value.trialEnd)
  const now = new Date()
  const diff = trialEnd.getTime() - now.getTime()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
})

const showUpgradeDialog = ref(false)
const showDowngradeDialog = ref(false)
const selectedPlanId = ref<string | null>(null)

const handleUpgradeClick = (planId: string) => {
  const currentPlan = currentSubscription.value?.plan
  const targetPlan = subscriptionPlans.value.find(p => p.id === planId)
  
  if (!currentPlan || !targetPlan) return
  
  // Check if it's actually an upgrade
  const planOrder = ['starter', 'professional', 'enterprise']
  const currentIndex = planOrder.indexOf(currentPlan.id)
  const targetIndex = planOrder.indexOf(targetPlan.id)
  
  if (targetIndex > currentIndex) {
    selectedPlanId.value = planId
    showUpgradeDialog.value = true
  } else if (targetIndex < currentIndex) {
    selectedPlanId.value = planId
    showDowngradeDialog.value = true
  }
}

const handleUpgrade = async () => {
  if (!selectedPlanId.value) return
  
  isUpgrading.value = true
  showUpgradeDialog.value = false
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const plan = subscriptionPlans.value.find(p => p.id === selectedPlanId.value)
    if (plan) {
      const currentPlan = currentSubscription.value?.plan
      const proratedAmount = calculateProratedUpgrade(currentPlan, plan)
      
      currentSubscription.value = {
        id: 'sub_1',
        planId: plan.id,
        status: 'active',
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        cancelAtPeriodEnd: false,
        plan,
      }
      
      toast({
        title: 'Upgrade Berhasil',
        description: `Upgrade ke ${plan.name} berhasil! ${proratedAmount > 0 ? `Biaya prorated: Rp ${proratedAmount.toLocaleString('id-ID')}` : ''}`,
      })
    }
  } catch {
    toast({
      title: 'Gagal',
      description: 'Gagal melakukan upgrade. Silakan coba lagi.',
      variant: 'destructive',
    })
  } finally {
    isUpgrading.value = false
    selectedPlanId.value = null
  }
}

const handleDowngrade = async () => {
  if (!selectedPlanId.value) return
  
  isUpgrading.value = true
  showDowngradeDialog.value = false
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const plan = subscriptionPlans.value.find(p => p.id === selectedPlanId.value)
    if (plan) {
      currentSubscription.value = {
        id: 'sub_1',
        planId: plan.id,
        status: 'active',
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        cancelAtPeriodEnd: false,
        plan,
      }
      
      toast({
        title: 'Downgrade Berhasil',
        description: `Downgrade ke ${plan.name} akan berlaku di akhir periode saat ini.`,
      })
    }
  } catch {
    toast({
      title: 'Gagal',
      description: 'Gagal melakukan downgrade. Silakan coba lagi.',
      variant: 'destructive',
    })
  } finally {
    isUpgrading.value = false
    selectedPlanId.value = null
  }
}

const calculateProratedUpgrade = (currentPlan: SubscriptionPlan | undefined, targetPlan: SubscriptionPlan) => {
  if (!currentPlan || !currentSubscription.value) return 0
  
  // Calculate days remaining in current period
  const periodEnd = new Date(currentSubscription.value.currentPeriodEnd)
  const now = new Date()
  const daysRemaining = Math.max(0, Math.ceil((periodEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))
  const daysInPeriod = 30
  
  // Calculate prorated amount
  const dailyRateCurrent = currentPlan.price / daysInPeriod
  const dailyRateTarget = targetPlan.price / daysInPeriod
  const credit = dailyRateCurrent * daysRemaining
  const charge = dailyRateTarget * daysRemaining
  
  return Math.max(0, Math.round(charge - credit))
}

const getLostFeatures = () => {
  if (!currentSubscription.value || !selectedPlanId.value) return []
  
  const currentPlan = currentSubscription.value.plan
  const targetPlan = subscriptionPlans.value.find(p => p.id === selectedPlanId.value)
  
  if (!currentPlan || !targetPlan) return []
  
  // Return features that will be lost (simplified)
  if (currentPlan.id === 'enterprise' && targetPlan.id === 'professional') {
    return ['Multi-user management', 'Custom integrations', 'Dedicated support', 'SLA guarantee']
  } else if (currentPlan.id === 'professional' && targetPlan.id === 'starter') {
    return ['Otomasi pembayaran', 'Utility billing', 'Laporan advanced', 'Priority support', 'API access']
  } else if (currentPlan.id === 'enterprise' && targetPlan.id === 'starter') {
    return ['Semua fitur Professional', 'Multi-user management', 'Custom integrations', 'Dedicated support', 'SLA guarantee']
  }
  
  return []
}

const handleStartTrial = async (planId: string) => {
  isUpgrading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const plan = subscriptionPlans.value.find(p => p.id === planId)
    if (plan && plan.trialDays) {
      const trialEnd = new Date()
      trialEnd.setDate(trialEnd.getDate() + plan.trialDays)
      
      currentSubscription.value = {
        id: 'sub_1',
        planId: plan.id,
        status: 'trialing',
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: trialEnd.toISOString(),
        cancelAtPeriodEnd: false,
        trialEnd: trialEnd.toISOString(),
        plan,
      }
      
      toast({
        title: 'Trial Dimulai',
        description: `Trial ${plan.trialDays} hari untuk ${plan.name} telah dimulai!`,
      })
    }
  } catch {
    toast({
      title: 'Gagal',
      description: 'Gagal memulai trial. Silakan coba lagi.',
      variant: 'destructive',
    })
  } finally {
    isUpgrading.value = false
  }
}

const handleCancelSubscription = async () => {
  if (!currentSubscription.value) return
  
  if (confirm('Apakah Anda yakin ingin membatalkan subscription? Akses akan tetap aktif hingga akhir periode pembayaran.')) {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      if (currentSubscription.value) {
        currentSubscription.value.cancelAtPeriodEnd = true
        toast({
          title: 'Berhasil',
          description: 'Subscription akan dibatalkan di akhir periode.',
        })
      }
    } catch {
      toast({
        title: 'Gagal',
        description: 'Gagal membatalkan subscription.',
        variant: 'destructive',
      })
    }
  }
}

const getStatusBadge = (status: Subscription['status']) => {
  const badges = {
    active: { label: 'Aktif', variant: 'default' as const },
    trialing: { label: 'Trial', variant: 'secondary' as const },
    canceled: { label: 'Dibatalkan', variant: 'destructive' as const },
    past_due: { label: 'Tertunda', variant: 'destructive' as const },
    expired: { label: 'Kedaluwarsa', variant: 'outline' as const },
  }
  return badges[status] || badges.expired
}

const formatDate = (date: Date | string) => {
  return new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
</script>

<template>
  <div class="space-y-6">
    <!-- Current Subscription -->
    <Card v-if="!isLoading && currentSubscription">
      <CardHeader>
        <div class="flex items-center justify-between">
          <div>
            <CardTitle>Subscription Aktif</CardTitle>
            <CardDescription>Kelola subscription dan pembayaran Anda</CardDescription>
          </div>
          <Badge :variant="getStatusBadge(currentSubscription.status).variant">
            {{ getStatusBadge(currentSubscription.status).label }}
          </Badge>
        </div>
      </CardHeader>
      <CardContent class="space-y-4">
        <!-- Trial Alert -->
        <Alert v-if="isTrialing && daysLeftInTrial > 0" class="bg-primary/10 border-primary">
          <Sparkles class="h-4 w-4" />
          <AlertTitle>Trial Aktif</AlertTitle>
          <AlertDescription>
            Anda memiliki {{ daysLeftInTrial }} hari lagi dalam trial periode. Upgrade sekarang untuk melanjutkan layanan.
          </AlertDescription>
        </Alert>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p class="text-sm text-muted-foreground">Plan</p>
            <p class="text-lg font-semibold">{{ currentSubscription.plan.name }}</p>
          </div>
          <div>
            <p class="text-sm text-muted-foreground">Periode Berikutnya</p>
            <p class="text-lg font-semibold">{{ formatDate(currentSubscription.currentPeriodEnd) }}</p>
          </div>
          <div>
            <p class="text-sm text-muted-foreground">Biaya</p>
            <p class="text-lg font-semibold">{{ currentSubscription.plan.priceLabel }}/bulan</p>
          </div>
        </div>

        <Separator />

        <div class="flex gap-2">
          <Button 
            variant="outline" 
            @click="handleCancelSubscription"
            :disabled="currentSubscription.cancelAtPeriodEnd"
          >
            <XCircle class="mr-2 h-4 w-4" />
            {{ currentSubscription.cancelAtPeriodEnd ? 'Akan Dibatalkan' : 'Batalkan Subscription' }}
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Loading State -->
    <Card v-else-if="isLoading">
      <CardContent class="pt-6">
        <div class="space-y-4">
          <Skeleton class="h-20 w-full" />
          <Skeleton class="h-40 w-full" />
        </div>
      </CardContent>
    </Card>

    <!-- No Subscription -->
    <Card v-else>
      <CardContent class="pt-6 text-center">
        <AlertCircle class="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
        <h3 class="text-lg font-semibold mb-2">Tidak Ada Subscription Aktif</h3>
        <p class="text-muted-foreground mb-4">Pilih plan untuk memulai</p>
      </CardContent>
    </Card>

    <!-- Subscription Plans -->
    <div>
      <h2 class="text-2xl font-bold mb-4">Pilih Plan</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card 
          v-for="plan in subscriptionPlans" 
          :key="plan.id"
          :class="plan.popular ? 'border-primary shadow-lg' : ''"
        >
          <CardHeader>
            <div class="flex items-center justify-between mb-2">
              <CardTitle>{{ plan.name }}</CardTitle>
              <Badge v-if="plan.popular" variant="default">
                <Crown class="mr-1 h-3 w-3" />
                Paling Populer
              </Badge>
            </div>
            <CardDescription>{{ plan.description }}</CardDescription>
            <div class="mt-4">
              <span class="text-3xl font-bold">{{ plan.priceLabel }}</span>
              <span class="text-muted-foreground">/bulan</span>
            </div>
            <Badge v-if="plan.trialDays" variant="secondary" class="mt-2">
              <Zap class="mr-1 h-3 w-3" />
              {{ plan.trialDays }} hari trial gratis
            </Badge>
          </CardHeader>
          <CardContent class="space-y-4">
            <ul class="space-y-2">
              <li v-for="feature in plan.features" :key="feature" class="flex items-start">
                <CheckCircle2 class="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
                <span class="text-sm">{{ feature }}</span>
              </li>
            </ul>
            <Separator />
            <Button 
              class="w-full" 
              :variant="plan.popular ? 'default' : 'outline'"
              @click="currentSubscription ? handleUpgradeClick(plan.id) : (isTrialing ? handleUpgradeClick(plan.id) : handleStartTrial(plan.id))"
              :disabled="isUpgrading || (currentSubscription?.planId === plan.id)"
            >
              <template v-if="currentSubscription?.planId === plan.id">
                <CheckCircle2 class="mr-2 h-4 w-4" />
                Plan Aktif
              </template>
              <template v-else>
                {{ isTrialing ? 'Upgrade' : 'Mulai Trial' }}
              </template>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>

    <!-- Payment Methods -->
    <Card>
      <CardHeader>
        <div class="flex items-center justify-between">
          <div>
            <CardTitle>Metode Pembayaran</CardTitle>
            <CardDescription>Kelola metode pembayaran Anda</CardDescription>
          </div>
          <Button variant="outline" size="sm" @click="showAddPaymentMethod = true">
            <Plus class="mr-2 h-4 w-4" />
            Tambah
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <div 
            v-for="method in paymentMethods" 
            :key="method.id"
            class="flex items-center justify-between p-4 border rounded-lg"
          >
            <div class="flex items-center space-x-4">
              <CreditCard class="h-8 w-8 text-muted-foreground" />
              <div>
                <p class="font-medium">
                  {{ method.brand?.toUpperCase() }} •••• {{ method.last4 }}
                </p>
                <p class="text-sm text-muted-foreground">
                  {{ method.expiryMonth }}/{{ method.expiryYear }}
                  <Badge v-if="method.isDefault" variant="secondary" class="ml-2">Default</Badge>
                </p>
              </div>
            </div>
            <div class="flex gap-2">
              <Button variant="ghost" size="icon">
                <Edit class="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" :disabled="method.isDefault">
                <Trash2 class="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <Alert v-if="paymentMethods.length === 0">
            <AlertCircle class="h-4 w-4" />
            <AlertTitle>Tidak Ada Metode Pembayaran</AlertTitle>
            <AlertDescription>Tambahkan metode pembayaran untuk melanjutkan subscription.</AlertDescription>
          </Alert>
        </div>
      </CardContent>
    </Card>

    <!-- Payment History -->
    <Card>
      <CardHeader>
        <CardTitle>Riwayat Pembayaran</CardTitle>
        <CardDescription>Invoice dan transaksi pembayaran Anda</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <div 
            v-for="invoice in invoices" 
            :key="invoice.id"
            class="flex items-center justify-between p-4 border rounded-lg"
          >
            <div class="flex items-center space-x-4">
              <div class="p-2 rounded-lg bg-muted">
                <Receipt class="h-5 w-5" />
              </div>
              <div>
                <p class="font-medium">{{ invoice.description }}</p>
                <p class="text-sm text-muted-foreground">
                  {{ formatDate(invoice.createdAt) }}
                </p>
              </div>
            </div>
            <div class="flex items-center space-x-4">
              <div class="text-right">
                <p class="font-semibold">Rp {{ invoice.amount.toLocaleString('id-ID') }}</p>
                <Badge 
                  :variant="invoice.status === 'paid' ? 'default' : invoice.status === 'pending' ? 'secondary' : 'destructive'"
                  class="mt-1"
                >
                  {{ invoice.status === 'paid' ? 'Lunas' : invoice.status === 'pending' ? 'Pending' : 'Gagal' }}
                </Badge>
              </div>
              <Button variant="ghost" size="icon" :href="invoice.downloadUrl">
                <Download class="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Upgrade Confirmation Dialog -->
    <Dialog :open="showUpgradeDialog" @update:open="showUpgradeDialog = $event">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Konfirmasi Upgrade</DialogTitle>
          <DialogDescription>
            Anda akan melakukan upgrade ke plan yang lebih tinggi. Perubahan akan berlaku segera dengan biaya prorated.
          </DialogDescription>
        </DialogHeader>
        <div class="space-y-4 py-4">
          <Alert>
            <AlertCircle class="h-4 w-4" />
            <AlertTitle>Perhatian</AlertTitle>
            <AlertDescription>
              Upgrade akan berlaku segera. Anda akan dikenakan biaya prorated untuk sisa periode saat ini.
            </AlertDescription>
          </Alert>
          <div class="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <p class="font-medium">Plan Saat Ini</p>
              <p class="text-sm text-muted-foreground">{{ currentSubscription?.plan.name }}</p>
            </div>
            <ArrowRight class="h-4 w-4 text-muted-foreground" />
            <div>
              <p class="font-medium">Plan Baru</p>
              <p class="text-sm text-muted-foreground">
                {{ subscriptionPlans.find(p => p.id === selectedPlanId)?.name }}
              </p>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showUpgradeDialog = false">Batal</Button>
          <Button @click="handleUpgrade" :disabled="isUpgrading">
            <Crown class="mr-2 h-4 w-4" />
            Konfirmasi Upgrade
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <!-- Downgrade Warning Dialog -->
    <Dialog :open="showDowngradeDialog" @update:open="showDowngradeDialog = $event">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Peringatan Downgrade</DialogTitle>
          <DialogDescription>
            Anda akan melakukan downgrade ke plan yang lebih rendah. Perubahan akan berlaku di akhir periode saat ini.
          </DialogDescription>
        </DialogHeader>
        <div class="space-y-4 py-4">
          <Alert variant="destructive">
            <AlertCircle class="h-4 w-4" />
            <AlertTitle>Perhatian</AlertTitle>
            <AlertDescription>
              Downgrade akan mengurangi fitur yang tersedia. Beberapa fitur mungkin tidak lagi dapat diakses setelah downgrade.
            </AlertDescription>
          </Alert>
          <div class="space-y-2">
            <p class="font-medium">Fitur yang akan hilang:</p>
            <ul class="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li v-for="feature in getLostFeatures()" :key="feature">{{ feature }}</li>
            </ul>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" @click="showDowngradeDialog = false">Batal</Button>
          <Button variant="destructive" @click="handleDowngrade" :disabled="isUpgrading">
            <XCircle class="mr-2 h-4 w-4" />
            Konfirmasi Downgrade
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
