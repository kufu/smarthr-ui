import { render, renderHook } from '@testing-library/react'
import dayjs from 'dayjs'
import { IntlProvider as ReactIntlProvider, useIntl as useReactIntl } from 'react-intl'

import { DateFormatter, IntlProvider, useAvailableLocales, useDateFormat, useIntl } from './client'
import { convertLang } from './localeMap'
import { locales } from './locales'

import type { FC, PropsWithChildren, ReactElement } from 'react'

describe('intl', () => {
  describe('useIntl', () => {
    it('returns all messages even if provider is nested', async () => {
      const wrapper: FC<PropsWithChildren> = ({ children }) => (
        <ReactIntlProvider locale="ja" messages={{ test: 'テスト' }}>
          <IntlProvider locale="ja">{children}</IntlProvider>
        </ReactIntlProvider>
      )
      const { localize } = renderHook(() => useIntl(), { wrapper }).result.current
      expect(localize({ id: 'smarthr-ui/common/language', defaultText: '日本語' })).toBe('日本語')
      const { formatMessage } = renderHook(() => useReactIntl(), { wrapper }).result.current
      expect(formatMessage({ id: 'test' })).toBe('テスト')
    })

    it('returns narrowed availableLocales', async () => {
      const wrapper: FC<PropsWithChildren> = ({ children }) => (
        <IntlProvider locale="ja" availableLocales={['ja', 'en-us']}>
          {children}
        </IntlProvider>
      )
      const availableLocales = renderHook(() => useAvailableLocales(), { wrapper }).result.current
      expect(availableLocales).toEqual(['ja', 'en-us'])
    })

    it('returns all locales as availableLocales when not narrowed', async () => {
      const wrapper: FC<PropsWithChildren> = ({ children }) => (
        <IntlProvider locale="ja">{children}</IntlProvider>
      )
      const availableLocales = renderHook(() => useAvailableLocales(), { wrapper }).result.current
      expect(availableLocales).toEqual(Object.keys(locales))
    })

    it('returns the correct locale', () => {
      const wrapper: FC<PropsWithChildren> = ({ children }) => (
        <IntlProvider locale="en-us">{children}</IntlProvider>
      )
      const { locale } = renderHook(() => useIntl(), { wrapper }).result.current
      expect(locale).toBe('en-us')
    })

    it('returns different locales correctly', () => {
      const wrapper: FC<PropsWithChildren> = ({ children }) => (
        <IntlProvider locale="ja-easy">{children}</IntlProvider>
      )
      const { locale } = renderHook(() => useIntl(), { wrapper }).result.current
      expect(locale).toBe('ja-easy')
    })

    describe('formatDate', () => {
      const testDate = new Date(2025, 1 - 1, 1) // 2025年1月1日
      const fullParts = ['year', 'month', 'day', 'weekday'] as const

      describe('locale variations with default parts (no weekday)', () => {
        it('formats date in ja locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: testDate })).toBe('2025/01/01')
        })
      })

      describe('locale variations with full parts', () => {
        it('formats date in ja locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: fullParts })).toBe(
            '2025/01/01（水）',
          )
        })

        it('formats date in en-us locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="en-us">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: fullParts })).toBe(
            'Jan 01, 2025 (Wed)',
          )
        })

        it('formats date in ja-easy locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja-easy">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: testDate, parts: fullParts })).toBe('2025年1月1日（水）')
        })

        it('formats date in id-id locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="id-id">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: fullParts })).toBe(
            '01 Jan 2025 (Rab)',
          )
        })

        it('formats date in ko locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ko">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: fullParts })).toBe(
            '2025년 1월 1일 (수)',
          )
        })

        it('formats date in pt locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="pt">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: fullParts })).toBe(
            '01 de jan. de 2025 (qua.)',
          )
        })

        it('formats date in vi locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="vi">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          // 環境によって "Th 4" または "Thứ 4" が返される
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: fullParts })).toMatch(
            /^01 tháng 1, 2025 \(Thứ? 4\)$/,
          )
        })

        it('formats date in zh-cn locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="zh-cn">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: fullParts })).toBe(
            '2025年1月1日（周三）',
          )
        })

        it('formats date in zh-tw locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="zh-tw">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: fullParts })).toBe(
            '2025年1月1日（週三）',
          )
        })
      })

      describe('part combinations', () => {
        it('formats only year and month', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: ['year', 'month'] })).toBe(
            '2025/01',
          )
        })

        it('formats only year', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: ['year'] })).toBe('2025年')
        })

        it('formats only month and day', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: ['month', 'day'] })).toBe(
            '01/01',
          )
        })

        it('formats only weekday', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: ['weekday'] })).toBe('水')
        })

        it('formats year, month, day, and weekday', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatDate({
              date: new Date(2025, 1 - 1, 1),
              parts: ['year', 'month', 'day', 'weekday'],
            }),
          ).toBe('2025/01/01（水）')
        })
      })

      describe('options', () => {
        it('disables slash in ja locale with disableSlashInJa option', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatDate({
              date: testDate,
              parts: ['year', 'month', 'day'],
              options: { disableSlashInJa: true },
            }),
          ).toBe('2025年1月1日')
        })

        it('capitalizes first character with capitalizeFirstLetter option', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="pt">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatDate({
              date: new Date(2025, 1 - 1, 1),
              parts: ['weekday'],
              options: { capitalizeFirstLetter: true },
            }),
          ).not.toBe('qua.')
          expect(
            formatDate({
              date: new Date(2025, 1 - 1, 1),
              parts: ['weekday'],
              options: { capitalizeFirstLetter: true },
            }),
          ).toBe('Qua.')
        })

        it('does not affect en-us locale with disableSlashInJa option', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="en-us">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatDate({
              date: new Date(2025, 1 - 1, 1),
              parts: ['year', 'month'],
              options: { disableSlashInJa: true },
            }),
          ).toBe('Jan 2025')
        })

        it('handles undefined options', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatDate({
              date: new Date(2025, 1 - 1, 1),
              parts: ['year', 'month'],
              options: undefined,
            }),
          ).toBe('2025/01')
        })
      })

      describe('edge cases', () => {
        it('handles different dates correctly', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current

          expect(formatDate({ date: new Date(2024, 11 - 1, 15) })).toBe('2024/11/15')

          expect(formatDate({ date: new Date(2023, 6 - 1, 30) })).toBe('2023/06/30')
        })

        it('does not add brackets for Chinese locales when only weekday is included', () => {
          // 簡体字をチェック
          const zhCnWrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="zh-cn">{children}</IntlProvider>
          )
          const { formatDate: formatDateZhCn } = renderHook(() => useDateFormat(), {
            wrapper: zhCnWrapper,
          }).result.current

          expect(formatDateZhCn({ date: new Date(2025, 1 - 1, 1), parts: ['weekday'] })).toBe(
            '周三',
          )

          // 簡体字をチェック
          const zhTwWrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="zh-tw">{children}</IntlProvider>
          )
          const { formatDate: formatDateZhTw } = renderHook(() => useDateFormat(), {
            wrapper: zhTwWrapper,
          }).result.current
          expect(formatDateZhTw({ date: new Date(2025, 1 - 1, 1), parts: ['weekday'] })).toBe(
            '週三',
          )
        })

        it('does not add brackets for English locale when only weekday is included', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="en-us">{children}</IntlProvider>
          )
          const { formatDate } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatDate({ date: new Date(2025, 1 - 1, 1), parts: ['weekday'] })).toBe('Wed')
        })
      })
    })

    describe('formatTime', () => {
      describe('locale variations with default parts (hour and minute)', () => {
        it('formats time in 24-hour format locales', () => {
          const locales24h = ['ja', 'ja-easy', 'ko', 'pt', 'vi', 'zh-cn', 'zh-tw'] as const
          locales24h.forEach((locale) => {
            const wrapper: FC<PropsWithChildren> = ({ children }) => (
              <IntlProvider locale={locale}>{children}</IntlProvider>
            )
            const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
            expect(formatTime({ date: new Date(2025, 1 - 1, 1, 14, 30, 45) })).toBe('14:30')
          })
        })

        it('formats time in non-colon format locale (id-ID)', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="id-id">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatTime({ date: new Date(2025, 1 - 1, 1, 14, 30, 45) })).toBe('14.30')
        })

        it('formats time in 12-hour format locale (en-us)', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="en-us">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatTime({ date: new Date(2025, 1 - 1, 1, 14, 30, 45) })).toMatch(/^2:30 PM$/)
        })
      })

      describe('part combinations', () => {
        it('formats only hour and minute (default)', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatTime({ date: new Date(2025, 1 - 1, 1, 14, 30, 45) })).toBe('14:30')
        })

        it('formats hour, minute, and second in 24-hour format', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTime({
              date: new Date(2025, 1 - 1, 1, 14, 30, 45),
              parts: ['hour', 'minute', 'second'],
            }),
          ).toBe('14:30:45')
        })

        it('formats hour, minute, and second in 12-hour format (en-us)', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="en-us">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTime({
              date: new Date(2025, 1 - 1, 1, 14, 30, 45),
              parts: ['hour', 'minute', 'second'],
            }),
          ).toMatch(/^2:30:45 PM$/)
        })

        it('formats hour, minute, and second in non-colon format (id-ID)', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="id-id">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTime({
              date: new Date(2025, 1 - 1, 1, 14, 30, 45),
              parts: ['hour', 'minute', 'second'],
            }),
          ).toBe('14.30.45')
        })

        it('formats only hour', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTime({ date: new Date(2025, 1 - 1, 1, 14, 30, 45), parts: ['hour'] }),
          ).toMatch(/^14/)
        })

        it('formats only minute', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTime({ date: new Date(2025, 1 - 1, 1, 14, 30, 45), parts: ['minute'] }),
          ).toMatch(/^30/)
        })

        it('formats only second', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTime({ date: new Date(2025, 1 - 1, 1, 14, 30, 45), parts: ['second'] }),
          ).toMatch(/^45/)
        })
      })

      describe('options', () => {
        it('uses 12-hour format when hour12 option is true', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          const formatted = formatTime({
            date: new Date(2025, 1 - 1, 1, 14, 30, 45),
            options: { hour12: true },
          })
          expect(formatted).toBe('午後02:30')
        })

        it('uses 24-hour format when hour12 option is false', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="en-us">{children}</IntlProvider>
          )
          const { formatTime } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTime({ date: new Date(2025, 1 - 1, 1, 14, 30, 45), options: { hour12: false } }),
          ).toBe('14:30')
        })
      })
    })

    describe('formatTimestamp', () => {
      describe('locale variations with default time parts (hour and minute)', () => {
        it('formats timestamp in ja locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatTimestamp } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatTimestamp({ date: new Date(2025, 1 - 1, 1, 14, 30, 45) })).toBe(
            '2025/01/01 14:30',
          )
        })

        it('formats timestamp in en-us locale', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="en-us">{children}</IntlProvider>
          )
          const { formatTimestamp } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatTimestamp({ date: new Date(2025, 1 - 1, 1, 14, 30, 45) })).toBe(
            'Jan 01, 2025 2:30 PM',
          )
        })

        it('formats timestamp in non-colon format locale (id-id)', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="id-id">{children}</IntlProvider>
          )
          const { formatTimestamp } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(formatTimestamp({ date: new Date(2025, 1 - 1, 1, 14, 30, 45) })).toBe(
            '01 Jan 2025 14.30',
          )
        })
      })

      describe('time parts', () => {
        it('formats timestamp with seconds in 24-hour format', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="ja">{children}</IntlProvider>
          )
          const { formatTimestamp } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTimestamp({
              date: new Date(2025, 1 - 1, 1, 14, 30, 45),
              timeParts: ['hour', 'minute', 'second'],
            }),
          ).toBe('2025/01/01 14:30:45')
        })

        it('formats timestamp with seconds in non-colon format (id-id)', () => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale="id-id">{children}</IntlProvider>
          )
          const { formatTimestamp } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(
            formatTimestamp({
              date: new Date(2025, 1 - 1, 1, 14, 30, 45),
              timeParts: ['hour', 'minute', 'second'],
            }),
          ).toBe('01 Jan 2025 14.30.45')
        })
      })
    })

    describe('getWeekStartDay', () => {
      it('returns 0 (Sunday) for Sunday-start locales', () => {
        const sundayStartLocales = ['en-us', 'ja', 'ja-easy', 'ko', 'zh-cn', 'zh-tw'] as const

        sundayStartLocales.forEach((locale) => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale={locale}>{children}</IntlProvider>
          )
          const { getWeekStartDay } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(getWeekStartDay()).toBe(0)
        })
      })

      it('returns 1 (Monday) for Monday-start locales', () => {
        const mondayStartLocales = ['id-id', 'vi', 'pt'] as const

        mondayStartLocales.forEach((locale) => {
          const wrapper: FC<PropsWithChildren> = ({ children }) => (
            <IntlProvider locale={locale}>{children}</IntlProvider>
          )
          const { getWeekStartDay } = renderHook(() => useDateFormat(), { wrapper }).result.current
          expect(getWeekStartDay()).toBe(1)
        })
      })
    })

    describe('formatRelativeTime', () => {
      const now = new Date(2025, 1 - 1, 15, 12, 0, 0) // 2025年1月15日 12:00
      const renderFormatter = (locale: string) => {
        const wrapper: FC<PropsWithChildren> = ({ children }) => (
          <IntlProvider locale={locale}>{children}</IntlProvider>
        )
        return renderHook(() => useDateFormat(), { wrapper }).result.current.formatRelativeTime
      }
      const before = (ms: number) => dayjs(now).subtract(ms, 'ms').toDate()
      const after = (ms: number) => dayjs(now).add(ms, 'ms').toDate()
      const SECOND = 1000
      const MINUTE = 60 * SECOND
      const HOUR = 60 * MINUTE
      const DAY = 24 * HOUR

      describe('unit selection (ja)', () => {
        it.each([
          ['0秒', before(0), '今'],
          ['44秒前', before(44 * SECOND), '今'],
          ['45秒前', before(45 * SECOND), '1分前'],
          ['89秒前', before(89 * SECOND), '1分前'],
          ['90秒前', before(90 * SECOND), '2分前'],
          ['44分前', before(44 * MINUTE), '44分前'],
          ['45分前', before(45 * MINUTE), '1時間前'],
          ['89分前', before(89 * MINUTE), '1時間前'],
          ['90分前', before(90 * MINUTE), '2時間前'],
          ['21時間前', before(21 * HOUR), '21時間前'],
          ['22時間前', before(22 * HOUR), '1日前'],
          ['35時間前', before(35 * HOUR), '1日前'],
          ['36時間前', before(36 * HOUR), '2日前'],
          ['3日前', before(3 * DAY), '3日前'],
          ['25日前', before(25 * DAY), '25日前'],
          ['26日前', new Date(2024, 12 - 1, 20, 12, 0, 0), '1か月前'],
          ['45日前', before(45 * DAY), '1か月前'],
          ['46日前', before(46 * DAY), '2か月前'],
          ['3か月前', new Date(2024, 10 - 1, 15, 12, 0, 0), '3か月前'],
          ['11か月前', new Date(2024, 2 - 1, 15, 12, 0, 0), '1年前'],
          ['17か月前', new Date(2023, 8 - 1, 15, 12, 0, 0), '1年前'],
          ['18か月前', new Date(2023, 7 - 1, 15, 12, 0, 0), '2年前'],
          ['2年前', new Date(2023, 1 - 1, 15, 12, 0, 0), '2年前'],
          ['2時間後', after(2 * HOUR), '2時間後'],
          ['3日後', after(3 * DAY), '3日後'],
        ])('%s', (_, date, expected) => {
          expect(renderFormatter('ja')({ date, now })).toBe(expected)
        })

        it('暦月の差分が1.5か月以上でも45日以下なら1か月前', () => {
          expect(
            renderFormatter('ja')({
              date: new Date(2025, 1 - 1, 15),
              now: new Date(2025, 3 - 1, 1),
            }),
          ).toBe('1か月前')
        })
      })

      it.each([
        ['date', { date: dayjs('invalid').toDate(), now }],
        ['now', { date: now, now: dayjs('invalid').toDate() }],
      ])('%s が不正な日付なら formatDate と同じく Invalid Date を返す', (_, props) => {
        expect(renderFormatter('ja')(props)).toBe('Invalid Date')
      })

      describe('locale variations (3日前)', () => {
        it.each([
          ['ja', '3日前'],
          ['ja-easy', '3日前'],
          ['en-us', '3 days ago'],
          ['id-id', '3 hari yang lalu'],
          ['ko', '3일 전'],
          ['pt', 'há 3 dias'],
          ['vi', '3 ngày trước'],
          ['zh-cn', '3天前'],
          ['zh-tw', '3天前'],
        ])('%s', (locale, expected) => {
          expect(renderFormatter(locale)({ date: before(3 * DAY), now })).toBe(expected)
        })
      })
    })
  })

  describe('DateFormatter', () => {
    const date = new Date(2025, 1 - 1, 12, 12, 0, 0)
    const now = new Date(2025, 1 - 1, 15, 12, 0, 0)
    const renderInJa = (ui: ReactElement) =>
      render(<IntlProvider locale="ja">{ui}</IntlProvider>).container.querySelector('time')

    it('notation 未指定なら絶対日時で表示する', () => {
      const time = renderInJa(<DateFormatter date={date} />)
      expect(time).toHaveTextContent('2025/01/12')
      expect(time).toHaveAttribute('datetime', date.toISOString())
    })

    it('notation="relative" なら相対時間で表示する', () => {
      const time = renderInJa(<DateFormatter date={date} notation="relative" now={now} />)
      expect(time).toHaveTextContent('3日前')
      expect(time).toHaveAttribute('datetime', date.toISOString())
    })

    it('date と now に文字列を渡せる', () => {
      const time = renderInJa(
        <DateFormatter date={date.toISOString()} notation="relative" now={now.toISOString()} />,
      )
      expect(time).toHaveTextContent('3日前')
    })

    it.each([
      ['absolute', <DateFormatter key="absolute" date="invalid" />],
      ['relative', <DateFormatter key="relative" date="invalid" notation="relative" now={now} />],
    ])('%s で不正な日付を渡してもクラッシュせず Invalid Date を表示する', (_, ui) => {
      const time = renderInJa(ui)
      expect(time).toHaveTextContent('Invalid Date')
      expect(time).not.toHaveAttribute('datetime')
    })
  })

  describe('convertLang', () => {
    describe('日本語', () => {
      it('様々な形式の日本語コードを ja に変換する', () => {
        expect(convertLang('ja-JP')).toBe('ja')
        expect(convertLang('ja_JP')).toBe('ja')
        expect(convertLang('JA-JP')).toBe('ja')
        expect(convertLang('ja')).toBe('ja')
        expect(convertLang('JA')).toBe('ja')
        expect(convertLang('ja-US')).toBe('ja') // easy以外の地域コード
      })
    })

    describe('やさしい日本語', () => {
      it('様々な形式のやさしい日本語コードを ja-easy に変換する', () => {
        expect(convertLang('ja-easy')).toBe('ja-easy')
        expect(convertLang('JA-EASY')).toBe('ja-easy')
        expect(convertLang('ja_easy')).toBe('ja-easy')
        expect(convertLang('ja-JP-easy')).toBe('ja-easy') // 地域コード付き
      })
    })

    describe('中国語', () => {
      it('様々な形式の簡体字中国語コードを zh-cn に変換する', () => {
        expect(convertLang('zh-CN')).toBe('zh-cn')
        expect(convertLang('zh_cn')).toBe('zh-cn')
        expect(convertLang('ZH-CN')).toBe('zh-cn')
        expect(convertLang('zh')).toBe('zh-cn')
        expect(convertLang('ZH')).toBe('zh-cn')
        expect(convertLang('zh-Hans')).toBe('zh-cn') // 簡体字スクリプトコード
        expect(convertLang('zh-SG')).toBe('zh-cn') // その他の地域コード
      })

      it('様々な形式の繁体字中国語コードを zh-tw に変換する', () => {
        expect(convertLang('zh-TW')).toBe('zh-tw')
        expect(convertLang('zh_tw')).toBe('zh-tw')
        expect(convertLang('ZH-TW')).toBe('zh-tw')
        expect(convertLang('zh-Hant')).toBe('zh-tw') // スクリプトコード
        expect(convertLang('zh-HANT')).toBe('zh-tw') // 大文字スクリプトコード
        expect(convertLang('zh_hant')).toBe('zh-tw') // アンダースコア
        expect(convertLang('zh-HK')).toBe('zh-tw') // 香港
        expect(convertLang('zh-MO')).toBe('zh-tw') // マカオ
        expect(convertLang('zh-Hant-TW')).toBe('zh-tw') // 複数ハイフン
      })
    })

    describe('英語', () => {
      it('様々な形式の英語コードを en-us に変換する', () => {
        expect(convertLang('en-US')).toBe('en-us')
        expect(convertLang('en_us')).toBe('en-us')
        expect(convertLang('EN-US')).toBe('en-us')
        expect(convertLang('en')).toBe('en-us')
        expect(convertLang('EN')).toBe('en-us')
        expect(convertLang('en-GB')).toBe('en-us') // その他の地域コード
        expect(convertLang('en-CA')).toBe('en-us') // カナダ英語
      })
    })

    describe('韓国語', () => {
      it('様々な形式の韓国語コードを ko に変換する', () => {
        expect(convertLang('ko-KR')).toBe('ko')
        expect(convertLang('ko_kr')).toBe('ko')
        expect(convertLang('KO-KR')).toBe('ko')
        expect(convertLang('ko')).toBe('ko')
        expect(convertLang('KO')).toBe('ko')
      })
    })

    describe('ポルトガル語', () => {
      it('様々な形式のポルトガル語コードを pt に変換する', () => {
        expect(convertLang('pt-BR')).toBe('pt')
        expect(convertLang('pt_br')).toBe('pt')
        expect(convertLang('PT-BR')).toBe('pt')
        expect(convertLang('pt')).toBe('pt')
        expect(convertLang('PT')).toBe('pt')
        expect(convertLang('pt-PT')).toBe('pt') // ポルトガル本国
      })
    })

    describe('ベトナム語', () => {
      it('様々な形式のベトナム語コードを vi に変換する', () => {
        expect(convertLang('vi-VN')).toBe('vi')
        expect(convertLang('vi_vn')).toBe('vi')
        expect(convertLang('VI-VN')).toBe('vi')
        expect(convertLang('vi')).toBe('vi')
        expect(convertLang('VI')).toBe('vi')
      })
    })

    describe('インドネシア語', () => {
      it('様々な形式のインドネシア語コードを id-id に変換する', () => {
        expect(convertLang('id-ID')).toBe('id-id')
        expect(convertLang('id_id')).toBe('id-id')
        expect(convertLang('ID-ID')).toBe('id-id')
        expect(convertLang('id')).toBe('id-id')
        expect(convertLang('ID')).toBe('id-id')
      })
    })

    describe('エッジケース', () => {
      it('フォールバック処理が正しく動作する', () => {
        expect(convertLang('')).toBe('ja') // 空文字列
        expect(convertLang('fr-FR')).toBe('ja') // 未対応の言語コード
        expect(convertLang('fr')).toBe('ja') // フランス語
        expect(convertLang('de-DE')).toBe('ja') // ドイツ語
        expect(convertLang('es-ES')).toBe('ja') // スペイン語
      })

      it('異常な入力値でも適切に処理される', () => {
        expect(convertLang('123')).toBe('ja') // 数字のみ
        expect(convertLang('!@#$%')).toBe('ja') // 特殊文字のみ
        expect(convertLang('-')).toBe('ja') // ハイフンのみ
        expect(convertLang('_')).toBe('ja') // アンダースコアのみ
      })

      it('複雑な形式でも正しく処理される', () => {
        expect(convertLang('ja-JP-very-long-region-code-that-should-not-exist')).toBe('ja') // 非常に長い文字列
        expect(convertLang('ja_JP-easy')).toBe('ja-easy') // 混在した区切り文字
      })
    })
  })
})
