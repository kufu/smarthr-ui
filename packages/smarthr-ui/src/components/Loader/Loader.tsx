import { type AriaRole, type ReactNode, memo } from 'react'
import { tv } from 'tailwind-variants'

import { LiveRegion } from '../LiveRegion'

import { LoaderSpinner } from './LoaderSpinner'

import type { ExtendElementPropsWithoutRef } from '../../types'

type Props = ExtendElementPropsWithoutRef<
  'span',
  {
    /** ローダーの大きさ */
    size?: 'S' | 'M'
    /** 代替テキスト */
    alt?: ReactNode
    /** 表示するメッセージ */
    text?: ReactNode
    /** コンポーネントの色調 */
    type?: 'primary' | 'light'
    /**
     * `status`・`alert`・未指定の場合は、内容をスクリーンリーダーに通知する(未指定の場合は `status`)。
     * それ以外を指定した場合は通知せず、もっとも外側の要素にその `role` を設定する。
     */
    role?: AriaRole
  }
>

const classNameGenerator = tv({
  slots: {
    wrapper: ['smarthr-ui-Loader', 'shr-inline-block shr-overflow-hidden'],
    textSlot: ['shr-block', 'shr-mt-1', 'shr-text-base', 'shr-text-center'],
  },
  variants: {
    type: {
      primary: {
        textSlot: ['shr-text-black'],
      },
      light: {
        textSlot: ['shr-text-white'],
      },
    },
  },
})

// HINT: AriaRoleは任意の文字列(string & {})を含むため、等価比較だけでは型が絞り込まれない
const isLiveRole = (role: Props['role']): role is 'status' | 'alert' =>
  role === 'status' || role === 'alert'

export const Loader = memo<Props>(
  ({ size = 'M', alt, text, type = 'primary', role, className, ...rest }) => {
    const classNames = (() => {
      // oxlint-disable-next-line smarthr/best-practice-for-tailwind-variants -- 再レンダリングされる可能性はほぼないため
      const { wrapper, textSlot } = classNameGenerator({
        type,
      })

      return {
        wrapper: wrapper({ className }),
        text: textSlot(),
      }
    })()

    let body = <LoaderSpinner type={type} alt={alt} size={size} />

    if (text) {
      body = (
        <>
          {body}
          <span className={classNames.text}>{text}</span>
        </>
      )
    }

    // HINT: 通知するのはroleが未指定・status・alertの場合のみ
    // それ以外(Buttonが指定するpresentationなど)は通知しないため、LiveRegionを使わず、監視やタイマーを動かさない
    // 代替テキストは、通知しない場合も支援技術に伝わる状態を保つ(ボタン内では「元の名前 + 処理中」と読み上げられる)
    const liveRole = isLiveRole(role) ? role : undefined

    if (!role || liveRole) {
      return (
        <LiveRegion {...rest} role={liveRole} className={classNames.wrapper}>
          {body}
        </LiveRegion>
      )
    }

    return (
      <span {...rest} role={role} className={classNames.wrapper}>
        {body}
      </span>
    )
  },
)
