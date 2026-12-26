'use client'

import {
  type Dispatch,
  type MutableRefObject,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type SetStateAction,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { flushSync } from 'react-dom'

import { useEnhancedEffect } from '../../../hooks/client/useEnhancedEffect'
import { usePortal } from '../../../hooks/client/usePortal'
import { useLatest } from '../../../hooks/useLatest'
import {
  type AnchorRect,
  type FloatingPlacement,
  VIEWPORT_PADDING,
  computeFloatingPlacement,
  measureFloatingHeight,
} from '../extensions/floatingGeometry'

const SCROLLABLE_OVERFLOW = /^(auto|scroll|overlay)$/

const getScrollableAxes = (el: Element) => {
  const { overflowX, overflowY } = getComputedStyle(el)

  return { x: SCROLLABLE_OVERFLOW.test(overflowX), y: SCROLLABLE_OVERFLOW.test(overflowY) }
}

const TABBABLE_SELECTOR =
  'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), [tabindex]'

// 祖先を body まで遡る方式は採らない。Dialog に置くと DialogBody の Scroller などに行き当たり、
// ダイアログ本文をスクロールしただけで閉じて、入力中の値まで捨てることになるため
const findScrollContainer = (el: HTMLElement | null): HTMLElement | null => {
  // クラス名ではなくロールを境界にする。段の className は tv() 生成で識別子にできない一方、
  // role="toolbar" はツールバーの定義そのものなので、段構成を変えても境界がずれない
  const toolbar = el?.closest('[role="toolbar"]')

  if (!toolbar) return null

  let current: HTMLElement | null = el?.parentElement ?? null

  while (current && toolbar.contains(current)) {
    const overflow = getScrollableAxes(current)

    if (overflow.x || overflow.y) {
      return current
    }

    current = current.parentElement
  }

  return null
}

// スクロールバーの上かを座標で判定する方式は採らない。オーバーレイスクロールバーは幅を持たず、
// 枠線との区別も付かないため、スクロールできる要素自身への mousedown はまるごと妨げない
const isScrollable = (el: HTMLElement) => {
  const overflow = getScrollableAxes(el)

  return (
    (overflow.y && el.scrollHeight > el.clientHeight) ||
    (overflow.x && el.scrollWidth > el.clientWidth)
  )
}

export type DropdownAnchor = {
  getAnchorRect: () => AnchorRect
  returnFocus: () => void
}

type DropdownOrigin = { type: 'trigger' } | ({ type: 'anchor' } & DropdownAnchor)

const TRIGGER_ORIGIN: DropdownOrigin = { type: 'trigger' }

type Options = {
  layoutKey?: unknown
  /**
   * トリガーに重ねず、その右隣（入らなければ左隣）へ置く。列のハンドルはトリガーの
   * 矩形が列幅そのものなので、既定の左端揃えでは選択中の列を完全に覆ってしまう
   */
  avoidTrigger?: boolean
  /**
   * true になったら閉じる。中身の送信ごとに editor.isEditable を確かめる方法は採らない。
   * 送信の経路が中身ごとに異なり、すべてに漏れなく入れるより、操作させない方が確実なため
   */
  disabled?: boolean
}

type UseToolbarDropdownReturn = {
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
  openFrom: (anchor: DropdownAnchor) => void
  restoreFocus: () => void
  triggerRef: MutableRefObject<HTMLButtonElement | null>
  renderDropdown: (children: ReactNode) => ReactNode | null
}

export function useToolbarDropdown({
  layoutKey,
  avoidTrigger,
  disabled,
}: Options = {}): UseToolbarDropdownReturn {
  const { createPortal, isChildPortal } = usePortal()
  const [origin, setOrigin] = useState<DropdownOrigin | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [position, setPosition] = useState<FloatingPlacement>({ top: 0, left: 0 })
  const isOpen = origin !== null

  if (disabled && isOpen) setOrigin(null)

  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const scrollContainerRef = useRef<HTMLElement | null>(null)
  const scrollOffsetRef = useRef({ left: 0, top: 0 })

  const latest = useLatest({ origin, isOpen, isVisible, position, createPortal, isChildPortal })

  const functions = useMemo(() => {
    const restoreFocus = () => {
      const current = latest.origin

      if (current?.type === 'anchor') current.returnFocus()
      else triggerRef.current?.focus()
    }

    // ポータルは body 末尾にあり、両端から Tab で抜けるとフォーカスがページの外や
    // ページ末尾の要素へ飛んで開いたまま残る。中身ごとに書くと漏れるため外枠で受ける
    const handleDelegateKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
      if (e.key !== 'Tab' || e.defaultPrevented || e.nativeEvent.isComposing) return

      const tabbables = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR),
      ).filter((el) => el.tabIndex >= 0)
      const index = tabbables.indexOf(e.target as HTMLElement)
      const isEdge = e.shiftKey ? index === 0 : index !== -1 && index === tabbables.length - 1

      if (isEdge) {
        e.preventDefault()
        e.stopPropagation()
        setOrigin(null)
        restoreFocus()
      }
    }

    // フォーカスが中にないときは止めない。マウスで開いてトリガーにフォーカスが残っている場合、
    // 止めると次の Tab がツールバーの外へ抜けて閉じる。止めなければ押した位置が Tab の起点になる
    const handleDelegateMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement

      if (
        e.button === 0 &&
        e.currentTarget.contains(target) &&
        e.currentTarget.contains(document.activeElement) &&
        !e.currentTarget.contains(target.closest(TABBABLE_SELECTOR)) &&
        !isScrollable(target)
      ) {
        e.preventDefault()
      }
    }

    return {
      setIsOpen: (action: SetStateAction<boolean>) => {
        setOrigin((prev) => {
          const next = typeof action === 'function' ? action(prev !== null) : action

          return next ? TRIGGER_ORIGIN : null
        })
      },
      openFrom: (anchor: DropdownAnchor) => setOrigin({ ...anchor, type: 'anchor' }),
      restoreFocus,
      renderDropdown: (children: ReactNode) => {
        if (!latest.isOpen) return null

        const { isVisible: visible, position: placement } = latest

        return latest.createPortal(
          // eslint-disable-next-line jsx-a11y/no-static-element-interactions, smarthr-ui/design-system-guideline-prefer-panel -- FIXME(eslint): Panelへの置き換えを検討する
          <div
            ref={contentRef}
            className={`shr-rte-border-shorthand shr-rte-absolute shr-rte-z-overlap-base shr-rte-box-border shr-rte-overflow-clip shr-rte-rounded-m shr-rte-bg-white shr-rte-shadow-layer-3 ${visible ? 'shr-rte-visible' : 'shr-rte-invisible'}`}
            style={{
              // 既定の縮む幅だと、画面の右端に近いときに縮んだ値で測られ、端からの余白を確保できない
              width: 'max-content',
              maxWidth: `calc(100vw - ${VIEWPORT_PADDING * 2}px)`,
              top: `${placement.top}px`,
              left: `${placement.left}px`,
              maxHeight: placement.maxHeight ? `${placement.maxHeight}px` : undefined,
              overflowY: placement.maxHeight ? 'auto' : undefined,
              // 外枠だけで頭打ちにすると、自前でスクロールする中身（リストボックス）と二重にスクロールバーが出る
              display: placement.maxHeight ? 'flex' : undefined,
              flexDirection: placement.maxHeight ? 'column' : undefined,
            }}
            onMouseDown={handleDelegateMouseDown}
            onKeyDown={handleDelegateKeyDown}
          >
            {children}
          </div>,
        )
      },
    }
  }, [latest])

  useEnhancedEffect(() => {
    if (!origin) {
      setIsVisible(false)
      // 前回開いたときのコンテナを持ち越さない。座標を測れず下の早期returnに入った場合に、
      // 無関係な要素のスクロールを購読してしまうのを防ぐ
      scrollContainerRef.current = null

      return
    }

    const triggerEl = triggerRef.current
    const contentEl = contentRef.current

    if (!contentEl || (origin.type === 'trigger' && !triggerEl)) return

    const getAnchorRect =
      origin.type === 'anchor' ? origin.getAnchorRect : () => triggerEl!.getBoundingClientRect()

    const place = () => {
      const next = computeFloatingPlacement({
        anchor: getAnchorRect(),
        contentWidth: contentEl.offsetWidth,
        contentHeight: measureFloatingHeight(contentEl),
        viewport: { width: window.innerWidth, height: window.innerHeight },
        scroll: { x: window.pageXOffset, y: window.pageYOffset },
        beside: avoidTrigger,
      })

      setPosition((prev) =>
        prev.top === next.top && prev.left === next.left && prev.maxHeight === next.maxHeight
          ? prev
          : next,
      )
    }

    place()

    // スクロール位置は座標を測ったこの時点で記録する。トリガーへの focus() が
    // scroll-into-view を起こしていた場合、その scroll イベントは購読開始より後に届きうるので、
    // 実測値と比べて「開いた時点から動いていない」分を弾けるようにしておく
    const scrollContainer = origin.type === 'trigger' ? findScrollContainer(triggerEl) : null

    scrollContainerRef.current = scrollContainer
    scrollOffsetRef.current = {
      left: scrollContainer?.scrollLeft ?? 0,
      top: scrollContainer?.scrollTop ?? 0,
    }

    setIsVisible(true)

    // 通知から React が描画するまでの間に、伸びた中身が前の位置のまま1フレーム描かれてしまう
    const resizeObserver = new ResizeObserver(() => flushSync(place))

    resizeObserver.observe(contentEl)
    // maxHeight で頭打ちになると外枠の大きさは変わらないので、中身も見る
    if (contentEl.firstElementChild) resizeObserver.observe(contentEl.firstElementChild)

    const handleResize = () => flushSync(place)
    // bubble で受けないのは、要素のスクロールは window まで bubble せず、本文の内側のスクロールを拾えないため
    const handleScroll = (e: Event) => {
      if (!contentEl.contains(e.target as Node)) flushSync(place)
    }

    window.addEventListener('resize', handleResize)
    if (origin.type === 'anchor') window.addEventListener('scroll', handleScroll, true)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll, true)
    }
  }, [origin, layoutKey, avoidTrigger])

  // 座標はトリガーの移動に追従しないため、トリガーを内包する段が横スクロールすると
  // ドロップダウンだけが元の位置に取り残される。タッチスクロール中は mousedown が発生せず
  // 外側クリックの購読でも閉じられないので、スクロール自体を閉じる契機にする
  useEffect(() => {
    if (!origin) return

    const scrollContainer = scrollContainerRef.current

    if (!scrollContainer) return

    const handler = () => {
      if (
        scrollContainer.scrollLeft === scrollOffsetRef.current.left &&
        scrollContainer.scrollTop === scrollOffsetRef.current.top
      ) {
        return
      }

      // フォーカスがドロップダウン内にあるときだけトリガーへ戻す。無条件に focus() すると
      // 指でスクロールしただけの場面でトリガーが画面内へ引き戻され、スクロール操作と喧嘩する
      const shouldRestoreFocus = contentRef.current?.contains(document.activeElement)

      setOrigin(null)

      if (shouldRestoreFocus) functions.restoreFocus()
    }

    scrollContainer.addEventListener('scroll', handler)

    return () => scrollContainer.removeEventListener('scroll', handler)
  }, [origin, functions])

  useEffect(() => {
    if (!isOpen) return

    const isInside = (target: HTMLElement) =>
      Boolean(triggerRef.current?.contains(target)) || latest.isChildPortal(target)

    const handleMouseDown = (e: MouseEvent) => {
      if (!isInside(e.target as HTMLElement)) {
        setOrigin(null)
      }
    }

    // トリガーの onKeyDown で拾うと、ツールバーの roving が Escape を本文へのフォーカス移動に
    // 使うため先に処理される。キャプチャで受けてトリガーへ届く前に閉じる
    const handleKeyDown = (e: KeyboardEvent) => {
      // ドロップダウン内の Escape は各コンポーネントが起点へフォーカスを戻して閉じる
      if (e.key === 'Escape' && !latest.isChildPortal(e.target as HTMLElement)) {
        e.preventDefault()
        e.stopPropagation()
        setOrigin(null)

        // 無条件に起点へ戻す方式は採らない。中身にフォーカスがある間は戻り先を中身が決める
        // （表のメニューはセルへ戻す）
        if (document.activeElement === document.body) functions.restoreFocus()
      }
    }

    // focusout の relatedTarget は中身の余白をクリックしたときも null になり区別できないため、
    // フォーカスが実際に移った先を focusin で見る
    const handleFocusIn = (e: FocusEvent) => {
      if (!isInside(e.target as HTMLElement)) {
        setOrigin(null)
      }
    }

    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('keydown', handleKeyDown, true)
    document.addEventListener('focusin', handleFocusIn)

    return () => {
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('keydown', handleKeyDown, true)
      document.removeEventListener('focusin', handleFocusIn)
    }
  }, [isOpen, functions, latest])

  return {
    isOpen,
    setIsOpen: functions.setIsOpen,
    openFrom: functions.openFrom,
    restoreFocus: functions.restoreFocus,
    triggerRef,
    renderDropdown: functions.renderDropdown,
  }
}
