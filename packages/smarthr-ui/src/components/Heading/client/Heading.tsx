'use client'

import { type ComponentPropsWithRef, memo, useContext, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { LevelContext } from '../../SectioningContent'
import { STYLE_TYPE_MAP, Text } from '../../Text'
import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import type { ExtendElementPropsWithRef } from '../../../types'

type TextProps = ComponentPropsWithRef<typeof Text>
type HeadingTagTypes = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

type StylingProps =
  | {
      /** テキストのスタイル */
      type?: Extract<TextProps['styleType'], 'sectionTitle'>

      /**
       * テキストのサイズ
       *
       * `sectionTitle`の場合、`XXL`か`XL`か`L`を指定してください
       *
       * @default 'L'
       */
      size?: Extract<TextProps['size'], 'XXL' | 'XL' | 'L'>
    }
  | {
      /** テキストのスタイル
       *
       * screenTitleを使用する場合、PageHeadingコンポーネントを使用してください
       * */
      type: Exclude<TextProps['styleType'], 'screenTitle' | 'sectionTitle'>
      size?: never
    }

type StyleTypeMapProps = typeof STYLE_TYPE_MAP
type Props = ExtendElementPropsWithRef<
  'h2',
  StylingProps & {
    /**
     * 可能な限り利用せず、SectioningContent(Article, Aside, Nav, Section)を使ってHeadingと関連する範囲を明確に指定する方法を検討してください
     */
    unrecommendedTag?: HeadingTagTypes
    /** 視覚的に非表示にするフラグ */
    visuallyHidden?: boolean
    /** テキスト左に設置するアイコン */
    icon?: TextProps['icon']
  },
  {
    omit: Exclude<keyof StyleTypeMapProps[keyof StyleTypeMapProps], 'size'> | 'role' | 'aria-level'
  }
>

const classNameGenerator = tv({
  base: 'smarthr-ui-Heading',
  variants: {
    visuallyHidden: {
      false: 'shr-m-[unset]',
    },
  },
  defaultVariants: {
    visuallyHidden: false,
  },
})

export const Heading = memo(
  ({
    unrecommendedTag,
    type = 'sectionTitle',
    size,
    className,
    visuallyHidden,
    icon,
    ref,
    ...rest
  }: Props) => {
    const contextLevel = useContext(LevelContext)
    // HINT: h1はPageHeadingで設定する前提のため、SectioningContentに囲まれていない
    // (LevelContextがデフォルト値の1のままの)場合でも、自動計算では必ずh2以下になるようにする
    const level = Math.max(contextLevel, 2)

    let role = undefined
    let ariaLevel = undefined

    if (!unrecommendedTag && level > 6) {
      role = 'heading'
      ariaLevel = level
    }

    const actualClassName = useMemo(
      () => classNameGenerator({ visuallyHidden, className }),
      [className, visuallyHidden],
    )
    const typography = STYLE_TYPE_MAP[type as keyof StyleTypeMapProps]

    // HINT: unrecommendedTag未指定かつlevel>6の場合はspan要素になるが、
    // refの型はHTMLHeadingElementのままにしている（呼び出し側は基本的にh1〜h6を期待するため）
    const commonProps = {
      as: unrecommendedTag || ((level <= 6 ? `h${level}` : 'span') as HeadingTagTypes | 'span'),
      role,
      'aria-level': ariaLevel,
      className: actualClassName,
      size: type === 'sectionTitle' && size ? size : typography.size,
      ref,
    }

    if (visuallyHidden) {
      return <VisuallyHiddenText {...rest} {...typography} {...commonProps} />
    }

    return <Text {...rest} {...typography} {...commonProps} icon={icon} />
  },
)
