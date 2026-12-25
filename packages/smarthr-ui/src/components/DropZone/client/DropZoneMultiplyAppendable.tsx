'use client'

import { type ChangeEvent, type DragEvent, type FC, useMemo } from 'react'

import { useLayoutEffectRef } from '../../../hooks/client/useLayoutEffectRef'
import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'

import { ActualDropZone } from './ActualDropZone'

import type { ExtendElementPropsWithRef } from '../../../types'

type Props = ExtendElementPropsWithRef<
  typeof ActualDropZone,
  {
    /** 選択済みのファイル */
    files: File[]
    /**
     * ボタンまたはドラッグ&ドロップでファイルが追加された時に発火するコールバック関数
     * （選択済みのファイルに今回追加されたファイルを結合したものが渡されます）
     */
    onSelectFiles: (
      e: DragEvent<HTMLElement> | ChangeEvent<HTMLInputElement>,
      files: File[],
    ) => void
  },
  { omit: 'multiple' }
>

const stopPropagation = (e: Event) => {
  e.stopPropagation()
}

export const DropZoneMultiplyAppendable: FC<Props> = ({ files, onSelectFiles, ref, ...rest }) => {
  const latest = useLatest({ files, onSelectFiles })

  const functions = useMemo(
    () => ({
      handleSelectFiles: (
        e: DragEvent<HTMLElement> | ChangeEvent<HTMLInputElement>,
        newFiles: FileList | null,
      ) => {
        latest.onSelectFiles(e, [...latest.files, ...Array.from(newFiles ?? [])])
      },
    }),
    [latest],
  )

  const syncFilesRef = useLayoutEffectRef<HTMLInputElement>(
    (input) => {
      if (!input) {
        return
      }

      const buff = new DataTransfer()
      files.forEach((file) => {
        buff.items.add(file)
      })

      // HINT: Safari 15.3 以下では input.files への直接代入時に change が発火する。
      // ユーザーの操作による変更として扱われる(onSelectFilesの発火・除外の通知の消去)のを防ぐ
      input.addEventListener('change', stopPropagation)
      input.files = buff.files
      input.removeEventListener('change', stopPropagation)
    },
    [files],
  )

  const mergedRef = useMergeRefs(syncFilesRef, ref)

  return (
    <ActualDropZone
      {...rest}
      ref={mergedRef}
      multiple
      onSelectFiles={functions.handleSelectFiles}
    />
  )
}
