import { merge } from '../libs/merge'

export type RadiusProperty = {
  s?: string
  m?: string
  l?: string
  full?: string
}

export type CreatedRadiusTheme = {
  s: string
  m: string
  l: string
  full: string
}

/** @public */
export const defaultRadius: CreatedRadiusTheme = {
  s: '4px',
  m: '6px',
  l: '8px',
  full: '10000px',
}

export const createRadius = (userRadius?: RadiusProperty): CreatedRadiusTheme => {
  if (!userRadius) {
    return defaultRadius
  }

  return merge(defaultRadius, userRadius)
}
