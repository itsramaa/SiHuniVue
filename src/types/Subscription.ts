/**
 * Subscription and Billing Types
 */

export interface SubscriptionPlan {
  id: string
  name: string
  description: string
  price: number
  priceLabel: string
  interval: 'monthly' | 'yearly'
  features: string[]
  popular?: boolean
  trialDays?: number
  maxProperties?: number
  maxTenants?: number
}

export interface Subscription {
  id: string
  planId: string
  status: 'active' | 'canceled' | 'past_due' | 'trialing' | 'expired'
  currentPeriodStart: Date | string
  currentPeriodEnd: Date | string
  cancelAtPeriodEnd: boolean
  trialEnd?: Date | string
  plan: SubscriptionPlan
}

export interface PaymentMethod {
  id: string
  type: 'card' | 'bank_transfer' | 'e_wallet'
  last4?: string
  brand?: string
  expiryMonth?: number
  expiryYear?: number
  isDefault: boolean
}

export interface Invoice {
  id: string
  amount: number
  status: 'paid' | 'pending' | 'failed'
  createdAt: Date | string
  paidAt?: Date | string
  description: string
  downloadUrl?: string
}

export interface BillingAddress {
  line1: string
  line2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

