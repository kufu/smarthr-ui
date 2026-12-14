import attrAccept from 'attr-accept'

import { Localizer } from '../intl'

import { dispatchInputErrorMessages } from './inputErrorMessages'

import type { FC } from 'react'

// HINT: input[accept]はファイル選択ダイアログのフィルタとしてのみ機能し、ドラッグ&ドロップには
// ブラウザが適用しないため、同じ構文(カンマ区切りの拡張子/MIMEタイプ/MIMEタイプの大分類)を
// attr-acceptで解釈して、選択されたファイルを「acceptに一致するもの」と「一致しないもの」に分ける
export const splitFilesByAccept = (files: File[], accept: string | undefined) => {
  const accepted: File[] = []
  const rejected: File[] = []

  files.forEach((file) => {
    ;(!accept || attrAccept(file, accept) ? accepted : rejected).push(file)
  })

  return { accepted, rejected }
}

// HINT: acceptに一致せず除外したファイルがあることを伝えるメッセージ
export const RejectedFilesMessage: FC<{ files: File[] }> = ({ files }) => (
  <Localizer
    id="smarthr-ui/common/rejectedFilesByAccept"
    defaultText="選択できない形式のファイルを除外しました：{fileNames}"
    values={{ fileNames: files.map(({ name }) => name).join(', ') }}
  />
)

// HINT: acceptに一致せず除外したファイルがあることを、祖先のFormControl/Fieldsetに表示させる。
// rejectedが空の場合は、表示済みのメッセージを消す
export const notifyRejectedFiles = (input: HTMLInputElement, rejected: File[]) => {
  dispatchInputErrorMessages(
    input,
    rejected.length > 0 ? [<RejectedFilesMessage key="rejectedFiles" files={rejected} />] : [],
  )
}
