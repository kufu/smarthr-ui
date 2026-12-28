import { Localizer } from '../../../intl'
import { NotificationBar } from '../../NotificationBar'
import { Groupbox } from '../../Panel'

import type { FC } from 'react'

type Props = {
  /** 入力要素の aria-describedby に関連付けるための、メッセージ部分のid */
  messageId: string
  /** accept に一致せず除外したファイルの件数 */
  count: number
  handleClose: () => void
}

/**
 * accept に一致せず除外したファイルがあることを伝える通知。
 * 除外後の値自体は正常なため、FormControlのエラーメッセージではなく警告として表示し、割り込まずに読み上げる
 */
export const RejectedFilesNotice: FC<Props> = ({ messageId, count, handleClose }) => (
  // HINT: NotificationBarの背景は白のため、Panelなど白い背景の上でも区別できるようGroupboxで囲む
  <Groupbox padding={0.5} className="shr-self-stretch">
    <NotificationBar role="status" type="warning" onClose={handleClose}>
      {/* HINT: 閉じるボタンの名前が入力要素の説明に含まれないよう、メッセージ部分だけを関連付ける */}
      <span id={messageId}>
        <Localizer
          id="smarthr-ui/InputFile/rejectedFilesMessage"
          defaultText="対応していない形式のファイル{count}件を選択から外しました。"
          values={{ count }}
        />
      </span>
    </NotificationBar>
  </Groupbox>
)
