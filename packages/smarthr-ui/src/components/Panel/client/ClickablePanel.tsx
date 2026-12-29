'use client'

import { Panel } from '../Panel'

import type { ExtendElementPropsWithRef } from '../../../types'
import type { ElementType, FC, ReactNode } from 'react'

type Props = ExtendElementPropsWithRef<
  typeof Panel<'div'>,
  {
    children: ReactNode
    className: string
  },
  { as: ElementType; omit: 'padding' | 'onClick' }
>

/**
 * パネル全体をクリックすると、内包する入力要素(RadioButton、Checkbox)をクリックした扱いにするパネル
 *
 * RadioButtonPanel、CheckboxPanelが利用する内部コンポーネント。パネルの中に、入力要素は1つだけ設置すること
 */
export const ClickablePanel: FC<Props> = ({ children, ...rest }) => (
  <Panel {...rest} padding={1} onClick={handleDelegateClick}>
    {children}
  </Panel>
)

/** パネルが内包する入力要素（RadioButton、Checkbox）のセレクタ */
const INPUT_SELECTOR = '[data-smarthr-ui-input="true"]:is([type="radio"], [type="checkbox"])'

/** 入力要素のクリック可能な要素（labelまたはinput）を判定するための正規表現 */
const REGEX_INPUT_CLICKABLE_ELEMENT = /^(label|input)$/

/**
 * イベントパス内に入力要素の要素（LABELまたはINPUT）が含まれているか判定
 *
 * NOTE: ReactのSyntheticEventは非同期処理内でnullになる可能性があるため、
 * イベントオブジェクトではなく、事前に取得したpathとcurrentTargetを受け取る
 *
 * @param path イベントのcomposedPath（事前に取得したもの）
 * @param currentTarget イベントのcurrentTarget（事前に取得したもの）
 * @returns 入力要素の要素がクリックされた場合true
 */
const isInputElementClicked = (path: EventTarget[], currentTarget: EventTarget): boolean => {
  for (const node of path) {
    // 先にLABELまたはINPUTをチェック（高頻度ケース）
    if (
      node instanceof HTMLElement &&
      REGEX_INPUT_CLICKABLE_ELEMENT.test(node.tagName.toLowerCase())
    ) {
      return true
    } else if (node === currentTarget) {
      // Base要素に到達したらfalse（低頻度ケース）
      return false
    }
  }

  return false
}

// 外側の装飾を押しても内側の入力要素が押せるようにする
const handleDelegateClick = (e: React.MouseEvent<HTMLElement>) => {
  // 入力要素の要素（labelまたはinput）以外がクリックされた場合（description や Base の余白）
  if (!isInputElementClicked(e.nativeEvent.composedPath(), e.currentTarget)) {
    // Base要素のclickイベントは止める（実装の詳細を隠蔽し、input要素のclickのみを親に伝える）
    e.stopPropagation()
    // 手動でinputをクリック
    e.currentTarget.querySelector<HTMLInputElement>(INPUT_SELECTOR)?.click()
  }
  // 入力要素の要素（labelまたはinput）がクリックされた場合は何もしない
  // （ブラウザの標準動作でinputがクリックされ、そのイベントが親に伝わる）
}
