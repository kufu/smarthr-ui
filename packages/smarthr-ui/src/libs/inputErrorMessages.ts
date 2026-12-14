import type { ReactNode } from 'react'

// HINT: 入力要素が自身で検知したエラー(acceptに一致しないファイルの除外など)を、祖先のFormControl/Fieldsetに
// 表示させるためのイベント。入力要素からbubbleさせ、FormGroupが受け取ってエラーメッセージとして表示する。
// smarthr-ui内部の連携用であり、公開APIではない(イベント名・detailの形は予告なく変わりうる)
export const INPUT_ERROR_MESSAGES_EVENT = 'smarthr-ui:input-error-messages'

export type InputErrorMessagesEventDetail = {
  /** 表示するエラーメッセージ。空配列を渡すと、その入力要素が出していたメッセージを消す */
  messages: ReactNode[]
}

export const dispatchInputErrorMessages = (input: HTMLElement, messages: ReactNode[]) => {
  input.dispatchEvent(
    new CustomEvent<InputErrorMessagesEventDetail>(INPUT_ERROR_MESSAGES_EVENT, {
      bubbles: true,
      detail: { messages },
    }),
  )
}
