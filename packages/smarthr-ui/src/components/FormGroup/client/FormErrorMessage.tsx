import { type PropsWithChildren, memo } from 'react'

import { FaCircleExclamationIcon, WarningIcon } from '../../Icon'
import { LiveRegion } from '../../LiveRegion'
import { Text } from '../../Text'

import type { ObjectErrorMessageType } from './type'

// HINT: メッセージの種類ごとの表示。警告は入力値自体が正常な場合の通知のため、割り込んで読み上げるalertではなくstatusにする
const TYPE_MAP = {
  error: {
    className: 'smarthr-ui-FormControl-errorMessage',
    icon: (
      <FaCircleExclamationIcon className="smarthr-ui-FormControl-errorMessage-Icon shr-text-danger" />
    ),
    role: 'alert',
  },
  warning: {
    className: 'smarthr-ui-FormControl-warningMessage',
    icon: <WarningIcon className="smarthr-ui-FormControl-warningMessage-Icon" />,
    role: 'status',
  },
} as const

// HINT: メッセージ1件分の意匠。アイコン・roleはtypeによって決まる
export const FormErrorMessage = memo<PropsWithChildren<Pick<ObjectErrorMessageType, 'type'>>>(
  ({ type = 'error', children }) => {
    const { className, icon, role } = TYPE_MAP[type]

    return (
      <Text as="p" className={className} icon={icon}>
        <LiveRegion role={role}>{children}</LiveRegion>
      </Text>
    )
  },
)
