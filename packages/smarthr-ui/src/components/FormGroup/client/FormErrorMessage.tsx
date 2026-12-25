import { type PropsWithChildren, memo } from 'react'

import { FaCircleExclamationIcon, WarningIcon } from '../../Icon'
import { LiveRegion } from '../../LiveRegion'
import { Text } from '../../Text'

import type { ObjectErrorMessageType } from './type'

// HINT: メッセージの種類ごとの初期値。警告は入力値自体が正常な場合の通知のため、割り込んで読み上げるalertではなくstatusにする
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

// HINT: メッセージ1件分の意匠。icon・roleが未指定の場合はtypeに応じた初期値、iconがnullの場合はアイコンを非表示にする
export const FormErrorMessage = memo<
  PropsWithChildren<Pick<ObjectErrorMessageType, 'type' | 'icon' | 'role'>>
>(({ type = 'error', icon, role, children }) => {
  const defaults = TYPE_MAP[type]

  return (
    <Text as="p" className={defaults.className} icon={icon === undefined ? defaults.icon : icon}>
      <LiveRegion role={role ?? defaults.role}>{children}</LiveRegion>
    </Text>
  )
})
