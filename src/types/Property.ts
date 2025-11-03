export interface Property {
  id: string;
  merchant_id: string;
  name: string;
  address: string;
  city: string;
  postal_code: string;
  property_type: string;
  total_units: number;
  latitude: number;
  longitude: number;
  contact_phone: string;
  contact_email: string;
  status: string;
  created_at?: Date;
  updated_at?: Date;
}
