import { BaseApiService } from './ApiService'
import type { Invoice, Pagination, Sorting, ApiResponse } from '@/types'

export class InvoiceService extends BaseApiService {
  private static endpoint = '/invoices'

  static async getAllInvoices(
    pagination?: Pagination,
    sorting?: Sorting,
  ): Promise<ApiResponse<Invoice[]> | null> {
    return this.handleApiCall(
      () =>
        this.get<Invoice[]>({
          endpoint: this.endpoint,
          pagination,
          sorting,
        }),
      'Get invoices error:',
    )
  }

  static async getInvoiceById(id: string): Promise<ApiResponse<Invoice> | null> {
    return this.handleApiCall(
      () =>
        this.get<Invoice>({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Get invoice by ID error:',
    )
  }

  static async createInvoice(
    invoiceData: Partial<Invoice>,
  ): Promise<ApiResponse<Invoice> | null> {
    return this.handleApiCall(
      () =>
        this.post<Partial<Invoice>, Invoice>(
          {
            endpoint: this.endpoint,
          },
          invoiceData,
        ),
      'Create invoice error:',
    )
  }

  static async updateInvoice(
    id: string,
    invoiceData: Partial<Invoice>,
  ): Promise<ApiResponse<Invoice> | null> {
    return this.handleApiCall(
      () =>
        this.put<Partial<Invoice>, Invoice>(
          {
            endpoint: `${this.endpoint}/${id}`,
          },
          invoiceData,
        ),
      'Update invoice error:',
    )
  }

  static async deleteInvoice(id: string): Promise<ApiResponse<any> | null> {
    return this.handleApiCall(
      () =>
        this.delete({
          endpoint: `${this.endpoint}/${id}`,
        }),
      'Delete invoice error:',
    )
  }

  static async sendInvoiceEmail(
    invoiceId: string,
    templateId?: string,
  ): Promise<ApiResponse<{ success: boolean; message: string }> | null> {
    return this.handleApiCall(
      () =>
        this.post<{ templateId?: string }, { success: boolean; message: string }>(
          {
            endpoint: `${this.endpoint}/${invoiceId}/send-email`,
          },
          { templateId },
        ),
      'Send invoice email error:',
    )
  }
}
