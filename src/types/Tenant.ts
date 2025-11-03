export interface Tenant {
  id: string
  merchant_id: string
  user_id: string
  full_name: string
  id_card_number: string
  id_card_photo_url?: string
  date_of_birth: Date
  gender: string
  occupation: string
  emergency_contact_name: string
  emergency_contact_phone: string
  emergency_contact_relation: string
  status: string
  address: string
  city: string
  country: string
  postal_code: string
  created_at?: Date
  updated_at?: Date
}

export interface TenantRequest {
  merchant_id: string
  user_id: string
  full_name: string
  id_card_number: string
  id_card_photo_url?: string
  date_of_birth: string // ISO date string (e.g. '2023-01-01')
  gender: 'male' | 'female' | 'other'
  occupation?: string
  emergency_contact_name: string
  emergency_contact_phone: string
  emergency_contact_relation: string
  status: 'active' | 'inactive'
  address: string
  city: string
  country: string
  postal_code: string
}
