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
// HINT: 遷移できない理由がある場合、理由を伝えるために、hrefが無くてもフォーカスできるようにする
// (hrefの無いa要素はフォーカスできないため。理由はDisabledReasonのTooltipが、この要素にaria-describedbyで紐づける)
const INACTIVE_WITH_REASON_ATTRIBUTES = { ...INACTIVE_ATTRIBUTES, tabIndex: 0 } as const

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
  // HINT: 無効なリンクとして扱うのは、href属性を出力しない場合に限る。
  // 空文字列はhref属性として出力され、有効なリンクになるため対象にしない
  const hasHrefAttribute = href !== undefined && href !== null
  const inactive = !hasHrefAttribute && Boolean(inactiveReason)
  // HINT: 遷移できない理由を指定している場合は、利用者が無効であることを明示しているため、elementAsの指定に関わらず属性を付ける。
  // 理由が無い場合、elementAsで指定したコンポーネントは遷移先をhref以外の属性で受け取ることがありうるため、a要素の場合に限る
  let inactiveAttributes:
    typeof INACTIVE_ATTRIBUTES | typeof INACTIVE_WITH_REASON_ATTRIBUTES | undefined

  if (inactive) {
    inactiveAttributes = INACTIVE_WITH_REASON_ATTRIBUTES
  } else if (!hasHrefAttribute && Component === 'a') {
    inactiveAttributes = INACTIVE_ATTRIBUTES
  }

  const button = (
    <Component
      {...inactiveAttributes}
      {...rest}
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
