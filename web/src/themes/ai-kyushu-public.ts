import type { TripTheme } from '../design-system/theme'

/** Shared public itinerary theme adapted from the owner's ai_kyushu app. */
export const aiKyushuPublicTheme: TripTheme = {
  id: 'ai-kyushu-public',
  displayName: 'AI Kyushu 公版',
  description: '深色導覽、靛紫重點色、清晰每日摘要與行程時間軸的手機優先旅遊網站公版。',
  brand: {
    destination: 'forest',
    palette: {
      primary: '#4f46e5',
      secondary: '#0f172a',
      accent: '#f97316',
    },
    seasonalMotif: 'professional-polish',
  },
  lightText: false,
  hero: {
    imageHint: 'trip-day-highlights',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 62%, #312e81 100%)',
    pattern: 'quiet-compass-rings',
  },
  mapAccent: '#4f46e5',
  routeAccent: '#f97316',
  tokens: {
    colorRoles: ['background', 'surface', 'elevated', 'text', 'muted', 'border', 'primary', 'accent', 'danger'],
    spacing: ['xs', 'sm', 'md', 'lg', 'xl'],
    motion: 'standard',
  },
}

export const DEFAULT_PUBLIC_THEME_ID = aiKyushuPublicTheme.id
