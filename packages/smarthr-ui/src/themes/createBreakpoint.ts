import { merge } from '../libs/merge'

export type BreakpointProperty = {
  SP?: number
  TABLET?: number
}

export type CreatedBreakpointTheme = {
  SP: number
  TABLET: number
}

/** @public */
export const defaultBreakpoint: CreatedBreakpointTheme = { SP: 599, TABLET: 959 }

export const createBreakpoint = (userBreakpoint?: BreakpointProperty): CreatedBreakpointTheme => {
  if (!userBreakpoint) {
    return defaultBreakpoint
  }

  return merge(defaultBreakpoint, userBreakpoint)
}
