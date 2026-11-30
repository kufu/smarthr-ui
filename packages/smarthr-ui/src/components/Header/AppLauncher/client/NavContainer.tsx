'use client'

import { Stack } from '../../../Layout'

import type { FC, ReactNode } from 'react'

type Props = {
  className: string
  children: ReactNode
}

export const NavContainer: FC<Props> = ({ className, children }) => (
  // eslint-disable-next-line smarthr/a11y-heading-in-sectioning-content -- TODO: navにa11y nameを設定
  <Stack as="nav" gap={1.5} className={className}>
    {children}
  </Stack>
)
