'use client'

// HINT: isIOS・isMobileSafariは実機のUAをブラウザ側で検出する必要がある。Server Componentのままだと
// navigatorが存在しないサーバ上で1回だけ評価され常にfalseに固定されるため、'use client'が必要。
// 初回SSRとの食い違い(hydration error)を避けるため、判定結果はuseUserAgentのhook経由で参照する

import { type ChangeEvent, memo } from 'react'

import { useIsIOS, useIsMobileSafari } from '../../../hooks/client/useUserAgent'

import type { ExtendElementPropsWithRef, ExtendElementPropsWithoutRef } from '../../../types'

type Option<T extends string> = ExtendElementPropsWithoutRef<
  'option',
  {
    value: T
  }
>
type Optgroup<T extends string> = ExtendElementPropsWithoutRef<
  'optgroup',
  {
    label: string
    options: Array<Option<T>>
  }
>

type Props<T extends string> = ExtendElementPropsWithRef<
  'select',
  {
    /** 選択肢のデータの配列 */
    options: Array<Option<T> | Optgroup<T>>
    /** フォームの値が変わったときに発火するコールバック関数 */
    onChangeValue?: (value: T) => void
    /** フォームの値にエラーがあるかどうか */
    error?: boolean
  },
  { omit: 'size' }
>

export const ActualSelect = <T extends string>({
  options,
  onChange,
  onChangeValue,
  error,
  required,
  children,
  ...rest
}: Props<T>) => {
  const isIOS = useIsIOS()
  const errorAttr = error || undefined

  return (
    <select
      {...rest}
      // HINT: required属性を設定すると、iOS端末で以下の問題が発生します
      //  - フォームのsubmit時にバリデーションは行われるが、ユーザーにフィードバックがない
      //    - エラーメッセージが表示されない
      //    - 問題のある入力フィールドまでスクロールしない
      // 歴史的に一部の端末ではrequired属性が無視されることがあるため、HTMLのバリデーションのみとすることは少ないです
      // そのため、iOS端末ではrequired属性を設定しない方がユーザーがsubmitできない理由をエラーメッセージなどで正しく理解できるようになります
      required={isIOS ? undefined : required}
      aria-invalid={errorAttr}
      data-smarthr-ui-input-error={errorAttr}
      data-smarthr-ui-input="true"
      onChange={(e: ChangeEvent<HTMLSelectElement>) => {
        onChange?.(e)

        if (onChangeValue) {
          const selectedOption = options
            .flatMap((option) => ('value' in option ? [option] : option.options))
            .find((option) => option.value === e.target.value)

          if (selectedOption) {
            onChangeValue(selectedOption.value)
          }
        }
      }}
    >
      {children}
    </select>
  )
}

// Support for not omitting labels in Mobile Safari
export const NotOmittingLabelsInMobileSafari = memo(
  () => useIsMobileSafari() && <optgroup className="shr-hidden" />,
)
