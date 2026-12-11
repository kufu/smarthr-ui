'use client'

// HINT: react-intlはRSC非対応（モジュールスコープでcreateContextを呼びガードが無い）。
// react-server条件でimportするとTypeErrorになるため、利用側へ境界を移せない。
import dayjs from 'dayjs'
import { useMemo } from 'react'
import { useIntl as useReactIntl } from 'react-intl'

import { locales } from '../locales'

type DatePart = 'year' | 'month' | 'day' | 'weekday'

type TimePart = 'hour' | 'minute' | 'second'

export type FormatDateProps = {
  /**
   * フォーマット対象の日付
   */
  date: Date

  /**
   * 表示する日付のパーツ。指定しない場合は全て表示
   */
  parts?: readonly [DatePart, ...DatePart[]]

  /**
   * フォーマットオプション
   */
  options?: Omit<Intl.DateTimeFormatOptions, 'dateStyle' | 'timeStyle'> & {
    /**
     * 日本語ロケールでスラッシュを無効化し、月を長形式で表示する
     * @example
     * // 通常: "2025/01"
     * // disableSlashInJa: true の場合: "2025年1月"
     */
    disableSlashInJa?: boolean

    /**
     * 最初の文字を大文字化する
     * @example
     * // 通常: "seg." (pt)
     * // capitalizeFirstLetter: true の場合: "Seg." (pt)
     */
    capitalizeFirstLetter?: boolean
  }
}

export type FormatTimeProps = {
  /**
   * フォーマット対象の日付
   */
  date: Date

  /**
   * 表示する時刻のパーツ。指定しない場合は ['hour', 'minute'] がデフォルト
   */
  parts?: readonly [TimePart, ...TimePart[]]

  /**
   * フォーマットオプション
   */
  options?: Omit<Intl.DateTimeFormatOptions, 'dateStyle' | 'timeStyle'>
}

export type FormatTimestampProps = {
  /**
   * フォーマット対象の日付
   */
  date: Date

  /**
   * 表示する時刻のパーツ。指定しない場合は ['hour', 'minute'] がデフォルト
   */
  timeParts?: readonly [TimePart, ...TimePart[]]
}

export type FormatRelativeTimeProps = {
  date: Date
  /** 基準日時。デフォルトは現在日時のため、SSR とのずれを避けたい場合や表示を更新したい場合は指定する */
  now?: Date
}

/**
 * useDateFormatフックの戻り値の型定義
 */
export type UseDateFormatReturn = {
  /**
   * 日付をロケールに応じた形式でフォーマットする関数
   * @param props - フォーマットのオプション
   * @param props.date - フォーマット対象の日付
   * @param props.parts - 表示する日付のパーツ。デフォルトは ['year', 'month', 'day', 'weekday']
   * @param props.options - フォーマットオプション
   * @param props.options.disableSlashInJa - 日本語ロケールでスラッシュを無効化し、月を長形式で表示する
   * @param props.options.capitalizeFirstLetter - 最初の文字を大文字化する
   * @returns フォーマットされた日付文字列
   * @example
   * // 基本的な使用法（ロケールのデフォルト形式：曜日なし）
   * formatDate({ date: new Date() }) // "2024/01/15" (ja)
   *
   * // 日付を曜日ありで表示
   * formatDate({ date: new Date(), parts: ['year', 'month', 'day', 'weekday'] }) // "2024/01/15（水）" (ja)
   *
   * // 特定のフィールドのみ表示
   * formatDate({ date: new Date(), parts: ['year', 'month'] }) // "2024/01" (ja)
   * formatDate({ date: new Date(), parts: ['weekday'] }) // "月" (ja)
   *
   * // 日本語でスラッシュを無効化（月を長形式で表示）
   * formatDate({ date: new Date(), parts: ['year', 'month'], options: { disableSlashInJa: true } }) // "2024年1月" (ja)
   *
   * // 最初の文字を大文字化
   * formatDate({ date: new Date(), parts: ['weekday'], options: { capitalizeFirstLetter: true } }) // "Seg." (pt)（指定しなければ "seg."）
   */
  formatDate(props: FormatDateProps): string

  /**
   * 時刻をロケールに応じた形式でフォーマットする関数
   * @param props - フォーマットのオプション
   * @param props.date - フォーマット対象の日付
   * @param props.parts - 表示する時刻のパーツ。デフォルトは ['hour', 'minute']
   * @param props.options - フォーマットオプション
   * @returns フォーマットされた時刻文字列
   * @example
   * // 基本的な使用法（ロケールのデフォルト形式）
   * formatTime({ date: new Date() }) // "10:30" (ja)
   *
   * // 秒を含めて表示
   * formatTime({ date: new Date(), parts: ['hour', 'minute', 'second'] }) // "10:30:45" (ja)
   *
   * // 時のみ表示
   * formatTime({ date: new Date(), parts: ['hour'] }) // "10" (ja)
   *
   * // 12時間形式で表示
   * formatTime({ date: new Date(), options: { hour12: true } }) // "午前10:30" (ja)
   */
  formatTime(props: FormatTimeProps): string

  /**
   * タイムスタンプ（日付＋時刻）をフォーマットする関数
   * 日付はスラッシュ形式、時刻は24時間形式で表示されます
   * @param props - フォーマットのオプション
   * @param props.date - フォーマット対象の日付
   * @param props.timeParts - 表示する時刻のパーツ。デフォルトは ['hour', 'minute']
   * @returns フォーマットされたタイムスタンプ文字列
   * @example
   * // 基本的な使用法
   * formatTimestamp({ date: new Date() }) // "2024/01/15 10:30" (ja)
   *
   * // 秒を含めて表示
   * formatTimestamp({ date: new Date(), timeParts: ['hour', 'minute', 'second'] }) // "2024/01/15 10:30:45" (ja)
   */
  formatTimestamp(props: FormatTimestampProps): string

  /** 相対時間（例: "3日前"）でフォーマットする */
  formatRelativeTime(props: FormatRelativeTimeProps): string

  /**
   * 現在のロケールに基づいて週の開始日を決定する関数
   * Intl.Locale.prototype.getWeekInfo()の動作を再現
   * getWeekInfo()を使わない理由は、Firefoxでは動作しないため
   *
   * @returns 週の開始日（0 = 日曜日, 1 = 月曜日, ..., 6 = 土曜日）
   */
  getWeekStartDay: () => number
}

const WEEK_START_DAYS = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
} as const

const DATE_FORMATS: Record<
  keyof typeof locales,
  Intl.DateTimeFormatOptions & { weekStartDay: number }
> = {
  // localeがja, ja-easyの場合、フォーマットを YYYY/MM/DD 形式にする
  // 曜日が含まれている場合は括弧を追加する
  // 参考: https://smarthr.design/products/contents/idiomatic-usage/count/#h2-3
  ja: {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.SUNDAY,
  },
  'ja-easy': {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.SUNDAY,
  },
  'en-us': {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.SUNDAY,
  },
  'id-id': {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.MONDAY,
  },
  ko: {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.SUNDAY,
  },
  pt: {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.MONDAY,
  },
  vi: {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.MONDAY,
  },
  'zh-cn': {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.SUNDAY,
  },
  'zh-tw': {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    weekStartDay: WEEK_START_DAYS.SUNDAY,
  },
} as const

/**
 * 各ロケールの括弧設定マップ
 * ロケールに応じて適切な括弧スタイル（半角/全角）と配置を定義
 */
const WEEKDAY_FORMATS: Record<keyof typeof locales, { replacer: (base: string) => string }> = {
  ja: { replacer: (base) => base.replace(/(.+?)\(([月火水木金土日])\)$/, '$1（$2）') },
  'ja-easy': { replacer: (base) => base.replace(/(.+?)\(([月火水木金土日])\)$/, '$1（$2）') },
  'en-us': { replacer: (base) => base.replace(/^([A-Za-z]{3}), (.+)$/, '$2 ($1)') },
  'id-id': { replacer: (base) => base.replace(/^([A-Za-z]{3}), (.+)$/, '$2 ($1)') },
  ko: {
    replacer: (base) => base.replace(/\s{2,}/g, ' ').replace(/([월화수목금토일])$/, '($1)'),
  },
  pt: { replacer: (base) => base.replace(/^([A-Za-z]{3}\.), (.+)$/, '$2 ($1)') },
  vi: { replacer: (base) => base.replace(/^(\S+ \d+), (.+)$/, '$2 ($1)') },
  'zh-cn': { replacer: (base) => base.replace(/(.+?)\s*([周][一二三四五六日])$/, '$1（$2）') },
  'zh-tw': { replacer: (base) => base.replace(/(.+?)\s*([週][一二三四五六日])$/, '$1（$2）') },
} as const

const COMMON_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
}

const TIME_FORMATS: Record<keyof typeof locales, Intl.DateTimeFormatOptions> = {
  ja: COMMON_TIME_FORMAT,
  'ja-easy': COMMON_TIME_FORMAT,
  'en-us': {
    ...COMMON_TIME_FORMAT,
    hour: 'numeric',
    hour12: true,
  },
  'id-id': COMMON_TIME_FORMAT,
  ko: COMMON_TIME_FORMAT,
  pt: COMMON_TIME_FORMAT,
  vi: COMMON_TIME_FORMAT,
  'zh-cn': COMMON_TIME_FORMAT,
  'zh-tw': COMMON_TIME_FORMAT,
} as const

// dayjs の fromNow() と同じ閾値。diffUnit で丸めた差分が max 以下なら unit で表示する（singular は常に 1）
const RELATIVE_TIME_THRESHOLDS: ReadonlyArray<{
  diffUnit: 'second' | 'minute' | 'hour' | 'day' | 'month' | 'year'
  max: number
  unit: 'minute' | 'hour' | 'day' | 'month' | 'year'
  singular?: true
}> = [
  { diffUnit: 'second', max: 89, unit: 'minute', singular: true },
  { diffUnit: 'minute', max: 44, unit: 'minute' },
  { diffUnit: 'minute', max: 89, unit: 'hour', singular: true },
  { diffUnit: 'hour', max: 21, unit: 'hour' },
  { diffUnit: 'hour', max: 35, unit: 'day', singular: true },
  { diffUnit: 'day', max: 25, unit: 'day' },
  { diffUnit: 'day', max: 45, unit: 'month', singular: true },
  { diffUnit: 'month', max: 10, unit: 'month' },
  { diffUnit: 'month', max: 17, unit: 'year', singular: true },
  { diffUnit: 'year', max: Infinity, unit: 'year' },
]

// 丸めた差分がこの秒数以下なら「今」と表示する
const RELATIVE_TIME_NOW_THRESHOLD_SECONDS = 44

const removeSpaceAfterNumber = (base: string) => base.replace(/(\d)\s+/g, '$1')

// 例: "3 日前" → "3日前"
const RELATIVE_TIME_REPLACERS: Partial<Record<keyof typeof locales, (base: string) => string>> = {
  ja: removeSpaceAfterNumber,
  'ja-easy': removeSpaceAfterNumber,
  'zh-tw': removeSpaceAfterNumber,
}

const isValidLocale = (locale: string): locale is keyof typeof locales => locale in locales

const applyCapitalization = (text: string, shouldCapitalize: boolean) =>
  shouldCapitalize ? text.charAt(0).toUpperCase() + text.slice(1) : text

/**
 * 日付・時刻フォーマット機能を提供するフック
 *
 * @returns {UseDateFormatReturn} 日付・時刻フォーマットに関連する関数とプロパティを含むオブジェクト
 * @example
 * // 基本的な使用法（日付のフォーマット）
 * const Component = () => {
 *   const { formatDate } = useDateFormat()
 *   return <span>{formatDate({ date: new Date(2024, 1 - 1, 15) })}</span> // "2024/01/15" (ja)
 * }
 *
 * @example
 * // 時刻のフォーマット
 * const Component = () => {
 *   const { formatTime } = useDateFormat()
 *   return <span>{formatTime({ date: new Date(2024, 1 - 1, 15, 10, 30, 0) })}</span> // "10:30" (ja)
 * }
 *
 * @example
 * // 週の開始日の取得
 * const Component = () => {
 *   const { getWeekStartDay } = useDateFormat()
 *   return <div>週の開始日: {getWeekStartDay()}</div>
 * }
 */
export const useDateFormat = (): UseDateFormatReturn => {
  const intl = useReactIntl()

  return useMemo(() => {
    const locale = isValidLocale(intl.locale) ? intl.locale : 'ja'

    const formatDate = ({
      date,
      parts = ['year', 'month', 'day'],
      options,
    }: FormatDateProps): string => {
      const {
        disableSlashInJa = false,
        capitalizeFirstLetter = false,
        year,
        month,
        day,
        weekday,
        ...rest
      } = options || {}

      // パーツの存在を事前に計算
      const hasPart = parts.reduce(
        (prev, part) => {
          prev[part] = true
          return prev
        },
        { year: false, month: false, day: false, weekday: false } as {
          year: boolean
          month: boolean
          day: boolean
          weekday: boolean
        },
      )

      // ロケールのデフォルト形式を取得
      const isJaKanjiFormat = disableSlashInJa && locale === 'ja'
      const defaultFormats = DATE_FORMATS[locale]

      // local が 'ja' で漢字表記の場合はゼロ埋めをしないようにする
      const defaultMonth = isJaKanjiFormat ? 'long' : defaultFormats.month
      const defaultDay = isJaKanjiFormat ? 'numeric' : defaultFormats.day

      const actualFormatOptions: Intl.DateTimeFormatOptions = {
        ...rest,
        year: year ?? (hasPart.year ? defaultFormats.year : undefined),
        month: month ?? (hasPart.month ? defaultMonth : undefined),
        day: day ?? (hasPart.day ? defaultDay : undefined),
        weekday: weekday ?? (hasPart.weekday ? defaultFormats.weekday : undefined),
      }

      const formattedDate = intl.formatDate(date, actualFormatOptions)

      // 曜日をロケールに応じてフォーマットする
      let formattedResult = formattedDate
      const config = WEEKDAY_FORMATS[locale]
      // 曜日が含まれており、かつ曜日のみの表示でない場合は括弧を追加
      // 例: "2025/01/01（水）" → 括弧あり, "水" → 括弧なし
      if (config && hasPart.weekday && (parts.length !== 1 || parts[0] !== 'weekday')) {
        formattedResult = config.replacer(formattedDate)
      }

      return applyCapitalization(formattedResult, capitalizeFirstLetter)
    }

    const formatTime = ({ date, parts = ['hour', 'minute'], options }: FormatTimeProps): string => {
      const formatOptions = options || {}

      const hasPart = parts.reduce(
        (prev, part) => {
          prev[part] = true
          return prev
        },
        { hour: false, minute: false, second: false } as {
          hour: boolean
          minute: boolean
          second: boolean
        },
      )

      const actualFormatOptions: Intl.DateTimeFormatOptions = {
        ...formatOptions,
        hour: formatOptions.hour ?? (hasPart.hour ? TIME_FORMATS[locale].hour : undefined),
        minute: formatOptions.minute ?? (hasPart.minute ? TIME_FORMATS[locale].minute : undefined),
        second: formatOptions.second ?? (hasPart.second ? '2-digit' : undefined),
        hour12: formatOptions.hour12 ?? TIME_FORMATS[locale].hour12,
      }

      return intl.formatDate(date, actualFormatOptions)
    }

    return {
      formatDate,
      formatTime,
      formatTimestamp: ({ date, timeParts = ['hour', 'minute'] }: FormatTimestampProps): string => {
        const formattedDate = formatDate({ date, parts: ['year', 'month', 'day'] })
        const formattedTime = formatTime({ date, parts: timeParts })
        return `${formattedDate} ${formattedTime}`
      },
      formatRelativeTime: ({ date, now = new Date() }: FormatRelativeTimeProps): string => {
        const target = dayjs(date)
        if (!target.isValid() || !dayjs(now).isValid()) {
          return 'Invalid Date'
        }

        const replacer = RELATIVE_TIME_REPLACERS[locale]
        const format = (
          value: number,
          unit: Intl.RelativeTimeFormatUnit,
          numeric: 'auto' | 'always',
        ) => {
          const formatted = intl.formatRelativeTime(value, unit, { numeric })
          return replacer ? replacer(formatted) : formatted
        }

        if (
          Math.round(Math.abs(target.diff(now, 'second', true))) <=
          RELATIVE_TIME_NOW_THRESHOLD_SECONDS
        ) {
          return format(0, 'second', 'auto')
        }

        for (const { diffUnit, max, unit, singular } of RELATIVE_TIME_THRESHOLDS) {
          const diff = target.diff(now, diffUnit, true)
          const rounded = Math.round(Math.abs(diff))

          if (rounded <= max) {
            const value = singular ? 1 : rounded
            return format(diff < 0 ? -value : value, unit, 'always')
          }
        }

        // 最後の max が Infinity のため到達しない
        return ''
      },
      getWeekStartDay: (): number => DATE_FORMATS[locale].weekStartDay,
    }
  }, [intl])
}
