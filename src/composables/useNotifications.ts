/**
 * Composable for in-app notifications system
 * Supports notification bell, notification center, and real-time notifications
 */

import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { Ref } from 'vue'

export interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  read: boolean
  createdAt: Date
  actionUrl?: string
  actionLabel?: string
  entityType?: string
  entityId?: string
}

export function useNotifications() {
  const notifications = ref<Notification[]>([])
  const unreadCount = computed(() => notifications.value.filter((n) => !n.read).length)
  const showNotificationCenter = ref(false)

  // Add notification
  const addNotification = (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      read: false,
      createdAt: new Date(),
    }

    notifications.value.unshift(newNotification)

    // Keep only last 100 notifications
    if (notifications.value.length > 100) {
      notifications.value = notifications.value.slice(0, 100)
    }

    return newNotification
  }

  // Mark as read
  const markAsRead = (id: string) => {
    const notification = notifications.value.find((n) => n.id === id)
    if (notification) {
      notification.read = true
    }
  }

  // Mark all as read
  const markAllAsRead = () => {
    notifications.value.forEach((n) => {
      n.read = true
    })
  }

  // Remove notification
  const removeNotification = (id: string) => {
    notifications.value = notifications.value.filter((n) => n.id !== id)
  }

  // Clear all notifications
  const clearAll = () => {
    notifications.value = []
  }

  // Get unread notifications
  const unreadNotifications = computed(() => {
    return notifications.value.filter((n) => !n.read)
  })

  // Get recent notifications (last 10)
  const recentNotifications = computed(() => {
    return notifications.value.slice(0, 10)
  })

  // Toggle notification center
  const toggleNotificationCenter = () => {
    showNotificationCenter.value = !showNotificationCenter.value
  }

  // Close notification center
  const closeNotificationCenter = () => {
    showNotificationCenter.value = false
  }

  // Simulate real-time notifications (for demo)
  let notificationInterval: NodeJS.Timeout | null = null

  const startSimulatingNotifications = () => {
    // Simulate notifications every 30 seconds for demo
    notificationInterval = setInterval(() => {
      const types: Notification['type'][] = ['info', 'success', 'warning']
      const randomType = types[Math.floor(Math.random() * types.length)]

      const demoNotifications = [
        {
          type: 'info' as const,
          title: 'Invoice Baru',
          message: 'Invoice #INV-001 telah dibuat untuk Tenant ABC',
          entityType: 'invoice',
          entityId: '1',
        },
        {
          type: 'success' as const,
          title: 'Pembayaran Diterima',
          message: 'Pembayaran Rp 1,000,000 telah diterima',
          entityType: 'payment',
          entityId: '1',
        },
        {
          type: 'warning' as const,
          title: 'Kontrak Akan Berakhir',
          message: 'Kontrak #CT-001 akan berakhir dalam 7 hari',
          entityType: 'contract',
          entityId: '1',
        },
      ]

      const randomNotification = demoNotifications[Math.floor(Math.random() * demoNotifications.length)]
      addNotification(randomNotification)
    }, 30000) // Every 30 seconds
  }

  const stopSimulatingNotifications = () => {
    if (notificationInterval) {
      clearInterval(notificationInterval)
      notificationInterval = null
    }
  }

  // Load notifications from localStorage or API
  const loadNotifications = async () => {
    try {
      // In real app, fetch from API
      // const response = await NotificationService.getNotifications()
      // notifications.value = response.data

      // For now, load from localStorage
      const saved = localStorage.getItem('notifications')
      if (saved) {
        notifications.value = JSON.parse(saved).map((n: any) => ({
          ...n,
          createdAt: new Date(n.createdAt),
        }))
      }
    } catch (error) {
      console.error('Failed to load notifications:', error)
    }
  }

  // Save notifications to localStorage
  const saveNotifications = () => {
    try {
      localStorage.setItem('notifications', JSON.stringify(notifications.value))
    } catch (error) {
      console.error('Failed to save notifications:', error)
    }
  }

  // Auto-save when notifications change
  const saveWatcher = () => {
    // Save to localStorage whenever notifications change
    saveNotifications()
  }

  onMounted(() => {
    loadNotifications()
    // Start simulating for demo (remove in production)
    // startSimulatingNotifications()
  })

  onUnmounted(() => {
    stopSimulatingNotifications()
  })

  return {
    notifications,
    unreadCount,
    unreadNotifications,
    recentNotifications,
    showNotificationCenter,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
    toggleNotificationCenter,
    closeNotificationCenter,
    loadNotifications,
    saveNotifications,
  }
}

