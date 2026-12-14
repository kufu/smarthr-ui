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
import { RejectedFilesMessage, splitFilesByAccept } from '../../../libs/acceptFiles'
import { Button } from '../../Button'
import { FormErrorMessage } from '../../FormGroup'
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
    // HINT: 枠内は中央寄せだが、メッセージが折り返した場合に読みやすいよう文章は左寄せにする。
    // childrenとボタンの間隔を変えないよう、wrapperのgapではなくメッセージ自身の余白で間隔を空ける
    rejectedMessage: [
      'smarthr-ui-DropZone-rejectedMessage',
      'shr-my-0.5 shr-max-w-full shr-text-left',
    ],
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

// HINT: input[accept]はファイル選択ダイアログのフィルタとしてのみ機能し、ドラッグ&ドロップには
// ブラウザが適用しないため、ドロップされたファイルにも同等のフィルタをかける
const NO_REJECTED_FILES: File[] = []

const filterFilesByAccept = (files: FileList, accept: string | undefined) => {
  const { accepted, rejected } = splitFilesByAccept(Array.from(files), accept)

  if (rejected.length === 0) {
    return { acceptedFiles: files, rejected: NO_REJECTED_FILES }
  }

  const buff = new DataTransfer()
  accepted.forEach((file) => buff.items.add(file))

  return { acceptedFiles: buff.files, rejected }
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
  // HINT: ドラッグ&ドロップされたファイルのうち、acceptに一致せず除外したもの。
  // DropZoneはFormControlで囲まれずに使われることも多いため、除外したことを自身の中に表示する
  const [rejectedFiles, setRejectedFiles] = useState(NO_REJECTED_FILES)
  // Safari 15.3 以下において、input.files への直接代入時に onChange が発火することを防ぐためのフラグ
  const isUpdatingFilesRef = useRef(false)
  const selectButtonId = useId()
  const rejectedMessageId = useId()

  const classNames = useMemo(() => {
    const { wrapper, button, rejectedMessage } = classNameGenerator()
    return {
      wrapper: wrapper({ className }),
      button: button(),
      rejectedMessage: rejectedMessage(),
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
          const { acceptedFiles, rejected } = filterFilesByAccept(
            e.dataTransfer.files,
            latest.accept,
          )
          const input = e.currentTarget.querySelector<HTMLInputElement>(inputFileSelector)

          if (input) {
            isUpdatingFilesRef.current = true
            input.files = acceptedFiles
            isUpdatingFilesRef.current = false
          }

          setRejectedFiles(rejected)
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
          // HINT: ファイル選択ダイアログではacceptに一致しないファイルを選べないため、表示済みのメッセージを消す
          setRejectedFiles(NO_REJECTED_FILES)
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
  const hasRejectedFiles = rejectedFiles.length > 0
  // HINT: 利用者が指定したaria-describedbyを残したまま、除外のメッセージを入力要素に関連付ける
  const describedby =
    [rest['aria-describedby'], hasRejectedFiles ? rejectedMessageId : undefined]
      .filter(Boolean)
      .join(' ') || undefined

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
      {/* HINT: FormControlと同じく「説明 → エラー → 操作」の順に並べる。
          除外後の値自体は正常なため、aria-invalidやボタンのエラー表示は変えない */}
      {hasRejectedFiles && (
        <div id={rejectedMessageId} className={classNames.rejectedMessage}>
          <FormErrorMessage>
            <RejectedFilesMessage files={rejectedFiles} />
          </FormErrorMessage>
        </div>
      )}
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
          aria-describedby={describedby}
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
