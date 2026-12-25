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
import { splitFilesByAccept } from '../../../libs/splitFilesByAccept'
import { Button } from '../../Button'
import { FaFolderOpenIcon } from '../../Icon'
import { NotificationBar } from '../../NotificationBar'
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
    // HINT: wrapperのpadding(shr-p-2.5)を打ち消して枠の上端に沿わせ、下には同じ幅の余白を取る
    rejectedNotice: '-shr-mx-2.5 -shr-mt-2.5 shr-mb-2.5 shr-self-stretch',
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

const filterFilesByAccept = (files: FileList, accept: string | undefined) => {
  const { accepted, rejected } = splitFilesByAccept(Array.from(files), accept)

  if (!accept) {
    return { acceptedFiles: files, rejectedCount: rejected.length }
  }

  const buff = new DataTransfer()
  accepted.forEach((file) => buff.items.add(file))

  return { acceptedFiles: buff.files, rejectedCount: rejected.length }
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
  'aria-describedby': orgDescribedby,
  ...rest
}) => {
  const [filesDraggedOver, setFilesDraggedOver] = useState(false)
  // Safari 15.3 以下において、input.files への直接代入時に onChange が発火することを防ぐためのフラグ
  const isUpdatingFilesRef = useRef(false)
  const selectButtonId = useId()
  // HINT: acceptに一致せず除外したファイルの件数。0の場合は通知を表示しない。
  // noticeKeyは、同じ件数が続けて除外された場合も、通知を作り直して再度読み上げるために使う
  const [rejected, setRejected] = useState({ count: 0, noticeKey: 0 })
  const rejectedMessageId = useId()

  const classNames = useMemo(() => {
    const { wrapper, rejectedNotice, button } = classNameGenerator()
    return {
      wrapper: wrapper({ className }),
      rejectedNotice: rejectedNotice(),
      button: button(),
    }
  }, [className])

  const latest = useLatest({ onSelectFiles, accept, selectButtonId })

  const functions = useMemo(() => {
    const inputFileSelector = 'input[type="file"][data-smarthr-ui-input="true"]'

    // HINT: 0を渡すと、表示中の通知を消す
    const updateRejectedCount = (count: number) => {
      setRejected((current) => {
        if (count > 0) {
          return { count, noticeKey: current.noticeKey + 1 }
        }

        return current.count > 0 ? { ...current, count: 0 } : current
      })
    }

    return {
      handleDrop: (e: DragEvent<HTMLElement>) => {
        overrideEventDefault(e)
        setFilesDraggedOver(false)

        if (e.dataTransfer.types.includes('Files')) {
          const { acceptedFiles, rejectedCount } = filterFilesByAccept(
            e.dataTransfer.files,
            latest.accept,
          )
          const input = e.currentTarget.querySelector<HTMLInputElement>(inputFileSelector)

          if (input) {
            isUpdatingFilesRef.current = true
            input.files = acceptedFiles
            isUpdatingFilesRef.current = false
          }

          updateRejectedCount(rejectedCount)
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
          updateRejectedCount(0)
          latest.onSelectFiles(e, e.target.files)
        }
      },
      handleClickButton: (e: MouseEvent<HTMLButtonElement>) => {
        e.currentTarget
          .closest('.smarthr-ui-DropZone')
          ?.querySelector<HTMLInputElement>(inputFileSelector)
          ?.click()
      },
      handleCloseRejectedNotice: () => {
        updateRejectedCount(0)
        // HINT: 閉じるボタンが消えてフォーカスが失われるため、ファイル選択ボタンに戻す
        document.getElementById(latest.selectButtonId)?.focus()
      },
    }
  }, [latest])

  const errorAttr = error || undefined
  const hasRejectedFiles = rejected.count > 0
  // HINT: 利用者が指定したaria-describedbyを残したまま、通知を入力要素に関連付ける
  const describedby = hasRejectedFiles
    ? [orgDescribedby, rejectedMessageId].filter(Boolean).join(' ')
    : orgDescribedby

  return (
    <div
      role="presentation"
      className={classNames.wrapper}
      data-files-dragged-over={filesDraggedOver || undefined}
      onDrop={functions.handleDrop}
      onDragOver={functions.handleDragOver}
      onDragLeave={functions.handleDragLeave}
    >
      {hasRejectedFiles && (
        <div key={rejected.noticeKey} className={classNames.rejectedNotice}>
          {/* HINT: 除外後の値自体は正常なため、割り込まずに読み上げる */}
          <NotificationBar
            role="status"
            type="warning"
            bold
            onClose={functions.handleCloseRejectedNotice}
          >
            {/* HINT: 閉じるボタンの名前が入力要素の説明に含まれないよう、メッセージ部分だけを関連付ける */}
            <span id={rejectedMessageId}>
              <Localizer
                id="smarthr-ui/DropZone/rejectedFilesMessage"
                defaultText="対応していない形式のファイル{count}件を選択から外しました。"
                values={{ count: rejected.count }}
              />
            </span>
          </NotificationBar>
        </div>
      )}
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
