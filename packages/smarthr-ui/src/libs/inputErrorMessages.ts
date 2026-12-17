import type { ObjectErrorMessageType } from '../components/FormGroup'

// HINT: 入力要素が自身で検知したエラー・警告(acceptに一致しないファイルの除外など)を、祖先のFormControl/Fieldsetに
// 表示させるためのイベント。入力要素からbubbleさせ、FormGroupが受け取ってerrorMessagesの後ろに表示する。
// 入力値自体は正常な場合(警告)は、invalid: false を指定して入力要素をerrorにする対象から外す。
// smarthr-ui内部の連携用であり、公開APIではない(イベント名・detailの形は予告なく変わりうる)
export const INPUT_ERROR_MESSAGES_EVENT = 'smarthr-ui:input-error-messages'

export type InputErrorMessagesEventDetail = {
  /** 表示するメッセージ。空配列を渡すと、その入力要素が出していたメッセージを消す */
  messages: ObjectErrorMessageType[]
}

export const dispatchInputErrorMessages = (
  input: HTMLElement,
  messages: ObjectErrorMessageType[],
) => {
  input.dispatchEvent(
    new CustomEvent<InputErrorMessagesEventDetail>(INPUT_ERROR_MESSAGES_EVENT, {
      bubbles: true,
      detail: { messages },
    }),
  )
}
