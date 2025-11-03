import { toast } from '@/components/ui/toast'
import type { Updater } from '@tanstack/vue-table'
import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Ref } from 'vue'

/**
 * Merges Tailwind CSS classes with conflict resolution
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Updates a ref value with either a function or direct value
 */
export function valueUpdater<T extends Updater<unknown>>(updaterOrValue: T, ref: Ref): void {
  ref.value = typeof updaterOrValue === 'function' ? updaterOrValue(ref.value) : updaterOrValue
}

/**
 * Creates a delay promise for async operations
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Executes an API call with automatic loading state management and toast notifications
 * @template T - The return type of the API call
 * @template S - The state object that has isLoading and error properties
 */
export async function executeApiCall<T, S extends { isLoading: boolean; error: string | null }>(
  context: S,
  apiCall: () => Promise<T>,
  successMessage?: string,
  errorMessage?: string,
): Promise<T | null> {
  context.isLoading = true
  context.error = null

  try {
    const result = await apiCall()

    if (successMessage) {
      toast({
        title: 'Success',
        description: successMessage,
      })
    }

    return result
  } catch (error) {
    const errorMsg = errorMessage || 'An unexpected error occurred'
    context.error = errorMsg

    toast({
      title: 'Error',
      description: errorMsg,
      variant: 'destructive',
    })

    console.error('API call error:', error)
    return null
  } finally {
    context.isLoading = false
  }
}

/**
 * Formats currency to Indonesian Rupiah
 */
export function formatCurrency(amount: number | string): string {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) || 0 : amount
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numAmount)
}

/**
 * Formats date to Indonesian locale
 */
export function formatDate(date: Date | string | null | undefined, options?: Intl.DateTimeFormatOptions): string {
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

/**
 * Formats datetime to Indonesian locale
 */
export function formatDateTime(date: Date | string | null | undefined): string {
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

/**
 * Debounces a function call
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null
      func(...args)
    }

    if (timeout) {
      clearTimeout(timeout)
    }
    timeout = setTimeout(later, wait)
  }
}

/**
 * Truncates text with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}...`
}

/**
 * Capitalizes first letter of string
 */
export function capitalize(text: string): string {
  if (!text) return ''
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}

/**
 * Gets initials from a name
 */
export function getInitials(name: string, maxLength: number = 2): string {
  if (!name) return 'CN'
  
  const words = name.trim().split(/\s+/)
  if (words.length === 1) {
    return words[0].slice(0, maxLength).toUpperCase()
  }
  
  return words
    .slice(0, maxLength)
    .map(word => word[0])
    .filter(Boolean)
    .join('')
    .toUpperCase()
}
