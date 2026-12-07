import dayjs from 'dayjs'
import { type FC, type ReactNode, useId, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Cluster, Stack } from '../Layout'
import { Section } from '../SectioningContent'
import { Text } from '../Text'

import type { ExtendElementPropsWithRef } from '../../types'

type Props = ExtendElementPropsWithRef<
  'div',
  {
    datetime: Date | string
    /** 日付の代わりに表示するテキスト */
    dateLabel?: string
    /** 時刻のフォーマット */
    timeFormat?: 'HH:mm:ss' | 'HH:mm' | 'none'
    /**
     * 日付・時刻の表示に使うタイムゾーン（IANA タイムゾーン名。例: `"Asia/Tokyo"`, `"UTC"`）。
     * 指定しない場合は実行環境のタイムゾーンで表示する。
     *
     * サーバーサイドレンダリングとブラウザでタイムゾーンが異なる環境（例: サーバーが UTC で
     * 動いている場合）では、指定しないとサーバーが出力した HTML とブラウザでの表示が食い違い、
     * ハイドレーションエラーの原因にもなる。表示するタイムゾーンをプロダクト側で固定したい場合は
     * このプロパティを指定する。
     *
     * ⚠️ `datetime` にタイムゾーン情報を含まない日時文字列（例: `"2024-06-15T03:30:45"`）を
     * 渡した場合、その文字列自体が実行環境のタイムゾーンで解釈されるため、`timeZone` を指定しても
     * 環境に依らない表示にはならない。環境に依らない表示を保証するには、`datetime` に
     * タイムゾーン情報を含む文字列（例: 末尾が `Z` または `+09:00` などの ISO 8601 文字列）か
     * `Date` オブジェクトを渡すこと
     */
    timeZone?: string
    /** 日付のサフィックス領域 */
    dateSuffixArea?: ReactNode
    /** サイドアクション領域 */
    sideActionArea?: ReactNode
    /** 現在のアイテムかどうか */
    current?: boolean
  },
  { omit: 'aria-current' }
>

// HINT: dayjsのformatは実行環境のタイムゾーンに固定され、timeZoneを指定できない。
// Intl.DateTimeFormatはtimeZoneを指定でき、ロケールに関わらずformatToPartsで各要素を
// 個別に取り出せるため、これを使ってYYYY/MM/DD・HH:mm(:ss)の決め打ちの並びを組み立てる
const getDateTimeParts = (date: Date, timeZone: string | undefined) => {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    // HINT: hourCycleを明示しないと、timeZone指定時に深夜0時が"24"になる実装がある
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const parts = formatter.formatToParts(date)
  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''

  return {
    year: getPart('year'),
    month: getPart('month'),
    day: getPart('day'),
    hour: getPart('hour'),
    minute: getPart('minute'),
    second: getPart('second'),
  }
}

const classNameGenerator = tv({
  slots: {
    wrapper: [
      'smarthr-ui-TimelineItem',
      'shr-group',
      // mark(1) + 余白(0.75) の分だけ padding
      'shr-relative shr-pl-[calc(theme(fontSize.sm)+theme(spacing[0.75]))]',
      'has-[+_&]:shr-pb-2',
      // 繋ぎ線: 欠けたりはみ出たりしないように bottom で調整
      'before:shr-absolute before:-shr-bottom-0.75 before:shr-left-[calc((theme(fontSize.sm)/2)-1px)] before:shr-h-full before:shr-w-[2px] before:shr-bg-border',
      // 最後のアイテムには線を引かない
      '[&:not(:last-child)]:before:shr-content-[""]',
      'forced-colors:before:shr-bg-[ButtonBorder]',
    ],
    dateArea: 'shr-grow',
    title: [
      // 日付と中央寄せにしやすくするために mark は title に生やす
      'before:shr-absolute before:shr-left-0 before:shr-size-[theme(fontSize.sm)] before:shr-rounded-full before:shr-bg-border before:shr-content-[""]',
      // aria-current="true" のときの mark スタイル
      'group-aria-[current]:before:shr-left-[calc(theme(fontSize.sm)-theme(spacing[0.75]))]',
      'group-aria-[current]:before:shr-z-1',
      'group-aria-[current]:before:shr-size-0.75',
      'group-aria-[current]:before:shr-bg-main',
      'group-aria-[current]:before:shr-shadow-[0_0_0_2px_white,0_0_0_4px_theme(colors.main)]',

      'forced-colors:before:shr-bg-[ButtonBorder]',
      'forced-colors:group-aria-[current]:before:shr-bg-[Mark]',
    ],
  },
})

export const TimelineItem: FC<Props> = ({
  datetime,
  dateLabel,
  timeFormat = 'HH:mm',
  timeZone,
  dateSuffixArea,
  sideActionArea,
  children,
  current,
  className,
  ...rest
}) => {
  const classNames = useMemo(() => {
    const { wrapper, dateArea, title } = classNameGenerator()
    return {
      wrapper: wrapper({ className }),
      dateArea: dateArea(),
      title: title(),
    }
  }, [className])

  const { date, time, isoString } = useMemo(() => {
    const d = dayjs(datetime)
    const { year, month, day, hour, minute, second } = getDateTimeParts(d.toDate(), timeZone)

    return {
      date: `${year}/${month}/${day}`,
      time:
        timeFormat !== 'none' &&
        (timeFormat === 'HH:mm:ss' ? `${hour}:${minute}:${second}` : `${hour}:${minute}`),
      isoString: d.toISOString(),
    }
  }, [datetime, timeFormat, timeZone])

  const id = useId()
  const timeContent = (
    <Cluster as="time" id={id} align="center" dateTime={isoString} className={classNames.title}>
      <Text styleType="blockTitle" leading="NONE">
        {dateLabel || date}
      </Text>
      {time && <Text leading="NONE">{time}</Text>}
    </Cluster>
  )
  const dateContent = dateSuffixArea ? (
    <Cluster align="center" grow="end" className={classNames.dateArea}>
      {timeContent}
      <div>{dateSuffixArea}</div>
    </Cluster>
  ) : (
    timeContent
  )

  return (
    <Stack
      {...rest}
      as="li"
      gap={0.5}
      className={classNames.wrapper}
      aria-current={current || undefined}
    >
      {sideActionArea ? (
        <Cluster align="center" justify="space-between">
          {dateContent}
          {sideActionArea}
        </Cluster>
      ) : (
        dateContent
      )}
      {children && <Section aria-labelledby={id}>{children}</Section>}
    </Stack>
  )
}
