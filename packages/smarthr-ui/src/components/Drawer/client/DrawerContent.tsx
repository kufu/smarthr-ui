'use client'

import {
  type CSSProperties,
  type FC,
  type MouseEvent,
  type RefObject,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react'
import { tv } from 'tailwind-variants'

import { useBodyScrollLock } from '../../../hooks/client/useBodyScrollLock'
import { useEscapeCallbackRef } from '../../../hooks/client/useEscapeCallbackRef'
import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'
import { FocusTrap } from '../../FocusTrap'
import { drawerSize } from '../drawerSize'

import { DrawerContext } from './DrawerContext'

import type { ExtendElementPropsWithRef } from '../../../types'
import type { DrawerSize } from '../drawerSize'
import type { DrawerModality, DrawerPosition } from '../types'

type Props = ExtendElementPropsWithRef<
  'div',
  {
    /** スライドする方向。既定は 'right' */
    position?: DrawerPosition
    /** right/left の幅。bottom では無視される */
    size?: DrawerSize
    /**
     * モーダル/非モーダルの切り替え。既定は 'modal'。
     * 'modeless' ではオーバーレイ無し・背後操作可（スクロールロック無し・Tab の循環無し・aria-modal 無し）。
     * 開いたときのドロワーへのフォーカス移動は modal と同じく行う。閉じたときのトリガへの復帰は、
     * フォーカスがドロワーの中にあるときだけ行う（背後へ移していたら、そのままにする）。
     */
    modality?: DrawerModality
    /** 開いているかどうか */
    isOpen: boolean
    /** DrawerHeader の閉じるボタンと DrawerCloser の押下時 */
    onClickClose?: (e?: MouseEvent<HTMLButtonElement>) => void
    /** オーバーレイクリック時 */
    onClickOverlay?: () => void
    /** Escape 押下時 */
    onPressEscape?: (e: KeyboardEvent) => void
    /** aria-label。DrawerHeader を置かないときは、ariaLabel か ariaLabelledby のどちらかを指定すること */
    ariaLabel?: string
    /** aria-labelledby。ariaLabel や DrawerHeader の見出しより優先する */
    ariaLabelledby?: string
    /**
     * 開いたときに最初にフォーカスする要素。未指定ならドロワー先頭にフォーカスする。
     * スクロール領域の見えていない位置にある要素を指定しても、その位置まではスクロールしない
     */
    firstFocusTarget?: RefObject<HTMLElement>
    /** Portal 先が指定されているか（modeless の absolute/fixed 切替に使う） */
    hasPortalParent?: boolean
    /**
     * DrawerForm から閉じるときの処理。未指定なら onClickClose を使う。
     * onClickClose で兼ねないのは、Remote 版では onClickClose が利用者の確認を挟む入口のため
     */
    handleClose?: () => void
  },
  { omit: 'style' | 'aria-label' | 'aria-labelledby' }
>

// Tailwind の子孫セレクタ方式が効かなかったため、transform/opacity は JS 側で当てる
const EASING = 'cubic-bezier(0.32, 0.72, 0, 1)'
const DRAWER_TRANSITION_DURATION = 400
const TRANSITION_TRANSFORM = `transform ${DRAWER_TRANSITION_DURATION}ms ${EASING}`
const TRANSITION_OPACITY = `opacity ${DRAWER_TRANSITION_DURATION}ms ${EASING}`

const classNameGenerator = tv({
  slots: {
    layout: ['smarthr-ui-Drawer-layout', 'shr-inset-0 shr-z-overlap-base'],
    overlay: ['smarthr-ui-Drawer-overlay', 'shr-absolute shr-inset-0 shr-bg-scrim'],
    inner: [
      'smarthr-ui-Drawer',
      // box-sizing を利用側に任せる案は、border-box のリセット CSS があると safe area の padding を引いた高さと幅が足りなくなるため採らない
      'shr-box-content',
      'shr-group/drawer shr-pointer-events-auto shr-flex shr-flex-col shr-bg-white shr-shadow-layer-3',
      'contrast-more:shr-border-high-contrast',
    ],
    // FocusTrap の div がボックスを作ると inner の flex コンテキストが途切れる
    focusTrap: 'shr-contents',
  },
  variants: {
    position: {
      right: {},
      left: {},
      bottom: {
        inner: 'shr-border-shorthand shr-absolute shr-inset-x-0 shr-bottom-0 shr-rounded-t-l',
      },
    },
    size: {
      XS: { inner: drawerSize.XS },
      S: { inner: drawerSize.S },
      M: { inner: drawerSize.M },
      L: { inner: drawerSize.L },
      XL: { inner: drawerSize.XL },
      XXL: { inner: drawerSize.XXL },
      FULL: { inner: drawerSize.FULL },
    } satisfies Record<DrawerSize, { inner: string }>,
    modality: {
      modal: {},
      modeless: { layout: 'shr-pointer-events-none' },
    },
    layoutPosition: {
      fixed: { layout: 'shr-fixed' },
      absolute: { layout: 'shr-absolute' },
    },
    // 見えている高さをスクロールのたびに測ってパネルに当てる案は、パネルが伸び縮みして見づらいため採らない
    stickyInContainer: {
      true: {
        layout: 'shr-flex shr-items-start',
        inner:
          'shr-sticky shr-top-0 shr-h-[min(100%,100dvh)] shr-max-w-[calc(100%-theme(spacing.2))]',
      },
    },
  },
  // パネルの上限は fixed ならビューポート、absolute ならコンテナが基準。間違えると親からはみ出す。
  // absolute でも safe area を避ける案は、コンテナが画面の端に接しているとは限らず、余計な余白になるため採らない。
  // 両端が接する向きの長さを 100% や calc(100% - safe area) で指定しないのは、content-box では枠線の分だけはみ出すため。inset で両端を決めれば枠線と padding を引いた長さになる
  compoundVariants: [
    {
      position: ['right', 'left'],
      layoutPosition: 'fixed',
      class: {
        inner: [
          'shr-border-shorthand shr-absolute shr-inset-y-0',
          'shr-pb-[env(safe-area-inset-bottom)] shr-pt-[env(safe-area-inset-top)]',
          'shr-max-w-[calc(100dvw-theme(spacing.2)-env(safe-area-inset-left)-env(safe-area-inset-right))]',
        ],
      },
    },
    {
      position: 'right',
      layoutPosition: 'fixed',
      class: { inner: 'shr-right-0 shr-pr-[env(safe-area-inset-right)]' },
    },
    {
      position: 'left',
      layoutPosition: 'fixed',
      class: { inner: 'shr-left-0 shr-pl-[env(safe-area-inset-left)]' },
    },
    // コンテナの縁に重なる辺にも境界線を引く案は、コンテナの角丸で線が途切れるため採らない。
    // justify-end / justify-start で寄せる案は、dir="rtl" の中で左右が入れ替わり、translateX でのスライドと食い違うため採らない
    {
      position: 'right',
      stickyInContainer: true,
      class: { inner: 'shr-border-l-shorthand shr-ml-auto' },
    },
    {
      position: 'left',
      stickyInContainer: true,
      class: { inner: 'shr-border-r-shorthand shr-mr-auto' },
    },
    {
      position: 'bottom',
      layoutPosition: 'fixed',
      class: {
        inner: [
          'shr-pb-[env(safe-area-inset-bottom)] shr-pl-[env(safe-area-inset-left)] shr-pr-[env(safe-area-inset-right)]',
          'shr-h-[calc(100dvh-theme(spacing.2)-env(safe-area-inset-top)-env(safe-area-inset-bottom))]',
        ],
      },
    },
    {
      position: 'bottom',
      layoutPosition: 'absolute',
      class: { inner: 'shr-h-[calc(100%-theme(spacing.2))]' },
    },
  ],
})

const HIDDEN_BOTTOM_PROPERTY = '--smarthr-ui-drawer-hidden-bottom'

const hiddenBottomCallbackRef = (node: HTMLDivElement | null) => {
  if (!node) return

  let unsubscribe: (() => void) | undefined

  const subscribe = () => {
    unsubscribe?.()
    unsubscribe = undefined

    if (!node.hasAttribute('data-in-container')) return

    let hiddenBottom = ''
    const update = () => {
      const next = `${Math.max(0, node.getBoundingClientRect().bottom - document.documentElement.clientHeight)}px`

      if (next !== hiddenBottom) {
        hiddenBottom = next
        node.style.setProperty(HIDDEN_BOTTOM_PROPERTY, next)
      }
    }

    update()

    const resizeObserver = new ResizeObserver(update)

    resizeObserver.observe(node)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    unsubscribe = () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      node.style.removeProperty(HIDDEN_BOTTOM_PROPERTY)
    }
  }

  subscribe()

  const mutationObserver = new MutationObserver(subscribe)

  mutationObserver.observe(node, { attributes: true, attributeFilter: ['data-in-container'] })

  return () => {
    mutationObserver.disconnect()
    unsubscribe?.()
  }
}

const closedTransform: Record<DrawerPosition, string> = {
  right: 'translateX(100%)',
  left: 'translateX(-100%)',
  bottom: 'translateY(100%)',
}

export const DrawerContent: FC<Props> = ({
  position = 'right',
  size,
  isOpen,
  onClickClose,
  onClickOverlay,
  onPressEscape,
  ariaLabel,
  ariaLabelledby,
  modality = 'modal',
  hasPortalParent = false,
  handleClose,
  firstFocusTarget,
  className,
  children,
  ref,
  ...rest
}) => {
  const autoHeadingId = useId()

  // 常に autoHeadingId を指すと、ヘッダ無しのときに参照先が存在しない属性になる
  const [registeredHeadingId, setRegisteredHeadingId] = useState<string | undefined>(undefined)

  const layoutPosition = modality === 'modeless' && hasPortalParent ? 'absolute' : 'fixed'
  const isStickyInContainer = layoutPosition === 'absolute' && position !== 'bottom'

  const latest = useLatest({
    isOpen,
    onPressEscape,
    onClickClose,
    onClickOverlay,
    handleClose,
  })

  // 閉じアニメーション中も DOM に残るため、isOpen を見ないと再度コールバックが走る
  const functions = useMemo(
    () => ({
      handleClickClose: (e?: MouseEvent<HTMLButtonElement>) => {
        if (latest.isOpen) {
          latest.onClickClose?.(e)
        }
      },
      getIsOpen: () => latest.isOpen,
      close: () => {
        if (latest.isOpen) {
          const close = latest.handleClose ?? latest.onClickClose
          close?.()
        }
      },
      handlePressEscape: (e: KeyboardEvent) => {
        if (latest.isOpen) {
          latest.onPressEscape?.(e)
        }
      },
      handleClickOverlay: () => {
        if (latest.isOpen) {
          latest.onClickOverlay?.()
        }
      },
    }),
    [latest],
  )

  const classNames = useMemo(() => {
    const { layout, overlay, inner, focusTrap } = classNameGenerator()
    const appliedSize = position === 'bottom' ? undefined : size

    return {
      layout: layout({ modality, layoutPosition, stickyInContainer: isStickyInContainer }),
      overlay: overlay(),
      inner: inner({
        position,
        size: appliedSize,
        modality,
        layoutPosition,
        stickyInContainer: isStickyInContainer,
        className,
      }),
      focusTrap: focusTrap(),
    }
  }, [position, size, modality, layoutPosition, isStickyInContainer, className])

  // react-transition-group は状態遷移が不安定だったため自前で制御する
  const [shouldMount, setShouldMount] = useState(isOpen)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShouldMount(true)
      setEntered(false)
      let rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(() => setEntered(true))
      })
      return () => cancelAnimationFrame(rafId)
    }

    setEntered(false)
    const closeTimer = setTimeout(() => setShouldMount(false), DRAWER_TRANSITION_DURATION)
    return () => clearTimeout(closeTimer)
  }, [isOpen])

  const innerStyle = useMemo<CSSProperties>(
    () => ({
      transform: entered ? 'translateY(0)' : closedTransform[position],
      transition: TRANSITION_TRANSFORM,
    }),
    [entered, position],
  )

  const overlayStyle = useMemo<CSSProperties>(
    () => ({ opacity: entered ? 1 : 0, transition: TRANSITION_OPACITY }),
    [entered],
  )

  const escapeCallbackRef = useEscapeCallbackRef(functions.handlePressEscape)
  const mergedRef = useMergeRefs(hiddenBottomCallbackRef, ref)

  useBodyScrollLock(isOpen && modality === 'modal')

  const contextValue = useMemo(
    () => ({
      handleClickClose: functions.handleClickClose,
      close: functions.close,
      getIsOpen: functions.getIsOpen,
      headingId: autoHeadingId,
      registerHeadingId: setRegisteredHeadingId,
    }),
    [autoHeadingId, functions],
  )

  if (!shouldMount) return null

  // ネイティブの属性と同じく、ariaLabel より ariaLabelledby を優先する
  const resolvedLabelledby = ariaLabelledby ?? (ariaLabel ? undefined : registeredHeadingId)

  return (
    <div ref={escapeCallbackRef} className={classNames.layout}>
      {modality === 'modal' && (
        /* eslint-disable-next-line smarthr/best-practice-for-interactive-element */
        <div
          role="presentation"
          className={classNames.overlay}
          style={overlayStyle}
          onClick={isOpen ? functions.handleClickOverlay : undefined}
        />
      )}
      <div
        {...rest}
        ref={mergedRef}
        role="dialog"
        className={classNames.inner}
        style={innerStyle}
        aria-modal={modality === 'modal' || undefined}
        aria-label={ariaLabel}
        aria-labelledby={resolvedLabelledby}
        data-in-container={isStickyInContainer || undefined}
      >
        {/*
          スライド完了後に初回フォーカスする案は、FocusTrap がマウント直後にフォーカスするため採れない。
          スライド前の画面外の要素へのフォーカスで祖先がスクロールしないよう preventScroll を指定する。
          マウスで閉じたときにもトリガの位置までスクロールさせる案は、modeless でページをスクロールしたあとに
          閉じるとページが突然飛ぶため採らない
        */}
        <FocusTrap
          firstFocusTarget={firstFocusTarget}
          trapFocus={modality === 'modal'}
          preventScroll
          className={classNames.focusTrap}
        >
          <DrawerContext.Provider value={contextValue}>{children}</DrawerContext.Provider>
        </FocusTrap>
      </div>
    </div>
  )
}
