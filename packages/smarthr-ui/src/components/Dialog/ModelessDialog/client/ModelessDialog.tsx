'use client'

import {
  type ComponentPropsWithoutRef,
  type ElementType,
  type FC,
  type MouseEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type SetStateAction,
  memo,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import Draggable from 'react-draggable'
import { tv } from 'tailwind-variants'

import { useAnimationFrame } from '../../../../hooks/client/useAnimationFrame'
import { useEscapeCallbackRef } from '../../../../hooks/client/useEscapeCallbackRef'
import { useLayoutEffectRef } from '../../../../hooks/client/useLayoutEffectRef'
import { useMergeRefs } from '../../../../hooks/client/useMergeRefs'
import { useSafeAreaInsets } from '../../../../hooks/client/useSafeAreaInsets'
import { useLatest } from '../../../../hooks/useLatest'
import { Localizer, useIntl } from '../../../../intl'
import { dialogSize } from '../../../../tailwind'
import { Button } from '../../../Button'
import { DialogPortal } from '../../../DialogPortal'
import { Heading } from '../../../Heading'
import { FaGripIcon, FaXmarkIcon } from '../../../Icon'
import { LiveRegion } from '../../../LiveRegion'
import { Panel } from '../../../Panel'
import { SafeBrowserTranslation } from '../../../SafeBrowserTranslation'
import { DialogBody } from '../../DialogBody'
import { DialogOverlapCenter } from '../../client'

import type { ExtendElementPropsWithRef } from '../../../../types'
import type { DialogSize } from '../../types'

type Props = ExtendElementPropsWithRef<
  typeof Panel<'div'>,
  Pick<ComponentPropsWithoutRef<typeof DialogBody>, 'contentBgColor' | 'contentPadding'> & {
    /**
     * ダイアログのタイトルの内容
     */
    heading: ReactNode
    /**
     * ダイアログのフッタ部分の内容
     */
    footer?: ReactNode
    /**
     * ダイアログが開かれているかどうかの真偽値
     */
    isOpen: boolean
    /**
     * 閉じるボタンを押下したときのハンドラ
     */
    onClickClose?: (e?: MouseEvent<HTMLButtonElement> | KeyboardEvent) => void
    /**
     * ダイアログが開いている状態で Escape キーを押下したときのハンドラ
     */
    onPressEscape?: (e: KeyboardEvent) => void
    /**
     * ダイアログの大きさ
     */
    size?: DialogSize
    /**
     * ダイアログの高さ
     */
    height?: string | number
    /**
     * ダイアログを開いたときの初期 top 位置
     */
    top?: string | number
    /**
     * ダイアログを開いたときの初期 left 位置
     */
    left?: string | number
    /**
     * ダイアログを開いたときの初期 right 位置
     */
    right?: string | number
    /**
     * ダイアログを開いたときの初期 bottom 位置
     */
    bottom?: string | number
    /**
     * ポータルの container となる DOM 要素を追加する親要素。
     * ダイアログのマウントと同時に確定していない要素（例: ダイアログの祖先要素の ref）を
     * 渡すと、その要素がまだ DOM に存在しない可能性があるため意図通りに動作しない。
     * 呼び出し側で要素が確定してから渡すこと。
     */
    portalParent?: HTMLElement
    /**
     * リサイズ可能かどうか
     */
    resizable?: boolean
  },
  { as: ElementType; omit: 'role' | 'radius' | 'layer' | 'overflow' | 'style' | 'aria-labelledby' }
>

const classNameGenerator = tv({
  slots: {
    overlap: 'shr-inset-[unset]',
    wrapper: [
      'smarthr-ui-ModelessDialog shr-fixed shr-flex shr-flex-col',
      'shr-max-h-[calc(100svh-theme(spacing[0.5])-env(safe-area-inset-top)-env(safe-area-inset-bottom))]',
      'shr-max-w-[calc(100vw-theme(spacing[0.5])-env(safe-area-inset-left)-env(safe-area-inset-right))]',
    ],
    headerEl: [
      'smarthr-ui-ModelessDialog-header shr-border-b-shorthand shr-relative shr-flex shr-cursor-move shr-items-center',
      'shr-rounded-tl-l shr-rounded-tr-l shr-pe-1 shr-ps-1.5',
      'hover:shr-bg-white-darken',
      /* DialogHandlerにフォーカスが当たっているときは、headerもフォーカス状態のスタイルにする。 */
      'has-[.smarthr-ui-ModelessDialog-handle:focus-visible]:shr-focus-indicator',
      'has-[.smarthr-ui-ModelessDialog-handle:focus-visible]:shr-bg-white-darken',
      'has-[.smarthr-ui-ModelessDialog-handle:focus-visible]:shr-transition-colors',
      'has-[.smarthr-ui-ModelessDialog-handle:focus-visible]:shr-duration-100',
      'has-[.smarthr-ui-ModelessDialog-handle:focus-visible]:shr-ease-in-out',
    ],
    dialogHandler: [
      'smarthr-ui-ModelessDialog-handle',
      'shr-absolute shr-inset-x-0 shr-bottom-0 shr-top-[2px]',
      'shr-m-auto shr-flex shr-justify-center shr-rounded-tl-s shr-rounded-tr-s shr-border-none',
      'shr-text-grey shr-transition-colors shr-duration-100 shr-ease-in-out',
      'focus-visible:shr-focus-indicator--none shr-cursor-[inherit] shr-bg-[unset]',
    ],
  },
  variants: {
    size: {
      XS: { wrapper: dialogSize.XS },
      S: { wrapper: dialogSize.S },
      M: { wrapper: dialogSize.M },
      L: { wrapper: dialogSize.L },
      XL: { wrapper: dialogSize.XL },
      XXL: { wrapper: dialogSize.XXL },
      FULL: { wrapper: dialogSize.FULL },
    } satisfies Record<NonNullable<Props['size']>, { wrapper: string }>,
    resizable: {
      // HINT: overflowはPanelのoverflow="auto" propで常時指定済みのため、ここではresize属性のみ指定する
      true: {
        wrapper: 'shr-resize',
      },
      false: {},
    },
  },
})

export const ModelessDialog: FC<Props> = ({
  heading,
  children,
  contentBgColor,
  contentPadding,
  footer,
  isOpen,
  onPressEscape,
  resizable = false,
  size,
  height,
  top,
  left,
  right,
  bottom,
  portalParent,
  className,
  onClickClose,
  ...rest
}) => {
  const labelId = useId()
  const lastFocusOutsideRef = useRef<HTMLElement | null>(null)
  // HINT: top/left/right/bottomは「開いたときの初期位置」であるため、
  // 開いている最中のprops変更では追従させず、開くたびに最新の値へ更新する
  const [defaultPosition, setDefaultPosition] = useState(() => ({ top, left, right, bottom }))

  const classNames = useMemo(() => {
    const { overlap, wrapper, headerEl, dialogHandler } = classNameGenerator()

    return {
      overlap: overlap(),
      wrapper: wrapper({ className, size, resizable }),
      header: headerEl(),
      dialogHandler: dialogHandler(),
    }
  }, [className, size, resizable])

  const wrapperRef = useRef<HTMLElement>(null)

  const wrapperPositionRef = useRef<{ top: number; left: number } | undefined>(undefined)
  const [liveRegionValues, setLiveRegionValues] = useState<{
    top: string
    left: string
  } | null>(null)
  const [centering, setCentering] = useState<{
    top?: number
    left?: number
  }>({})
  const [position, setPosition] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  })
  const [draggableBounds, setDraggableBounds] = useState(Draggable.defaultProps.bounds)

  const liveRegionFrame = useAnimationFrame()
  const getSafeAreaInsets = useSafeAreaInsets()
  const latest = useLatest({
    isOpen,
    onClickClose,
    onPressEscape,
    top,
    left,
    right,
    bottom,
    defaultPosition,
    centering,
    liveRegionFrame,
    getSafeAreaInsets,
  })

  const functions = useMemo(() => {
    // HINT: keyを変えるたびにブラウザ翻訳も一度外れる(再翻訳されるまで原文が一瞬見える)ため、
    // ドラッグ中の高頻度な呼び出し(handleDrag)ではアナウンスを抑制し、操作が確定する
    // タイミング(ドラッグ開始・終了、矢印キー操作)でのみアナウンスする
    const announcePosition = () => {
      latest.liveRegionFrame.request(() => {
        const wrapperPosition = wrapperRef.current
          ? wrapperRef.current.getBoundingClientRect()
          : undefined

        if (!wrapperPosition) {
          setLiveRegionValues(null)
          return
        }

        const oldPosition = wrapperPositionRef.current

        wrapperPositionRef.current = wrapperPosition

        if (
          !oldPosition ||
          wrapperPosition.top !== oldPosition.top ||
          wrapperPosition.left !== oldPosition.left
        ) {
          setLiveRegionValues({
            top: Math.trunc(wrapperPosition.top).toString(),
            left: Math.trunc(wrapperPosition.left).toString(),
          })
        }
      })
    }

    const setActualPosition = (
      pos: SetStateAction<{ x: number; y: number }>,
      options?: { announce?: boolean },
    ) => {
      setPosition(pos)

      if (options?.announce !== false) {
        announcePosition()
      }
    }

    return {
      cleanupLiveRegion: () => {
        latest.liveRegionFrame.cancel()
      },
      setActualPosition,
      // HINT: キーを押しっぱなしにするとOSのキーリピートでkeydownが連続発火し、
      // ドラッグ中と同様に高頻度でSafeBrowserTranslationが再生成されてしまうため、
      // keydown時はアナウンスを抑制し、キーを離した時(handleArrowKeyUp)にのみアナウンスする
      handleArrowKeyDown: (e: ReactKeyboardEvent) => {
        if (!latest.isOpen || document.activeElement !== e.currentTarget) {
          return
        }

        const movingDistance = 20

        switch (e.key) {
          case 'ArrowUp':
            setActualPosition(
              (prev) => ({
                x: prev.x,
                y: prev.y - movingDistance,
              }),
              { announce: false },
            )
            e.preventDefault()
            break
          case 'ArrowDown':
            setActualPosition(
              (prev) => ({
                x: prev.x,
                y: prev.y + movingDistance,
              }),
              { announce: false },
            )
            e.preventDefault()
            break
          case 'ArrowLeft':
            setActualPosition(
              (prev) => ({
                x: prev.x - movingDistance,
                y: prev.y,
              }),
              { announce: false },
            )
            e.preventDefault()
            break
          case 'ArrowRight':
            setActualPosition(
              (prev) => ({
                x: prev.x + movingDistance,
                y: prev.y,
              }),
              { announce: false },
            )
            e.preventDefault()
            break
        }
      },
      handleArrowKeyUp: (e: ReactKeyboardEvent) => {
        if (
          e.key === 'ArrowUp' ||
          e.key === 'ArrowDown' ||
          e.key === 'ArrowLeft' ||
          e.key === 'ArrowRight'
        ) {
          announcePosition()
        }
      },
      handleClickClose: (e: MouseEvent<HTMLButtonElement>) => {
        lastFocusOutsideRef.current?.focus()
        latest.onClickClose?.(e)
      },
      handlePressEscape: (e: KeyboardEvent) => {
        lastFocusOutsideRef.current?.focus()
        latest.onPressEscape?.(e)
      },
      handleDragStart: (_: any, data: { x: number; y: number }) => {
        if (wrapperRef.current) {
          // HINT: ドラッグでsafe areaに重ならないよう、上端をsafe areaの下端までに制限する。
          // 初期位置がすでにsafe areaに重なっている場合は、ドラッグ開始時に位置が飛ばないよう初期位置を上限にする
          const initialTop = wrapperRef.current.getBoundingClientRect().top - data.y

          setDraggableBounds({
            top: Math.min(0, latest.getSafeAreaInsets().top - initialTop),
          })
        }

        setActualPosition(data, { announce: false })
      },
      handleDrag: (_: any, data: { deltaX: number; deltaY: number }) => {
        setActualPosition(
          (prev) => ({
            x: prev.x + data.deltaX,
            y: prev.y + data.deltaY,
          }),
          { announce: false },
        )
      },
      handleDragStop: () => {
        announcePosition()
      },
    }
  }, [latest])

  const escapeCallbackRef = useEscapeCallbackRef(functions.handlePressEscape)

  const layoutEffectRef = useLayoutEffectRef(
    (node: HTMLElement | null) => {
      const captureOutsideFocus = (element: EventTarget | null) => {
        // 現在フォーカスがあたっている要素がModeless dialog外の要素であれば、lastFocusOutsideRefに代入する
        if (node && element instanceof HTMLElement && !node.contains(element)) {
          lastFocusOutsideRef.current = element
        }
      }

      if (isOpen) {
        captureOutsideFocus(document.activeElement)

        const oldDefaultPosition = latest.defaultPosition
        const nextDefaultPosition =
          oldDefaultPosition.top === latest.top &&
          oldDefaultPosition.left === latest.left &&
          oldDefaultPosition.right === latest.right &&
          oldDefaultPosition.bottom === latest.bottom
            ? oldDefaultPosition
            : {
                top: latest.top,
                left: latest.left,
                right: latest.right,
                bottom: latest.bottom,
              }

        setDefaultPosition(nextDefaultPosition)

        // 中央寄せの座標計算を行う
        if (node) {
          const isXCenter =
            nextDefaultPosition.left === undefined && nextDefaultPosition.right === undefined
          const isYCenter =
            nextDefaultPosition.top === undefined && nextDefaultPosition.bottom === undefined

          if (isXCenter || isYCenter) {
            const rect = node.getBoundingClientRect()
            // HINT: safe areaに重ならない領域の中央に配置する
            const safeAreaInsets = latest.getSafeAreaInsets()
            const safeHeight = window.innerHeight - safeAreaInsets.top - safeAreaInsets.bottom
            const safeWidth = window.innerWidth - safeAreaInsets.left - safeAreaInsets.right
            const nextCentering = {
              top: isYCenter
                ? safeAreaInsets.top + Math.max(0, safeHeight / 2 - rect.height / 2)
                : undefined,
              left: isXCenter
                ? safeAreaInsets.left + Math.max(0, safeWidth / 2 - rect.width / 2)
                : undefined,
            }

            setCentering(
              latest.centering.top === nextCentering.top &&
                latest.centering.left === nextCentering.left
                ? latest.centering
                : nextCentering,
            )
          } else if (latest.centering.top !== undefined || latest.centering.left !== undefined) {
            // HINT: 中央寄せが不要になった場合、以前の値が残るとdefaultPositionより優先されてしまう
            setCentering({})
          }

          node
            .querySelector<HTMLElement>('.smarthr-ui-ModelessDialog-firstFocusTarget[tabindex]')
            ?.focus()
        }

        functions.setActualPosition({ x: 0, y: 0 })
      }

      const focusHandler = (e: FocusEvent) => {
        captureOutsideFocus(e.target)
      }

      document.addEventListener('focus', focusHandler, true)

      return () => {
        functions.cleanupLiveRegion()
        document.removeEventListener('focus', focusHandler, true)
      }
    },
    [isOpen, functions, latest],
  )

  // HINT: escapeCallbackRefはnodeを参照せずEscapeキーの監視を行うだけなので、
  // どの要素にアタッチしても良い。Dialogが表示されている間常にマウントされている
  // wrapperRefに混ぜ込んでいる
  const mergedRef = useMergeRefs(wrapperRef, escapeCallbackRef, layoutEffectRef)

  return (
    <DialogPortal parent={portalParent}>
      <DialogOverlapCenter as="section" isOpen={isOpen} className={classNames.overlap}>
        <Draggable
          {...Draggable.defaultProps}
          nodeRef={wrapperRef}
          handle=".smarthr-ui-ModelessDialog-handle"
          position={position}
          bounds={draggableBounds ?? false}
          onStart={functions.handleDragStart}
          onDrag={functions.handleDrag}
          onStop={functions.handleDragStop}
        >
          <Panel
            {...rest}
            ref={mergedRef}
            role="dialog"
            radius="m"
            layer={3}
            overflow="auto"
            className={classNames.wrapper}
            // HINT: Panelはmemo化されていないため、styleを安定化しても再レンダリングは減らない。
            // 依存する値も多く、memo化の効果が薄いため直接記述している
            style={{
              top: centering.top ?? defaultPosition.top,
              left: centering.left ?? defaultPosition.left,
              right: defaultPosition.right,
              bottom: defaultPosition.bottom,
              height,
            }}
            aria-labelledby={labelId}
          >
            {/* eslint-disable-next-line smarthr/a11y-scroller-has-tabindex -- dummy element for focus management. */}
            <div tabIndex={-1} className="smarthr-ui-ModelessDialog-firstFocusTarget" />
            <div className={classNames.header}>
              <Handler
                className={classNames.dialogHandler}
                handleArrowKeyDown={functions.handleArrowKeyDown}
                handleArrowKeyUp={functions.handleArrowKeyUp}
              />
              <div id={labelId} className="shr-my-1 shr-me-1 shr-min-w-0">
                <Heading>{heading}</Heading>
              </div>
              <CloseButton
                // DialogHandlerの上に出すためにスタッキングコンテキストを生成
                className="shr-relative shr-ml-auto shr-shrink-0"
                handleClick={functions.handleClickClose}
              />
            </div>
            <DialogBody
              contentBgColor={contentBgColor}
              contentPadding={contentPadding}
              className="smarthr-ui-ModelessDialog-content shr-overscroll-contain"
            >
              {children}
            </DialogBody>
            {footer && (
              <div className="smarthr-ui-ModelessDialog-footer shr-border-t-shorthand">
                {footer}
              </div>
            )}
            <LiveRegion visuallyHidden={true} announceDelay={600}>
              {liveRegionValues && (
                // HINT: ブラウザ翻訳でテキストノードが書き換えられた後にtop/leftだけが変わっても、
                // keyが無いとReactはSafeBrowserTranslation自身を再利用し中身のnodeValueのみ
                // 更新しようとする。だがそのノードは既に翻訳によってDOMから切り離されている可能性があり、
                // 実際の画面DOMは変化しないためLiveRegionのMutationObserverが検知できず読み上げが
                // 更新されない。位置を反映したkeyでSafeBrowserTranslation自体を再生成させ、
                // 実際にDOM挿入が起きるようにする(Localizerにkeyを付けると、切り離されたテキスト
                // ノードを削除しようとして同じNotFoundErrorが再発するため、wrapper側に付けること)
                <SafeBrowserTranslation key={`${liveRegionValues.top}:${liveRegionValues.left}`}>
                  <Localizer
                    id="smarthr-ui/ModelessDialog/dialogHandlerLiveRegionText"
                    defaultText="上から{top}px、左から{left}px"
                    values={liveRegionValues}
                  />
                </SafeBrowserTranslation>
              )}
            </LiveRegion>
          </Panel>
        </Draggable>
      </DialogOverlapCenter>
    </DialogPortal>
  )
}

const Handler = memo<{
  className: string
  handleArrowKeyDown: (e: ReactKeyboardEvent) => void
  handleArrowKeyUp: (e: ReactKeyboardEvent) => void
}>(({ handleArrowKeyDown, handleArrowKeyUp, ...rest }) => {
  const { localize } = useIntl()
  const handlerDescriptionId = useId()

  return (
    <>
      <button
        {...rest}
        type="button"
        aria-label={localize({
          id: 'smarthr-ui/ModelessDialog/dialogHandlerAriaLabel',
          defaultText: 'ダイアログの位置',
        })}
        aria-roledescription={localize({
          id: 'smarthr-ui/ModelessDialog/dialogHandlerAriaRoleDescription',
          defaultText: 'ドラッグ可能',
        })}
        aria-describedby={handlerDescriptionId}
        onKeyDown={handleArrowKeyDown}
        onKeyUp={handleArrowKeyUp}
      >
        <FaGripIcon />
      </button>
      <div id={handlerDescriptionId} className="shr-hidden">
        <Localizer
          id="smarthr-ui/ModelessDialog/dialogHandlerDescription"
          defaultText="矢印キーを押して上下左右に移動できます"
        />
      </div>
    </>
  )
})

const CloseButton = memo<{
  className: string
  handleClick: (e: MouseEvent<HTMLButtonElement>) => void
}>(({ handleClick, className }) => (
  <div className={className}>
    <Button size="S" className="smarthr-ui-ModelessDialog-closeButton" onClick={handleClick}>
      <FaXmarkIcon
        alt={<Localizer id="smarthr-ui/ModelessDialog/closeButtonIconAlt" defaultText="閉じる" />}
      />
    </Button>
  </div>
))
