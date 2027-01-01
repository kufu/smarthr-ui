import { type ElementType, type ReactElement, useMemo } from 'react'

import { OpenInNewTabIcon } from '../Icon'

import { DisabledReason } from './DisabledReason'
import { AnchorButtonInner } from './client'
import { anchorClassNameGenerator } from './style'

import type { BaseProps } from './types'
import type { ExtendElementPropsWithRef } from '../../types'

type Props<T extends ElementType> = ExtendElementPropsWithRef<
  T,
  Omit<BaseProps, 'variant' | 'disabledReason'> & {
    /** next/linkなどのカスタムコンポーネントを指定します。指定がない場合はデフォルトで `a` タグが使用されます。 */
    elementAs?: T
    // tertiaryはAnchorButtonでは使用不可
    variant?: Exclude<BaseProps['variant'], 'tertiary'>
    inactiveReason?: BaseProps['disabledReason']
  }
>

// HINT: hrefの無いa要素はリンクとして扱われないため、無効なリンクであることを支援技術に伝える
const INACTIVE_ATTRIBUTES = { role: 'link', 'aria-disabled': true } as const

export const AnchorButton = <T extends ElementType = 'a'>({
  size = 'M',
  prefix,
  suffix,
  wide = false,
  variant = 'secondary',
  inactiveReason,
  target,
  rel,
  elementAs,
  className,
  children,
  href,
  ...rest
}: Props<T>): ReactElement => {
  const classNames = useMemo(() => {
    const { wrapper, inner } = anchorClassNameGenerator()

    return {
      wrapper: wrapper({ variant, size, wide, className }),
      inner: inner({ size }),
    }
  }, [variant, size, wide, className])

  // target="_blank" だが OpenInNewTabIcon を表示したくない場合 suffix に null を指定すれば表示しないようにしている
  const actualSuffix =
    target === '_blank' && !prefix && suffix === undefined ? <OpenInNewTabIcon /> : suffix

  const Component = elementAs || 'a'
  // HINT: 出力されるa要素がhref属性を持たない場合に限る。空文字列はhref属性として出力され、有効なリンクになるため対象にしない
  // elementAsを指定した場合、遷移先をhref以外の属性で受け取るコンポーネントがありうるため、a要素の場合に限る
  const hasHrefAttribute = href !== undefined && href !== null
  const inactiveAttributes =
    !hasHrefAttribute && Component === 'a' ? INACTIVE_ATTRIBUTES : undefined

  const inactive = !href && Boolean(inactiveReason)

  const button = (
    <Component
      {...inactiveAttributes}
      {...rest}
      // HINT: 遷移できない理由がある場合、理由を伝えるために、hrefが無くてもフォーカスできるようにする
      // (hrefの無いa要素はリンクとして扱われず、フォーカスもできないため、無効なリンクであることを明示する)
      {...(inactive ? { role: 'link', 'aria-disabled': true, tabIndex: 0 } : undefined)}
      href={href}
      target={target}
      rel={rel === undefined && target === '_blank' ? 'noopener noreferrer' : rel}
      className={classNames.wrapper}
    >
      {prefix}
      <AnchorButtonInner className={classNames.inner} prefix={prefix} suffix={actualSuffix}>
        {children}
      </AnchorButtonInner>
      {actualSuffix}
    </Component>
  )

  if (inactive) {
    return <DisabledReason disabledReason={inactiveReason} button={button} />
  }

  return button
}
