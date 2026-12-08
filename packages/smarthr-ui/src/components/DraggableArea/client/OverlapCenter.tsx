'use client'

import { type FC, useMemo, useRef } from 'react'
import { CSSTransition } from 'react-transition-group'
import { tv } from 'tailwind-variants'

import { Center } from '../../Layout'

import type { ExtendElementPropsWithoutRef } from '../../../types'

type Props = ExtendElementPropsWithoutRef<
  'div',
  {
    isOpen: boolean
  },
  { as: true }
>

const classNameGenerator = tv({
  base: [
    'shr-fixed shr-inset-0 shr-z-overlap-base',
    '[&.shr-draggable-area-transition-enter]:shr-opacity-0',
    '[&.shr-draggable-area-transition-enter-active]:shr-transition-opacity',
    '[&.shr-draggable-area-transition-enter-active]:shr-duration-300',
    '[&.shr-draggable-area-transition-enter-active]:shr-ease-in-out',
    // enter と enter-active は同時に付与されるので、enter-active を強める
    '[&&.shr-draggable-area-transition-enter-active]:shr-opacity-100',
    '[&.shr-draggable-area-transition-exit]:shr-opacity-100',
    '[&.shr-draggable-area-transition-exit-active]:shr-transition-opacity',
    '[&.shr-draggable-area-transition-exit-active]:shr-duration-300',
    '[&.shr-draggable-area-transition-exit-active]:shr-ease-in-out',
    // exit と exit-active は同時に付与されるので、exit-active を強める
    '[&&.shr-draggable-area-transition-exit-active]:shr-opacity-0',
  ],
})

export const OverlapCenter: FC<Props> = ({ isOpen, className, children, ...rest }) => {
  const actualClassName = useMemo(() => classNameGenerator({ className }), [className])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const childrenBuffer = useMemo(() => children, [isOpen])

  const nodeRef = useRef<HTMLDivElement>(null)

  return (
    <CSSTransition
      nodeRef={nodeRef}
      in={isOpen}
      timeout={300}
      unmountOnExit
      classNames="shr-draggable-area-transition"
    >
      <Center {...rest} ref={nodeRef} verticalCentering className={actualClassName}>
        {isOpen ? children : childrenBuffer}
      </Center>
    </CSSTransition>
  )
}
