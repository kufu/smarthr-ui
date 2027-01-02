'use client'

import {
  type ChangeEvent,
  type FC,
  type KeyboardEvent,
  memo,
  useMemo,
  useRef,
  useState,
} from 'react'
import { FaImageIcon } from 'smarthr-ui'

import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'
import { useIntl } from '../../../intl'
import { tv } from '../../../libs/tv'
import { useRichTextEditorContext } from '../context/RichTextEditorContext'
import { DEFAULT_MIME_TYPES, matchesMimeType } from '../extensions/Image/mimeTypes'
import { uploadAndInsertImage } from '../extensions/Image/uploadAndInsertImage'
import { useToolbarDropdown } from '../hooks/useToolbarDropdown'

import { ImageUrlPopover } from './ImageUrlPopover'
import { ToolbarButton } from './ToolbarButton'
import { useInsertDialogOpener } from './useInsertDialogOpener'

import type { RovingButtonProps } from '../hooks/useRovingToolbar'
import type { DropdownAnchor } from '../hooks/useToolbarDropdown'

const classNameGenerator = tv({
  slots: {
    menu: 'shr-rte-flex shr-rte-flex-col shr-rte-py-0.25',
    menuItem: [
      'shr-rte-cursor-pointer shr-rte-whitespace-nowrap shr-rte-border-none shr-rte-bg-transparent shr-rte-px-0.75 shr-rte-py-0.5 shr-rte-text-left shr-rte-text-sm shr-rte-text-black',
      'hover:shr-rte-bg-white-darken',
      'focus-visible:shr-rte-focus-indicator',
    ],
  },
})

const CLASS_NAMES = (() => {
  const { menu, menuItem } = classNameGenerator()

  return {
    menu: menu(),
    menuItem: menuItem(),
  }
})()

const TRIGGER_ICON = <FaImageIcon />

type Props = RovingButtonProps & {
  disabled?: boolean
}

export const ImageInsertButton: FC<Props> = memo(
  ({ tabIndex = -1, disabled, onKeyDown, onFocus, ref: refProp }) => {
    const { editor, hasImageUpload, getImageUploadHandlers, acceptedMimeTypes } =
      useRichTextEditorContext()
    const { localize } = useIntl()
    const [view, setView] = useState<'menu' | 'url'>('menu')
    const { isOpen, setIsOpen, openFrom, restoreFocus, triggerRef, renderDropdown } =
      useToolbarDropdown({
        layoutKey: view,
        disabled,
      })
    const mergedTriggerRef = useMergeRefs(triggerRef, refProp)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const menuRef = useRef<HTMLDivElement>(null)

    const mimeTypes = acceptedMimeTypes ?? DEFAULT_MIME_TYPES

    const latest = useLatest({
      editor,
      mimeTypes,
      isOpen,
      view,
      onKeyDown,
      getImageUploadHandlers,
      setIsOpen,
      openFrom,
      restoreFocus,
    })

    const functions = useMemo(() => {
      const focusFirstItem = () => {
        requestAnimationFrame(() => {
          menuRef.current?.querySelector<HTMLButtonElement>('button')?.focus()
        })
      }
      const openMenu = (focusFirst: boolean) => {
        setView('menu')
        latest.setIsOpen(true)

        if (focusFirst) focusFirstItem()
      }

      return {
        openFromAnchor: (anchor: DropdownAnchor) => {
          setView('menu')
          latest.openFrom(anchor)
          focusFirstItem()
        },
        handleClick: () => {
          if (latest.isOpen) latest.setIsOpen(false)
          else openMenu(false)
        },
        handleTriggerKeyDown: (e: KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            e.stopPropagation()

            if (latest.isOpen && latest.view === 'url') latest.setIsOpen(false)
            else openMenu(true)

            return
          }

          latest.onKeyDown?.(e)
        },
        handleUploadClick: () => {
          latest.setIsOpen(false)
          latest.restoreFocus()
          fileInputRef.current?.click()
        },
        handleUrlClick: () => {
          setView('url')
        },
        handleFileChange: (e: ChangeEvent<HTMLInputElement>) => {
          const file = e.target.files?.[0]
          const { onImageUpload, onImageUploadError } = latest.getImageUploadHandlers()
          // accept 属性はダイアログの絞り込みヒントでしかなく利用者が回避できるため、
          // D&D・貼り付けと同じく選ばれたファイルの MIME type を確認する。
          // ダイアログはドロップダウンを閉じてから開くので、disabled で閉じる仕組みでは止まらない
          if (
            file &&
            onImageUpload &&
            latest.editor.isEditable &&
            matchesMimeType(file.type, latest.mimeTypes)
          ) {
            // oxlint-disable-next-line typescript/no-floating-promises -- 完了を待たずに処理を続ける。失敗は、uploadAndInsertImageの中でonImageUploadErrorに通知している
            uploadAndInsertImage(latest.editor, file, null, onImageUpload, onImageUploadError)
          }
          if (e.target) {
            e.target.value = ''
          }
        },
        handleUrlInsert: (src: string) => {
          latest.editor
            .chain()
            .focus()
            .insertContent({ type: 'image', attrs: { src, alt: '' } })
            .run()
          latest.setIsOpen(false)
        },
        handleUrlCancel: () => {
          latest.setIsOpen(false)
          latest.restoreFocus()
        },
        handleMenuKeyDown: (e: KeyboardEvent) => {
          const buttons = menuRef.current?.querySelectorAll<HTMLButtonElement>('button')
          if (!buttons) return
          const idx = Array.from(buttons).indexOf(e.currentTarget as HTMLButtonElement)

          switch (e.key) {
            case 'ArrowDown':
              e.preventDefault()
              e.stopPropagation()
              buttons[(idx + 1) % buttons.length]?.focus()
              break
            case 'ArrowUp':
              e.preventDefault()
              e.stopPropagation()
              buttons[(idx - 1 + buttons.length) % buttons.length]?.focus()
              break
            // ポータルは body 末尾にあり Tab の既定の移動先が無いため、Escape と同じくトリガーへ戻す
            case 'Escape':
            case 'Tab':
              e.preventDefault()
              e.stopPropagation()
              latest.setIsOpen(false)
              latest.restoreFocus()
              break
          }
        },
      }
    }, [latest])

    useInsertDialogOpener(editor, 'image', functions.openFromAnchor)

    const label = localize({ id: 'smarthr-ui/RichTextEditor/image', defaultText: '画像を挿入' })
    const uploadLabel = localize({
      id: 'smarthr-ui/RichTextEditor/imageFromFile',
      defaultText: 'ファイルを選択',
    })
    const urlLabel = localize({
      id: 'smarthr-ui/RichTextEditor/imageFromUrl',
      defaultText: 'URLから挿入',
    })

    return (
      <>
        <ToolbarButton
          ref={mergedTriggerRef}
          disabled={disabled}
          tabIndex={tabIndex}
          aria-expanded={isOpen}
          aria-haspopup={isOpen && view === 'url' ? 'dialog' : 'menu'}
          onKeyDown={functions.handleTriggerKeyDown}
          onFocus={onFocus}
          onClick={functions.handleClick}
          icon={TRIGGER_ICON}
          label={label}
        />
        {renderDropdown(
          view === 'url' ? (
            <ImageUrlPopover
              handleInsert={functions.handleUrlInsert}
              handleCancel={functions.handleUrlCancel}
            />
          ) : (
            <div ref={menuRef} role="menu" className={CLASS_NAMES.menu} aria-label={label}>
              {hasImageUpload && (
                <button
                  role="menuitem"
                  type="button"
                  className={CLASS_NAMES.menuItem}
                  onClick={functions.handleUploadClick}
                  onKeyDown={functions.handleMenuKeyDown}
                >
                  {uploadLabel}
                </button>
              )}
              <button
                role="menuitem"
                type="button"
                className={CLASS_NAMES.menuItem}
                onClick={functions.handleUrlClick}
                onKeyDown={functions.handleMenuKeyDown}
              >
                {urlLabel}
              </button>
            </div>
          ),
        )}
        {/* eslint-disable-next-line smarthr-ui/a11y-input-in-form-control */}
        <input
          ref={fileInputRef}
          type="file"
          name="imageFile"
          accept={mimeTypes.join(',')}
          tabIndex={-1}
          className="shr-rte-hidden"
          aria-hidden="true"
          onChange={functions.handleFileChange}
        />
      </>
    )
  },
)
