import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database tables
export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  subscription_tier?: 'free' | 'pro' | 'enterprise'
  subscription_status?: 'active' | 'canceled' | 'past_due'
  created_at: string
  updated_at: string
}

export interface Subscription {
  id: string
  user_id: string
  plan_name: string
  plan_price: number
  status: 'active' | 'canceled' | 'past_due'
  current_period_start: string
  current_period_end: string
  stripe_subscription_id?: string
  created_at: string
  updated_at: string
}

export interface ApiUsage {
  id: string
  user_id: string
  endpoint: string
  requests_count: number
  date: string
  created_at: string
}

export interface Ebook {
  id: string
  title: string
  description: string
  price: number
  slug: string
  cover_image_url: string
  sample_file_url: string
  pdf_file_url?: string
  epub_file_url?: string
  mobi_file_url?: string
  is_active: boolean
  created_at: string
  updated_at: string
}