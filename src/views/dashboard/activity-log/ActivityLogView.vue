<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Activity,
  Search,
  Filter,
  Download,
  Calendar,
  User,
  Building2,
  FileText,
  CreditCard,
  Users,
  Trash2,
  Edit,
  Plus,
  Eye,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { useFormat } from '@/composables/useFormat'

// SEO Meta Tags
addDashboardSEO('Log Aktivitas', 'Log aktivitas user dan perubahan data di SiHuni')

const { formatDateTime, formatDate } = useFormat()

const isLoading = ref(false)
const searchQuery = ref('')
const activityType = ref<'all' | 'create' | 'update' | 'delete' | 'view'>('all')
const entityType = ref<'all' | 'merchant' | 'tenant' | 'property' | 'room' | 'contract' | 'invoice' | 'payment'>('all')
const dateRange = ref<'today' | 'week' | 'month' | 'all'>('month')

// Dummy data for activity log (replace with API call)
const activities = ref([
  {
    id: '1',
    user: { id: '1', name: 'Admin User', email: 'admin@sihuni.com' },
    action: 'create',
    entity_type: 'tenant',
    entity_name: 'John Doe',
    entity_id: '123',
    description: 'Created new tenant: John Doe',
    ip_address: '192.168.1.1',
    user_agent: 'Mozilla/5.0...',
    created_at: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
  },
  {
    id: '2',
    user: { id: '1', name: 'Admin User', email: 'admin@sihuni.com' },
    action: 'update',
    entity_type: 'property',
    entity_name: 'Property ABC',
    entity_id: '456',
    description: 'Updated property: Property ABC',
    ip_address: '192.168.1.1',
    user_agent: 'Mozilla/5.0...',
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: '3',
    user: { id: '2', name: 'Manager', email: 'manager@sihuni.com' },
    action: 'delete',
    entity_type: 'invoice',
    entity_name: 'Invoice #INV-001',
    entity_id: '789',
    description: 'Deleted invoice: Invoice #INV-001',
    ip_address: '192.168.1.2',
    user_agent: 'Mozilla/5.0...',
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
  },
  {
    id: '4',
    user: { id: '1', name: 'Admin User', email: 'admin@sihuni.com' },
    action: 'view',
    entity_type: 'payment',
    entity_name: 'Payment #PAY-001',
    entity_id: '101',
    description: 'Viewed payment: Payment #PAY-001',
    ip_address: '192.168.1.1',
    user_agent: 'Mozilla/5.0...',
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
  },
])

const filteredActivities = computed(() => {
  let result = [...activities.value]

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(
      (activity) =>
        activity.user.name.toLowerCase().includes(query) ||
        activity.entity_name.toLowerCase().includes(query) ||
        activity.description.toLowerCase().includes(query),
    )
  }

  // Filter by activity type
  if (activityType.value !== 'all') {
    result = result.filter((activity) => activity.action === activityType.value)
  }

  // Filter by entity type
  if (entityType.value !== 'all') {
    result = result.filter((activity) => activity.entity_type === entityType.value)
  }

  // Filter by date range
  const now = new Date()
  if (dateRange.value === 'today') {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    result = result.filter((activity) => new Date(activity.created_at) >= today)
  } else if (dateRange.value === 'week') {
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    result = result.filter((activity) => new Date(activity.created_at) >= weekAgo)
  } else if (dateRange.value === 'month') {
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    result = result.filter((activity) => new Date(activity.created_at) >= monthAgo)
  }
  // 'all' means no date filtering

  return result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
})

const getActionIcon = (action: string) => {
  const icons: Record<string, any> = {
    create: Plus,
    update: Edit,
    delete: Trash2,
    view: Eye,
  }
  return icons[action] || Activity
}

const getActionColor = (action: string) => {
  const colors: Record<string, string> = {
    create: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    update: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    delete: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
    view: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
  }
  return colors[action] || 'bg-gray-100 text-gray-800'
}

const getActionLabel = (action: string) => {
  const labels: Record<string, string> = {
    create: 'Created',
    update: 'Updated',
    delete: 'Deleted',
    view: 'Viewed',
  }
  return labels[action] || action
}

const getEntityIcon = (entityType: string) => {
  const icons: Record<string, any> = {
    merchant: Building2,
    tenant: Users,
    property: Building2,
    room: Building2,
    contract: FileText,
    invoice: FileText,
    payment: CreditCard,
  }
  return icons[entityType] || Activity
}

const handleExport = () => {
  toast({
    title: 'Export Activity Log',
    description: 'Fitur export akan segera tersedia.',
  })
}

onMounted(async () => {
  isLoading.value = true
  try {
    // Fetch activities from API
    // await fetchActivities()
  } catch (error) {
    console.error('Failed to load activity log:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<script lang="ts">
import { toast } from '@/components/ui/toast'
export default {
  name: 'ActivityLogView',
}
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Log Aktivitas</h1>
        <p class="text-muted-foreground">
          Riwayat aktivitas user dan perubahan data di sistem
        </p>
      </div>
      <Button variant="outline" @click="handleExport">
        <Download class="mr-2 h-4 w-4" />
        Export
      </Button>
    </div>

    <!-- Filters -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Filter class="h-5 w-5" />
          Filter Log Aktivitas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="space-y-2">
            <Label>Pencarian</Label>
            <div class="relative">
              <Search class="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                v-model="searchQuery"
                placeholder="Cari aktivitas..."
                class="pl-8"
              />
            </div>
          </div>

          <div class="space-y-2">
            <Label>Jenis Aksi</Label>
            <Select v-model="activityType">
              <SelectTrigger>
                <SelectValue placeholder="Semua aksi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Aksi</SelectItem>
                <SelectItem value="create">Created</SelectItem>
                <SelectItem value="update">Updated</SelectItem>
                <SelectItem value="delete">Deleted</SelectItem>
                <SelectItem value="view">Viewed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="space-y-2">
            <Label>Jenis Entity</Label>
            <Select v-model="entityType">
              <SelectTrigger>
                <SelectValue placeholder="Semua entity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Entity</SelectItem>
                <SelectItem value="merchant">Merchant</SelectItem>
                <SelectItem value="tenant">Tenant</SelectItem>
                <SelectItem value="property">Property</SelectItem>
                <SelectItem value="room">Room</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
                <SelectItem value="invoice">Invoice</SelectItem>
                <SelectItem value="payment">Payment</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div class="space-y-2">
            <Label>Periode</Label>
            <Select v-model="dateRange">
              <SelectTrigger>
                <SelectValue placeholder="Pilih periode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Hari Ini</SelectItem>
                <SelectItem value="week">7 Hari Terakhir</SelectItem>
                <SelectItem value="month">30 Hari Terakhir</SelectItem>
                <SelectItem value="all">Semua Waktu</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Activity List -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Activity class="h-5 w-5" />
          Daftar Aktivitas
        </CardTitle>
        <CardDescription>
          Menampilkan {{ filteredActivities.length }} aktivitas
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div v-if="isLoading" class="space-y-4">
          <Skeleton class="h-20 w-full" />
          <Skeleton class="h-20 w-full" />
          <Skeleton class="h-20 w-full" />
        </div>

        <div v-else-if="filteredActivities.length === 0" class="text-center py-12">
          <Activity class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p class="text-muted-foreground">Tidak ada aktivitas ditemukan</p>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="activity in filteredActivities"
            :key="activity.id"
            class="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors"
          >
            <!-- Action Icon -->
            <div
              :class="[
                'p-2 rounded-full',
                getActionColor(activity.action),
              ]"
            >
              <component :is="getActionIcon(activity.action)" class="h-4 w-4" />
            </div>

            <!-- Activity Details -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <Badge :class="getActionColor(activity.action)">
                  {{ getActionLabel(activity.action) }}
                </Badge>
                <component
                  :is="getEntityIcon(activity.entity_type)"
                  class="h-4 w-4 text-muted-foreground"
                />
                <span class="text-sm font-medium capitalize">{{ activity.entity_type }}</span>
              </div>

              <p class="text-sm text-muted-foreground mb-2">
                {{ activity.description }}
              </p>

              <div class="flex items-center gap-4 text-xs text-muted-foreground">
                <div class="flex items-center gap-1">
                  <User class="h-3 w-3" />
                  <span>{{ activity.user.name }}</span>
                </div>
                <div class="flex items-center gap-1">
                  <Calendar class="h-3 w-3" />
                  <span>{{ formatDateTime(activity.created_at) }}</span>
                </div>
                <span>{{ activity.ip_address }}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

