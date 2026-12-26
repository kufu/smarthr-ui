import { type ElementType, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { backgroundColor, paddingBlock, paddingInline } from '../../tailwind'
import { useSectionWrapper } from '../SectioningContent'

import type { ExtendElementPropsWithRef, Gap } from '../../types'

type Overflow = 'visible' | 'hidden' | 'clip' | 'scroll' | 'auto'
type BgColor = 'WHITE' | 'OVER_BACKGROUND'

type Props<T extends ElementType> = ExtendElementPropsWithRef<
  T,
  {
    /** 角丸の大きさ */
    radius?: 's' | 'm'
    /** 影のレイヤー */
    layer?: 0 | 1 | 2 | 3 | 4
    /** 境界とコンテンツの間の余白 */
    padding?: Gap | { block?: Gap; inline?: Gap }
    /** コンテンツが要素内に収まらない場合の処理方法 */
    overflow?: Overflow | { x: Overflow; y: Overflow }
    /** 背景色 */
    bgColor?: BgColor
  },
  { as: T }
>

export const panelClassNameGenerator = tv({
  // TODO: smarthr-ui-Base はBaseコンポーネントのaliasが削除されてから消す
  base: 'smarthr-ui-Panel smarthr-ui-Base forced-colors:shr-border-shorthand contrast-more:shr-border-high-contrast',
  variants: {
    paddingBlock,
    paddingInline,
    bgColor: {
      WHITE: backgroundColor.WHITE,
      OVER_BACKGROUND: backgroundColor.OVER_BACKGROUND,
    } satisfies Record<BgColor, string>,
    radius: {
      s: 'shr-rounded-m',
      m: 'shr-rounded-l',
    } satisfies Record<NonNullable<Props<'div'>['radius']>, string>,
    /* eslint-disable smarthr-ui/a11y-scroller-has-tabindex -- overflowはPanel利用側が指定するpropsのため、tabIndexの設定もスクロール可能にする利用側の責務とする */
    overflowBlock: {
      visible: 'shr-overflow-y-visible',
      hidden: 'shr-overflow-y-hidden',
      clip: 'shr-overflow-y-clip',
      scroll: 'shr-overflow-y-scroll',
      auto: 'shr-overflow-y-auto',
    } satisfies Record<Overflow, string>,
    overflowInline: {
      visible: 'shr-overflow-x-visible',
      hidden: 'shr-overflow-x-hidden',
      clip: 'shr-overflow-x-clip',
      scroll: 'shr-overflow-x-scroll',
      auto: 'shr-overflow-x-auto',
    } satisfies Record<Overflow, string>,
    /* eslint-enable smarthr-ui/a11y-scroller-has-tabindex */
    layer: {
      0: 'shr-shadow-layer-0',
      1: 'shr-shadow-layer-1',
      2: 'shr-shadow-layer-2',
      3: 'shr-shadow-layer-3',
      4: 'shr-shadow-layer-4',
    } satisfies Record<NonNullable<Props<'div'>['layer']>, string>,
  },
})

export const Panel = <T extends ElementType = 'div'>({
  padding,
  radius,
  overflow,
  layer,
  bgColor,
  as,
  className,
  children,
  ...rest
}: Props<T>) => {
  const Component: ElementType = as || 'div'
  const actualClassName = useMemo(() => {
    const actualPadding = padding instanceof Object ? padding : { block: padding, inline: padding }
    const actualOverflow = overflow instanceof Object ? overflow : { x: overflow, y: overflow }

    return panelClassNameGenerator({
      paddingBlock: actualPadding.block,
      paddingInline: actualPadding.inline,
      radius: radius ?? 'm',
      overflowBlock: actualOverflow.y,
      overflowInline: actualOverflow.x,
      layer: layer ?? 1,
      bgColor: bgColor ?? 'WHITE',
      className,
    })
  }, [layer, overflow, padding, radius, bgColor, className])

  const Wrapper = useSectionWrapper(Component)
  const body = (
    <Component {...rest} className={actualClassName}>
      {children}
    </Component>
  )

  if (Wrapper) {
    return <Wrapper>{body}</Wrapper>
  }

  return body
}

/** @deprecated Base は非推奨です。Panel を使ってください。 */
/** @alias */
export const Base = Panel
