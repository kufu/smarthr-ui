'use client'

import { type FC, type FormEvent, type KeyboardEvent, memo, useMemo, useState } from 'react'
import { Button, Cluster, FormControl, Input, Stack } from 'smarthr-ui'

import { useLatest } from '../../../hooks/useLatest'
import { useIntl } from '../../../intl'

import { isHttpUrl } from './urlValidation'

const DIALOG_CLASS_NAME = 'shr-rte-box-border shr-rte-w-[20em] shr-rte-max-w-full shr-rte-p-1'

type Props = {
  handleInsert: (src: string) => void
  handleCancel: () => void
}

export const ImageUrlPopover: FC<Props> = memo(({ handleInsert, handleCancel }) => {
  const { localize } = useIntl()
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  const requiredMessage = localize({
    id: 'smarthr-ui/RichTextEditor/imageUrlRequired',
    defaultText: 'URLが入力されていません。',
  })
  const invalidMessage = localize({
    id: 'smarthr-ui/RichTextEditor/imageUrlInvalid',
    defaultText: 'URLの形式が正しくありません。',
  })

  const latest = useLatest({ url, requiredMessage, invalidMessage, handleInsert, handleCancel })

  const functions = useMemo(
    () => ({
      focusOnMount: (node: HTMLInputElement | null) => {
        if (!node) return

        // 開いた直後は位置を測る間 visibility:hidden で、フォーカスを受け付けない
        const frame = requestAnimationFrame(() => node.focus())

        return () => cancelAnimationFrame(frame)
      },
      handleSubmit: (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        e.stopPropagation()

        const trimmed = latest.url.trim()

        if (!trimmed) {
          setError(latest.requiredMessage)

          return
        }

        if (!isHttpUrl(trimmed)) {
          setError(latest.invalidMessage)

          return
        }

        latest.handleInsert(trimmed)
      },
      handleKeyDown: (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          latest.handleCancel()
        }
      },
    }),
    [latest],
  )

  const titleText = localize({
    id: 'smarthr-ui/RichTextEditor/imageFromUrl',
    defaultText: 'URLから挿入',
  })
  const urlLabelText = localize({
    id: 'smarthr-ui/RichTextEditor/imageUrlLabel',
    defaultText: '画像URL',
  })
  const urlHelpText = localize({
    id: 'smarthr-ui/RichTextEditor/imageUrlHelp',
    defaultText: 'http:// または https:// から始まるURLを入力してください。',
  })
  const insertText = localize({
    id: 'smarthr-ui/RichTextEditor/imageInsertButton',
    defaultText: '挿入',
  })

  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- dialog要素は要素のAPI(show()・showModal())で開閉する前提で、開閉・配置・フォーカスの管理を独自に行うこの実装とは仕組みが異なるため
    <div role="dialog" className={DIALOG_CLASS_NAME} aria-label={titleText}>
      <form noValidate onSubmit={functions.handleSubmit} onKeyDown={functions.handleKeyDown}>
        <Stack gap={0.75}>
          <FormControl
            errorMessages={error || undefined}
            label={urlLabelText}
            helpMessage={urlHelpText}
          >
            <Input
              ref={functions.focusOnMount}
              type="url"
              name="imageUrl"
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
              {insertText}
            </Button>
          </Cluster>
        </Stack>
      </form>
    </div>
  )
})
