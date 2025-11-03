/**
 * Composable for formatting utilities
 * Centralized formatting functions following DRY principle
 */
export function useFormat() {
  const formatCurrency = (amount: number | string, currency: string = 'IDR'): string => {
    const numAmount = typeof amount === 'string' ? parseFloat(amount) || 0 : amount
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(numAmount)
  }

  const formatDate = (date: Date | string | null | undefined, options?: Intl.DateTimeFormatOptions): string => {
    if (!date) return '-'
    
    const dateObj = typeof date === 'string' ? new Date(date) : date
    if (isNaN(dateObj.getTime())) return '-'

    const defaultOptions: Intl.DateTimeFormatOptions = {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }

    return new Intl.DateTimeFormat('id-ID', options || defaultOptions).format(dateObj)
  }

  const formatDateTime = (date: Date | string | null | undefined): string => {
    if (!date) return '-'
    
    const dateObj = typeof date === 'string' ? new Date(date) : date
    if (isNaN(dateObj.getTime())) return '-'

    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dateObj)
  }

  const formatPhone = (phone: string): string => {
    if (!phone) return '-'
    // Format: +62 812 3456 7890
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.startsWith('62')) {
      return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5, 9)} ${cleaned.slice(9)}`
    }
    return phone
  }

  const formatNumber = (value: number | string): string => {
    const numValue = typeof value === 'string' ? parseFloat(value) || 0 : value
    return new Intl.NumberFormat('id-ID').format(numValue)
  }

  return {
    formatCurrency,
    formatDate,
    formatDateTime,
    formatPhone,
    formatNumber,
  }
}

