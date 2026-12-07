'use client'

import {
  type ChangeEvent,
  type DragEvent,
  type FC,
  type MouseEvent,
  type Ref,
  memo,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { tv } from 'tailwind-variants'

import { useLatest } from '../../../hooks/useLatest'
import { Localizer } from '../../../intl'
import { Button } from '../../Button'
import { FaFolderOpenIcon } from '../../Icon'
import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import type { ExtendElementPropsWithoutRef } from '../../../types'

const classNameGenerator = tv({
  slots: {
    wrapper: [
      'smarthr-ui-DropZone',
      'shr-relative',
      'shr-border-shorthand shr-flex shr-flex-col shr-items-center shr-justify-center shr-bg-column shr-p-2.5',
      'has-[.smarthr-ui-DropZone-Button[aria-disabled]]:shr-cursor-not-allowed',
      '[&:not([data-files-dragged-over])]:shr-border-dashed',
      'data-[files-dragged-over]:shr-border-main',
    ],
    button: ['smarthr-ui-DropZone-Button', 'data-[error]:shr-border-danger'],
  },
})

type Props = ExtendElementPropsWithoutRef<
  'div',
  {
    /**
     * ボタンまたはドラッグ&ドロップでファイルが追加された時に発火するコールバック関数
     */
    onSelectFiles: (
      e: DragEvent<HTMLElement> | ChangeEvent<HTMLInputElement>,
      files: FileList | null,
    ) => void
    /**
     * 許可するファイル型を表す1つ以上の固有ファイル型指定子
     * （カンマ区切りで拡張子・MIMEタイプ・MIMEタイプの大分類を指定する input[accept] と同じ構文。
     * 大文字・小文字は区別しません。ドラッグ&ドロップで追加したファイルにも適用されます）
     */
    accept?: string
    /** 複数ファイルを選択できるかどうか */
    multiple?: boolean
    name?: string
    disabled?: boolean
    /** フォームにエラーがあるかどうか */
    error?: boolean
    /** ファイル選択ボタンのラベル */
    selectButtonLabel?: string
    /** input[type="file"]要素へのref */
    ref?: Ref<HTMLInputElement>
  },
  { omit: 'type' | 'tabIndex' | 'aria-invalid' | 'aria-label' | 'aria-labelledby' | 'onChange' }
>

const overrideEventDefault = (e: DragEvent<HTMLElement>) => {
  e.preventDefault()
  e.stopPropagation()
}

const matchesAcceptPattern = (file: File, pattern: string) => {
  // HINT: accept属性の値はHTML仕様上case-insensitiveに扱うべきもの
  const lowerPattern = pattern.toLowerCase()

  if (lowerPattern.startsWith('.')) {
    return file.name.toLowerCase().endsWith(lowerPattern)
  }

  const fileType = file.type.toLowerCase()

  if (lowerPattern.endsWith('/*')) {
    return fileType.startsWith(lowerPattern.slice(0, -1))
  }
  return fileType === lowerPattern
}

// HINT: input[accept]はファイル選択ダイアログのフィルタとしてのみ機能し、ドラッグ&ドロップには
// ブラウザが適用しないため、同じ構文(カンマ区切りの拡張子/MIMEタイプ/MIMEタイプの大分類)を
// ここで解釈してドロップされたファイルにも同等のフィルタをかける
const filterFilesByAccept = (files: FileList, accept: string | undefined): FileList => {
  const patterns = (accept ?? '')
    .split(',')
    .map((pattern) => pattern.trim())
    .filter(Boolean)

  if (patterns.length === 0) {
    return files
  }

  const buff = new DataTransfer()
  Array.from(files)
    .filter((file) => patterns.some((pattern) => matchesAcceptPattern(file, pattern)))
    .forEach((file) => buff.items.add(file))

  return buff.files
}

export const ActualDropZone: FC<Props> = ({
  children,
  onSelectFiles,
  multiple = true,
  disabled,
  error,
  selectButtonLabel,
  className,
  accept,
  ...rest
}) => {
  const [filesDraggedOver, setFilesDraggedOver] = useState(false)
  // Safari 15.3 以下において、input.files への直接代入時に onChange が発火することを防ぐためのフラグ
  const isUpdatingFilesRef = useRef(false)
  const selectButtonId = useId()

  const classNames = useMemo(() => {
    const { wrapper, button } = classNameGenerator()
    return {
      wrapper: wrapper({ className }),
      button: button(),
    }
  }, [className])

  const latest = useLatest({ onSelectFiles, accept })

  const functions = useMemo(() => {
    const inputFileSelector = 'input[type="file"][data-smarthr-ui-input="true"]'

    return {
      handleDrop: (e: DragEvent<HTMLElement>) => {
        overrideEventDefault(e)
        setFilesDraggedOver(false)

        if (e.dataTransfer.types.includes('Files')) {
          const acceptedFiles = filterFilesByAccept(e.dataTransfer.files, latest.accept)
          const input = e.currentTarget.querySelector<HTMLInputElement>(inputFileSelector)

          if (input) {
            isUpdatingFilesRef.current = true
            input.files = acceptedFiles
            isUpdatingFilesRef.current = false
          }
          latest.onSelectFiles(e, acceptedFiles)
        }
      },
      handleDragOver: (e: DragEvent<HTMLElement>) => {
        overrideEventDefault(e)
        setFilesDraggedOver(true)
      },
      handleDragLeave: () => {
        setFilesDraggedOver(false)
      },
      handleChange: (e: ChangeEvent<HTMLInputElement>) => {
        if (!isUpdatingFilesRef.current) {
          latest.onSelectFiles(e, e.target.files)
        }
      },
      handleClickButton: (e: MouseEvent<HTMLButtonElement>) => {
        e.currentTarget
          .closest('.smarthr-ui-DropZone')
          ?.querySelector<HTMLInputElement>(inputFileSelector)
          ?.click()
      },
    }
  }, [latest])

  const errorAttr = error || undefined

  return (
    <div
      role="presentation"
      className={classNames.wrapper}
      data-files-dragged-over={filesDraggedOver || undefined}
      onDrop={functions.handleDrop}
      onDragOver={functions.handleDragOver}
      onDragLeave={functions.handleDragLeave}
    >
      {children}
      <SelectButton
        id={selectButtonId}
        disabled={disabled}
        error={error}
        className={classNames.button}
        handleClick={functions.handleClickButton}
        label={selectButtonLabel}
      />
      <VisuallyHiddenText>
        <input
          {...rest}
          type="file"
          disabled={disabled}
          accept={accept}
          multiple={multiple}
          tabIndex={-1}
          aria-invalid={errorAttr}
          aria-labelledby={selectButtonId}
          data-smarthr-ui-input-error={errorAttr}
          data-smarthr-ui-input="true"
          onChange={functions.handleChange}
        />
      </VisuallyHiddenText>
    </div>
  )
}

const SelectButton = memo<{
  id: string
  label?: string
  disabled?: boolean
  error?: boolean
  handleClick: (e: MouseEvent<HTMLButtonElement>) => void
  className: string
}>(({ label, error, handleClick, ...rest }) => (
  <Button
    {...rest}
    data-error={error || undefined}
    onClick={handleClick}
    prefix={<FaFolderOpenIcon />}
  >
    {label || <Localizer id="smarthr-ui/DropZone/selectButtonLabel" defaultText="ファイルを選択" />}
  </Button>
))
