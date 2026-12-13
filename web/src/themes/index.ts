import type { TripTheme } from '../design-system/theme'
import { fallbackJapanTheme } from './fallback-japan'
import { genericJapanTheme } from './generic-japan'
import { aiKyushuPublicTheme, DEFAULT_PUBLIC_THEME_ID } from './ai-kyushu-public'

export const themeCatalog: TripTheme[] = [aiKyushuPublicTheme, fallbackJapanTheme, genericJapanTheme]

export const themeById = (id: string): TripTheme => themeCatalog.find((item) => item.id === id) ?? aiKyushuPublicTheme

export const themeIds = themeCatalog.map((theme) => theme.id)
export { DEFAULT_PUBLIC_THEME_ID }
