import { BaseApiService } from './ApiService'
import type { ApiResponse } from '@/types'

export type ReportType = 'financial' | 'tenant' | 'property' | 'custom'
export type ReportFormat = 'pdf' | 'excel' | 'csv'

export interface ReportParameters {
  type: ReportType
  format: ReportFormat
  startDate?: string
  endDate?: string
  propertyIds?: string[]
  tenantIds?: string[]
  includeCharts?: boolean
  includeDetails?: boolean
  customFilters?: Record<string, any>
}

export interface ReportResult {
  id: string
  type: ReportType
  format: ReportFormat
  fileName: string
  downloadUrl: string
  generatedAt: Date
  size?: number
  expiresAt?: Date
}

export interface ScheduledReport {
  id: string
  name: string
  type: ReportType
  format: ReportFormat
  schedule: 'daily' | 'weekly' | 'monthly' | 'custom'
  scheduleConfig?: {
    dayOfWeek?: number // 0-6 for weekly
    dayOfMonth?: number // 1-31 for monthly
    time?: string // HH:mm format
  }
  recipients: string[]
  enabled: boolean
  lastRunAt?: Date
  nextRunAt?: Date
  parameters: ReportParameters
  createdAt: Date
  updatedAt: Date
}

export interface ReportGenerationStatus {
  id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress?: number
  result?: ReportResult
  error?: string
  createdAt: Date
  completedAt?: Date
}

export class ReportService extends BaseApiService {
  private static endpoint = '/reports'

  /**
   * Generate a report
   */
  static async generateReport(
    parameters: ReportParameters,
  ): Promise<ApiResponse<ReportGenerationStatus> | null> {
    return this.handleApiCall(
      () =>
        this.post<ReportParameters, ReportGenerationStatus>(
          {
            endpoint: this.endpoint,
          },
          parameters,
        ),
      'Generate report error:',
    )
  }

  /**
   * Get report generation status
   */
  static async getReportStatus(
    reportId: string,
  ): Promise<ApiResponse<ReportGenerationStatus> | null> {
    return this.handleApiCall(
      () =>
        this.get<ReportGenerationStatus>({
          endpoint: `${this.endpoint}/${reportId}/status`,
        }),
      'Get report status error:',
    )
  }

  /**
   * Download generated report
   */
  static async downloadReport(
    reportId: string,
  ): Promise<Blob | null> {
    try {
      const response = await fetch(`${this.baseUrl}${this.endpoint}/${reportId}/download`, {
        method: 'GET',
        headers: {
          ...this.getHeaders(),
        },
      })

      if (!response.ok) {
        throw new Error('Failed to download report')
      }

      return await response.blob()
    } catch (error) {
      console.error('Download report error:', error)
      return null
    }
  }

  /**
   * Get all generated reports
   */
  static async getReports(
    pagination?: { page: number; limit: number },
  ): Promise<ApiResponse<ReportResult[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<ReportResult[]>({
          endpoint: this.endpoint,
          pagination,
        }),
      'Get reports error:',
    )
  }

  /**
   * Delete a generated report
   */
  static async deleteReport(
    reportId: string,
  ): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${reportId}`,
        }),
      'Delete report error:',
    )
  }

  /**
   * Create a scheduled report
   */
  static async createScheduledReport(
    scheduledReport: Partial<ScheduledReport>,
  ): Promise<ApiResponse<ScheduledReport> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<ScheduledReport>, ScheduledReport>(
          {
            endpoint: `${this.endpoint}/scheduled`,
          },
          scheduledReport,
        ),
      'Create scheduled report error:',
    )
  }

  /**
   * Get all scheduled reports
   */
  static async getScheduledReports(): Promise<ApiResponse<ScheduledReport[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<ScheduledReport[]>({
          endpoint: `${this.endpoint}/scheduled`,
        }),
      'Get scheduled reports error:',
    )
  }

  /**
   * Update a scheduled report
   */
  static async updateScheduledReport(
    reportId: string,
    scheduledReport: Partial<ScheduledReport>,
  ): Promise<ApiResponse<ScheduledReport> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<ScheduledReport>, ScheduledReport>(
          {
            endpoint: `${this.endpoint}/scheduled/${reportId}`,
          },
          scheduledReport,
        ),
      'Update scheduled report error:',
    )
  }

  /**
   * Delete a scheduled report
   */
  static async deleteScheduledReport(
    reportId: string,
  ): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/scheduled/${reportId}`,
        }),
      'Delete scheduled report error:',
    )
  }

  /**
   * Toggle scheduled report enabled status
   */
  static async toggleScheduledReport(
    reportId: string,
    enabled: boolean,
  ): Promise<ApiResponse<ScheduledReport> | null> {
    return this.handleApiCall(
      () =>
        this.put<{ enabled: boolean }, ScheduledReport>(
          {
            endpoint: `${this.endpoint}/scheduled/${reportId}/toggle`,
          },
          { enabled },
        ),
      'Toggle scheduled report error:',
    )
  }

  /**
   * Test run a scheduled report (generate immediately)
   */
  static async testRunScheduledReport(
    reportId: string,
  ): Promise<ApiResponse<ReportGenerationStatus> | null> {
    return this.handleApiCall(
      () =>
        this.post<{}, ReportGenerationStatus>(
          {
            endpoint: `${this.endpoint}/scheduled/${reportId}/test`,
          },
          {},
        ),
      'Test run scheduled report error:',
    )
  }
}

