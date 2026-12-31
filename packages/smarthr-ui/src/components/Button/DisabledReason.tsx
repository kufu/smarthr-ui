import { tv } from 'tailwind-variants'

import { useObjectAttributes } from '../../hooks/useObjectAttributes'
import { FaCircleInfoIcon } from '../Icon'
import { Tooltip } from '../Tooltip'

import type { ObjectDisabledReasonType } from './types'
import type { FC, JSX, ReactNode } from 'react'

type Props = {
  button: JSX.Element
  disabledReason: ReactNode | ObjectDisabledReasonType
}

const disabledReasonObjectConverter = (text: ReactNode): ObjectDisabledReasonType => ({
  text,
})

const classNameGenerator = tv({
  slots: {
    wrapper: [
      'smarthr-ui-Button-disabledWrapper',
      'shr-inline-flex shr-items-center shr-gap-0.25',
      // HINT: Tooltipの既定のスタイルのうち、周囲のレイアウトに影響するものを打ち消す
      'shr-max-w-none shr-align-baseline',
    ],
    icon: [
      'shr-leading-[0]',
      /* ボタンとの距離を変えずに反応範囲を広げるために negative space を使う */
      '[&_.smarthr-ui-Icon]:-shr-m-0.25',
      '[&_.smarthr-ui-Icon]:shr-box-content',
      '[&_.smarthr-ui-Icon]:shr-p-0.25',
      '[&_.smarthr-ui-Icon]:shr-text-grey',
    ],
  },
})

const CLASS_NAMES = (() => {
  const { wrapper, icon } = classNameGenerator()

  return {
    wrapper: wrapper(),
    icon: icon(),
  }
})()

export const DisabledReason: FC<Props> = ({ button, disabledReason: orgDisabledReason }) => {
  const disabledReason = useObjectAttributes<
    ReactNode | ObjectDisabledReasonType,
    ObjectDisabledReasonType
  >(orgDisabledReason, disabledReasonObjectConverter)

  const DisabledReasonIcon = disabledReason.icon ?? FaCircleInfoIcon

  return (
    // HINT: 無効な理由は、アイコンではなくボタン自身に紐づける(Tooltipは、最初の子がフォーカス可能な場合、その要素にaria-describedbyを設定する)
    // 無効なボタンはaria-disabledで表現しておりフォーカスできるため、ボタンにフォーカスした時点で理由が読み上げられ、ツールチップも表示される
    // そのため、ボタンは必ず最初の子にする
    <Tooltip className={CLASS_NAMES.wrapper} message={disabledReason.text}>
      {button}
      <span className={CLASS_NAMES.icon}>
        <DisabledReasonIcon />
      </span>
    </Tooltip>
  )
}
