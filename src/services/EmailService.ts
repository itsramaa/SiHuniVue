import { BaseApiService } from './ApiService'
import type { ApiResponse } from '@/types'

export interface EmailSendRequest {
  to: string | string[]
  cc?: string | string[]
  bcc?: string | string[]
  subject: string
  body: string
  templateId?: string
  templateVariables?: Record<string, any>
  attachments?: Array<{
    filename: string
    content: string // base64 encoded
    type: string
  }>
}

export interface EmailSendResponse {
  success: boolean
  messageId?: string
  error?: string
}

export interface EmailStatus {
  id: string
  status: 'sent' | 'delivered' | 'failed' | 'bounced'
  sentAt: Date
  deliveredAt?: Date
  error?: string
}

export class EmailService extends BaseApiService {
  private static endpoint = '/emails'

  static async sendEmail(
    emailData: EmailSendRequest,
  ): Promise<ApiResponse<EmailSendResponse> | null> {
    return this.handleApiCall(
      () =>
        this.post<EmailSendRequest, EmailSendResponse>(
          {
            endpoint: this.endpoint,
          },
          emailData,
        ),
      'Send email error:',
    )
  }

  static async sendInvoiceEmail(
    invoiceId: string,
    tenantEmail: string,
    templateId?: string,
  ): Promise<ApiResponse<EmailSendResponse> | null> {
    return this.handleApiCall(
      () =>
        this.post<{ tenantEmail: string; templateId?: string }, EmailSendResponse>(
          {
            endpoint: `${this.endpoint}/invoices/${invoiceId}/send`,
          },
          { tenantEmail, templateId },
        ),
      'Send invoice email error:',
    )
  }

  static async sendBulkEmails(
    emails: EmailSendRequest[],
  ): Promise<ApiResponse<{ sent: number; failed: number; errors: string[] }> | null> {
    return this.handleApiCall(
      () =>
        this.post<{ emails: EmailSendRequest[] }, { sent: number; failed: number; errors: string[] }>(
          {
            endpoint: `${this.endpoint}/bulk`,
          },
          { emails },
        ),
      'Send bulk emails error:',
    )
  }

  static async getEmailStatus(
    messageId: string,
  ): Promise<ApiResponse<EmailStatus> | null> {
    return this.handleApiCall(
      () =>
        this.get<EmailStatus>({
          endpoint: `${this.endpoint}/${messageId}/status`,
        }),
      'Get email status error:',
    )
  }

  static async testEmailConnection(): Promise<ApiResponse<{ success: boolean; message: string }> | null> {
    return this.handleApiCall(
      () =>
        this.post<{}, { success: boolean; message: string }>(
          {
            endpoint: `${this.endpoint}/test`,
          },
          {},
        ),
      'Test email connection error:',
    )
  }
}

