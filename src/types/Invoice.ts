export interface Invoice {
  id: string;
  invoice_number: string;
  tenant_id: string;
  contract_id: string;
  property_id: string;
  billing_period_start: Date;
  billing_period_end: Date;
  issue_date: Date;
  due_date: Date;
  rent_amount: number;
  utility_amount: number;
  other_charges: number;
  late_fee: number;
  discount_amount: number;
  total_amount: number;
  paid_amount: number;
  status: string;
  payment_method: string;
  paid_at?: Date;
  notes?: string;
  created_at?: Date;
  updated_at?: Date;
}
