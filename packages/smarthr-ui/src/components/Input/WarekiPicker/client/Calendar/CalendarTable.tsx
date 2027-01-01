'use client'

import dayjs from 'dayjs'
import { type FC, type MouseEvent, memo, useCallback, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { useLatest } from '../../../../../hooks/useLatest'
import { useDateFormat } from '../../../../../intl'
import { UnstyledButton } from '../../../../Button'

import { isBetween } from './calendarHelper'

import type { ExtendElementPropsWithoutRef } from '../../../../../types'

type Props = ExtendElementPropsWithoutRef<
  'table',
  {
    /** 現在の日付 */
    current: {
      day: DayJsType
      months: Array<Array<number | null>>
    }
    /** 選択可能な開始日 */
    from: Date
    /** 選択可能な終了日 */
    to: Date
    /** トリガのセレクトイベントを処理するハンドラ */
    onSelectDate: (e: MouseEvent, date: Date) => void
    /** 選択された日付 */
    selectedDayText: string
  },
  { omit: 'children' }
>

type DayJsType = ReturnType<typeof dayjs>

// 2024年1月の最初の週の日曜日を基準日として定義
const BASE_CALENDAR_START = dayjs('2024-01-07')

const classNameGenerator = tv({
  slots: {
    wrapper: 'shr-px-0.75 shr-pb-1 shr-pt-0.25',
    table: 'smarthr-ui-CalendarTable shr-border-spacing-0 shr-text-base shr-text-black',
    th: 'smarthr-ui-CalendarTable-headCell shr-px-0 shr-py-0.5 shr-text-center shr-align-middle shr-font-normal shr-text-grey',
    td: 'smarthr-ui-CalendarTable-dataCell shr-p-0 shr-align-middle',
    cellButton:
      'shr-group shr-flex shr-items-center shr-justify-center shr-px-0.5 shr-py-0.25 aria-disabled:shr-cursor-not-allowed aria-disabled:shr-text-disabled',
    dateCell: [
      'shr-box-border shr-flex shr-h-[1.75rem] shr-w-[1.75rem] shr-items-center shr-justify-center shr-rounded-[50%] shr-leading-[0] group-[:not([aria-disabled])]:group-hover:shr-bg-base-grey group-[:not([aria-disabled])]:group-hover:shr-text-black',
      '[[aria-pressed="true"]>&&&]:shr-bg-main [[aria-pressed="true"]>&&&]:shr-text-white',
      '[[data-is-today="true"]>&&&]:shr-border-shorthand [[aria-pressed="true"]>&&&]:contrast-more:shr-border-high-contrast',
    ],
  },
})

export const CalendarTable: FC<Props> = ({
  current,
  from,
  to,
  onSelectDate,
  selectedDayText,
  className,
  ...rest
}) => {
  const { formatDate, getWeekStartDay } = useDateFormat()

  const classNames = useMemo(() => {
    const { wrapper, table, th, td, cellButton, dateCell } = classNameGenerator()

    return {
      wrapper: wrapper({ className }),
      table: table(),
      th: th(),
      td: td(),
      cellButton: cellButton(),
      dateCell: dateCell(),
    }
  }, [className])

  // ロケールに応じた週の開始日から国際化された曜日名を生成
  const daysInWeek = useMemo(() => {
    const weekStartDay = getWeekStartDay()
    const days = []

    for (let i = 0; i < 7; i++) {
      const dayOfWeek = (weekStartDay + i) % 7
      const baseDate = BASE_CALENDAR_START.add(dayOfWeek, 'day').toDate()
      days.push(
        formatDate({
          date: baseDate,
          parts: ['weekday'],
          options: { capitalizeFirstLetter: true },
        }),
      )
    }

    return days
  }, [formatDate, getWeekStartDay])

  const latest = useLatest({ onSelectDate })

  const handleSelectDate: typeof onSelectDate = useCallback(
    (...argsRest) => {
      latest.onSelectDate(...argsRest)
    },
    [latest],
  )

  // HINT: dayjsのisSameは文字列でも比較可能なため、cacheが効きやすいstringにする
  const nowDateText = dayjs().startOf('date').toString()

  return (
    <div className={classNames.wrapper}>
      <table {...rest} className={classNames.table}>
        <MemoizedThead thStyle={classNames.th} daysInWeek={daysInWeek} />
        <tbody>
          {current.months.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((date, dateIndex) =>
                date ? (
                  <SelectTdButton
                    key={dateIndex}
                    selectedDayText={selectedDayText}
                    date={date}
                    currentDay={current.day}
                    from={from}
                    to={to}
                    nowDateText={nowDateText}
                    classNames={classNames}
                    handleClick={handleSelectDate}
                  />
                ) : (
                  <NullTd key={dateIndex} className={classNames.td} />
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const MemoizedThead = memo<{ thStyle: string; daysInWeek: string[] }>(({ thStyle, daysInWeek }) => (
  <thead>
    <tr>
      {daysInWeek.map((day) => (
        <th key={day} className={thStyle}>
          {day}
        </th>
      ))}
    </tr>
  </thead>
))

// oxlint-disable-next-line jsx-a11y/control-has-associated-label -- 日付の無い位置を埋めるための空のセルで、操作の対象ではないため
const NullTd = memo<{ className: string }>(({ className }) => <td className={className} />)

const SelectTdButton = memo<{
  date: number
  currentDay: DayJsType
  selectedDayText: string
  from: Date
  to: Date
  nowDateText: string
  handleClick: Props['onSelectDate']
  classNames: {
    td: string
    cellButton: string
    dateCell: string
  }
}>(({ date, currentDay, selectedDayText, from, to, nowDateText, handleClick, classNames }) => {
  const target = useMemo(() => {
    const day = currentDay.date(date)

    return {
      day,
      date: day.toDate(),
    }
  }, [currentDay, date])

  return (
    <td className={classNames.td}>
      <UnstyledButton
        type="button"
        disabled={!isBetween(target.date, from, to)}
        className={classNames.cellButton}
        aria-pressed={target.day.isSame(selectedDayText, 'date')}
        data-is-today={target.day.isSame(nowDateText, 'date')}
        onClick={(e) => {
          handleClick(e, target.date)
        }}
      >
        <span className={classNames.dateCell}>{date}</span>
      </UnstyledButton>
    </td>
  )
})
