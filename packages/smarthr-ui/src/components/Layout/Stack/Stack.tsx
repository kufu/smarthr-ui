import { type ElementType, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { SectioningFragment, isSectioningContent } from '../../SectioningContent'

import type { ExtendElementPropsWithRef, PositiveGap } from '../../../types'

type AlignType = 'start' | 'flex-start' | 'end' | 'flex-end' | 'center' | 'baseline' | 'stretch'

type Props<T extends ElementType> = ExtendElementPropsWithRef<
  T,
  {
    inline?: boolean
    gap?: PositiveGap
    align?: AlignType
  },
  { as: T }
>

const classNameGenerator = tv({
  base: 'shr-flex-col shr-justify-start [&_>_*]:shr-my-0',
  variants: {
    inline: {
      true: 'shr-inline-flex',
      false: 'shr-flex',
    },
    gap: {
      0: 'shr-gap-y-0',
      0.25: 'shr-gap-y-0.25',
      0.5: 'shr-gap-y-0.5',
      0.75: 'shr-gap-y-0.75',
      1: 'shr-gap-y-1',
      1.25: 'shr-gap-y-1.25',
      1.5: 'shr-gap-y-1.5',
      2: 'shr-gap-y-2',
      2.5: 'shr-gap-y-2.5',
      3: 'shr-gap-y-3',
      3.5: 'shr-gap-y-3.5',
      4: 'shr-gap-y-4',
      8: 'shr-gap-y-8',
      X3S: 'shr-gap-y-0.25',
      XXS: 'shr-gap-y-0.5',
      XS: 'shr-gap-y-1',
      S: 'shr-gap-y-1.5',
      M: 'shr-gap-y-2',
      L: 'shr-gap-y-2.5',
      XL: 'shr-gap-y-3',
      XXL: 'shr-gap-y-3.5',
      X3L: 'shr-gap-y-4',
    } satisfies Record<PositiveGap, string>,
    align: {
      start: 'shr-items-start',
      'flex-start': 'shr-items-start',
      end: 'shr-items-end',
      'flex-end': 'shr-items-end',
      center: 'shr-items-center',
      baseline: 'shr-items-baseline',
      stretch: 'shr-items-stretch',
    } satisfies Record<AlignType, string>,
  },
})

export const Stack = <T extends ElementType = 'div'>({
  as,
  inline = false,
  gap = 1,
  align,
  className,
  children,
  ...rest
}: Props<T>) => {
  const Component: ElementType = as || 'div'
  const actualClassName = useMemo(
    () => classNameGenerator({ inline, align, gap, className }),
    [align, className, gap, inline],
  )

  const body = (
    <Component {...rest} className={actualClassName}>
      {children}
    </Component>
  )

  // HINT: 見出しはchildrenとして渡されるため、このファイル内にHeadingが無くても問題ない
  // eslint-disable-next-line smarthr-ui/a11y-heading-in-sectioning-content
  return isSectioningContent(Component) ? <SectioningFragment>{body}</SectioningFragment> : body
}
