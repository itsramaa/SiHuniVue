/**
 * Application constants
 * Centralized constants following Single Responsibility Principle
 */

export const APP_NAME = 'SiHuni'
export const APP_DESCRIPTION = 'Sistem Informasi Hunian - Property Management System'

// API Configuration
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    VERIFY_EMAIL: '/auth/verify-email',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  ENTITIES: {
    MERCHANTS: '/merchants',
    TENANTS: '/tenants',
    PROPERTIES: '/properties',
    ROOMS: '/rooms',
    CONTRACTS: '/contracts',
    INVOICES: '/invoices',
    PAYMENTS: '/payments',
    USERS: '/users',
  },
} as const

// Routes
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  DASHBOARD: '/dashboard',
  SETTINGS: {
    ACCOUNT: '/dashboard/settings/account',
    BILLING: '/dashboard/settings/billing',
    NOTIFICATIONS: '/dashboard/settings/notifications',
  },
} as const

// Pagination defaults
export const PAGINATION_DEFAULTS = {
  PER_PAGE: 10,
  PAGE: 1,
} as const

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'DD MMMM YYYY',
  DATETIME: 'DD MMMM YYYY HH:mm',
  TIME: 'HH:mm',
} as const

// Validation messages
export const VALIDATION_MESSAGES = {
  REQUIRED: 'Field ini wajib diisi',
  EMAIL: 'Alamat email tidak valid',
  MIN_LENGTH: (min: number) => `Minimal ${min} karakter`,
  MAX_LENGTH: (max: number) => `Maksimal ${max} karakter`,
  PHONE: 'Nomor telepon tidak valid',
  URL: 'URL tidak valid',
} as const

// Toast messages
export const TOAST_MESSAGES = {
  SUCCESS: {
    CREATE: 'Data berhasil dibuat',
    UPDATE: 'Data berhasil diperbarui',
    DELETE: 'Data berhasil dihapus',
    SAVE: 'Data berhasil disimpan',
  },
  ERROR: {
    CREATE: 'Gagal membuat data',
    UPDATE: 'Gagal memperbarui data',
    DELETE: 'Gagal menghapus data',
    LOAD: 'Gagal memuat data',
    GENERIC: 'Terjadi kesalahan. Silakan coba lagi.',
  },
} as const

