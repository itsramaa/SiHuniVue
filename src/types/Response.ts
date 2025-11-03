/**
 * Pagination metadata for paginated responses
 */
export interface PaginationLinks {
  url?: string
  label?: string
  page?: number
  active?: boolean
}

/**
 * Standard API response structure
 */
export interface ApiResponse<T> {
  success: boolean
  code: number
  message?: string
  data: {
    data: T | null
    current_page?: number
    first_page_url?: string
    from?: number
    last_page?: number
    last_page_url?: string
    links?: PaginationLinks[]
    next_page_url?: string
    path?: string
    per_page?: number
    prev_page_url?: string | null
    to?: number
    total?: number
  }
}
