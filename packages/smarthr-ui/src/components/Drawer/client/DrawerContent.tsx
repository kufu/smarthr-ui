'use client'

import {
  type CSSProperties,
  type FC,
  type MouseEvent,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { tv } from 'tailwind-variants'

import { useBodyScrollLock } from '../../../hooks/client/useBodyScrollLock'
import { useEscapeCallbackRef } from '../../../hooks/client/useEscapeCallbackRef'
import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'
import { useIntl } from '../../../intl'
import { defaultWidth } from '../../../themes'
import { FocusTrap } from '../../FocusTrap'
import { FaGripVerticalIcon } from '../../Icon'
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
    /** right/left で、内側の端のつまみをドラッグするか矢印キーで幅を変えられるようにする。閉じると元の幅に戻る */
    resizable?: boolean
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
  },
  { omit: 'style' | 'aria-label' | 'aria-labelledby' }
>

// Tailwind の子孫セレクタ方式が効かなかったため、transform/opacity は JS 側で当てる
const EASING = 'cubic-bezier(0.32, 0.72, 0, 1)'
const DRAWER_TRANSITION_DURATION = 200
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
    resizeHandle: [
      'smarthr-ui-Drawer-resizeHandle',
      'shr-absolute shr-inset-y-0 shr-box-border shr-flex shr-w-1.5 shr-items-center shr-justify-center',
      'shr-cursor-col-resize shr-touch-none shr-select-none shr-text-grey',
      'focus-visible:shr-focus-indicator',
    ],
  },
  variants: {
    position: {
      right: { resizeHandle: 'shr-border-r-shorthand shr-left-0' },
      left: { resizeHandle: 'shr-border-l-shorthand shr-right-0' },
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
    resizable: {
      true: {},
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
    { position: 'right', resizable: true, class: { inner: 'shr-pl-1.5' } },
    { position: 'left', resizable: true, class: { inner: 'shr-pr-1.5' } },
    // max-w を据え置く案は、つまみの padding の分だけ画面やコンテナの端との隙間が狭まるため採らない
    {
      layoutPosition: 'fixed',
      resizable: true,
      class: {
        inner:
          'shr-max-w-[calc(100dvw-theme(spacing.2)-theme(spacing[1.5])-env(safe-area-inset-left)-env(safe-area-inset-right))]',
      },
    },
    {
      stickyInContainer: true,
      resizable: true,
      class: { inner: 'shr-max-w-[calc(100%-theme(spacing.2)-theme(spacing[1.5]))]' },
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

const RESIZE_STEP = 20
const MIN_RESIZE_WIDTH = parseFloat(defaultWidth.col3)

type WidthRange = { current: number; min: number; max: number }

const RESIZE_KEYS: Partial<Record<string, (range: WidthRange, step: number) => number>> = {
  ArrowLeft: ({ current }, step) => current + step,
  ArrowRight: ({ current }, step) => current - step,
  Home: ({ min }) => min,
  End: ({ max }) => max,
}

// JS で上限を計算する案は、safe area とコンテナ基準の切り替えを CSS と二重に持つため採らない
const measureWidthRange = (handle: HTMLElement): WidthRange | null => {
  const panel = handle.closest<HTMLElement>('[role="dialog"]')!
  const measure = (width: string) => {
    panel.style.width = width

    return parseFloat(getComputedStyle(panel).width)
  }
  const resized = panel.style.width
  const initial = measure('')
  const max = measure('100000px')
  const range = {
    current: measure(resized),
    min: Math.min(MIN_RESIZE_WIDTH, initial, max),
    max,
  }

  return Object.values(range).every(Number.isFinite) ? range : null
}

const clampWidth = (width: number, { min, max }: WidthRange) => Math.min(Math.max(width, min), max)

export const DrawerContent: FC<Props> = ({
  position = 'right',
  size,
  resizable,
  isOpen,
  onClickClose,
  onClickOverlay,
  onPressEscape,
  ariaLabel,
  ariaLabelledby,
  modality = 'modal',
  hasPortalParent = false,
  firstFocusTarget,
  className,
  children,
  ref,
  ...rest
}) => {
  const autoHeadingId = useId()
  const panelId = useId()

  // 常に autoHeadingId を指すと、ヘッダ無しのときに参照先が存在しない属性になる
  const [registeredHeadingId, setRegisteredHeadingId] = useState<string | undefined>(undefined)

  const layoutPosition = modality === 'modeless' && hasPortalParent ? 'absolute' : 'fixed'
  const isStickyInContainer = layoutPosition === 'absolute' && position !== 'bottom'
  const isResizable = Boolean(resizable) && position !== 'bottom'

  const { localize } = useIntl()

  const [resizeState, setResizeState] = useState<WidthRange & { width: number | null }>({
    width: null,
    current: 0,
    min: 0,
    max: 0,
  })
  const resizeDragRef = useRef<{ pointerId: number; startX: number; range: WidthRange } | null>(
    null,
  )

  const latest = useLatest({
    isOpen,
    position,
    onPressEscape,
    onClickClose,
    onClickOverlay,
  })

  // 閉じアニメーション中も DOM に残るため、isOpen を見ないと再度コールバックが走る
  const functions = useMemo(() => {
    const updateRange = (handle: HTMLElement) => {
      const range = measureWidthRange(handle)

      if (range) {
        setResizeState((prev) =>
          prev.current === range.current && prev.min === range.min && prev.max === range.max
            ? prev
            : { ...prev, ...range },
        )
      }

      return range
    }

    const resize = (width: number, range: WidthRange) => {
      const next = clampWidth(width, range)

      setResizeState({ ...range, width: next, current: next })
    }

    return {
      handleClickClose: (e?: MouseEvent<HTMLButtonElement>) => {
        if (latest.isOpen) {
          latest.onClickClose?.(e)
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
      resizeHandleCallbackRef: (node: HTMLDivElement | null) => {
        if (!node) return

        updateRange(node)

        const panel = node.closest<HTMLElement>('[role="dialog"]')!
        const observer = new ResizeObserver(() => {
          if (!resizeDragRef.current) {
            updateRange(node)
          }
        })

        observer.observe(panel)
        // パネルだけを見張る案は、画面やコンテナが広がってもパネルの幅は変わらず、上限を測り直せないため採らない
        observer.observe(panel.parentElement!)

        return () => observer.disconnect()
      },
      handleResizeFocus: (e: ReactFocusEvent<HTMLDivElement>) => {
        updateRange(e.currentTarget)
      },
      handleResizeKeyDown: (e: ReactKeyboardEvent<HTMLDivElement>) => {
        const toWidth = RESIZE_KEYS[e.key]

        if (!latest.isOpen || !toWidth || e.altKey || e.ctrlKey || e.metaKey) return

        const range = measureWidthRange(e.currentTarget)

        if (!range) return

        e.preventDefault()
        resize(toWidth(range, latest.position === 'right' ? RESIZE_STEP : -RESIZE_STEP), range)
      },
      handleResizePointerDown: (e: ReactPointerEvent<HTMLDivElement>) => {
        if (!latest.isOpen || e.button !== 0 || !e.isPrimary) return

        const range = updateRange(e.currentTarget)

        if (!range) return

        resizeDragRef.current = { pointerId: e.pointerId, startX: e.clientX, range }
        e.currentTarget.setPointerCapture?.(e.pointerId)
      },
      handleResizePointerMove: (e: ReactPointerEvent<HTMLDivElement>) => {
        const drag = resizeDragRef.current

        if (!latest.isOpen || drag?.pointerId !== e.pointerId) return

        const delta =
          latest.position === 'right' ? drag.startX - e.clientX : e.clientX - drag.startX

        resize(drag.range.current + delta, drag.range)
      },
      handleResizePointerEnd: (e: ReactPointerEvent<HTMLDivElement>) => {
        if (resizeDragRef.current?.pointerId === e.pointerId) {
          resizeDragRef.current = null
          updateRange(e.currentTarget)
        }
      },
    }
  }, [latest])

  const classNames = useMemo(() => {
    const { layout, overlay, inner, focusTrap, resizeHandle } = classNameGenerator()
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
        resizable: isResizable,
        className,
      }),
      focusTrap: focusTrap(),
      resizeHandle: resizeHandle({ position }),
    }
  }, [position, size, modality, layoutPosition, isStickyInContainer, isResizable, className])

  // react-transition-group は状態遷移が不安定だったため自前で制御する
  const [shouldMount, setShouldMount] = useState(isOpen)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    if (isOpen) {
      // つまみのアンマウント時に戻す案は、閉じるアニメーション中に開き直すとアンマウントされず戻らないため採らない
      resizeDragRef.current = null
      setResizeState((prev) => (prev.width === null ? prev : { ...prev, width: null }))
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

  const resizedWidth = isResizable ? resizeState.width : null
  const innerStyle = useMemo<CSSProperties>(
    () => ({
      transform: entered ? 'translateY(0)' : closedTransform[position],
      transition: TRANSITION_TRANSFORM,
      width: resizedWidth === null ? undefined : `${resizedWidth}px`,
    }),
    [entered, position, resizedWidth],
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
        id={panelId}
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
          {isResizable && (
            // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, smarthr/a11y-scroller-has-tabindex, smarthr/best-practice-for-interactive-element -- Window Splitter の separator はフォーカスして操作する
            <div
              ref={functions.resizeHandleCallbackRef}
              role="separator"
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Window Splitter の separator はフォーカスして操作する
              tabIndex={0}
              className={classNames.resizeHandle}
              aria-orientation="vertical"
              aria-controls={panelId}
              aria-valuenow={Math.round(resizeState.current)}
              aria-valuemin={Math.round(resizeState.min)}
              aria-valuemax={Math.round(resizeState.max)}
              aria-label={localize({
                id: 'smarthr-ui/Drawer/resizeHandleAriaLabel',
                defaultText: 'ドロワーの幅',
              })}
              onFocus={functions.handleResizeFocus}
              onKeyDown={functions.handleResizeKeyDown}
              onPointerDown={functions.handleResizePointerDown}
              onPointerMove={functions.handleResizePointerMove}
              onPointerUp={functions.handleResizePointerEnd}
              onPointerCancel={functions.handleResizePointerEnd}
              onLostPointerCapture={functions.handleResizePointerEnd}
            >
              <FaGripVerticalIcon />
            </div>
          )}
        </FocusTrap>
      </div>
    </div>
  )
}
