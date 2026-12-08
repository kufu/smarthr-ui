'use client'

import { type FC, type PropsWithChildren, useMemo, useRef } from 'react'
import { CSSTransition } from 'react-transition-group'
import { tv } from 'tailwind-variants'

import { Section } from '../../SectioningContent'

type Props = PropsWithChildren<{
  isOpen: boolean
}>

const classNameGenerator = tv({
  base: [
    'shr-fixed shr-z-overlap-base',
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

const CLASS_NAME = classNameGenerator()

export const Overlap: FC<Props> = ({ isOpen, children }) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const childrenBuffer = useMemo(() => children, [isOpen])

  const nodeRef = useRef<HTMLElement>(null)

  return (
    <CSSTransition
      nodeRef={nodeRef}
      in={isOpen}
      timeout={300}
      unmountOnExit
      classNames="shr-draggable-area-transition"
    >
      {/* eslint-disable-next-line smarthr/a11y-heading-in-sectioning-content -- Headingはchildren(DraggableArea本体)に含まれる */}
      <Section ref={nodeRef} className={CLASS_NAME}>
        {isOpen ? children : childrenBuffer}
      </Section>
    </CSSTransition>
  )
}
