import { type ElementType, type MouseEvent, type ReactNode, memo, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { OpenInNewTabIcon } from '../Icon'

import type { ExtendElementPropsWithRef } from '../../types'

type Props<T extends ElementType> = ExtendElementPropsWithRef<
  T,
  {
    /** テキストのサイズ */
    size?: 'XS' | 'S' | 'M'
    /** リンクをクリックした時に発火するコールバック関数 */
    onClick?: (e: MouseEvent) => void
    /** テキストの前に表示するアイコン */
    prefix?: ReactNode
    /** テキストの後ろに表示するアイコン */
    suffix?: ReactNode
    /** TextLinkを利用しつつnext/linkなどと併用する場合に指定する */
    elementAs?: T
  },
  { omit: 'color' }
>

const classNameGenerator = tv({
  slots: {
    anchor: [
      'shr-text-link shr-no-underline shr-shadow-underline',
      'forced-colors:shr-underline',
      'focus-visible:shr-focus-indicator--outer',
      '[&:not([href])]:shr-text-disabled',
      '[&:not([href])]:shr-shadow-none',
      '[&:not([href])]:shr-cursor-not-allowed',
      '[&:not([href])]:forced-colors:shr-no-underline',
      // 固定colorを持つprefix/suffixアイコンでも無効化色へ揃える
      // (react-iconsのcolor propはインラインstyleになるため!importantが必要)
      '[&:not([href])_.smarthr-ui-Icon]:!shr-text-color-inherit',
      '[&:not([href])_.smarthr-ui-Icon]:shr-fill-current',
      '[.smarthr-ui-Th_&]:shr-text-link-darken',
      '[&_.smarthr-ui-Icon-withAlt]:shr-inline-flex',
    ],
    prefixWrapper: 'shr-me-0.25 shr-align-middle',
    suffixWrapper: 'shr-ms-0.25 shr-align-middle',
  },
  variants: {
    size: {
      XS: {
        anchor: 'shr-text-xs',
      },
      S: {
        anchor: 'shr-text-sm',
      },
      M: {
        anchor: 'shr-text-base',
      },
    } satisfies Record<NonNullable<Props<ElementType>['size']>, { anchor: string }>,
  },
})
// HINT: hrefの無いa要素はリンクとして扱われないため、無効なリンクであることを支援技術に伝える
const INACTIVE_ATTRIBUTES = { role: 'link', 'aria-disabled': true } as const

const ActualTextLink = <T extends ElementType = 'a'>({
  elementAs,
  href,
  target,
  rel,
  onClick,
  children,
  prefix,
  suffix,
  className,
  size,
  ...rest
}: Props<T>) => {
  const Anchor = elementAs || 'a'
  // target="_blank" だが OpenInNewTabIcon を表示したくない場合 suffix に null を指定すれば表示しないようにしている
  const actualSuffix =
    target === '_blank' && !prefix && suffix === undefined ? <OpenInNewTabIcon /> : suffix
  const classNames = useMemo(() => {
    const { anchor, prefixWrapper, suffixWrapper } = classNameGenerator()
    return {
      anchor: anchor({ size, className }),
      prefixWrapper: prefixWrapper(),
      suffixWrapper: suffixWrapper(),
    }
  }, [size, className])

  // HINT: a要素がhref属性を持たない === button[disabled]のように無効化されていることを表す
  // hrefが指定されている場合は、空文字列であってもそのまま出力する(空文字列は現在のURLを指す有効なリンク)
  // hrefが未指定で、かつonClickが設定されている場合は、hrefを擬似的に設定することでdisabledではない状態にする
  const hasHref = href !== undefined && href !== null
  const actualHref = hasHref ? href : onClick ? '' : undefined
  // HINT: elementAsを指定した場合、遷移先をhref以外の属性で受け取るコンポーネントがありうるため、a要素の場合に限る
  const inactiveAttributes =
    actualHref === undefined && Anchor === 'a' ? INACTIVE_ATTRIBUTES : undefined

  return (
    <Anchor
      {...inactiveAttributes}
      {...rest}
      href={actualHref}
      target={target}
      rel={rel === undefined && target === '_blank' ? 'noopener noreferrer' : rel}
      className={classNames.anchor}
      // HINT: このコンポーネントは `use client` をつけなくても動作する状態にしたい
      //  - TextLinkにonClickが設定されるパターンは少ない
      //  - elementAsが設定されるパターンはさらに少ないため基本的にa要素になっている
      //  - useLatestを利用すると内部でuseRefを利用しているためclient componentが強制される
      // 以上からmemo化せずに直接設定しています。
      // 今後の修正でclient componentになった場合はmemo化を検討する
      onClick={
        onClick
          ? (e: MouseEvent) => {
              // HINT: hrefを擬似的に設定した場合のみ、遷移を抑止する。hrefが指定されている場合は、利用者の指定どおりに遷移させる
              if (!hasHref) {
                e.preventDefault()
              }
              onClick(e)
            }
          : undefined
      }
    >
      {prefix && <span className={classNames.prefixWrapper}>{prefix}</span>}
      {children}
      {actualSuffix && <span className={classNames.suffixWrapper}>{actualSuffix}</span>}
    </Anchor>
  )
}

export const TextLink = memo(ActualTextLink) as typeof ActualTextLink
