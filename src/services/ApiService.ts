import { type ApiResponse, type Pagination, type Sorting } from '@/types'
import { logger } from '@/lib/logger'
import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/stores/AuthStore'

/**
 * Interface for defining request fields with optional pagination and sorting
 */
interface ApiRequestConfig {
  endpoint: string
  baseUrl?: string
  config?: AxiosRequestConfig
  pagination?: Pagination
  sorting?: Sorting
  query?: Record<string, string>
}

export class BaseApiService {
  // Store multiple axios instances for different base URLs
  private static axiosInstances: Map<string, AxiosInstance> = new Map()

  protected static defaultParams = {
    pagination: {
      per_page: 10,
    } as Pagination,
    sorting: {
      sort_by: 'created_at',
      sort_order: 'desc',
    } as Sorting,
  }

  /**
   * Get the configured axios instance
   * @param baseURL Optional custom base URL to override default
   */
  protected static getAxiosInstance(baseURL?: string): AxiosInstance {
    const finalBaseURL = baseURL || import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

    if (!this.axiosInstances.has(finalBaseURL)) {
      const newAxiosInstance = this.createAxiosInstance(finalBaseURL)
      this.axiosInstances.set(finalBaseURL, newAxiosInstance)
    }

    return this.axiosInstances.get(finalBaseURL)!
  }

  /**
   * Create a new axios instance with interceptors
   * @param baseURL Base URL for the axios instance
   */
  private static createAxiosInstance(baseURL: string): AxiosInstance {
    const axiosInstance = axios.create({
      baseURL,
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    })

    // Add request interceptor for token
    axiosInstance.interceptors.request.use(
      (config) => {
        const authStore = useAuthStore()
        const token = authStore.token

        if (token) {
          config.headers['Authorization'] = `Bearer ${token}`
        } else {
          delete config.headers['Authorization']
        }

        // Log request in development
        if (import.meta.env.DEV) {
          // logger.log('ApiService', `Request: ${config.method?.toUpperCase()} ${config.url}`, config)
        }

        return config
      },
      this.requestErrorInterceptor,
    )

    // Add response interceptor for error handling
    axiosInstance.interceptors.response.use(
      (response) => {
        // Log response in development
        if (import.meta.env.DEV) {
          logger.log('ApiService', `Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, response)
        }
        return response
      },
      async (error) => {
        // Handle 401 Unauthorized - redirect to login
        if (error.response?.status === 401) {
          const authStore = useAuthStore()
          authStore.reset()

          // Redirect to login only if not already on auth pages
          if (!window.location.pathname.includes('/auth')) {
            window.location.href = '/auth/login'
          }
        }

        // Handle 403 Forbidden - redirect to 403 page
        if (error.response?.status === 403) {
          logger.warn('ApiService', 'Forbidden access', error)
          // Only redirect if not already on error pages or auth pages
          if (!window.location.pathname.includes('/403') && 
              !window.location.pathname.includes('/auth') &&
              !window.location.pathname.includes('/500') &&
              !window.location.pathname.includes('/404')) {
            window.location.href = '/403'
          }
        }

        // Handle 404 Not Found - let individual components handle (they can redirect to detail 404)
        if (error.response?.status === 404) {
          logger.warn('ApiService', 'Resource not found', error)
          // Don't redirect here - let component decide if it's a page 404 or resource 404
        }

        // Handle 500 Server Error - redirect to 500 page
        if (error.response?.status >= 500) {
          logger.error('ApiService', 'Server error', error)
          // Only redirect if not already on error pages or auth pages
          if (!window.location.pathname.includes('/500') && 
              !window.location.pathname.includes('/auth') &&
              !window.location.pathname.includes('/403') &&
              !window.location.pathname.includes('/404')) {
            window.location.href = '/500'
          }
        }

        return Promise.reject(error)
      },
    )

    return axiosInstance
  }

  /**
   * Request error interceptor
   */
  private static requestErrorInterceptor(error: unknown) {
    logger.error('BaseApiService', 'API Request Error', error)
    return Promise.reject(error)
  }

  /**
   * Perform GET request with optional pagination and sorting
   */
  public static async get<T>(requestFields: ApiRequestConfig): Promise<ApiResponse<T>> {
    const { baseUrl, endpoint, config, pagination, sorting, query } = requestFields

    const mergedConfig = {
      ...config,
      params: {
        ...(pagination || this.defaultParams.pagination),
        ...(sorting || this.defaultParams.sorting),
        ...(query || {}),
      },
    }

    try {
      const response = await this.getAxiosInstance(baseUrl).get(endpoint, mergedConfig)
      return this.normalizeResponse<T>(response)
    } catch (error) {
      return this.handleError<T>(error)
    }
  }

  /**
   * Perform POST request
   */
  protected static async post<T, R = T>(
    requestConfig: ApiRequestConfig,
    data?: T,
  ): Promise<ApiResponse<R>> {
    const { baseUrl, endpoint, config } = requestConfig

    try {
      const response = await this.getAxiosInstance(baseUrl).post(endpoint, data, config)
      return this.normalizeResponse<R>(response)
    } catch (error) {
      return this.handleError<R>(error)
    }
  }

  /**
   * Perform PUT request
   */
  protected static async put<T, R = T>(
    requestConfig: ApiRequestConfig,
    data?: T,
  ): Promise<ApiResponse<R>> {
    const { baseUrl, endpoint, config } = requestConfig

    try {
      const response = await this.getAxiosInstance(baseUrl).put(endpoint, data, config)
      return this.normalizeResponse<R>(response)
    } catch (error) {
      return this.handleError<R>(error)
    }
  }

  /**
   * Perform DELETE request
   */
  protected static async delete<T>(requestConfig: ApiRequestConfig): Promise<ApiResponse<T>> {
    const { baseUrl, endpoint, config } = requestConfig

    try {
      const response = await this.getAxiosInstance(baseUrl).delete(endpoint, config)
      return this.normalizeResponse<T>(response)
    } catch (error) {
      return this.handleError<T>(error)
    }
  }

  protected static async handleApiCall<T>(
    apiCall: () => Promise<ApiResponse<T> | null>,
    errorMessage: string,
  ): Promise<ApiResponse<T> | null> {
    try {
      const response = await apiCall()
      return response || null
    } catch (error) {
      console.error(errorMessage, error)
      throw error
    }
  }

  /**
   * Normalize API response to a consistent structure
   */
  private static normalizeResponse<T>(response: any): ApiResponse<T> {
    const responseData = response.data
    return {
      success: Boolean(responseData?.success ?? (responseData?.error ? false : true)),
      code: response?.status,
      message: responseData?.message,
      data: (responseData ?? null) as T | null,
    }
  }

  /**
   * Handle API errors with detailed logging and error response
   */
  private static handleError<T>(error: unknown): ApiResponse<T> {
    if (axios.isAxiosError(error) && error.response) {
      const errorResponse = error.response
      const message: string =
        errorResponse?.data?.message || errorResponse?.statusText || 'An error occurred'

      const response: ApiResponse<T> = {
        success: false,
        code: errorResponse?.status,
        message,
        data: errorResponse.data || null,
      }

      logger.error('BaseApiService', 'API Error', response)
      return response
    }

    // Network or other errors
    const networkMessage = error instanceof Error ? error.message : 'An unexpected error occurred'
    const networkErrorResponse: ApiResponse<T> = {
      success: false,
      code: 500,
      message: networkMessage,
      data: null,
    }

    logger.error('BaseApiService', 'Network Error', networkMessage)
    return networkErrorResponse
  }
}
