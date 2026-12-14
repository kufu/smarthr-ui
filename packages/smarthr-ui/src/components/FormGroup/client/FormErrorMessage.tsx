import { type PropsWithChildren, memo } from 'react'

import { FaCircleExclamationIcon } from '../../Icon'
import { LiveRegion } from '../../LiveRegion'
import { Text } from '../../Text'

const ICON = (
  <FaCircleExclamationIcon className="smarthr-ui-FormControl-errorMessage-Icon shr-text-danger" />
)

// HINT: フォームのエラーメッセージ1件分の意匠。FormControl/Fieldset のエラーメッセージ欄と、
// FormControl で囲まれずに使われることの多い入力要素(DropZone など)が自身の中に表示するエラーで共有する。
// smarthr-ui 内部用であり、公開はしない
export const FormErrorMessage = memo<PropsWithChildren>(({ children }) => (
  <Text as="p" className="smarthr-ui-FormControl-errorMessage" icon={ICON}>
    <LiveRegion role="alert">{children}</LiveRegion>
  </Text>
))
