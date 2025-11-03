import { ref, computed, onMounted } from 'vue'
import { toast } from '@/components/ui/toast'

export type ReminderType = 'payment_due' | 'contract_renewal' | 'document_expiry'
export type ReminderChannel = 'email' | 'sms' | 'whatsapp' | 'push'

export interface ReminderRule {
  id: string
  type: ReminderType
  name: string
  enabled: boolean
  daysBefore: number[]
  channels: ReminderChannel[]
  template?: string
  customMessage?: string
}

export interface Reminder {
  id: string
  type: ReminderType
  entityId: string
  entityType: string
  dueDate: Date
  reminderDate: Date
  status: 'scheduled' | 'sent' | 'failed'
  channel: ReminderChannel
  sentAt?: Date
}

/**
 * Composable for managing automated reminders
 */
export function useAutomatedReminders() {
  const reminderRules = ref<ReminderRule[]>([])
  const scheduledReminders = ref<Reminder[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Default reminder rules
  const defaultRules: ReminderRule[] = [
    {
      id: '1',
      type: 'payment_due',
      name: 'Reminder Pembayaran',
      enabled: true,
      daysBefore: [7, 3, 1],
      channels: ['email', 'whatsapp'],
    },
    {
      id: '2',
      type: 'contract_renewal',
      name: 'Reminder Kontrak',
      enabled: true,
      daysBefore: [30, 7],
      channels: ['email'],
    },
    {
      id: '3',
      type: 'document_expiry',
      name: 'Reminder Dokumen',
      enabled: true,
      daysBefore: [30, 7],
      channels: ['email', 'push'],
    },
  ]

  const activeRules = computed(() => reminderRules.value.filter((r) => r.enabled))

  const pendingReminders = computed(() =>
    scheduledReminders.value.filter((r) => r.status === 'scheduled')
  )

  /**
   * Initialize reminder rules
   */
  const initializeRules = () => {
    // Load from localStorage or API
    const saved = localStorage.getItem('reminder_rules')
    if (saved) {
      try {
        reminderRules.value = JSON.parse(saved)
      } catch {
        reminderRules.value = [...defaultRules]
      }
    } else {
      reminderRules.value = [...defaultRules]
    }
  }

  /**
   * Save reminder rule
   */
  const saveRule = async (rule: ReminderRule): Promise<boolean> => {
    try {
      isLoading.value = true

      const index = reminderRules.value.findIndex((r) => r.id === rule.id)
      if (index !== -1) {
        reminderRules.value[index] = rule
      } else {
        reminderRules.value.push(rule)
      }

      // Save to localStorage (in production, save to API)
      localStorage.setItem('reminder_rules', JSON.stringify(reminderRules.value))

      toast({
        title: 'Success',
        description: 'Aturan reminder berhasil disimpan',
      })

      return true
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal menyimpan aturan'
      error.value = errorMsg
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      })
      return false
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Delete reminder rule
   */
  const deleteRule = async (ruleId: string): Promise<boolean> => {
    try {
      reminderRules.value = reminderRules.value.filter((r) => r.id !== ruleId)
      localStorage.setItem('reminder_rules', JSON.stringify(reminderRules.value))

      toast({
        title: 'Success',
        description: 'Aturan reminder berhasil dihapus',
      })

      return true
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal menghapus aturan'
      error.value = errorMsg
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      })
      return false
    }
  }

  /**
   * Schedule a reminder
   */
  const scheduleReminder = (
    type: ReminderType,
    entityId: string,
    entityType: string,
    dueDate: Date,
    rule: ReminderRule,
  ): void => {
    rule.daysBefore.forEach((days) => {
      const reminderDate = new Date(dueDate)
      reminderDate.setDate(reminderDate.getDate() - days)

      rule.channels.forEach((channel) => {
        const reminder: Reminder = {
          id: `reminder_${Date.now()}_${Math.random()}`,
          type,
          entityId,
          entityType,
          dueDate,
          reminderDate,
          status: 'scheduled',
          channel,
        }

        scheduledReminders.value.push(reminder)
      })
    })
  }

  /**
   * Process scheduled reminders (should be called periodically)
   */
  const processScheduledReminders = async (): Promise<void> => {
    const now = new Date()
    const remindersToSend = scheduledReminders.value.filter(
      (r) => r.status === 'scheduled' && r.reminderDate <= now,
    )

    for (const reminder of remindersToSend) {
      try {
        // Simulate sending reminder
        await new Promise((resolve) => setTimeout(resolve, 100))

        reminder.status = 'sent'
        reminder.sentAt = new Date()

        toast({
          title: 'Reminder Terkirim',
          description: `Reminder ${reminder.type} telah dikirim via ${reminder.channel}`,
        })
      } catch (err) {
        reminder.status = 'failed'
        console.error('Failed to send reminder:', err)
      }
    }
  }

  /**
   * Check for payment due reminders
   */
  const checkPaymentDueReminders = (invoices: Array<{ id: string; dueDate: Date }>): void => {
    const rule = reminderRules.value.find((r) => r.type === 'payment_due' && r.enabled)
    if (!rule) return

    invoices.forEach((invoice) => {
      scheduleReminder('payment_due', invoice.id, 'invoice', invoice.dueDate, rule)
    })
  }

  /**
   * Check for contract renewal reminders
   */
  const checkContractRenewalReminders = (
    contracts: Array<{ id: string; endDate: Date }>,
  ): void => {
    const rule = reminderRules.value.find((r) => r.type === 'contract_renewal' && r.enabled)
    if (!rule) return

    contracts.forEach((contract) => {
      scheduleReminder('contract_renewal', contract.id, 'contract', contract.endDate, rule)
    })
  }

  /**
   * Check for document expiry reminders
   */
  const checkDocumentExpiryReminders = (
    documents: Array<{ id: string; expiryDate: Date }>,
  ): void => {
    const rule = reminderRules.value.find((r) => r.type === 'document_expiry' && r.enabled)
    if (!rule) return

    documents.forEach((document) => {
      scheduleReminder('document_expiry', document.id, 'document', document.expiryDate, rule)
    })
  }

  onMounted(() => {
    initializeRules()

    // Process reminders every 5 minutes (in production, use a background job)
    const interval = setInterval(() => {
      processScheduledReminders()
    }, 5 * 60 * 1000)

    // Cleanup on unmount (handled by Vue)
    return () => clearInterval(interval)
  })

  return {
    reminderRules,
    activeRules,
    scheduledReminders,
    pendingReminders,
    isLoading,
    error,
    saveRule,
    deleteRule,
    scheduleReminder,
    processScheduledReminders,
    checkPaymentDueReminders,
    checkContractRenewalReminders,
    checkDocumentExpiryReminders,
  }
}

