'use client'

import { Stack } from '../../../Layout'

import type { FC, ReactNode } from 'react'

type Props = {
  className: string
  children: ReactNode
}

export const WrapperNav: FC<Props> = ({ className, children }) => (
  <Stack as="nav" gap={1.5} className={className}>
    {children}
  </Stack>
)
