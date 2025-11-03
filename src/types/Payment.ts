export interface Payment {
  id: string;
  invoice_id: string;
  tenant_id: string;
  payment_method: string;
  amount: number;
  payment_gateway_id?: string;
  payment_gateway_reference?: string;
  payment_status: string;
  paid_at?: Date;
  verification_method: string;
  verified_by?: string;
  verified_at?: Date;
  receipt_url?: string;
  notes?: string;
  created_at?: Date;
  updated_at?: Date;
}
