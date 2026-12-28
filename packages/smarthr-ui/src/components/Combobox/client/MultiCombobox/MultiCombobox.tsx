'use client'

import {
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  memo,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { tv } from 'tailwind-variants'

import { useAnimationFrame } from '../../../../hooks/client/useAnimationFrame'
import { useAreaClickCallbackRef } from '../../../../hooks/client/useAreaClickCallbackRef'
import { useLayoutEffectRef } from '../../../../hooks/client/useLayoutEffectRef'
import { useMergeRefs } from '../../../../hooks/client/useMergeRefs'
import { useTheme } from '../../../../hooks/client/useTheme'
import { useLatest } from '../../../../hooks/useLatest'
import { useLocalize } from '../../../../intl'
import { findDelegateTarget } from '../../../../libs/delegate'
import { FaCaretDownIcon } from '../../../Icon'
import { Scroller } from '../../../Scroller'
import { areItemsEqual, getSelectedLabelText } from '../helper'
import { useHiddenInputEvents } from '../useHiddenInputEvents'
import { ListBox, useListbox } from '../useListbox'
import { useMultiOptions } from '../useOptions'

import { DELETE_BUTTON_SELECTOR, MultiSelectedItem } from './MultiSelectedItem'

import type { ExtendElementPropsWithRef } from '../../../../types'
import type { BaseProps, ComboboxItem, DeletableComboboxItem } from '../types'

type Props<T> = ExtendElementPropsWithRef<
  'input',
  BaseProps<T> & {
    /**
     * 選択されているアイテムのリスト
     */
    selectedItems?: Array<DeletableComboboxItem<T>>
    /**
     * デフォルトで選択するアイテムのリスト
     */
    defaultSelectedItems?: Array<DeletableComboboxItem<T>>
    /**
     * 選択されているアイテムのラベルを省略表示するかどうか
     */
    selectedItemEllipsis?: boolean
    /**
     * テキストボックスの `value` 属性の値。
     * `onChangeInput` と併せて設定することで、テキストボックスの挙動が制御可能になる。
     */
    inputValue?: string
    /**
     * 選択されているアイテムの削除ボタンがクリックされた時に発火するコールバック関数
     */
    onDelete?: (item: ComboboxItem<T>) => void
    /**
     * 選択されているアイテムのリストが変わった時に発火するコールバック関数
     */
    onChangeSelected?: (selectedItems: Array<ComboboxItem<T>>) => void
    /**
     * コンポーネントがフォーカスされたときに発火するコールバック関数
     */
    onFocus?: () => void
    /**
     * コンポーネントからフォーカスが外れた時に発火するコールバック関数
     */
    onBlur?: () => void
    /**
     * アイテムが選択されたときに選択済みかどうかを判定するコールバック関数/
     */
    isItemSelected?: (targetItem: ComboboxItem<T>, selectedItems: Array<ComboboxItem<T>>) => boolean
    /**
     * 検索結果が0件の時に表示するコンテンツ
     */
    noResultText?: ReactNode
  },
  { omit: 'children' | 'onChange' }
>

const NOOP = () => undefined

const preventDefaultWithPressEnter = (e: KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Enter') {
    e.preventDefault()
  }
}

const ESCAPE_KEY_REGEX = /^Esc(ape)?$/
const ARROW_LEFT_KEY_REGEX = /^(Arrow)?Left$/
const ARROW_RIGHT_KEY_REGEX = /^(Arrow)?Right/
const ARROW_UP_AND_DOWN_KEY_REGEX = /^(Arrow)?(Up|Down)$/

const EMPTY_INPUT_CHANGE_EVENT = {
  currentTarget: { value: '' },
  target: { value: '' },
} as ChangeEvent<HTMLInputElement>

const DELETE_BUTTON_CLASSNAME = `.${DELETE_BUTTON_SELECTOR}`

const classNameGenerator = tv({
  slots: {
    wrapper: [
      'smarthr-ui-MultiCombobox',
      'shr-box-border shr-inline-flex shr-min-w-[15em] shr-rounded-m shr-border shr-border-solid shr-px-0.5 shr-py-0.25 shr-align-bottom',
      'contrast-more:shr-border-high-contrast',
      'has-[[role=combobox][aria-expanded=true]]:shr-focus-indicator',
      'shr-cursor-text shr-border-default shr-bg-white',
      'has-[[role=combobox]:disabled]:shr-cursor-not-allowed',
      'has-[[role=combobox]:disabled]:shr-border-default/50',
      'has-[[role=combobox]:disabled]:shr-bg-white-darken',
      'has-[[role=combobox]:disabled]:shr-text-disabled',
      // HINT: disabled と詳細度が同じ [0,2,0] のため、CSS ソース順でこちらを後に置くことで error 時の border 色を優先させる
      'has-[[role=combobox][aria-invalid]]:shr-border-danger',
    ],
    inputArea: 'shr-flex shr-flex-1 shr-flex-wrap shr-gap-0.5',
    selectedList:
      'smarthr-ui-MultiCombobox-selectedList shr-contents shr-list-none [&_li]:shr-min-w-0',
    inputWrapper: [
      'shr-flex shr-flex-1 shr-items-center',
      'has-[[role=combobox][aria-expanded=false]]:shr-pointer-events-none',
      'has-[[role=combobox][aria-expanded=false]]:shr-absolute',
      'has-[[role=combobox][aria-expanded=false]]:shr-opacity-0',
    ],
    input: [
      'smarthr-ui-MultiCombobox-input',
      'shr-w-full shr-min-w-[5em] shr-border-none shr-text-base shr-text-black shr-outline-none shr-outline-0',
      'disabled:shr-hidden',
    ],
    placeholderEl: 'smarthr-ui-MultiCombobox-placeholder shr-my-0 shr-self-center',
    suffixWrapper: [
      'shr-relative -shr-me-0.5 shr-ms-0.5 shr-p-0.5',
      'before:shr-absolute before:shr-inset-x-0 before:shr-inset-y-0.25 before:shr-w-0 before:shr-border-0 before:shr-border-l before:shr-border-solid before:shr-border-default before:shr-content-[""]',
    ],
    suffixIcon: 'shr-block',
  },
})

export const MultiCombobox = <T,>({
  items,
  selectedItems,
  defaultSelectedItems,
  name,
  disabled = false,
  required = false,
  error = false,
  creatable = false,
  placeholder = '',
  autoComplete,
  dropdownHelpMessage,
  isLoading,
  disableFiltering,
  selectedItemEllipsis,
  width,
  dropdownWidth = 'auto',
  inputValue: controlledInputValue,
  className,
  title,
  onChangeInput,
  onAdd,
  onDelete,
  onSelect,
  onChangeSelected,
  onFocus,
  onBlur,
  onKeyPress,
  isItemSelected,
  noResultText,
  style,
  ref,
  form,
  ...rest
}: Props<T>) => {
  const triggerRef = useRef<HTMLDivElement>(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isFocusWithin, setIsFocusWithin] = useState(false)
  const [highlighted, setHighlighted] = useState(false)
  const [uncontrolledInputValue, setUncontrolledInputValue] = useState('')
  const [isComposing, setIsComposing] = useState(false)
  const [uncontrolledSelectedItems, setUncontrolledSelectedItems] = useState(
    defaultSelectedItems ?? [],
  )

  const selectedListId = useId()

  const isInputControlled = controlledInputValue !== undefined
  const inputValue = isInputControlled ? controlledInputValue : uncontrolledInputValue
  const setInputValueIfUncontrolled = isInputControlled ? NOOP : setUncontrolledInputValue
  const isInputEmpty = !inputValue

  const isSelectedItemsControlled = selectedItems !== undefined
  const actualSelectedItems = isSelectedItemsControlled ? selectedItems : uncontrolledSelectedItems
  const setSelectedItemsIfUncontrolled = isSelectedItemsControlled
    ? NOOP
    : setUncontrolledSelectedItems

  const { options } = useMultiOptions({
    items,
    selected: actualSelectedItems,
    creatable,
    inputValue,
    isItemSelected,
    disableFiltering,
  })
  const markAsChangedByUser = useHiddenInputEvents({
    containerRef: triggerRef,
    value: JSON.stringify(actualSelectedItems.map((item) => item.value)),
    // HINT: Escapeで候補を閉じてもフォーカスは残るため、isExpandedだけでは判定できない。
    // 逆に候補はportalで描画されており、クリックするとフォーカスが一時的に外れるため、isFocusWithinだけでも判定できない
    isFocused: isExpanded || isFocusWithin,
  })

  // HINT: フォーカス中の削除ボタンがアイテムの削除に伴ってDOMから取り除かれると、blurが発火しないままフォーカスが失われる
  useLayoutEffect(() => {
    setIsFocusWithin(
      (prev) => prev && Boolean(triggerRef.current?.contains(document.activeElement)),
    )
  }, [actualSelectedItems])

  const deleteFrame = useAnimationFrame()
  const selectFrame = useAnimationFrame()

  // eslint-disable-next-line local-rules/best-practice-for-use-latest
  const latestForListBox = useLatest({
    onDelete,
    onChangeSelected,
    onSelect,
    onChangeInput,
    selectedItems: actualSelectedItems,
    isSelectedItemsControlled,
    setSelectedItemsIfUncontrolled,
    markAsChangedByUser,
    deleteFrame,
    selectFrame,
  })

  const listBoxFunctions = useMemo(() => {
    const handleDelete = (item: ComboboxItem<T>) => {
      const handlers: Array<(deletingItem: ComboboxItem<T>) => void> = []

      if (!latestForListBox.isSelectedItemsControlled) {
        handlers.push((deletingItem: ComboboxItem<T>) =>
          latestForListBox.setSelectedItemsIfUncontrolled(
            latestForListBox.selectedItems.filter(
              (selected) => !areItemsEqual(selected, deletingItem),
            ),
          ),
        )
      }
      if (latestForListBox.onDelete) {
        handlers.push((deletingItem: ComboboxItem<T>) => latestForListBox.onDelete!(deletingItem))
      }
      if (latestForListBox.onChangeSelected) {
        handlers.push((deletingItem: ComboboxItem<T>) =>
          latestForListBox.onChangeSelected!(
            latestForListBox.selectedItems.filter(
              (selected) => !areItemsEqual(selected, deletingItem),
            ),
          ),
        )
      }

      if (handlers.length > 0) {
        // HINT: Dropdown系コンポーネント内でComboboxを使うと、選択肢がportalで表現されている関係上Dropdownが閉じてしまう
        // 処理を遅延させることで正常に閉じる/閉じないの判定を行えるようにする
        latestForListBox.deleteFrame.request(() => {
          latestForListBox.markAsChangedByUser()
          handlers.forEach((h) => h(item))
        })
      }
    }

    return {
      cleanupFrame: () => {
        latestForListBox.deleteFrame.cancel()
        latestForListBox.selectFrame.cancel()
      },
      handleDelete,
      handleSelect: (selected: ComboboxItem<T>) => {
        // HINT: Dropdown系コンポーネント内でComboboxを使うと、選択肢がportalで表現されている関係上Dropdownが閉じてしまう
        // 処理を遅延させることで正常に閉じる/閉じないの判定を行えるようにする
        latestForListBox.selectFrame.request(() => {
          const matchedSelectedItem = latestForListBox.selectedItems.find((item) =>
            areItemsEqual(item, selected),
          )

          if (matchedSelectedItem === undefined) {
            latestForListBox.markAsChangedByUser()

            if (!latestForListBox.isSelectedItemsControlled) {
              latestForListBox.setSelectedItemsIfUncontrolled(
                latestForListBox.selectedItems.concat(selected),
              )
            }

            latestForListBox.onSelect?.(selected)
            latestForListBox.onChangeSelected?.(latestForListBox.selectedItems.concat(selected))

            // 制御コンポーネントの場合に親側でinputValueを更新できるように、選択時にonChangeInputを空文字で発火する
            latestForListBox.onChangeInput?.(EMPTY_INPUT_CHANGE_EVENT)
          } else if (matchedSelectedItem.deletable !== false) {
            handleDelete(selected)
          }
        })
      },
    }
  }, [latestForListBox])

  const { listBoxProps, activeOption, cleanupAddFrame, handleKeyDownListBox, listBoxId } =
    useListbox({
      options,
      dropdownHelpMessage,
      dropdownWidth,
      onAdd,
      onSelect: listBoxFunctions.handleSelect,
      isExpanded,
      isLoading,
      triggerRef,
      noResultText,
    })

  const focusFrame = useAnimationFrame()
  const resetFrame = useAnimationFrame()

  const latest = useLatest({
    onChangeInput,
    onChangeSelected,
    onFocus,
    onBlur,
    onKeyPress,
    listBoxFunctions,
    disabled,
    isExpanded,
    highlighted,
    isComposing,
    isInputEmpty,
    selectedItems: actualSelectedItems,
    isSelectedItemsControlled,
    defaultSelectedItems,
    setInputValueIfUncontrolled,
    setSelectedItemsIfUncontrolled,
    handleKeyDownListBox,
    cleanupAddFrame,
    focusFrame,
    resetFrame,
  })

  const functions = useMemo(() => {
    let input: HTMLInputElement | null = null
    let associatedForm: HTMLFormElement | null = null

    // HINT: 非制御時、form.reset()(React 19のaction成功時の自動resetを含む)で
    // 選択状態をdefaultSelectedItemsへ戻すためにresetイベントを監視する。
    // Reactの合成イベント(onReset)のディスパッチはネイティブのtarget phaseリスナーより後に
    // 実行されるが、そのタイミングはqueueMicrotaskでは追いつかない(実機検証で確認済み)。
    // 次の描画フレームまで遅延させることで、他のリスナーのpreventDefault()の結果
    // (defaultPrevented)が確定した後に判定できるようにする
    const handleReset = (e: Event) => {
      latest.resetFrame.request(() => {
        if (e.defaultPrevented) return

        if (!latest.isSelectedItemsControlled) {
          const nextSelectedItems = latest.defaultSelectedItems ?? []
          const hasSelectedItemsChanged =
            latest.selectedItems.length !== nextSelectedItems.length ||
            latest.selectedItems.some(
              (item, index) => !areItemsEqual(item, nextSelectedItems[index]),
            )

          latest.setSelectedItemsIfUncontrolled(nextSelectedItems)

          if (hasSelectedItemsChanged) {
            latest.onChangeSelected?.(nextSelectedItems)
          }
        }

        // HINT: 選択状態がdefaultSelectedItemsと同じ(=未変更)場合、selectedItemsの参照が
        // 変わらずinputSelectEffectRefが発火しないため、検索文字列は明示的にクリアする。
        // blurと同様にisInputEmptyでガードし、親へのonChangeInput通知も合わせて行う
        if (!latest.isInputEmpty) {
          latest.setInputValueIfUncontrolled('')
          latest.onChangeInput?.(EMPTY_INPUT_CHANGE_EVENT)
        }
      })
    }

    const getDeletionButtons = () => {
      if (triggerRef.current) {
        const buttons =
          triggerRef.current.querySelectorAll<HTMLButtonElement>(DELETE_BUTTON_CLASSNAME)

        if (buttons.length > 0) {
          const actualButtons = Array.from(buttons)

          return {
            buttons: actualButtons,
            currentIndex: actualButtons.indexOf(document.activeElement as HTMLButtonElement),
          }
        }
      }

      return null
    }

    const focusPrevDeletionButton = () => {
      const result = getDeletionButtons()

      if (!result) return

      const { buttons, currentIndex } = result

      if (currentIndex !== -1) {
        buttons[Math.max(currentIndex - 1, 0)].focus()
      } else if (input?.selectionStart === 0) {
        buttons[buttons.length - 1].focus()
      }
    }

    const focusNextDeletionButton = () => {
      const result = getDeletionButtons()

      if (!result) return

      const { buttons, currentIndex } = result

      if (currentIndex === -1) return

      const nextIndex = currentIndex + 1

      if (nextIndex < buttons.length) {
        buttons[nextIndex].focus()
      } else {
        // キー入力が input に影響しないようにフォーカスタイミングを遅らせる
        latest.focusFrame.request(() => {
          input?.focus()
        })
      }
    }

    const focus = () => {
      latest.onFocus?.()
      setIsExpanded(true)
    }

    const blur = () => {
      if (latest.isExpanded) {
        latest.onBlur?.()
        setIsExpanded(false)

        if (!latest.isInputEmpty) {
          latest.setInputValueIfUncontrolled('')
          latest.onChangeInput?.(EMPTY_INPUT_CHANGE_EVENT)
        }
      }
    }

    return {
      handleDelete: (item: ComboboxItem<T>) => latest.listBoxFunctions.handleDelete(item),
      blur,
      inputCallbackRef: (node: HTMLInputElement | null) => {
        input = node

        if (node) {
          associatedForm = node.form
          associatedForm?.addEventListener('reset', handleReset)
        }

        if (!node) {
          latest.listBoxFunctions.cleanupFrame()
          latest.cleanupAddFrame()
          latest.focusFrame.cancel()
          latest.resetFrame.cancel()
          associatedForm?.removeEventListener('reset', handleReset)
          associatedForm = null
        }
      },
      handleDelegateFocus: () => setIsFocusWithin(true),
      handleDelegateBlur: (e: FocusEvent<HTMLElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocusWithin(false)
        }
      },
      handleDelegateKeyDown: (e: KeyboardEvent<HTMLElement>) => {
        if (latest.isComposing) return

        if (ESCAPE_KEY_REGEX.test(e.key)) {
          if (latest.isExpanded) {
            e.stopPropagation()
          }

          blur()
        } else if (e.key === 'Tab') {
          if (latest.isExpanded) {
            // フォーカスがコンポーネントを抜けるように先に input をフォーカスしておく
            input?.focus()
          }

          blur()
        } else if (ARROW_LEFT_KEY_REGEX.test(e.key)) {
          e.stopPropagation()
          focusPrevDeletionButton()
        } else if (ARROW_RIGHT_KEY_REGEX.test(e.key)) {
          e.stopPropagation()
          focusNextDeletionButton()
        } else if (
          e.key === 'Backspace' &&
          latest.isInputEmpty &&
          latest.selectedItems.length > 0 &&
          latest.selectedItems[latest.selectedItems.length - 1].deletable !== false
        ) {
          e.preventDefault()
          e.stopPropagation()

          const lastItem = latest.selectedItems[latest.selectedItems.length - 1]

          latest.listBoxFunctions.handleDelete(lastItem)
          setHighlighted(true)
          latest.setInputValueIfUncontrolled(getSelectedLabelText(lastItem))
        } else {
          e.stopPropagation()
          input?.focus()
        }

        latest.handleKeyDownListBox(e)
      },
      handleDelegateClick: (e: MouseEvent<HTMLElement>) => {
        if (
          !latest.disabled &&
          !latest.isExpanded &&
          !findDelegateTarget(e, DELETE_BUTTON_CLASSNAME)
        ) {
          focus()
        }
      },
      handleChangeInput: (e: ChangeEvent<HTMLInputElement>) => {
        latest.onChangeInput?.(e)
        latest.setInputValueIfUncontrolled(e.currentTarget.value)
      },
      handleFocusInput: () => {
        if (!latest.isExpanded) {
          focus()
        }
      },
      handleCompositionStart: () => setIsComposing(true),
      handleCompositionEnd: () => setIsComposing(false),
      handleKeyDownInput: (e: KeyboardEvent<HTMLInputElement>) => {
        if (ARROW_UP_AND_DOWN_KEY_REGEX.test(e.key)) {
          // 上下キー入力はリストボックスの activeDescendant の移動に用いるため、input 内では作用させない
          e.preventDefault()
        }
      },
      // HINT: form内にcomboboxを設置 & 検索inputにfocusした状態で
      // アイテムをキーボードで選択し、Enterを押すとinput上でEnterを押したことになるため、
      // submitイベントが発生し、formが送信される場合がある
      handleDelegateKeyPress: (e: KeyboardEvent<HTMLInputElement>) => {
        preventDefaultWithPressEnter(e)
        latest.onKeyPress?.(e)
      },
    }
  }, [latest])

  const listBoxCallbackRef = useAreaClickCallbackRef(
    isExpanded ? [triggerRef] : null,
    functions.blur,
  )

  const localized = useLocalize({
    selectedListAriaLabel: {
      id: 'smarthr-ui/MultiCombobox/selectedListAriaLabel',
      defaultText: '選択済みアイテム',
    },
    requiredMessage: {
      id: 'smarthr-ui/MultiCombobox/requiredMessage',
      defaultText: '1つ以上選択してください',
    },
  })

  // HINT: inputFocusEffectRefとinputSelectEffectRefは発火条件が異なるため分けている。
  // focusは開閉(isExpanded)でも実行するが、選択・クリアは選択済みアイテムの変化時のみ実行する。
  // 1つにまとめると開閉のたびに検索文字列のクリアが走ってしまう
  const inputFocusEffectRef = useLayoutEffectRef(
    (node: HTMLInputElement | null) => {
      if (node && isExpanded) {
        node.focus()
      }
    },
    [isExpanded, actualSelectedItems, isInputControlled],
  )
  const inputSelectEffectRef = useLayoutEffectRef(
    (node: HTMLInputElement | null) => {
      if (!node) {
        return
      }

      if (latest.highlighted) {
        setHighlighted(false)
        node.select()
      } else {
        setInputValueIfUncontrolled('')
      }
    },
    [actualSelectedItems, setInputValueIfUncontrolled, latest],
  )
  // HINT: 検索用inputのnativeバリデーションは検索文字列の有無しか検証できないため、
  // 選択済みアイテムの有無をsetCustomValidityで別途検証する。titleが指定されている場合は
  // 利用者が意図したメッセージを優先する
  const actualRequired = required && actualSelectedItems.length === 0
  const inputValidityEffectRef = useLayoutEffectRef(
    (node: HTMLInputElement | null) => {
      node?.setCustomValidity(actualRequired ? title || localized.requiredMessage : '')
    },
    [actualRequired, title, localized],
  )

  const mergedInputRef = useMergeRefs(
    functions.inputCallbackRef,
    inputFocusEffectRef,
    inputSelectEffectRef,
    inputValidityEffectRef,
    ref,
  )

  const classNames = useMemo(() => {
    const {
      wrapper,
      inputArea,
      selectedList,
      inputWrapper,
      input,
      placeholderEl,
      suffixWrapper,
      suffixIcon,
    } = classNameGenerator()

    return {
      wrapper: wrapper({ className }),
      inputArea: inputArea(),
      selectedList: selectedList(),
      inputWrapper: inputWrapper(),
      input: input(),
      placeholder: placeholderEl(),
      suffixWrapper: suffixWrapper(),
      suffixIcon: suffixIcon(),
    }
  }, [className])

  const errorAttr = error || undefined

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      ref={triggerRef}
      role="group"
      className={classNames.wrapper}
      style={{
        ...style,
        width: typeof width === 'number' ? `${width}px` : width,
      }}
      onClick={functions.handleDelegateClick}
      onFocus={functions.handleDelegateFocus}
      onBlur={functions.handleDelegateBlur}
      onKeyDown={functions.handleDelegateKeyDown}
      onKeyPress={functions.handleDelegateKeyPress}
    >
      {name && actualSelectedItems.length === 0 && (
        <input type="hidden" form={form} name={name} disabled={disabled} value="" />
      )}

      <Scroller className={classNames.inputArea}>
        <ul
          id={selectedListId}
          className={classNames.selectedList}
          aria-label={localized.selectedListAriaLabel}
        >
          {actualSelectedItems.map((selectedItem) => (
            <li key={`${getSelectedLabelText(selectedItem)}-${selectedItem.value}`}>
              {name && (
                <input
                  type="hidden"
                  form={form}
                  name={name}
                  disabled={disabled}
                  value={selectedItem.value}
                />
              )}
              <MultiSelectedItem
                disabled={disabled}
                item={selectedItem}
                enableEllipsis={selectedItemEllipsis}
                handleDelete={functions.handleDelete}
              />
            </li>
          ))}
        </ul>

        <div className={classNames.inputWrapper}>
          <input
            {...rest}
            ref={mergedInputRef}
            role="combobox"
            type="text"
            form={form}
            // HINT: 検索文字列はフォームの送信対象ではないため、nameは設定しない。選択値はhidden inputで送信する
            // nameが無くてもa11y上の不利益は無い。ラベルとの関連付けや必須・入力検証はnameに依存せず、
            // ブラウザの入力補完はautoComplete="off"を既定値にしており前提にしていない
            // HINT: SingleComboboxとは違い、選択済みの場合別途SelectedItemが表示されるため、Inputは空になる
            // actualRequiredはアイテムが選択されているか？も同時に検証するため、requiredがtrueの場合でも
            // 選択済みアイテムがある場合はactualRequiredはfalseになる
            // requiredにすると選択アイテムがあるのにsubmitできなくなる
            required={actualRequired}
            disabled={disabled}
            value={inputValue}
            autoComplete={autoComplete ?? 'off'}
            tabIndex={0}
            title={title}
            className={classNames.input}
            aria-activedescendant={activeOption?.id}
            aria-controls={`${listBoxId} ${selectedListId}`}
            aria-haspopup="listbox"
            aria-expanded={isExpanded}
            aria-invalid={errorAttr}
            aria-disabled={disabled}
            aria-autocomplete="list"
            data-smarthr-ui-input-error={errorAttr}
            data-smarthr-ui-input="true"
            onChange={functions.handleChangeInput}
            onFocus={functions.handleFocusInput}
            onCompositionStart={functions.handleCompositionStart}
            onCompositionEnd={functions.handleCompositionEnd}
            onKeyDown={functions.handleKeyDownInput}
          />
        </div>

        {actualSelectedItems.length === 0 && placeholder && !isExpanded && (
          <p className={classNames.placeholder}>{placeholder}</p>
        )}
      </Scroller>

      <MemoizedCaretDown disabled={disabled} isExpanded={isExpanded} classNames={classNames} />

      <ListBox {...listBoxProps} callbackRef={listBoxCallbackRef} />
    </div>
  )
}

const MemoizedCaretDown = memo<{
  disabled: boolean
  isExpanded: boolean
  classNames: {
    suffixWrapper: string
    suffixIcon: string
  }
}>(({ disabled, isExpanded, classNames }) => {
  const theme = useTheme()
  const caretIconColor = isExpanded
    ? theme.textColor.black
    : disabled
      ? theme.textColor.disabled
      : theme.textColor.grey

  return (
    <div className={classNames.suffixWrapper}>
      <FaCaretDownIcon color={caretIconColor} className={classNames.suffixIcon} />
    </div>
  )
})
