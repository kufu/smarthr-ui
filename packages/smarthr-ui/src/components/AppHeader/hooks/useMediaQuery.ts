import { useMemo, useSyncExternalStore } from 'react'

import { defaultMediaQuery } from '../../../themes'

export const mediaQuery = {
  // HINT: CSS側の出し分け（narrow variant）と境界を揃えるため、同じトークンの否定で判定する
  desktop: `not all and ${defaultMediaQuery.SCREEN_SMALL}`,
} as const

const NOOP = () => undefined
const RETURN_FALSE = () => false

export const useMediaQuery = (query: string) => {
  const mediaQueryList = useMemo(
    () => (typeof window === 'undefined' ? null : matchMedia(query)),
    [query],
  )

  const syncArgs = useMemo(
    () => ({
      subscribe: (callback: () => void) => {
        if (!mediaQueryList) {
          return NOOP
        }

        mediaQueryList.addEventListener('change', callback)

        return () => {
          mediaQueryList.removeEventListener('change', callback)
        }
      },
      getSnapshot: () => mediaQueryList?.matches ?? false,
    }),
    [mediaQueryList],
  )

  return useSyncExternalStore(syncArgs.subscribe, syncArgs.getSnapshot, RETURN_FALSE)
}
