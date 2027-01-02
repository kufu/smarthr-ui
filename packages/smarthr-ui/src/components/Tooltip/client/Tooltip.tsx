'use client'

import {
  type BaseSyntheticEvent,
  type FC,
  type FocusEvent as ReactFocusEvent,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent as ReactTouchEvent,
  useId,
  useMemo,
  useState,
} from 'react'
import { tv } from 'tailwind-variants'

import { useLayoutEffectRef } from '../../../hooks/client/useLayoutEffectRef'
import { useLatest } from '../../../hooks/useLatest'

import { TooltipPortal } from './TooltipPortal'

import type { ExtendElementPropsWithoutRef } from '../../../types'

// HINT: smarthr-ui/Buttonはaria-disabledを使いdisabled属性を持たないため影響しないが、
// childrenにsmarthr-ui外のネイティブなdisabled属性付き要素が渡される場合もあるため除外する
const FOCUSABLE_SELECTOR =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

type Props = ExtendElementPropsWithoutRef<
  'span',
  {
    /** ツールチップ内に表示するメッセージ */
    message: ReactNode
    /** ツールチップの種類。`label` の場合は children の要素に `aria-labelledby` を付与しアクセシブルネームとして機能する。`description`（デフォルト）の場合は `aria-describedby` を付与し補足説明として機能する */
    type?: 'label' | 'description'
    /** ツールチップを表示する対象のタイプ。アイコンの場合は `icon` を指定する */
    triggerType?: 'icon' | 'text'
    /** `true` のとき、ツールチップを表示する対象が省略されている場合のみツールチップ表示を有効にする */
    ellipsisOnly?: boolean
    /** ツールチップを表示する対象の tabIndex 値 */
    tabIndex?: number
    /** `type` が `description` の場合に `aria-describedby` を付与する対象。children が focusable な場合は常に children に付与されるため無視される */
    ariaDescribedbyTarget?: 'wrapper' | 'inner'
  },
  { omit: 'aria-describedby' | 'aria-labelledby' | 'role' }
>

const classNameGenerator = tv({
  base: [
    'smarthr-ui-Tooltip',
    'shr-relative',
    'shr-inline-block shr-max-w-full shr-align-bottom',
    'focus-visible:shr-focus-indicator--outer',
  ],
  variants: {
    isIcon: {
      true: 'shr-leading-[0]',
    },
  },
})

export const Tooltip: FC<Props> = ({
  message,
  children,
  type = 'description',
  triggerType,
  ellipsisOnly,
  tabIndex,
  ariaDescribedbyTarget = 'wrapper',
  className,
  onPointerEnter,
  onPointerOver,
  onPointerLeave,
  onTouchStart,
  onTouchEnd,
  onFocus,
  onBlur,
  ...rest
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const messageId = useId()

  const [isFocusableChild, setIsFocusableChild] = useState(false)
  const [actualTabIndex, setActualTabIndex] = useState<number | undefined>(tabIndex ?? 0)

  const isLabel = type === 'label'
  const isIcon = triggerType === 'icon'

  const actualClassName = useMemo(
    () => classNameGenerator({ isIcon, className }),
    [isIcon, className],
  )

  const latest = useLatest({
    messageId,
    onPointerEnter,
    onPointerOver,
    onPointerLeave,
    onTouchStart,
    onTouchEnd,
    onFocus,
    onBlur,
    ellipsisOnly,
  })

  const functions = useMemo(() => {
    let node: HTMLElement | null = null
    // HINT: ポインタがトリガかツールチップの上にあるか
    // (ツールチップはportalで描画しているが、Reactのツリー上はトリガの子のため、ツールチップの上にいる間はpointerleaveが発生しない)
    let isPointerInside = false

    // HINT: children が別の portal(Dropdownのメニューなど)を描画している場合、そこへ移動しても
    // Reactのツリー上はトリガの子のためpointerleaveが発生しない。DOM上でトリガかこのツールチップの中にあるかで判定する
    const isInTriggerOrTooltip = (target: EventTarget) => {
      if (!(target instanceof Node)) {
        return false
      }

      if (node?.contains(target)) {
        return true
      }

      const tooltip = document.getElementById(latest.messageId)?.closest('[role="tooltip"]')

      return Boolean(tooltip?.contains(target))
    }

    const toShowAction = (e: BaseSyntheticEvent) => {
      // Tooltipのtriggerの他の要素(Dropwdown menu buttonで開いたmenu contentとか)に移動されたらtooltipを表示しない
      if (!node?.contains(e.target)) {
        return
      }

      if (latest.ellipsisOnly) {
        const outerWidth = parseInt(
          window.getComputedStyle(node.parentNode! as HTMLElement, null).width.match(/\d+/)![0],
          10,
        )

        if (outerWidth < 0 || outerWidth > node.clientWidth) {
          return
        }
      }

      setRect(node.getBoundingClientRect())
      setIsVisible(true)
    }
    const toCloseAction = () => {
      setRect(null)
      setIsVisible(false)
    }

    return {
      callbackRef: (n: HTMLElement | null) => {
        node = n
      },
      handleDelegatePointerEnter: (e: ReactPointerEvent<HTMLElement>) => {
        latest.onPointerEnter?.(e)
        isPointerInside = isInTriggerOrTooltip(e.target)
        toShowAction(e)
      },
      handleDelegatePointerOver: (e: ReactPointerEvent<HTMLElement>) => {
        latest.onPointerOver?.(e)
        isPointerInside = isInTriggerOrTooltip(e.target)
      },
      handleDelegateTouchStart: (e: ReactTouchEvent<HTMLElement>) => {
        latest.onTouchStart?.(e)
        toShowAction(e)
      },
      handleDelegateFocus: (e: ReactFocusEvent<HTMLElement>) => {
        latest.onFocus?.(e)
        toShowAction(e)
      },
      handleDelegatePointerLeave: (e: ReactPointerEvent<HTMLElement>) => {
        latest.onPointerLeave?.(e)
        isPointerInside = false
        toCloseAction()
      },
      handleDelegateTouchEnd: (e: ReactTouchEvent<HTMLElement>) => {
        latest.onTouchEnd?.(e)
        toCloseAction()
      },
      handleDelegateBlur: (e: ReactFocusEvent<HTMLElement>) => {
        latest.onBlur?.(e)

        // HINT: トリガをクリックしてフォーカスした後、ツールチップの中の文字を選択しようとすると、
        // ツールチップ内のクリックでトリガがblurする。ポインタがトリガかツールチップの上にある間は閉じず、
        // pointerleaveで閉じる。ただしトリガのクリックでDropdownのメニューなど外の要素へフォーカスが
        // 移った場合は、ポインタがトリガの上にあっても閉じる
        if (
          !isPointerInside ||
          (e.relatedTarget !== null && !isInTriggerOrTooltip(e.relatedTarget))
        ) {
          toCloseAction()
        }
      },
    }
  }, [latest])

  // HINT: childrenはReactの再レンダリングで同じDOM要素のまま属性だけ変わることも、
  // 別の要素に差し替わることもある。disabled理由表示のような静的なケースでは問題にならないが、
  // Tourのように後からfocusable(href/tabindex付与、別要素への差し替えなど)になるケースに備え、
  // MutationObserverでchildren配下の変化を監視し、都度focusable判定をやり直す
  const layoutEffectRef = useLayoutEffectRef(
    (node: HTMLElement | null) => {
      if (!node) {
        return
      }

      let previousFocusableElement: HTMLElement | undefined

      const applyFocusableState = () => {
        const childElement = node.firstElementChild as HTMLElement | undefined
        const focusable = Boolean(childElement?.matches(FOCUSABLE_SELECTOR))

        // 以前focusableとして属性を設定した要素が、対象外(非focusableになった、または
        // 別の要素に差し替わった)なら、残り続けるaria属性を取り除く
        if (
          previousFocusableElement &&
          previousFocusableElement !== (focusable ? childElement : undefined)
        ) {
          previousFocusableElement.removeAttribute(isLabel ? 'aria-labelledby' : 'aria-describedby')
        }

        setIsFocusableChild(focusable)
        setActualTabIndex(tabIndex !== undefined ? tabIndex : focusable ? undefined : 0)

        // focusableな要素に直接aria属性を設定
        if (focusable) {
          childElement?.setAttribute(isLabel ? 'aria-labelledby' : 'aria-describedby', messageId)
        }

        previousFocusableElement = focusable ? childElement : undefined
      }

      applyFocusableState()

      const observer = new MutationObserver(applyFocusableState)

      // HINT: attributeFilterはFOCUSABLE_SELECTORが参照する属性のみに絞る。
      // 絞らないと、applyFocusableState自身が設定するaria-labelledby/aria-describedbyの
      // 変更をobserverが検知し、コールバックを再度呼び出して無限ループになる
      observer.observe(node, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['href', 'tabindex', 'disabled'],
      })

      return () => observer.disconnect()
    },
    [tabIndex, isLabel, messageId],
  )

  let ariaDescribedby: string | undefined = undefined
  let innerAriaDescribedby: string | undefined = undefined

  // HINT: childrenがfocusableな場合はlayoutEffectRef内でchildren自体に直接設定するため対象外。
  // ariaDescribedbyTarget==='inner'の場合はinner側(innerAriaDescribedby)で担うため、
  // wrapper側(ariaDescribedby)の設定対象外にする
  if (!isLabel && !isFocusableChild) {
    if (ariaDescribedbyTarget === 'inner') {
      innerAriaDescribedby = messageId
    } else {
      ariaDescribedby = messageId
    }
  }

  return (
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions -- フォーカス可能な要素を含まない場合に、Tooltip自体にフォーカスできるようにしている
    <span // eslint-disable-line smarthr-ui/a11y-scroller-has-tabindex -- 理由は上の行と同じ(ESLintで実行するルールのため、コメントを分けている)
      {...rest}
      ref={functions.callbackRef}
      // HINT: presentation roleとaria-describedbyはARIA仕様上の衝突関係にあり、UAが
      // presentation roleを無視する規定になっている。この無視に依存せず、aria-describedbyを
      // 設定しない場合にのみpresentation roleを設定することで衝突自体を避ける
      role={ariaDescribedby ? undefined : 'presentation'}
      // eslint-disable-next-line smarthr-ui/a11y-scroller-has-tabindex -- フォーカス可能な要素を含まない場合に、Tooltip自体にフォーカスできるようtabIndexを切り替えている
      tabIndex={actualTabIndex}
      className={actualClassName}
      aria-describedby={ariaDescribedby}
      onPointerEnter={functions.handleDelegatePointerEnter}
      onPointerOver={functions.handleDelegatePointerOver}
      onTouchStart={functions.handleDelegateTouchStart}
      onFocus={functions.handleDelegateFocus}
      onPointerLeave={functions.handleDelegatePointerLeave}
      onTouchEnd={functions.handleDelegateTouchEnd}
      onBlur={functions.handleDelegateBlur}
    >
      <TooltipPortal
        messageId={messageId}
        isVisible={isVisible}
        parentRect={rect}
        isIcon={isIcon}
        message={message}
      />
      <span
        ref={layoutEffectRef}
        className="smarthr-ui-Tooltip-content shr-contents"
        aria-describedby={innerAriaDescribedby}
      >
        {children}
      </span>
    </span>
  )
}
