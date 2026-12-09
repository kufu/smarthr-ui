'use client'

// HINT: useDateFormat経由でreact-intlに到達する。react-intlはRSC非対応のため、
// 利用側へ境界を移せない。
import dayjs from 'dayjs'

import { type FormatDateProps, type FormatRelativeTimeProps, useDateFormat } from './useDateFormat'

type AbsoluteProps = Omit<FormatDateProps, 'date'> & {
  notation?: 'absolute'
  date: string | Date
}

type RelativeProps = Omit<FormatRelativeTimeProps, 'date' | 'now'> & {
  notation: 'relative'
  date: string | Date
  now?: string | Date
}

type Props = AbsoluteProps | RelativeProps

const toDateTime = (date: Date) => (dayjs(date).isValid() ? date.toISOString() : undefined)

/**
 * 日付を現在のロケールに応じてフォーマットして表示するコンポーネント
 * time要素でラップされ、ISO形式の日付文字列がdateTime属性に設定されます
 *
 * @param props - フォーマットのオプション
 * @param props.date - フォーマット対象の日付
 * @param props.notation - 'absolute'（デフォルト）または 'relative'（例: 「3日前」）
 * @param props.now - relative の基準日時。デフォルトはレンダリング時の現在日時のため、SSR とのずれを避けたい場合や表示を更新したい場合は指定する
 * @param props.parts - （absolute のみ）表示する日付のパーツ。指定しない場合は全て表示
 * @param props.options - （absolute のみ）フォーマットオプション
 * @param props.options.disableSlashInJa - 日本語ロケールでスラッシュを無効化し、月を長形式で表示する
 * @param props.options.capitalizeFirstLetter - 最初の文字を大文字化する
 * @returns フォーマットされた日付を含むtime要素
 * @example
 * // 基本的な使用法（ロケールのデフォルト形式）
 * <DateFormatter date={new Date()} />
 * // <time datetime="2024-01-15T10:30:00.000Z">2024/01/15</time>
 *
 * // 日付を曜日ありで表示
 * <DateFormatter date={new Date()} parts={['year', 'month', 'day', 'weekday']} />
 * // <time datetime="2024-01-15T10:30:00.000Z">2024/01/15（水）</time>
 *
 * // 特定のパーツのみ表示
 * <DateFormatter
 *   date={new Date()}
 *   parts={['year', 'month']}
 * />
 * // <time datetime="2024-01-15T10:30:00.000Z">2024/01</time>
 *
 * // 日本語でスラッシュを無効化（月を長形式で表示）
 * <DateFormatter
 *   date={new Date()}
 *   parts={['year', 'month']}
 *   options={{ disableSlashInJa: true }}
 * />
 * // <time datetime="2024-01-15T10:30:00.000Z">2024年1月</time>
 *
 * // 最初の文字を大文字化
 * <DateFormatter
 *   date={new Date()}
 *   parts={['weekday']}
 *   options={{ capitalizeFirstLetter: true }}
 * />
 * // <time datetime="2024-01-15T10:30:00.000Z">Seg.</time> (pt)（指定しなければ "seg."）
 *
 * // 相対時間で表示
 * <DateFormatter date={threeDaysAgo} notation="relative" />
 * // <time datetime="2024-01-12T10:30:00.000Z">3日前</time>
 */
export const DateFormatter = (props: Props) => {
  const { formatDate, formatRelativeTime } = useDateFormat()

  if (props.notation === 'relative') {
    const { date: orgDate, now: orgNow } = props
    const date = dayjs(orgDate).toDate()
    const now = orgNow === undefined ? undefined : dayjs(orgNow).toDate()
    return <time dateTime={toDateTime(date)}>{formatRelativeTime({ date, now })}</time>
  }

  const { date: orgDate, notation: _notation, ...rest } = props
  const date = dayjs(orgDate).toDate()
  return <time dateTime={toDateTime(date)}>{formatDate({ ...rest, date })}</time>
}
