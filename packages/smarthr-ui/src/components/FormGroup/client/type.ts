import type { ExtendElementPropsWithoutRef, PositiveGap } from '../../../types'
import type { StatusLabel } from '../../StatusLabel'
import type { Text } from '../../Text'
import type { ComponentPropsWithoutRef, FunctionComponentElement, ReactNode } from 'react'

type TextProps = ComponentPropsWithoutRef<typeof Text>
type IconType = TextProps['icon']
type StatusLabelType = FunctionComponentElement<ComponentPropsWithoutRef<typeof StatusLabel>>

export type ObjectLabelType = {
  text: ReactNode
  /** ラベルの表示タイプ */
  styleType?: TextProps['styleType']
  /** ラベル左に設置するアイコン */
  icon?: IconType
  /** ラベルを視覚的に隠すかどうか */
  unrecommendedHide?: boolean
  /** ラベルを紐づける入力要素のID属性と同じ値 */
  htmlFor?: string
  /** ラベルに適用する `id` 値 */
  id?: string
}

export type ObjectErrorMessageType = {
  text: ReactNode
  /** メッセージ左に設置するアイコン。未指定の場合はエラーアイコン、`null` の場合は非表示 */
  icon?: IconType | null
  /** `false` のとき、このメッセージを入力要素を error にする対象から外す（警告など、入力値自体は正常な場合に指定する） */
  invalid?: boolean
}
export type ErrorMessageType = ReactNode | ObjectErrorMessageType

export type CommonProps = ExtendElementPropsWithoutRef<
  'div',
  {
    /** タイトル右の領域 */
    subActionArea?: ReactNode
    /** タイトル群と子要素の間の間隔調整用（基本的には不要） */
    innerMargin?: PositiveGap
    /** タイトルの隣に表示する `StatusLabel` の配列 */
    statusLabels?: StatusLabelType | StatusLabelType[]
    /** タイトルの下に表示するヘルプメッセージ */
    helpMessage?: ReactNode
    /** タイトルの下に表示する入力例 */
    exampleMessage?: ReactNode
    /** タイトルの下に表示するエラーメッセージ。`{ text, icon, invalid }` 形式でアイコンの差し替え・非表示などを指定できる */
    errorMessages?: ErrorMessageType | ErrorMessageType[]
    /** エラーがある場合に自動的に入力要素を error にするかどうか */
    autoBindErrorInput?: boolean
    /** フォームコントロールの下に表示する補足メッセージ */
    supplementaryMessage?: ReactNode
  },
  { omit: 'aria-labelledby' }
>

export type LabelComponentProps = {
  label: ReactNode
  labelType: TextProps['styleType']
  labelIcon?: IconType
  unrecommendedHideLabel?: boolean
  managedHtmlFor: string
  managedLabelId: string
  statusLabels: StatusLabelType[]
  subActionArea?: ReactNode
}
