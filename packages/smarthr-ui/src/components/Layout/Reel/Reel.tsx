import { type ElementType, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Scroller } from '../../Scroller'
import { SectioningFragment, isSectioningContent } from '../../SectioningContent'

import type { ExtendElementPropsWithRef, PositiveGap } from '../../../types'

type Props<T extends ElementType> = ExtendElementPropsWithRef<
  T,
  {
    gap?: PositiveGap
    padding?: PositiveGap
  },
  { as: T }
>

const classNameGenerator = tv({
  base: [
    'shr-flex',
    '[&_>_*]:shr-flex- [&_>_*]:shr-flex-shrink-0 [&_>_*]:shr-basis-auto',
    /*
      Chromeで空の要素にflex-gapがあると印刷時にレイアウトが崩れるので gap の値を0にする
      See https://bugs.chromium.org/p/chromium/issues/detail?id=1161709
    */
    'empty:shr-gap-0',
  ],
  variants: {
    gap: {
      0: 'shr-gap-0',
      0.25: 'shr-gap-0.25',
      0.5: 'shr-gap-0.5',
      0.75: 'shr-gap-0.75',
      1: 'shr-gap-1',
      1.25: 'shr-gap-1.25',
      1.5: 'shr-gap-1.5',
      2: 'shr-gap-2',
      2.5: 'shr-gap-2.5',
      3: 'shr-gap-3',
      3.5: 'shr-gap-3.5',
      4: 'shr-gap-4',
      8: 'shr-gap-8',
      X3S: 'shr-gap-0.25',
      XXS: 'shr-gap-0.5',
      XS: 'shr-gap-1',
      S: 'shr-gap-1.5',
      M: 'shr-gap-2',
      L: 'shr-gap-2.5',
      XL: 'shr-gap-3',
      XXL: 'shr-gap-3.5',
      X3L: 'shr-gap-4',
    } satisfies Record<NonNullable<Props<'div'>['gap']>, string>,
    padding: {
      0: 'shr-p-0',
      0.25: 'shr-p-0.25',
      0.5: 'shr-p-0.5',
      0.75: 'shr-p-0.75',
      1: 'shr-p-1',
      1.25: 'shr-p-1.25',
      1.5: 'shr-p-1.5',
      2: 'shr-p-2',
      2.5: 'shr-p-2.5',
      3: 'shr-p-3',
      3.5: 'shr-p-3.5',
      4: 'shr-p-4',
      8: 'shr-p-8',
      X3S: 'shr-p-0.25',
      XXS: 'shr-p-0.5',
      XS: 'shr-p-1',
      S: 'shr-p-1.5',
      M: 'shr-p-2',
      L: 'shr-p-2.5',
      XL: 'shr-p-3',
      XXL: 'shr-p-3.5',
      X3L: 'shr-p-4',
    } satisfies Record<NonNullable<Props<'div'>['padding']>, string>,
  },
})

export const Reel = <T extends ElementType = 'div'>({
  as,
  gap = 0.5,
  padding = 0,
  className,
  children,
  ...rest
}: Props<T>) => {
  const Component: ElementType = as || 'div'
  const actualClassName = useMemo(
    () => classNameGenerator({ gap, padding, className }),
    [className, gap, padding],
  )

  const body = (
    <Scroller
      {...rest}
      as={Component as ElementType}
      direction="horizontal"
      className={actualClassName}
    >
      {children}
    </Scroller>
  )

  // HINT: 見出しはchildrenとして渡されるため、このファイル内にHeadingが無くても問題ない
  // eslint-disable-next-line smarthr-ui/a11y-heading-in-sectioning-content
  return isSectioningContent(Component) ? <SectioningFragment>{body}</SectioningFragment> : body
}
