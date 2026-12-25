import { type RefObject, useCallback, useLayoutEffect, useRef } from 'react'

import { useLatest } from '../../../hooks/useLatest'

type Args = {
  /** hidden inputを内包する要素 */
  containerRef: RefObject<HTMLElement | null>
  /** hidden inputが保持している値を一意に表す文字列 */
  value: string
  /** コンポーネント全体としてフォーカスされているかどうか */
  isFocused: boolean
}

/**
 * 選択値を保持するhidden inputから、通常のinputと同様のイベントを発火するフック。
 *
 * hidden inputはユーザー操作を受け付けずイベントが発生しないため、イベントのtarget.nameを元に
 * 検証などを行うフォームライブラリ(Conformなど)から、値の変更やフォーカスの喪失を検知できない。
 *
 * 発火時点でFormDataから最新の値を取得できるように、hidden inputへ値が反映された後に発火する。
 *
 * @returns ユーザー操作で選択状態を変更する直前に呼び出す関数。
 *          通常のinputと同様、親からの値の変更やform.reset()ではinput・changeを発火しないために使う
 */
export const useHiddenInputEvents = ({ containerRef, value, isFocused }: Args) => {
  const isChangedByUserRef = useRef(false)
  const latest = useLatest({ containerRef })
  const prevRef = useRef({ value, isFocused })

  useLayoutEffect(() => {
    const prev = prevRef.current
    prevRef.current = { value, isFocused }

    const isValueChanged = isChangedByUserRef.current && prev.value !== value
    const isBlurred = prev.isFocused && !isFocused

    if (isValueChanged || isBlurred) {
      isChangedByUserRef.current = false
    }

    // HINT: MultiComboboxは選択数に応じてhidden input自体が増減するため、発火の都度取得する。
    // nameが指定されていない場合はhidden inputが存在しないため何もしない
    const input =
      latest.containerRef.current?.querySelector<HTMLInputElement>('input[type="hidden"]')

    if (!input) return

    if (isValueChanged) {
      input.dispatchEvent(new Event('input', { bubbles: true }))
      input.dispatchEvent(new Event('change', { bubbles: true }))
    }

    if (isBlurred) {
      input.dispatchEvent(new FocusEvent('focusout', { bubbles: true }))
    }
  }, [value, isFocused, latest])

  return useCallback(() => {
    isChangedByUserRef.current = true
  }, [])
}
