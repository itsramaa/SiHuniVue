<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Bell,
  Check,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Info,
  AlertTriangle,
  Filter,
} from 'lucide-vue-next'
import { addDashboardSEO } from '@/utils/addSEOToDashboard'
import { useNotifications } from '@/composables/useNotifications'
import { useFormat } from '@/composables/useFormat'
import { useRouter } from 'vue-router'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// SEO Meta Tags
addDashboardSEO('Notifikasi', 'Kelola notifikasi dan pemberitahuan SiHuni')

const { formatDateTime } = useFormat()
const router = useRouter()

const {
  notifications,
  unreadCount,
  unreadNotifications,
  markAsRead,
  markAllAsRead,
  removeNotification,
  clearAll,
  loadNotifications,
} = useNotifications()

const isLoading = ref(false)
const filterType = ref<'all' | 'unread' | 'info' | 'success' | 'warning' | 'error'>('all')

const filteredNotifications = computed(() => {
  let result = [...notifications.value]

  if (filterType.value === 'unread') {
    result = result.filter((n) => !n.read)
  } else if (filterType.value !== 'all') {
    result = result.filter((n) => n.type === filterType.value)
  }

  return result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
})

const getNotificationIcon = (type: string) => {
  const icons = {
    info: Info,
    success: CheckCircle2,
    warning: AlertTriangle,
    error: AlertCircle,
  }
  return icons[type as keyof typeof icons] || Bell
}

const getNotificationColor = (type: string) => {
  const colors = {
    info: 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300',
    success: 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300',
    warning: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300',
    error: 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300',
  }
  return colors[type as keyof typeof colors] || 'text-gray-600 bg-gray-100'
}

const handleNotificationClick = (notification: any) => {
  markAsRead(notification.id)
  
  if (notification.actionUrl) {
    router.push(notification.actionUrl)
  } else if (notification.entityType && notification.entityId) {
    router.push(`/dashboard/${notification.entityType}/${notification.entityId}`)
  }
}

const handleMarkAllAsRead = () => {
  markAllAsRead()
}

const handleClearAll = () => {
  clearAll()
}

onMounted(async () => {
  isLoading.value = true
  try {
    await loadNotifications()
  } catch (error) {
    console.error('Failed to load notifications:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="container mx-auto p-4 space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Notifikasi</h1>
        <p class="text-muted-foreground">
          Kelola notifikasi dan pemberitahuan SiHuni
        </p>
      </div>
      <div class="flex items-center gap-2">
        <Button v-if="unreadCount > 0" variant="outline" @click="handleMarkAllAsRead">
          <Check class="mr-2 h-4 w-4" />
          Tandai Semua Dibaca
        </Button>
        <Button v-if="notifications.length > 0" variant="outline" @click="handleClearAll">
          <Trash2 class="mr-2 h-4 w-4" />
          Hapus Semua
        </Button>
      </div>
    </div>

    <!-- Filters -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Filter class="h-5 w-5" />
          Filter Notifikasi
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div class="flex items-center gap-4">
          <div class="space-y-2">
            <label class="text-sm font-medium">Jenis</label>
            <Select v-model="filterType">
              <SelectTrigger class="w-[180px]">
                <SelectValue placeholder="Pilih jenis" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Notifikasi</SelectItem>
                <SelectItem value="unread">Belum Dibaca</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div class="flex-1">
            <p class="text-sm text-muted-foreground">
              Menampilkan {{ filteredNotifications.length }} dari {{ notifications.length }} notifikasi
              <span v-if="unreadCount > 0" class="font-semibold text-primary">
                ({{ unreadCount }} belum dibaca)
              </span>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Notifications List -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <Bell class="h-5 w-5" />
          Daftar Notifikasi
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div v-if="isLoading" class="space-y-4">
          <Skeleton class="h-20 w-full" />
          <Skeleton class="h-20 w-full" />
          <Skeleton class="h-20 w-full" />
        </div>

        <div v-else-if="filteredNotifications.length === 0" class="text-center py-12">
          <Bell class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p class="text-muted-foreground">Tidak ada notifikasi ditemukan</p>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="notification in filteredNotifications"
            :key="notification.id"
            :class="[
              'flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer',
              !notification.read && 'bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800',
            ]"
            @click="handleNotificationClick(notification)"
          >
            <div :class="['p-2 rounded-full', getNotificationColor(notification.type)]">
              <component :is="getNotificationIcon(notification.type)" class="h-5 w-5" />
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between mb-1">
                <div class="flex items-center gap-2">
                  <p :class="['text-sm font-medium', !notification.read && 'font-semibold']">
                    {{ notification.title }}
                  </p>
                  <Badge v-if="!notification.read" variant="default" class="text-xs">
                    Baru
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  class="h-8 w-8"
                  @click.stop="removeNotification(notification.id)"
                >
                  <Trash2 class="h-4 w-4" />
                </Button>
              </div>

              <p class="text-sm text-muted-foreground mb-2">
                {{ notification.message }}
              </p>

              <div class="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{{ formatDateTime(notification.createdAt) }}</span>
                <Badge variant="outline" class="text-xs">
                  {{ notification.type }}
                </Badge>
                <Button
                  v-if="notification.actionUrl || notification.entityType"
                  variant="link"
                  size="sm"
                  class="h-auto p-0 text-xs"
                  @click.stop="handleNotificationClick(notification)"
                >
                  Lihat Detail →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</template>

