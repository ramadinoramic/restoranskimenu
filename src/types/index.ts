// ═══ Database types matching Supabase schema ═══

export type Plan = 'free' | 'paid' | 'annual'
export type BadgeType = 'season' | 'daily' | null
export type Lang = 'hr' | 'en' | 'de' | 'it'

export interface Profile {
  id: string
  email: string
  name: string | null
  plan: Plan
  ai_used: number
  is_admin: boolean
  created_at: string
  updated_at: string
}

export interface Restaurant {
  id: string
  owner_id: string
  name: string
  city: string | null
  type: string | null
  languages: Lang[]
  logo_url: string | null
  slug: string | null
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  restaurant_id: string
  name_hr: string
  name_en: string | null
  name_de: string | null
  name_it: string | null
  sort_order: number
  created_at: string
}

export interface MenuItem {
  id: string
  restaurant_id: string
  category_id: string | null
  name_hr: string
  name_en: string | null
  name_de: string | null
  name_it: string | null
  desc_hr: string | null
  desc_en: string | null
  desc_de: string | null
  desc_it: string | null
  wolt_desc: string | null
  glovo_desc: string | null
  price: number
  image_url: string | null
  allergens: string[]
  badge: BadgeType
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export interface QrScan {
  id: string
  restaurant_id: string
  scanned_at: string
  user_agent: string | null
  language: string | null
}

export interface AiGeneration {
  id: string
  user_id: string
  menu_item_id: string | null
  input_text: string
  output_json: AiOutput
  created_at: string
}

export interface AiOutput {
  name_hr: string
  name_en: string
  name_de: string
  name_it: string
  desc_hr: string
  desc_en: string
  desc_de: string
  desc_it: string
  wolt_desc: string
  glovo_desc: string
  instagram: string
  allergens: string[]
}

// ═══ Plan configuration ═══

export interface PlanConfig {
  name: string
  maxItems: number
  maxLangs: number
  langs: Lang[]
  aiGens: number
  printTemplates: number
  social: boolean
  whatsapp: boolean
  images: boolean
  badges: boolean
  delivery: boolean
}

// ═══ Client-side state ═══

export interface UserSession {
  id: string
  email: string
  name: string | null
  plan: Plan
  ai_used: number
  is_admin: boolean
}

export interface MenuItemForm {
  name_hr: string
  name_en: string
  name_de: string
  name_it: string
  desc_hr: string
  desc_en: string
  desc_de: string
  desc_it: string
  wolt_desc: string
  price: string
  category_id: string
  badge: string
  image_url: string
}
