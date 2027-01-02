import { type ElementType, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { SectioningFragment, isSectioningContent } from '../../SectioningContent'

import type { ExtendElementPropsWithRef, PositiveGap, SeparatePositiveGap } from '../../../types'

type AlignType = 'start' | 'flex-start' | 'end' | 'flex-end' | 'center' | 'baseline' | 'stretch'
type JustifyType =
  | 'normal'
  | 'start'
  | 'flex-start'
  | 'end'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
  | 'stretch'

type Props<T extends ElementType> = ExtendElementPropsWithRef<
  T,
  {
    as?: T
    gap?: PositiveGap | SeparatePositiveGap
    inline?: boolean
    align?: AlignType
    justify?: JustifyType
    /**
     * 先頭(`start`)または末尾(`end`)の要素を伸ばし、残りの幅を埋める。
     * 対象の要素には `min-width: 50%` が設定される
     */
    grow?: 'start' | 'end'
  }
>

export const clusterClassNameGenerator = tv({
  base: [
    'shr-flex-wrap [&:empty]:shr-gap-0',
    '[&[data-grow="start"]_>_:first-child]:shr-min-w-[50%] [&[data-grow="start"]_>_:first-child]:shr-grow-[999] [&[data-grow="start"]_>_:first-child]:shr-basis-0',
    '[&[data-grow="end"]_>_:last-child]:shr-min-w-[50%] [&[data-grow="end"]_>_:last-child]:shr-grow-[999] [&[data-grow="end"]_>_:last-child]:shr-basis-0',
  ],
  variants: {
    inline: {
      true: 'shr-inline-flex',
      false: 'shr-flex',
    },
    rowGap: {
      // 動的生成も考えたが、tailwindcss が検知できないためベタ書きしている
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
    columnGap: {
      0: 'shr-gap-x-0',
      0.25: 'shr-gap-x-0.25',
      0.5: 'shr-gap-x-0.5',
      0.75: 'shr-gap-x-0.75',
      1: 'shr-gap-x-1',
      1.25: 'shr-gap-x-1.25',
      1.5: 'shr-gap-x-1.5',
      2: 'shr-gap-x-2',
      2.5: 'shr-gap-x-2.5',
      3: 'shr-gap-x-3',
      3.5: 'shr-gap-x-3.5',
      4: 'shr-gap-x-4',
      8: 'shr-gap-x-8',
      X3S: 'shr-gap-x-0.25',
      XXS: 'shr-gap-x-0.5',
      XS: 'shr-gap-x-1',
      S: 'shr-gap-x-1.5',
      M: 'shr-gap-x-2',
      L: 'shr-gap-x-2.5',
      XL: 'shr-gap-x-3',
      XXL: 'shr-gap-x-3.5',
      X3L: 'shr-gap-x-4',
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
    justify: {
      normal: 'shr-justify-normal',
      start: 'shr-justify-start',
      'flex-start': 'shr-justify-start',
      end: 'shr-justify-end',
      'flex-end': 'shr-justify-end',
      center: 'shr-justify-center',
      'space-between': 'shr-justify-between',
      'space-around': 'shr-justify-around',
      'space-evenly': 'shr-justify-evenly',
      stretch: 'shr-justify-stretch',
    } satisfies Record<JustifyType, string>,
  },
})

export const Cluster = <T extends ElementType = 'div'>({
  as,
  gap = 0.5,
  inline = false,
  align,
  justify,
  grow,
  className,
  children,
  ...rest
}: Props<T>) => {
  const actualClassName = useMemo(() => {
    const gaps =
      gap instanceof Object
        ? gap
        : {
            row: gap,
            column: gap,
          }

    return clusterClassNameGenerator({
      inline,
      rowGap: gaps.row,
      columnGap: gaps.column,
      align,
      justify,
      className,
    })
  }, [gap, inline, align, justify, className])

  const Component = as || 'div'
  const body = (
    <Component {...rest} className={actualClassName} data-grow={grow}>
      {children}
    </Component>
  )

  // HINT: 見出しはchildrenとして渡されるため、このファイル内にHeadingが無くても問題ない
  // eslint-disable-next-line smarthr-ui/a11y-heading-in-sectioning-content
  return isSectioningContent(Component) ? <SectioningFragment>{body}</SectioningFragment> : body
}
