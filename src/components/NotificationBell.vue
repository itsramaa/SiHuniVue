<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import { Bell, Check, X, Trash2, AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-vue-next'
import { useNotifications } from '@/composables/useNotifications'
import { useFormat } from '@/composables/useFormat'
import { useRouter } from 'vue-router'

const { formatDateTime } = useFormat()
const router = useRouter()

const {
  notifications,
  unreadCount,
  unreadNotifications,
  recentNotifications,
  showNotificationCenter,
  markAsRead,
  markAllAsRead,
  removeNotification,
  clearAll,
  toggleNotificationCenter,
} = useNotifications()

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
    info: 'text-blue-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600',
  }
  return colors[type as keyof typeof colors] || 'text-gray-600'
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

onMounted(() => {
  // Load notifications
  // loadNotifications()
})
</script>

<template>
  <DropdownMenu :open="showNotificationCenter" @update:open="showNotificationCenter = $event">
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" class="relative">
        <Bell class="h-5 w-5" />
        <Badge
          v-if="unreadCount > 0"
          class="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
          variant="destructive"
        >
          {{ unreadCount > 99 ? '99+' : unreadCount }}
        </Badge>
        <span class="sr-only">Notifications</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-80 max-h-[500px] overflow-y-auto">
      <div class="flex items-center justify-between p-4 border-b sticky top-0 bg-background z-10">
        <h3 class="font-semibold">Notifikasi</h3>
        <div class="flex items-center gap-2">
          <Button
            v-if="unreadCount > 0"
            variant="ghost"
            size="sm"
            @click="handleMarkAllAsRead"
          >
            <Check class="h-4 w-4 mr-1" />
            Tandai Semua
          </Button>
          <Button
            v-if="notifications.length > 0"
            variant="ghost"
            size="sm"
            @click="handleClearAll"
          >
            <Trash2 class="h-4 w-4 mr-1" />
            Hapus Semua
          </Button>
        </div>
      </div>

      <div v-if="recentNotifications.length === 0" class="text-center py-12">
        <Bell class="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <p class="text-sm text-muted-foreground">Tidak ada notifikasi</p>
      </div>

      <div v-else class="divide-y">
        <div
          v-for="notification in recentNotifications"
          :key="notification.id"
          :class="[
            'p-4 hover:bg-muted/50 transition-colors cursor-pointer',
            !notification.read && 'bg-blue-50 dark:bg-blue-950/20',
          ]"
          @click="handleNotificationClick(notification)"
        >
          <div class="flex items-start gap-3">
            <component
              :is="getNotificationIcon(notification.type)"
              :class="['h-5 w-5 mt-0.5 shrink-0', getNotificationColor(notification.type)]"
            />
            
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between mb-1">
                <p :class="['text-sm font-medium', !notification.read && 'font-semibold']">
                  {{ notification.title }}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  class="h-6 w-6"
                  @click.stop="removeNotification(notification.id)"
                >
                  <X class="h-3 w-3" />
                </Button>
              </div>
              
              <p class="text-sm text-muted-foreground mb-2">
                {{ notification.message }}
              </p>
              
              <div class="flex items-center justify-between">
                <span class="text-xs text-muted-foreground">
                  {{ formatDateTime(notification.createdAt) }}
                </span>
                <Button
                  v-if="notification.actionUrl || notification.entityType"
                  variant="link"
                  size="sm"
                  class="h-auto p-0 text-xs"
                  @click.stop="handleNotificationClick(notification)"
                >
                  Lihat Detail
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="recentNotifications.length > 0" class="p-2 border-t sticky bottom-0 bg-background">
        <Button variant="outline" size="sm" class="w-full" @click="router.push('/dashboard/notifications')">
          Lihat Semua Notifikasi
        </Button>
      </div>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
