// Re-export the main supabase client from integrations
export { supabase } from '@/integrations/supabase/client'

// Database types
export interface Product {
  id: number
  name: string
  category: string
  price: number
  original_price?: number
  description: string
  image_url: string
  rating: number
  is_new?: boolean
  in_stock?: boolean
  created_at: string
  updated_at: string
}

export interface ProductInsert {
  name: string
  category: string
  price: number
  original_price?: number
  description: string
  image_url: string
  rating?: number
  is_new?: boolean
  in_stock?: boolean
}

export interface ProductUpdate {
  name?: string
  category?: string
  price?: number
  original_price?: number
  description?: string
  image_url?: string
  rating?: number
  is_new?: boolean
  in_stock?: boolean
}