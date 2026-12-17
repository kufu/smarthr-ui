'use client'

// HINT: isIOS・isMobileSafariは実機のUAをブラウザ側で検出する必要がある。Server Componentのままだと
// navigatorが存在しないサーバ上で1回だけ評価され常にfalseに固定されるため、'use client'が必要。
// 初回SSRとの食い違い(hydration error)を避けるため、判定結果はuseUserAgentのhook経由で参照する

import { useIsIOS } from '../../../hooks/client/useUserAgent'

import type { ComponentPropsWithRef, FC } from 'react'

type Props = Omit<ComponentPropsWithRef<'input'>, 'children'>

export const ActualRadioButton: FC<Props> = ({ required, ...rest }) => {
  const isIOS = useIsIOS()

  return (
    <input
      {...rest}
      type="radio"
      // HINT: required属性を設定すると、iOS端末で以下の問題が発生します
      //  - フォームのsubmit時にバリデーションは行われるが、ユーザーにフィードバックがない
      //    - エラーメッセージが表示されない
      //    - 問題のある入力フィールドまでスクロールしない
      // 歴史的に一部の端末ではrequired属性が無視されることがあるため、HTMLのバリデーションのみとすることは少ないです
      // そのため、iOS端末ではrequired属性を設定しない方がユーザーがsubmitできない理由をエラーメッセージなどで正しく理解できるようになります
      required={isIOS ? undefined : required}
      data-smarthr-ui-input="true"
    />
  )
}
