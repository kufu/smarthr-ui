export type MediaQueryProperty = {
  SCREEN_SMALL?: string
  COLOR_MODE_FORCED?: string
  COLOR_SCHEME_LIGHT?: string
  COLOR_SCHEME_DARK?: string
  MOTION_REDUCED?: string
}

export type CreatedMediaQueryTheme = {
  SCREEN_SMALL: string
  COLOR_MODE_FORCED: string
  COLOR_SCHEME_LIGHT: string
  COLOR_SCHEME_DARK: string
  MOTION_REDUCED: string
}

export const defaultMediaQuery: CreatedMediaQueryTheme = {
  // HINT: range構文（width <= 751px）は iOS Safari 16.3 以前で解釈されないため、max-width で記述する
  SCREEN_SMALL: '(max-width: 751px)',
  COLOR_MODE_FORCED: '(forced-colors: active)',
  COLOR_SCHEME_LIGHT: '(prefers-color-scheme: light)',
  COLOR_SCHEME_DARK: '(prefers-color-scheme: dark)',
  MOTION_REDUCED: '(prefers-reduced-motion: reduce)',
}

export const createMediaQuery = (userMediaQuery: MediaQueryProperty = {}) => ({
  ...defaultMediaQuery,
  ...userMediaQuery,
})
