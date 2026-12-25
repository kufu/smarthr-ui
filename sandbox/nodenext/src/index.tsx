// moduleResolution: "nodenext" の利用側から、各パッケージの型定義が正しく解決できることを確認する。
// 型が any になっていると @ts-expect-error が未使用のエラーになり、型チェックが失敗する
import { RichTextEditor, RichTextViewer } from '@smarthr-ui/rich-text-editor'
import { RichTextViewer as RichTextViewerFromSubpath } from '@smarthr-ui/rich-text-editor/viewer'
import { Chart, DoughnutChart } from '@smarthr/smarthr-ui-charts'
// HINT: FaCircleInfoIcon は `export *` 経由、それ以外は名前を指定した再exportで公開されている。
// 解決に失敗した場合の現れ方が異なる（前者は存在しない扱い、後者は any）ため、両方を確認する
import { Button, Checkbox, FaCircleInfoIcon, Stack } from 'smarthr-ui'
import { useLatest } from 'smarthr-ui/lib/hooks/useLatest'

import type { Gap } from 'smarthr-ui/types'

// smarthr-ui
export const validButton = <Button variant="primary">ボタン</Button>
// @ts-expect-error variant に存在しない値は指定できない
export const invalidButton = <Button variant="invalid">ボタン</Button>
// @ts-expect-error コンポーネントは symbol に代入できない
export const invalidCheckbox: symbol = Checkbox
// @ts-expect-error コンポーネントは symbol に代入できない
export const invalidIcon: symbol = FaCircleInfoIcon
// @ts-expect-error gap に存在しない値は指定できない
export const invalidStack = <Stack gap="invalid" />

// smarthr-ui のサブパス
export const validGap: Gap = 1
// @ts-expect-error Gap に存在しない値は代入できない
export const invalidGap: Gap = 'invalid'
// @ts-expect-error 関数は symbol に代入できない
export const invalidHook: symbol = useLatest

// @smarthr/smarthr-ui-charts
// @ts-expect-error コンポーネントは symbol に代入できない
export const invalidChart: symbol = Chart
// @ts-expect-error コンポーネントは symbol に代入できない
export const invalidDoughnutChart: symbol = DoughnutChart

// @smarthr-ui/rich-text-editor
// @ts-expect-error コンポーネントは symbol に代入できない
export const invalidRichTextEditor: symbol = RichTextEditor
// @ts-expect-error コンポーネントは symbol に代入できない
export const invalidRichTextViewer: symbol = RichTextViewer
// @ts-expect-error コンポーネントは symbol に代入できない
export const invalidRichTextViewerFromSubpath: symbol = RichTextViewerFromSubpath
