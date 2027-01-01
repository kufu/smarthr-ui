'use client'

import { type ChangeEvent, type FC, useId, useMemo, useRef, useState } from 'react'

import { useAnimationFrame } from '../../../hooks/client/useAnimationFrame'
import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'
import { splitFilesByAccept } from '../../../libs/splitFilesByAccept'
import { Stack } from '../../Layout'
import { Groupbox } from '../../Panel'

import { canUseDownloadAttribute } from './DownloadAnchorButton'
import { FilePreviewDialog } from './FilePreviewDialog'
import { RejectedFilesNotice } from './RejectedFilesNotice'
import { FileListItem, LabelRender, StyledFaFolderOpenIcon } from './parts'
import { classNameGenerator } from './style'
import { useRejectedFiles } from './useRejectedFiles'

import type { ExistingFile, LowerProps } from '../types'

const BASE_COLUMN_PADDING = { block: 0.5, inline: 1 } as const

type Props = Omit<LowerProps, 'multiple'>

export const InputFileMultiplyAppendable: FC<Props> = ({
  className,
  variant,
  size,
  label,
  hasFileList = true,
  previewable,
  onChange,
  disabled,
  error,
  defaultExistingFiles,
  onDeleteExistingFile,
  accept,
  'aria-describedby': orgDescribedby,
  ref,
  ...rest
}) => {
  const [files, setFiles] = useState<File[]>([])
  const [existingFiles, setExistingFiles] = useState<ExistingFile[]>(
    () => defaultExistingFiles ?? [],
  )
  const [previewFile, setPreviewFile] = useState<File | ExistingFile | null>(null)
  const { rejectedCount, rejectedNoticeKey, rejectedMessageId, describedby, setRejectedCount } =
    useRejectedFiles(orgDescribedby)
  const labelId = useId()

  const classNames = useMemo(() => {
    const { wrapper, fileList, fileItem, inputWrapper, input, prefix } = classNameGenerator()

    return {
      wrapper: wrapper({ className }),
      inputWrapper: inputWrapper({ variant, size }),
      fileList: fileList(),
      fileItem: fileItem(),
      input: input(),
      prefix: prefix(),
    }
  }, [variant, size, className])

  // Safari において、input.files への直接代入時に onChange が発火することを防ぐためのフラグ
  const isUpdatingFilesRef = useRef(false)
  const resetFrame = useAnimationFrame()

  const latest = useLatest({
    onChange,
    files,
    existingFiles,
    onDeleteExistingFile,
    previewFile,
    accept,
    resetFrame,
    setRejectedCount,
  })

  const functions = useMemo(() => {
    let input: HTMLInputElement | null = null

    const updateFiles = (inputElement: HTMLInputElement, newFiles: File[]) => {
      latest.onChange?.(newFiles)

      const buff = new DataTransfer()
      newFiles.forEach((file) => {
        buff.items.add(file)
      })

      isUpdatingFilesRef.current = true
      inputElement.files = buff.files
      isUpdatingFilesRef.current = false

      setFiles(newFiles)
    }

    return {
      callbackRef: (node: HTMLInputElement | null) => {
        input = node

        const associatedForm = node?.form
        // HINT: form.reset()はネイティブのinput[type=file]のfilesを空にするが、
        // 他のinput/textareaと異なりchangeイベントは発火しないため、filesステートの表示が追従しない。
        // resetイベントは実際にfilesがリセットされる前に発火するため、次のフレームで読み直す
        const handleReset = (e: Event) => {
          latest.resetFrame.request(() => {
            if (e.defaultPrevented) {
              return
            }

            latest.setRejectedCount(0)

            if (input && latest.files.length > 0) {
              updateFiles(input, [])
            }
          })
        }

        associatedForm?.addEventListener('reset', handleReset)

        return () => {
          associatedForm?.removeEventListener('reset', handleReset)
          latest.resetFrame.cancel()
        }
      },
      handleChange: (e: ChangeEvent<HTMLInputElement>) => {
        // Safari において、input.files への直接代入時はonChangeを発火させない
        if (isUpdatingFilesRef.current) {
          return
        }

        const { accepted, rejected } = splitFilesByAccept(
          Array.from(e.target.files ?? []),
          latest.accept,
        )

        latest.setRejectedCount(rejected.length)
        updateFiles(e.target, [...latest.files, ...accepted])
      },
      handleDelete: (file: File | ExistingFile, index: number) => {
        if (!(file instanceof File)) {
          const newExistingFiles = latest.existingFiles.filter((_, i) => index !== i)

          setExistingFiles(newExistingFiles)
          latest.onDeleteExistingFile?.(file, index)

          return
        }

        if (!input) {
          return
        }

        const newFiles = latest.files.filter((_, i) => index !== i)

        // 削除後、同一ファイルを再選択可能にするためinput.valueをリセット
        input.value = ''

        updateFiles(input, newFiles)
      },
      handleCloseRejectedNotice: () => {
        latest.setRejectedCount(0)
        // HINT: 閉じるボタンが消えてフォーカスが失われるため、入力要素に戻す
        input?.focus()
      },
      handleClosePreview: () => {
        setPreviewFile(null)
      },
      handleDownload: () => {
        const file = latest.previewFile
        if (!file) return

        if (!(file instanceof File)) {
          const a = document.createElement('a')
          a.href = file.url
          a.download = file.name
          if (!canUseDownloadAttribute(file.url)) {
            a.target = '_blank'
            a.rel = 'noopener noreferrer'
          }
          a.click()
          return
        }

        const url = URL.createObjectURL(file)
        const a = document.createElement('a')
        a.href = url
        a.download = file.name
        a.click()
        URL.revokeObjectURL(url)
      },
    }
  }, [latest])

  const mergedRef = useMergeRefs(functions.callbackRef, ref)

  const errorAttr = error || undefined

  return (
    <Stack align="flex-start" className={classNames.wrapper}>
      {hasFileList && !disabled && (existingFiles.length > 0 || files.length > 0) && (
        <Groupbox as="ul" padding={BASE_COLUMN_PADDING} className={classNames.fileList}>
          {existingFiles.map((file, index) => (
            <FileListItem
              key={`existing-${index}`}
              file={file}
              index={index}
              previewable={Boolean(previewable)}
              className={classNames.fileItem}
              handleDeleteClick={functions.handleDelete}
              handlePreviewClick={setPreviewFile}
            />
          ))}
          {files.map((file, index) => (
            <FileListItem
              key={`new-${index}`}
              file={file}
              index={index}
              previewable={Boolean(previewable)}
              className={classNames.fileItem}
              handleDeleteClick={functions.handleDelete}
              handlePreviewClick={setPreviewFile}
            />
          ))}
        </Groupbox>
      )}
      {!disabled && rejectedCount > 0 && (
        <RejectedFilesNotice
          key={rejectedNoticeKey}
          messageId={rejectedMessageId}
          count={rejectedCount}
          handleClose={functions.handleCloseRejectedNotice}
        />
      )}
      <span className={classNames.inputWrapper}>
        <input
          {...rest}
          ref={mergedRef}
          type="file"
          disabled={disabled}
          multiple
          accept={accept}
          className={classNames.input}
          aria-invalid={errorAttr}
          aria-labelledby={labelId}
          aria-describedby={disabled ? orgDescribedby : describedby}
          data-smarthr-ui-input-error={errorAttr}
          data-smarthr-ui-input="true"
          onChange={functions.handleChange}
        />
        <StyledFaFolderOpenIcon className={classNames.prefix} />
        <LabelRender id={labelId} label={label} />
      </span>
      {previewable && (
        <FilePreviewDialog
          file={previewFile}
          searchable={previewable?.searchable}
          onPassword={previewable?.onPassword}
          handleClose={functions.handleClosePreview}
          handleDownload={functions.handleDownload}
        />
      )}
    </Stack>
  )
}
