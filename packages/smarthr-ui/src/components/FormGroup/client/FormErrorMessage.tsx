import { type PropsWithChildren, memo } from 'react'

import { FaCircleExclamationIcon } from '../../Icon'
import { LiveRegion } from '../../LiveRegion'
import { Text } from '../../Text'

import type { ObjectErrorMessageType } from './type'

const DEFAULT_ICON = (
  <FaCircleExclamationIcon className="smarthr-ui-FormControl-errorMessage-Icon shr-text-danger" />
)

// HINT: エラーメッセージ1件分の意匠。iconが未指定の場合はエラーアイコン、nullの場合は非表示にする
export const FormErrorMessage = memo<PropsWithChildren<Pick<ObjectErrorMessageType, 'icon'>>>(
  ({ icon = DEFAULT_ICON, children }) => (
    <Text as="p" className="smarthr-ui-FormControl-errorMessage" icon={icon}>
      <LiveRegion role="alert">{children}</LiveRegion>
    </Text>
  ),
)
