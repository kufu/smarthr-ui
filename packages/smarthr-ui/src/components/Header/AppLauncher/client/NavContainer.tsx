'use client'

import { useLocalize } from '../../../../intl'
import { Stack } from '../../../Layout'

import type { FC, ReactNode } from 'react'

type Props = {
  className: string
  children: ReactNode
}

export const NavContainer: FC<Props> = ({ className, children }) => {
  const { navigationLabel } = useLocalize({
    navigationLabel: {
      id: 'smarthr-ui/AppLauncher/navigationLabel',
      defaultText: 'アプリ一覧',
    },
  })

  return (
    <Stack as="nav" gap={1.5} className={className} aria-label={navigationLabel}>
      {children}
    </Stack>
  )
}
