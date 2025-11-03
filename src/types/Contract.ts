export interface Contract {
  id: string;
  tenant_id: string;
  room_id: string;
  property_id: string;
  contract_number: string;
  start_date: Date;
  end_date: Date;
  duration_months: number;
  monthly_rent_agreed: number;
  deposit_amount: number;
  admin_fee: number;
  contract_file_url?: string;
  digital_signature_status: string;
  signed_at?: Date;
  renewal_reminded_at?: Date;
  status: string;
  termination_reason?: string;
  created_at?: Date;
  updated_at?: Date;
}
