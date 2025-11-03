export interface Merchant {
  id: string
  user_id: string
  subscription_id?: string
  name: string
  slug: string
  email: string
  phone: string
  business_type: string
  tax_id?: string
  address: string
  country_code: string
  timezone: string
  logo_url?: string
  is_verified: boolean
  settings?: Record<string, any>
  created_at?: Date
  updated_at?: Date
}

export interface MerchantRequest {
  user_id: string
  subscription_id?: string
  name: string
  slug?: string
  email: string
  phone: string
  business_type: string
  tax_id?: string
  address?: string
  country_code?: string
  timezone?: string
  logo_url?: string
  is_verified?: boolean
  settings?: Record<string, any>
}
