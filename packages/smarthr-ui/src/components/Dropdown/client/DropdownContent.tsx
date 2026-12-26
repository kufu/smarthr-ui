'use client'

import { type FC, type KeyboardEventHandler, useContext, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Portal } from '../../Portal'
import { DropdownCloser } from '../DropdownCloser'

import { DropdownContext } from './Dropdown'
import { DROPDOWN_CONTENT_CLASS_NAME, DUMMY_FOCUS_CONTENT_CLASSNAME } from './constants'

import type { ExtendElementPropsWithRef } from '../../../types'

const classNameGenerator = tv({
  base: [
    DROPDOWN_CONTENT_CLASS_NAME,
    // eslint-disable-next-line smarthr-ui/a11y-scroller-has-tabindex -- Dropdown.tsxが独自のTabキー制御(tabbable(node)のnodeはこの要素自身)を持っており、外枠にtabIndexを追加すると干渉するリスクがある。中の各項目(ボタン等)へのTab移動でスクロールは実用上成立する
    'shr-absolute shr-z-overlap-base shr-overflow-y-auto shr-break-words shr-rounded-m shr-bg-white shr-shadow-layer-3',
    'forced-colors:shr-outline forced-colors:shr-outline-1',
    'shr-invisible data-[dropdown-mounted]:shr-visible',
  ],
})

type Props = ExtendElementPropsWithRef<
  'div',
  {
    /**
     * `true` のとき、ドロップダウン内のコンテンツをクリックしてもドロップダウンが閉じなくなる。。
     *  この場合は、 `DropdownCloser` を用いてドロップダウンを閉じることができる。
     */
    controllable?: boolean
  },
  {
    // HINT: onClickはroot divのクリックをドロップダウンを閉じる処理にdelegateしているため受け付けない。
    // クリックハンドラが必要な場合はchildren側に要素をラップして設定する
    omit: 'onClick' | 'data-dropdown-mounted'
  }
>

export const DropdownContent: FC<Props> = ({
  children,
  className,
  controllable = false,
  onKeyDown,
  ...rest
}) => {
  const {
    active,
    contentId,
    contentStyles,
    contentCallbackRef,
    handleDelegateClickContent,
    handleDelegateKeyDownContent,
  } = useContext(DropdownContext)

  const actualClassName = useMemo(() => classNameGenerator({ className }), [className])
  const handleDelegateKeyDown: KeyboardEventHandler<HTMLDivElement> = (e) => {
    onKeyDown?.(e)
    handleDelegateKeyDownContent(e)
  }

  return (
    // HINT: DropdownのTriggerにはaria-controlsが設定されている
    // aria-controlsに紐づく要素は常に存在する必要があるためactive trueの場合のdivと分離している
    <Portal id={contentId}>
      {active && (
        <div
          {...rest}
          ref={contentCallbackRef}
          role="presentation"
          className={actualClassName}
          style={contentStyles.wrapper}
          onClick={handleDelegateClickContent}
          onKeyDown={handleDelegateKeyDown}
        >
          {/* eslint-disable-next-line smarthr-ui/a11y-scroller-has-tabindex -- dummy element for focus management. */}
          <div tabIndex={-1} className={DUMMY_FOCUS_CONTENT_CLASSNAME} />
          {controllable ? (
            <div style={contentStyles.body}>{children}</div>
          ) : (
            <DropdownCloser className="shr-flex shr-flex-col" style={contentStyles.body}>
              {children}
            </DropdownCloser>
          )}
        </div>
      )}
    </Portal>
  )
}
