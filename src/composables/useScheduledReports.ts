import { ref, computed, onMounted } from 'vue'
import { toast } from '@/components/ui/toast'
import { ReportService, type ScheduledReport, type ReportParameters } from '@/services/ReportService'

/**
 * Composable for managing scheduled reports
 */
export function useScheduledReports() {
  const scheduledReports = ref<ScheduledReport[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const activeReports = computed(() =>
    scheduledReports.value.filter((r) => r.enabled),
  )

  const enabledCount = computed(() => activeReports.value.length)

  /**
   * Fetch all scheduled reports
   */
  const fetchScheduledReports = async (): Promise<void> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // In production, use: const response = await ReportService.getScheduledReports()
      // For now, use dummy data
      scheduledReports.value = [
        {
          id: '1',
          name: 'Monthly Financial Report',
          type: 'financial',
          format: 'pdf',
          schedule: 'monthly',
          scheduleConfig: {
            dayOfMonth: 1,
            time: '09:00',
          },
          recipients: ['admin@sihuni.com'],
          enabled: true,
          lastRunAt: new Date('2025-01-01T09:00:00Z'),
          nextRunAt: new Date('2025-02-01T09:00:00Z'),
          parameters: {
            type: 'financial',
            format: 'pdf',
            includeCharts: true,
            includeDetails: true,
          },
          createdAt: new Date('2024-12-01'),
          updatedAt: new Date('2025-01-01'),
        },
        {
          id: '2',
          name: 'Weekly Tenant Summary',
          type: 'tenant',
          format: 'excel',
          schedule: 'weekly',
          scheduleConfig: {
            dayOfWeek: 1, // Monday
            time: '08:00',
          },
          recipients: ['manager@sihuni.com', 'admin@sihuni.com'],
          enabled: true,
          lastRunAt: new Date('2025-01-27T08:00:00Z'),
          nextRunAt: new Date('2025-02-03T08:00:00Z'),
          parameters: {
            type: 'tenant',
            format: 'excel',
            includeDetails: false,
          },
          createdAt: new Date('2024-12-01'),
          updatedAt: new Date('2025-01-27'),
        },
      ]
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal memuat scheduled reports'
      toast({
        title: 'Error',
        description: error.value,
        variant: 'destructive',
      })
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Create a new scheduled report
   */
  const createScheduledReport = async (
    report: Partial<ScheduledReport>,
  ): Promise<ScheduledReport | null> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const newReport: ScheduledReport = {
        id: Date.now().toString(),
        name: report.name || 'New Scheduled Report',
        type: report.type || 'financial',
        format: report.format || 'pdf',
        schedule: report.schedule || 'monthly',
        scheduleConfig: report.scheduleConfig,
        recipients: report.recipients || [],
        enabled: report.enabled ?? true,
        parameters: report.parameters || {
          type: report.type || 'financial',
          format: report.format || 'pdf',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      // In production, use: const response = await ReportService.createScheduledReport(report)
      scheduledReports.value.push(newReport)

      toast({
        title: 'Success',
        description: 'Scheduled report berhasil dibuat',
      })

      return newReport
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal membuat scheduled report'
      error.value = errorMsg
      toast({
        title: 'Error',
        description: errorMsg,
        variant: 'destructive',
      })
      return null
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Update a scheduled report
   */
  const updateScheduledReport = async (
    reportId: string,
    updates: Partial<ScheduledReport>,
  ): Promise<boolean> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const index = scheduledReports.value.findIndex((r) => r.id === reportId)
      if (index !== -1) {
        scheduledReports.value[index] = {
          ...scheduledReports.value[index],
          ...updates,
          updatedAt: new Date(),
        }

        // In production, use: await ReportService.updateScheduledReport(reportId, updates)
        toast({
          title: 'Success',
          description: 'Scheduled report berhasil diperbarui',
        })
        return true
      }

      throw new Error('Scheduled report tidak ditemukan')
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal memperbarui scheduled report'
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
   * Delete a scheduled report
   */
  const deleteScheduledReport = async (reportId: string): Promise<boolean> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      scheduledReports.value = scheduledReports.value.filter((r) => r.id !== reportId)

      // In production, use: await ReportService.deleteScheduledReport(reportId)
      toast({
        title: 'Success',
        description: 'Scheduled report berhasil dihapus',
      })

      return true
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal menghapus scheduled report'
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
   * Toggle scheduled report enabled status
   */
  const toggleScheduledReport = async (
    reportId: string,
    enabled: boolean,
  ): Promise<boolean> => {
    try {
      isLoading.value = true

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300))

      const report = scheduledReports.value.find((r) => r.id === reportId)
      if (report) {
        report.enabled = enabled
        report.updatedAt = new Date()
      }

      // In production, use: await ReportService.toggleScheduledReport(reportId, enabled)
      toast({
        title: 'Success',
        description: `Scheduled report ${enabled ? 'diaktifkan' : 'dinonaktifkan'}`,
      })

      return true
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal mengubah status'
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
   * Test run a scheduled report (generate immediately)
   */
  const testRunScheduledReport = async (reportId: string): Promise<boolean> => {
    try {
      isLoading.value = true
      error.value = null

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // In production, use: const response = await ReportService.testRunScheduledReport(reportId)
      toast({
        title: 'Success',
        description: 'Report test run berhasil. Report akan dikirim ke email recipient.',
      })

      return true
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Gagal test run report'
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
   * Calculate next run date based on schedule config
   */
  const calculateNextRun = (report: ScheduledReport): Date => {
    const now = new Date()
    const nextRun = new Date()

    switch (report.schedule) {
      case 'daily':
        nextRun.setDate(now.getDate() + 1)
        break
      case 'weekly':
        const dayOfWeek = report.scheduleConfig?.dayOfWeek ?? 1
        const currentDay = now.getDay()
        const daysUntilNext = (dayOfWeek - currentDay + 7) % 7 || 7
        nextRun.setDate(now.getDate() + daysUntilNext)
        break
      case 'monthly':
        const dayOfMonth = report.scheduleConfig?.dayOfMonth ?? 1
        nextRun.setMonth(now.getMonth() + 1)
        nextRun.setDate(dayOfMonth)
        break
    }

    // Set time if configured
    if (report.scheduleConfig?.time) {
      const [hours, minutes] = report.scheduleConfig.time.split(':').map(Number)
      nextRun.setHours(hours, minutes, 0, 0)
    } else {
      nextRun.setHours(9, 0, 0, 0) // Default 9 AM
    }

    return nextRun
  }

  onMounted(() => {
    fetchScheduledReports()
  })

  return {
    scheduledReports,
    activeReports,
    enabledCount,
    isLoading,
    error,
    fetchScheduledReports,
    createScheduledReport,
    updateScheduledReport,
    deleteScheduledReport,
    toggleScheduledReport,
    testRunScheduledReport,
    calculateNextRun,
  }
}

