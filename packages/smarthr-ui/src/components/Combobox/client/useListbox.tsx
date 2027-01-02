'use client'

import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type RefCallback,
  type RefObject,
  memo,
  useId,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react'
import { tv } from 'tailwind-variants'

import { useAnimationFrame } from '../../../hooks/client/useAnimationFrame'
import { useLayoutEffectRef } from '../../../hooks/client/useLayoutEffectRef'
import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useSafeAreaInsets } from '../../../hooks/client/useSafeAreaInsets'
import { useTheme } from '../../../hooks/client/useTheme'
import { useLatest } from '../../../hooks/useLatest'
import { Localizer } from '../../../intl'
import { findDelegateTarget } from '../../../libs/delegate'
import { FaCircleInfoIcon } from '../../Icon'
import { LiveRegion } from '../../LiveRegion'
import { Loader } from '../../Loader'
import { Portal } from '../../Portal'
import { Scroller } from '../../Scroller'
import { Text } from '../../Text'

import { ItemButton } from './ItemButton'

import type { ComboboxItem, ComboboxOption } from './types'

type Props<T> = {
  options: Array<ComboboxOption<T>>
  dropdownHelpMessage?: ReactNode
  dropdownWidth?: string | number
  onAdd?: (label: string) => void
  onSelect: (item: ComboboxItem<T>) => void
  isExpanded: boolean
  isLoading?: boolean
  triggerRef: RefObject<HTMLElement | null>
  /** 検索結果が0件の時に表示するコンテンツ */
  noResultText?: ReactNode
}

type Rect = {
  top: number
  left: number
  height?: number
}

const KEY_DOWN_REGEX = /^(Arrow)?Down$/
const KEY_UP_REGEX = /^(Arrow)?Up/

const OPTION_INCREMENT_AMOUNT = 100

const classNameGenerator = tv({
  slots: {
    wrapper: 'shr-absolute',
    dropdownList: [
      'smarthr-ui-Combobox-dropdownList',
      'shr-absolute shr-z-overlap shr-box-border shr-min-w-full shr-rounded-m shr-bg-white shr-py-0.5 shr-shadow-layer-3 forced-colors:shr-outline forced-colors:shr-outline-1',
      /* 縦スクロールに気づきやすくするために8個目のアイテムが半分見切れるように max-height を算出
      = (アイテムのフォントサイズ + アイテムの上下padding) * 7.5 + コンテナの上padding */
      'shr-max-h-[calc((theme(fontSize.base)_+_theme(spacing[0.5])_*_2)_*_7.5_+_theme(spacing[0.5]))]',
      'aria-hidden:shr-hidden',
    ],
    helpMessage:
      'shr-whitespace-[initial] shr-border-b-shorthand shr-mx-0.5 shr-mb-0.5 shr-mt-0 shr-px-0.5 shr-pb-0.5 shr-pt-0 shr-text-sm',
    loaderWrapper: 'shr-flex shr-items-center shr-justify-center shr-p-1',
    noItems:
      'smarthr-ui-Combobox-noItems shr-my-0 shr-block shr-bg-white shr-px-1 shr-py-0.5 shr-text-base',
  },
})

const CLASS_NAMES = (() => {
  const { wrapper, dropdownList, helpMessage, loaderWrapper, noItems } = classNameGenerator()

  return {
    wrapper: wrapper(),
    dropdownList: dropdownList(),
    helpMessage: helpMessage(),
    loaderWrapper: loaderWrapper(),
    noItems: noItems(),
  }
})()

export const useListbox = <T,>({
  options,
  dropdownHelpMessage,
  dropdownWidth,
  onAdd,
  onSelect,
  isExpanded,
  isLoading,
  triggerRef,
  noResultText,
}: Props<T>) => {
  const listBoxId = useId()

  const [navigationType, setNavigationType] = useState<'pointer' | 'key'>('pointer')
  const [listBoxRect, setListBoxRect] = useState<Rect>({
    top: 0,
    left: 0,
  })
  // HINT: 幅はcalculateRectの結果としてstate経由で反映されるため、幅が変わった後のレイアウトで高さや位置を測り直す必要がある(下のuseLayoutEffectの依存配列を参照)
  const [triggerWidth, setTriggerWidth] = useState(0)

  const [activeOption, setActiveOption] = useState<ComboboxOption<T> | null>(null)
  const [prevOptions, setPrevOptions] = useState(options)

  if (options !== prevOptions) {
    setPrevOptions(options)
    // props の変更によって activeOption の状態が変わりうるので、実態を反映する
    setActiveOption((current) => {
      if (current === null) {
        return null
      }

      return options.find((option) => current.id === option.id) ?? null
    })
  }

  const theme = useTheme()

  const addFrame = useAnimationFrame()

  const getSafeAreaInsets = useSafeAreaInsets()
  const latest = useLatest({
    onAdd,
    onSelect,
    activeOption,
    options,
    triggerRef,
    theme,
    getSafeAreaInsets,
    addFrame,
  })
  const hasOnAdd = Boolean(onAdd)

  const functions = useMemo(() => {
    let listBox: HTMLElement | null = null

    const moveActiveOptionIndex = (currentActive: ComboboxOption<T> | null, delta: -1 | 1) => {
      if (latest.options.every((option) => option.item.disabled)) {
        return
      }

      const currentActiveIndex =
        currentActive === null
          ? -1
          : latest.options.findIndex((option) => option.id === currentActive.id)
      let nextIndex = 0

      if (currentActiveIndex !== -1) {
        nextIndex = (currentActiveIndex + delta + latest.options.length) % latest.options.length
      } else if (delta !== 1) {
        nextIndex = latest.options.length - 1
      }

      const nextActive = latest.options[nextIndex]

      if (nextActive) {
        if (nextActive.item.disabled) {
          moveActiveOptionIndex(nextActive, delta)
        } else {
          setActiveOption(nextActive)
        }
      }
    }

    return {
      baseCallbackRef: (node: HTMLElement | null) => {
        listBox = node
      },
      calculateRect: () => {
        if (!listBox || !latest.triggerRef.current) {
          return
        }

        const rect = latest.triggerRef.current.getBoundingClientRect()
        // HINT: safe areaに重ならない領域を、リストボックスを表示できる範囲とする
        const safeAreaInsets = latest.getSafeAreaInsets()
        const bottomSpace = window.innerHeight - safeAreaInsets.bottom - rect.bottom
        const topSpace = rect.top - safeAreaInsets.top
        // HINT: 前回縮めて表示した高さがstyleに残っていると、scrollHeightがその高さ未満にならず本来の高さを測れない。
        // 測るあいだだけ指定を外し、描画上の高さはReactが次のレンダリングで反映するまで元の値に戻しておく。
        // 指定を外すとスクロールできる範囲が狭まりscrollTopが切り詰められるため、測った後に戻す
        const prevHeight = listBox.style.height
        const prevScrollTop = listBox.scrollTop
        listBox.style.height = ''
        const listBoxHeight = Math.min(
          listBox.scrollHeight,
          parseInt(getComputedStyle(listBox).maxHeight, 10),
        )
        listBox.style.height = prevHeight
        listBox.scrollTop = prevScrollTop
        const offset = 2

        let top = 0
        let height: number | undefined = undefined

        if (bottomSpace >= listBoxHeight) {
          // 下側に十分なスペースがある場合は下側に通常表示
          top = rect.top + rect.height - offset + window.pageYOffset
        } else if (topSpace >= listBoxHeight) {
          // 上側に十分なスペースがある場合は上側に通常表示
          top = rect.top - listBoxHeight + offset + window.pageYOffset
        } else if (topSpace > bottomSpace) {
          // 上下に十分なスペースがなく、上側の方がスペースが大きい場合は上側に縮めて表示
          top = rect.top - topSpace + offset + window.pageYOffset
          height = topSpace
        } else {
          // 下側に縮めて表示
          top = rect.top + rect.height - offset + window.pageYOffset
          height = bottomSpace
        }

        // HINT: dropdownWidth は 'auto' や '%' などの CSS 値を取りうるため、算出済みの幅を実測して判定する
        const listBoxWidth = listBox.getBoundingClientRect().width
        // ドロップダウンの幅は maxWidth でビューポート右端から余白分を残すよう制限しているため、位置の判定にも同じ余白を使う
        const viewportMargin = parseInt(latest.theme.spacingByChar(0.5), 10)
        // 入力欄の左端を起点に右方向へ表示する場合に使える幅
        const rightSpace = window.innerWidth - safeAreaInsets.right - rect.left - viewportMargin
        // 入力欄の右端を起点に左方向へ表示する場合に使える幅
        const leftSpace = rect.right - safeAreaInsets.left

        // ビューポートの左端を基準に計算
        let left = window.pageXOffset

        if (listBoxWidth <= rightSpace) {
          // 右側に十分なスペースがある場合は入力欄の左端に揃えて通常表示
          left += rect.left
        } else if (listBoxWidth <= leftSpace) {
          // 左側に収まる場合は入力欄の右端に揃えて表示
          left += rect.right - listBoxWidth
        } else {
          // どちらにも収まらない場合はsafe areaの左端に揃えて表示
          left += safeAreaInsets.left
        }

        setListBoxRect({
          top,
          left,
          height,
        })
        setTriggerWidth(rect.width)
      },
      handleKeyDownListBox: (e: KeyboardEvent<HTMLElement>) => {
        setNavigationType('key')

        if (KEY_DOWN_REGEX.test(e.key)) {
          // HINT: MultiComboboxの削除ボタンにフォーカスがある状態など、input以外からこのハンドラへ
          // 到達する経路ではpreventDefaultされないため、ブラウザ側のデフォルトキー操作(iOS Safariでの
          // ページスクロール等)が発生してしまう。ここで明示的に止める
          e.preventDefault()
          e.stopPropagation()
          moveActiveOptionIndex(latest.activeOption, 1)
        } else if (KEY_UP_REGEX.test(e.key)) {
          e.preventDefault()
          e.stopPropagation()
          moveActiveOptionIndex(latest.activeOption, -1)
        } else if (e.key === 'Enter') {
          if (latest.activeOption === null) {
            return
          }

          e.stopPropagation()

          if (!latest.activeOption.isNew) {
            latest.onSelect(latest.activeOption.item)
          } else if (latest.onAdd) {
            latest.onAdd(latest.activeOption.item.value)
          }
        } else {
          setActiveOption(null)
        }
      },
      cleanupAddFrame: () => latest.addFrame.cancel(),
      handleAdd: hasOnAdd
        ? (option: ComboboxOption<T>) => {
            // HINT: Dropdown系コンポーネント内でComboboxを使うと、選択肢がportalで表現されている関係上Dropdownが閉じてしまう
            // 処理を遅延させることで正常に閉じる/閉じないの判定を行えるようにする
            latest.addFrame.request(() => {
              latest.onAdd!(option.item.value)
            })
          }
        : undefined,
      handleSelect: (option: ComboboxOption<T>) => {
        latest.onSelect(option.item)
      },
      handleHoverOption: (option: ComboboxOption<T>) => {
        setNavigationType('pointer')
        setActiveOption(option)
      },
    }
  }, [hasOnAdd, latest])

  const listBoxLayoutEffectRef = useLayoutEffectRef(
    (node: HTMLElement | null) => {
      // actionOption の要素が表示される位置までリストボックス内をスクロールさせる
      if (!node || activeOption === null || navigationType !== 'key') {
        return
      }

      const activeElement = node.querySelector<HTMLElement>('button[data-active="true"]')

      if (!activeElement) {
        return
      }

      const activeRect = activeElement.getBoundingClientRect()
      const containerRect = node.getBoundingClientRect()

      if (activeRect.top < containerRect.top) {
        node.scrollTop -= containerRect.top - activeRect.top
      } else if (activeRect.bottom > containerRect.bottom) {
        node.scrollTop += activeRect.bottom - containerRect.bottom
      }
    },
    [activeOption, navigationType],
  )
  const mergedListBoxRef = useMergeRefs(listBoxLayoutEffectRef, functions.baseCallbackRef)

  useLayoutEffect(() => {
    // 閉じたときに activeOption を初期化
    if (!isExpanded) {
      // oxlint-disable-next-line react/set-state-in-effect -- 開閉に合わせたstateのリセット。見直しは #7967 で扱う
      return setActiveOption(null)
    }

    functions.calculateRect()

    const scrollOption = { capture: true, passive: true }
    window.addEventListener('scroll', functions.calculateRect, scrollOption)
    window.addEventListener('resize', functions.calculateRect, { passive: true })

    return () => {
      window.removeEventListener('scroll', functions.calculateRect, scrollOption)
      window.removeEventListener('resize', functions.calculateRect)
    }
    // HINT: optionsが変わる場合メニューのサイズが変わる可能性がある
    // triggerWidthが変わるとリストボックスの幅が変わり、折り返しによって高さや幅が変わる。
    // 特に初回に開いたときは幅0のwrapper内で測っているため、反映後の幅で測り直さないと位置がずれる
    // eslint-disable-next-line smarthr/best-practice-for-unstable-dependencies
  }, [isExpanded, options, triggerWidth, functions])

  return {
    listBoxProps: {
      activeOptionId: activeOption?.id,
      options,
      isExpanded,
      isLoading,
      dropdownHelpMessage,
      noResultText,
      listBoxId,
      listBoxRef: mergedListBoxRef,
      handleAdd: functions.handleAdd,
      handleHoverOption: functions.handleHoverOption,
      handleSelect: functions.handleSelect,
      listBoxRect,
      triggerWidth,
      dropdownWidth,
    },
    activeOption,
    cleanupAddFrame: functions.cleanupAddFrame,
    handleKeyDownListBox: functions.handleKeyDownListBox,
    listBoxId,
  }
}

type ListBoxProps<T> = {
  activeOptionId: string | undefined
  options: Array<ComboboxOption<T>>
  isExpanded: boolean
  isLoading?: boolean
  noResultText?: ReactNode
  dropdownHelpMessage?: ReactNode
  listBoxId: string
  listBoxRef: RefCallback<HTMLDivElement>
  handleAdd: ((option: ComboboxOption<T>) => void) | undefined
  handleHoverOption: (option: ComboboxOption<T>) => void
  handleSelect: (option: ComboboxOption<T>) => void
  listBoxRect: { top: number; left: number; height?: number }
  triggerWidth: number
  dropdownWidth?: string | number
  callbackRef?: (node: HTMLElement | null) => void
}

export const ListBox = memo(
  <T,>({
    activeOptionId,
    options,
    isExpanded,
    isLoading,
    noResultText,
    dropdownHelpMessage,
    listBoxId,
    listBoxRef,
    handleAdd,
    handleHoverOption,
    handleSelect,
    listBoxRect,
    triggerWidth,
    dropdownWidth,
    callbackRef,
  }: ListBoxProps<T>) => {
    const theme = useTheme()

    const minLength = useMemo(
      () =>
        (activeOptionId === undefined ? 0 : options.findIndex((o) => o.id === activeOptionId)) + 1,
      // eslint-disable-next-line smarthr/best-practice-for-unstable-dependencies
      [activeOptionId, options],
    )
    const [prevMinLength, setPrevMinLength] = useState(minLength)
    const [currentItemLength, setCurrentItemLength] = useState(() =>
      Math.max(OPTION_INCREMENT_AMOUNT, minLength),
    )

    if (minLength !== prevMinLength) {
      setPrevMinLength(minLength)
      setCurrentItemLength((current) => Math.max(current, minLength))
    }

    // eslint-disable-next-line smarthr/best-practice-for-unstable-dependencies
    const items = useMemo(() => options.slice(0, currentItemLength), [currentItemLength, options])

    const hasVisibleOptions = isExpanded && !isLoading && options.length > 0

    const styles = useMemo(() => {
      const { top, left, height } = listBoxRect
      const dropdownListWidth = dropdownWidth || triggerWidth

      return {
        wrapper: {
          top: `${top}px`,
          left: `${left}px`,
          width: `${triggerWidth}px`,
        },
        dropdownList: {
          width:
            typeof dropdownListWidth === 'string' ? dropdownListWidth : `${dropdownListWidth}px`,
          /* HINT: left に依存させると、算出した幅がさらに maxWidth を縮めて再計算の度に幅が縮んでいくため、
          ビューポート幅のみから算出する */
          maxWidth: `calc(100vw - ${theme.spacingByChar(0.5)} - env(safe-area-inset-left) - env(safe-area-inset-right))`,
          height: height ? `${height}px` : undefined,
        },
      }
    }, [listBoxRect, triggerWidth, dropdownWidth, theme])

    const latest = useLatest({ handleAdd, handleHoverOption, handleSelect, options, minLength })

    const functions = useMemo(() => {
      const resolveOption = (e: MouseEvent) => {
        const el = findDelegateTarget<HTMLButtonElement>(e, 'button[role="option"]')
        if (!el || el.disabled) return null
        return latest.options.find((o) => o.id === el.id) ?? null
      }

      return {
        intersectCallbackRef: (node: HTMLElement | null) => {
          if (node === null) {
            return
          }

          const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
              setCurrentItemLength((current) =>
                Math.max(current + OPTION_INCREMENT_AMOUNT, latest.minLength),
              )
            }
          })

          observer.observe(node)

          return () => observer.disconnect()
        },
        handleDelegateClick: (e: MouseEvent) => {
          const option = resolveOption(e)
          if (option) {
            if (option.isNew) {
              latest.handleAdd?.(option)
            } else {
              latest.handleSelect(option)
            }
          }
        },
        handleDelegateMouseOver: (e: MouseEvent) => {
          const option = resolveOption(e)
          if (option) {
            latest.handleHoverOption(option)
          }
        },
      }
    }, [latest])

    return (
      <Portal ref={callbackRef} className={CLASS_NAMES.wrapper} style={styles.wrapper}>
        <Scroller
          ref={listBoxRef}
          className={CLASS_NAMES.dropdownList}
          style={styles.dropdownList}
          aria-hidden={!isExpanded}
          onMouseOver={functions.handleDelegateMouseOver}
          onClick={functions.handleDelegateClick}
        >
          {dropdownHelpMessage && (
            <Text
              as="p"
              className={CLASS_NAMES.helpMessage}
              icon={<FaCircleInfoIcon color="TEXT_GREY" />}
            >
              {dropdownHelpMessage}
            </Text>
          )}
          {isExpanded && isLoading && (
            <div className={CLASS_NAMES.loaderWrapper}>
              <Loader />
            </div>
          )}
          {isExpanded && !isLoading && options.length === 0 && (
            <LiveRegion className={CLASS_NAMES.noItems}>
              {noResultText ?? (
                <Localizer
                  id="smarthr-ui/Combobox/noResultsText"
                  defaultText="一致する選択肢がありません。"
                />
              )}
            </LiveRegion>
          )}
          {/* HINT: listboxの子にできるのはoptionだけのため、選択肢だけを含む要素をlistboxにする
              (補足のメッセージ・読み込み中・該当なしの表示は、listboxの外に配置する)
              表示する選択肢が無い場合は、空のlistboxが支援技術に伝わらないよう非表示にする
              入力要素のaria-controlsが参照するため、要素自体は常に出力する */}
          {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 選択肢をボタンなどで表示し、見た目とキーボード操作を独自に実装しているリストのため、select・option要素では実現できない */}
          <div role="listbox" id={listBoxId} hidden={!hasVisibleOptions}>
            {hasVisibleOptions &&
              items.map(({ item: { label, disabled }, id, ...optionRest }) => (
                <ItemButton
                  {...optionRest}
                  key={id}
                  id={id}
                  disabled={disabled}
                  active={id === activeOptionId}
                  label={label}
                />
              ))}
          </div>
          {currentItemLength < options.length && (
            <Intersection callbackRef={functions.intersectCallbackRef} />
          )}
        </Scroller>
      </Portal>
    )
  },
) as <T>(props: ListBoxProps<T>) => ReactNode

const Intersection = memo<{
  callbackRef: (node: HTMLElement | null) => (() => void) | undefined
}>(({ callbackRef }) => <div ref={callbackRef} />)
