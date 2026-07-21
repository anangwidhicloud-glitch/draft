import { defaultContent } from '../data/defaultContent'
import type { ContentData } from '../types'

const STORAGE_KEY = 'siprima-solusi-content-v1'
const AUTH_KEY = 'siprima-admin-auth'

export function loadContent(): ContentData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return structuredClone(defaultContent)

    const saved = JSON.parse(raw) as ContentData
    const content = { ...structuredClone(defaultContent), ...saved } as ContentData

    // Migrasi otomatis dari nomor contoh versi awal ke nomor resmi SIPRIMA SOLUSI.
    if (!content.general.whatsappNumber || content.general.whatsappNumber.replace(/\D/g, '') === '6281234567890') {
      content.general.whatsappNumber = '085640100044'
    }
    if (!content.contact.phone || content.contact.phone.replace(/\D/g, '') === '6281234567890') {
      content.contact.phone = '+62 856-4010-0044'
    }

    return content
  } catch {
    return structuredClone(defaultContent)
  }
}

export function saveContent(content: ContentData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
  window.dispatchEvent(new Event('siprima-content-updated'))
}

export function resetContent(): ContentData {
  const value = structuredClone(defaultContent)
  saveContent(value)
  return value
}

export function exportContent(content: ContentData): void {
  const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `siprima-content-${new Date().toISOString().slice(0, 10)}.json`
  anchor.click()
  URL.revokeObjectURL(url)
}

export async function importContent(file: File): Promise<ContentData> {
  const text = await file.text()
  const parsed = JSON.parse(text) as ContentData
  if (!parsed.general || !parsed.hero || !parsed.services || !parsed.contact) {
    throw new Error('Struktur file JSON tidak valid.')
  }
  saveContent(parsed)
  return parsed
}

export function isAdminAuthenticated(): boolean {
  return sessionStorage.getItem(AUTH_KEY) === 'true'
}

export function authenticateAdmin(password: string): boolean {
  const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123'
  const valid = password === configuredPassword
  if (valid) sessionStorage.setItem(AUTH_KEY, 'true')
  return valid
}

export function logoutAdmin(): void {
  sessionStorage.removeItem(AUTH_KEY)
}
