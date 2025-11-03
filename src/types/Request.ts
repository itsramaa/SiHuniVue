/**
 * Pagination metadata for paginated responses
 */
export interface Pagination {
  per_page?: number
}

export interface Sorting {
  sort_by?: string
  sort_order?: 'asc' | 'desc'
}
