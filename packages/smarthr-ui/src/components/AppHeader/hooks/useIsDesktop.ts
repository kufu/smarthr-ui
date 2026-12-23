import { useExplicitMobile } from '../../../hooks/client/useEnvironment'

import { mediaQuery, useMediaQuery } from './useMediaQuery'

export const useIsDesktop = () => {
  const explicitMobile = useExplicitMobile()
  const matches = useMediaQuery(mediaQuery.desktop)

  return explicitMobile === undefined ? matches : !explicitMobile
}
