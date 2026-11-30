'use client'

import { useLocalize } from '../../../../intl'
import { Stack } from '../../../Layout'

import type { FC, ReactNode } from 'react'

type Props = {
  className: string
  children: ReactNode
}

export const NavContainer: FC<Props> = ({ className, children }) => {
  const { navAriaLabel } = useLocalize({
    navAriaLabel: {
      id: 'smarthr-ui/AppLauncher/navAriaLabel',
      defaultText: 'アプリ一覧',
    },
  })

  return (
    // eslint-disable-next-line smarthr/a11y-heading-in-sectioning-content -- aria-labelを設定しているが、Stackへのas="nav"指定はこのルールのnav向け救済(aria-label/aria-labelledbyがあれば許容)の対象外のため無効化が必要
    <Stack as="nav" gap={1.5} className={className} aria-label={navAriaLabel}>
      {children}
    </Stack>
  )
}
