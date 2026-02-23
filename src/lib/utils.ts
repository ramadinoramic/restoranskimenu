import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { CATEGORY_TRANSLATIONS } from './constants'
import type { MenuItem, Lang } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Get name of menu item in specified language
export function getName(item: MenuItem, lang: Lang | 'all'): string {
  if (lang === 'all') return item.name_hr
  const key = `name_${lang}` as keyof MenuItem
  return (item[key] as string) || item.name_hr
}

// Get description of menu item in specified language
export function getDesc(item: MenuItem, lang: Lang | 'all'): string {
  if (lang === 'all') return item.desc_hr || ''
  const key = `desc_${lang}` as keyof MenuItem
  return (item[key] as string) || item.desc_hr || ''
}

// Get category label in specified language
export function getCategoryLabel(category: string, lang: Lang | 'all'): string {
  if (lang === 'all') return category
  const translations = CATEGORY_TRANSLATIONS[lang]
  return translations?.[category] || category
}

// Generate slug from text
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[čć]/g, 'c')
    .replace(/[šś]/g, 's')
    .replace(/[žź]/g, 'z')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Format price
export function formatPrice(price: number): string {
  return `€${price.toFixed(price % 1 === 0 ? 0 : 2)}`
}

// Generate unique ID (client-side)
export function generateId(): string {
  return crypto.randomUUID?.() || Math.random().toString(36).slice(2, 11)
}
