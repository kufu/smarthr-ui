import { memo } from 'react'

import { visuallyHiddenTextClassName } from '../../VisuallyHiddenText'

type Props = {
  name: string
  form?: string
  disabled?: boolean
  multiple?: boolean
  /** 選択済みアイテムの `value` の一覧 */
  values: string[]
  handleFocus: () => void
}

const EMPTY_VALUES = ['']

// HINT: 値はComboboxの選択状態から一方的に反映するため、select側の変更は扱わない
// valueを指定したselectにはonChangeが必要なため、何もしない関数を設定する
const NOOP = () => {}

// HINT: form.reset()は、optionの選択状態をデフォルト(selected属性)に戻す
// Reactはvalueの反映時にselected属性を設定しないため、そのままではreset後にoptionが未選択になり、
// 選択状態を変えない場合(制御コンポーネントなど)に再描画されず、送信される値が失われる
// 描画するoptionは常に選択済みのものだけなので、すべてのoptionをデフォルトで選択済みにする
const optionCallbackRef = (node: HTMLOptionElement | null) => {
  if (node) {
    node.defaultSelected = true
  }
}

/**
 * Comboboxの選択値を、フォームの値として表現するためのselect
 *
 * - 視覚的に隠し、Tabキーでの移動と支援技術の対象から外している。ユーザーが直接操作することはない
 * - フォームライブラリが `form.elements` から取得して、値の参照や `focus()` の呼び出しを行えるよう、hidden inputではなくselectにしている
 * - optionは、選択済みのアイテムのものだけを描画する（選択肢は非同期に取得される場合や、新しく追加される場合があるため）
 * - 未選択の場合は、空文字のoptionを描画する（未選択の場合も、空文字の値が送信される）
 */
export const FormValueSelect = memo<Props>(
  ({ name, form, disabled, multiple, values, handleFocus }) => {
    const actualValues = values.length === 0 ? EMPTY_VALUES : values

    return (
      <select
        form={form}
        name={name}
        disabled={disabled}
        value={multiple ? actualValues : actualValues[0]}
        multiple={multiple}
        autoComplete="off"
        tabIndex={-1}
        className={visuallyHiddenTextClassName}
        aria-hidden="true"
        onChange={NOOP}
        onFocus={handleFocus}
      >
        {actualValues.map((value, index) => (
          // HINT: 同じvalueを持つアイテムが選択される場合があるため、indexをkeyにする
          <option key={index} ref={optionCallbackRef} value={value}>
            {value}
          </option>
        ))}
      </select>
    )
  },
)
