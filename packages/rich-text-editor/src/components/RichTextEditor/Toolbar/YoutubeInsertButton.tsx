'use client'

import {
  type FC,
  type FormEvent,
  type KeyboardEvent,
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Button, Cluster, FaCirclePlayIcon, FormControl, Input, Stack } from 'smarthr-ui'

import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'
import { useIntl } from '../../../intl'
import { useRichTextEditorContext } from '../context/RichTextEditorContext'
import { normalizeYoutubeUrl } from '../extensions/youtubeUrl'
import { useToolbarDropdown } from '../hooks/useToolbarDropdown'

import { ToolbarButton } from './ToolbarButton'
import { useInsertDialogOpener } from './useInsertDialogOpener'

import type { RovingButtonProps } from '../hooks/useRovingToolbar'

const TRIGGER_ICON = <FaCirclePlayIcon />
type Props = RovingButtonProps & {
  disabled?: boolean
}

export const YoutubeInsertButton: FC<Props> = memo(
  ({ tabIndex = -1, disabled, onKeyDown: onKeyDownProp, onFocus: onFocusProp, ref: refProp }) => {
    const { editor } = useRichTextEditorContext()
    const { localize } = useIntl()
    const { isOpen, setIsOpen, openFrom, restoreFocus, triggerRef, renderDropdown } =
      useToolbarDropdown({
        disabled,
      })
    const mergedTriggerRef = useMergeRefs(triggerRef, refProp)
    const [url, setUrl] = useState('')
    const [error, setError] = useState('')
    const popupRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    const label = localize({
      id: 'smarthr-ui/RichTextEditor/youtube',
      defaultText: 'YouTube動画を埋め込む',
    })
    const urlLabelText = localize({
      id: 'smarthr-ui/RichTextEditor/youtubeUrlLabel',
      defaultText: 'YouTube URL',
    })
    const urlHelpText = localize({
      id: 'smarthr-ui/RichTextEditor/youtubeUrlHelp',
      defaultText: 'youtube.com または youtu.be のURLを入力してください。',
    })
    const embedText = localize({
      id: 'smarthr-ui/RichTextEditor/youtubeEmbedButton',
      defaultText: '埋め込む',
    })
    const requiredMessage = localize({
      id: 'smarthr-ui/RichTextEditor/youtubeUrlRequired',
      defaultText: 'URLが入力されていません。',
    })
    const invalidMessage = localize({
      id: 'smarthr-ui/RichTextEditor/youtubeInvalidUrl',
      defaultText: 'YouTube動画のURLを入力してください。',
    })

    const latest = useLatest({
      editor,
      url,
      requiredMessage,
      invalidMessage,
      onKeyDown: onKeyDownProp,
      setIsOpen,
      restoreFocus,
    })

    const functions = useMemo(() => {
      const closePopup = () => {
        latest.setIsOpen(false)
        latest.restoreFocus()
      }

      return {
        handleTriggerClick: () => latest.setIsOpen((prev) => !prev),
        handleSubmit: (e: FormEvent<HTMLFormElement>) => {
          e.preventDefault()
          e.stopPropagation()
          const trimmed = latest.url.trim()
          if (!trimmed) {
            setError(latest.requiredMessage)
            return
          }
          const normalized = normalizeYoutubeUrl(trimmed)
          if (!normalized) {
            setError(latest.invalidMessage)
            return
          }
          latest.editor.chain().focus().setYoutubeVideo(normalized).run()
          latest.setIsOpen(false)
        },
        handlePopupKeyDown: (e: KeyboardEvent) => {
          if (e.key === 'Escape') {
            e.preventDefault()
            e.stopPropagation()
            closePopup()
          }
        },
        handleTriggerKeyDown: (e: KeyboardEvent) => {
          switch (e.key) {
            case 'Enter':
            case ' ':
            case 'ArrowDown':
              e.preventDefault()
              e.stopPropagation()
              latest.setIsOpen(true)
              break
            default:
              latest.onKeyDown?.(e)
          }
        },
      }
    }, [latest])

    useInsertDialogOpener(editor, 'youtube', openFrom)

    // ポップアップ表示時にURL Inputへフォーカス、閉じたら入力をリセット
    useEffect(() => {
      if (isOpen) {
        requestAnimationFrame(() => {
          inputRef.current?.focus()
        })
      } else {
        // oxlint-disable-next-line react/set-state-in-effect -- 開閉に合わせたstateのリセット。見直しは #7967 で扱う
        setUrl('')
        setError('')
      }
    }, [isOpen])

    return (
      <>
        <ToolbarButton
          ref={mergedTriggerRef}
          disabled={disabled}
          tabIndex={tabIndex}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          onClick={functions.handleTriggerClick}
          onKeyDown={functions.handleTriggerKeyDown}
          onFocus={onFocusProp}
          icon={TRIGGER_ICON}
          label={label}
        />
        {renderDropdown(
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- dialog要素は要素のAPI(show()・showModal())で開閉する前提で、開閉・配置・フォーカスの管理を独自に行うこの実装とは仕組みが異なるため
          <div ref={popupRef} role="dialog" className="shr-rte-p-1" aria-label={label}>
            <form
              noValidate
              onSubmit={functions.handleSubmit}
              onKeyDown={functions.handlePopupKeyDown}
            >
              <Stack gap={0.75}>
                <FormControl
                  errorMessages={error || undefined}
                  label={urlLabelText}
                  helpMessage={urlHelpText}
                >
                  <Input
                    ref={inputRef}
                    type="url"
                    name="youtubeUrl"
                    value={url}
                    error={Boolean(error)}
                    width="100%"
                    onChange={(e) => {
                      setUrl(e.target.value)
                      if (error) setError('')
                    }}
                  />
                </FormControl>
                <Cluster justify="flex-end">
                  <Button type="submit" variant="primary" size="S">
                    {embedText}
                  </Button>
                </Cluster>
              </Stack>
            </form>
          </div>,
        )}
      </>
    )
  },
)
