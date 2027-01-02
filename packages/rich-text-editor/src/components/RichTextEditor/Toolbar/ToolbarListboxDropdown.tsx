'use client'

import { type KeyboardEvent, type ReactNode, useMemo, useRef } from 'react'
import { FaCaretDownIcon, FaCheckIcon, Scroller } from 'smarthr-ui'

import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'
import { tv } from '../../../libs/tv'
import { useIsApplePlatform } from '../hooks/useIsApplePlatform'
import { useToolbarDropdown } from '../hooks/useToolbarDropdown'

import { ToolbarTooltip } from './ToolbarTooltip'
import { toAriaKeyShortcuts } from './shortcutKeys'
import { TOOLBAR_ITEM_CLASS_NAME } from './toolbarItemStyle'

import type { RovingButtonProps } from '../hooks/useRovingToolbar'

const classNameGenerator = tv({
  slots: {
    trigger: TOOLBAR_ITEM_CLASS_NAME,
    listbox: '',
    option: [
      'shr-rte-flex shr-rte-cursor-pointer shr-rte-items-center shr-rte-bg-transparent shr-rte-text-sm shr-rte-text-black',
      'hover:shr-rte-bg-white-darken',
      'focus-visible:shr-rte-focus-indicator',
    ],
    checkIcon: 'shr-rte-w-[1em] shr-rte-shrink-0',
  },
  variants: {
    appearance: {
      list: {
        listbox: 'shr-rte-max-h-[20em] shr-rte-py-0.25',
        option:
          'shr-rte-w-full shr-rte-gap-0.5 shr-rte-border-none shr-rte-px-0.75 shr-rte-py-0.5 shr-rte-text-left',
      },
      heading: {
        listbox: [
          'shr-rte-min-w-[10em] shr-rte-py-0.25',
          // 選択肢ごとに文字サイズが違うため行の高さが揃わない。grid-auto-rows:1fr で
          // 全行を最も高い行に合わせる。固定値を書かずに済み、許可レベルが減って
          // 見出し1が消えた場合もその時点の最大に追従する。
          'shr-rte-grid shr-rte-grid-cols-1 [grid-auto-rows:1fr]',
        ],
        option:
          'shr-rte-border-t-shorthand shr-rte-w-full shr-rte-gap-0.5 shr-rte-px-0.75 shr-rte-py-0.5 shr-rte-text-left first:shr-rte-border-t-0',
      },
      icons: {
        listbox: 'shr-rte-flex shr-rte-items-center shr-rte-gap-0.25 shr-rte-p-0.25',
        option:
          'shr-rte-justify-center shr-rte-rounded-m shr-rte-border-none shr-rte-p-0.5 aria-selected:shr-rte-bg-white-darken',
      },
    },
  },
})

export type ToolbarListboxOption = {
  key: string
  /** icons では表示がアイコンだけになるため、名前とツールチップに使う */
  label: string
  content: ReactNode
  shortcut?: string
}

type Props = RovingButtonProps & {
  label: string
  /** 現在の値。トリガーの名前に「ラベル: 値」として含める */
  valueLabel: string | number
  triggerContent: ReactNode
  options: readonly ToolbarListboxOption[]
  /** 選択中の選択肢の位置。どれも選ばれていなければ -1 */
  selectedIndex: number
  /** 選択中のものが無いときに開いてフォーカスする位置 */
  fallbackIndex?: number
  appearance: 'list' | 'heading' | 'icons'
  triggerClassName?: string
  listboxClassName?: string
  /** エディタへの適用だけを行う。閉じてトリガーへ戻す処理はこの部品が受け持つ */
  handleSelect: (index: number) => void
  disabled?: boolean
}

export const ToolbarListboxDropdown = ({
  label,
  valueLabel,
  triggerContent,
  options,
  selectedIndex,
  fallbackIndex = 0,
  appearance,
  triggerClassName,
  listboxClassName,
  handleSelect,
  tabIndex = -1,
  disabled,
  onKeyDown,
  onFocus,
  ref,
}: Props) => {
  const isApple = useIsApplePlatform()
  const { isOpen, setIsOpen, triggerRef, renderDropdown } = useToolbarDropdown({
    disabled,
  })
  const mergedTriggerRef = useMergeRefs(triggerRef, ref)
  const listboxRef = useRef<HTMLDivElement>(null)
  const isHorizontal = appearance === 'icons'

  const classNames = useMemo(() => {
    const { trigger, listbox, option, checkIcon } = classNameGenerator()

    return {
      trigger: trigger({ className: triggerClassName }),
      listbox: listbox({ appearance, className: listboxClassName }),
      option: option({ appearance }),
      checkIcon: checkIcon(),
    }
  }, [appearance, triggerClassName, listboxClassName])

  const latest = useLatest({
    selectedIndex,
    fallbackIndex,
    isHorizontal,
    triggerRef,
    handleSelect,
    onKeyDown,
    setIsOpen,
  })

  const functions = useMemo(() => {
    const getOptions = () =>
      listboxRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? null

    const closeAndFocusTrigger = () => {
      latest.setIsOpen(false)
      latest.triggerRef.current?.focus()
    }

    return {
      selectOption: (index: number) => {
        latest.handleSelect(index)
        closeAndFocusTrigger()
      },
      handleTriggerKeyDown: (e: KeyboardEvent) => {
        switch (e.key) {
          case 'Enter':
          case ' ':
          case 'ArrowDown':
            e.preventDefault()
            e.stopPropagation()
            latest.setIsOpen(true)
            requestAnimationFrame(() => {
              const index = latest.selectedIndex >= 0 ? latest.selectedIndex : latest.fallbackIndex
              getOptions()?.[index]?.focus()
            })
            break
          case 'ArrowUp':
            e.preventDefault()
            e.stopPropagation()
            latest.setIsOpen(true)
            requestAnimationFrame(() => {
              const buttons = getOptions()
              buttons?.[buttons.length - 1]?.focus()
            })
            break
          default:
            latest.onKeyDown?.(e)
        }
      },
      // 溢れた listbox は Scroller により tabIndex を持ち、自身にフォーカスできる。このとき option の処理にも
      // 共有処理(自分のポータル配下の Escape は各コンポーネントが処理する)にも届かないため、ここで閉じる。
      // option からバブリングしたイベントは handleOptionKeyDown が処理済みなので、listbox 自身が対象のときだけ扱う
      handleDelegateListboxKeyDown: (e: KeyboardEvent) => {
        if (e.target !== e.currentTarget) return

        switch (e.key) {
          case 'Escape':
          case 'Tab':
            e.preventDefault()
            e.stopPropagation()
            closeAndFocusTrigger()
            break
        }
      },
      handleOptionKeyDown: (e: KeyboardEvent) => {
        const buttons = getOptions()
        if (!buttons) return
        const currentIndex = Array.from(buttons).indexOf(e.currentTarget as HTMLElement)
        const nextKey = latest.isHorizontal ? 'ArrowRight' : 'ArrowDown'
        const prevKey = latest.isHorizontal ? 'ArrowLeft' : 'ArrowUp'

        switch (e.key) {
          case nextKey:
            e.preventDefault()
            e.stopPropagation()
            buttons[(currentIndex + 1) % buttons.length]?.focus()
            break
          case prevKey:
            e.preventDefault()
            e.stopPropagation()
            buttons[(currentIndex - 1 + buttons.length) % buttons.length]?.focus()
            break
          case 'Home':
            e.preventDefault()
            e.stopPropagation()
            buttons[0]?.focus()
            break
          case 'End':
            e.preventDefault()
            e.stopPropagation()
            buttons[buttons.length - 1]?.focus()
            break
          // ポータルは body 末尾にあり Tab の既定の移動先が無いため、Escape と同じくトリガーへ戻す
          case 'Escape':
          case 'Tab':
            e.preventDefault()
            e.stopPropagation()
            closeAndFocusTrigger()
            break
        }
      },
    }
  }, [latest])

  return (
    <>
      <ToolbarTooltip suppressed={isOpen || disabled} label={label}>
        <button
          ref={mergedTriggerRef}
          type="button"
          disabled={disabled}
          tabIndex={tabIndex}
          className={classNames.trigger}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={`${label}: ${valueLabel}`}
          onKeyDown={functions.handleTriggerKeyDown}
          onClick={() => setIsOpen((prev) => !prev)}
          onFocus={onFocus}
        >
          {triggerContent}
          <FaCaretDownIcon className="shr-rte-shrink-0 shr-rte-text-xs" />
        </button>
      </ToolbarTooltip>
      {renderDropdown(
        <Scroller
          ref={listboxRef}
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 選択肢をボタンなどで表示し、見た目とキーボード操作を独自に実装しているリストのため、select・option要素では実現できない
          role="listbox"
          direction={isHorizontal ? 'horizontal' : 'vertical'}
          className={classNames.listbox}
          aria-label={label}
          aria-orientation={isHorizontal ? 'horizontal' : undefined}
          onKeyDown={functions.handleDelegateListboxKeyDown}
        >
          {options.map((option, index) => {
            const isSelected = index === selectedIndex

            if (isHorizontal) {
              return (
                <ToolbarTooltip key={option.key} shortcut={option.shortcut} label={option.label}>
                  <button
                    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 選択肢をボタンなどで表示し、見た目とキーボード操作を独自に実装しているリストのため、select・option要素では実現できない
                    role="option"
                    type="button"
                    className={classNames.option}
                    aria-selected={isSelected}
                    aria-label={option.label}
                    aria-keyshortcuts={
                      option.shortcut ? toAriaKeyShortcuts(option.shortcut, isApple) : undefined
                    }
                    onClick={() => functions.selectOption(index)}
                    onKeyDown={functions.handleOptionKeyDown}
                  >
                    {option.content}
                  </button>
                </ToolbarTooltip>
              )
            }

            return (
              <button
                key={option.key}
                // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 選択肢をボタンなどで表示し、見た目とキーボード操作を独自に実装しているリストのため、select・option要素では実現できない
                role="option"
                type="button"
                className={classNames.option}
                aria-selected={isSelected}
                onClick={() => functions.selectOption(index)}
                onKeyDown={functions.handleOptionKeyDown}
              >
                <span className={classNames.checkIcon}>
                  {isSelected && <FaCheckIcon className="shr-rte-text-main" />}
                </span>
                {option.content}
              </button>
            )
          })}
        </Scroller>,
      )}
    </>
  )
}
