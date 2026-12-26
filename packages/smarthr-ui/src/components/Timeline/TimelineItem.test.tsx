import { render, screen } from '@testing-library/react'

import { TimelineItem } from './TimelineItem'

// UTC 2024-06-15T03:30:45.000Z: Asia/Tokyo(+9h)では日付をまたがず 2024/06/15 12:30:45 になる
const FIXED_DATETIME = '2024-06-15T03:30:45.000Z'
// UTC 2024-06-15T23:30:00.000Z: Asia/Tokyo(+9h)では日付をまたいで 2024/06/16 08:30 になる
const CROSS_DAY_DATETIME = '2024-06-15T23:30:00.000Z'

describe('TimelineItem', () => {
  const originalTz = process.env.TZ

  afterEach(() => {
    process.env.TZ = originalTz
  })

  describe('timeZone を指定しない場合（後方互換）', () => {
    it('実行環境のタイムゾーンで日時を表示する', () => {
      process.env.TZ = 'UTC'
      render(<TimelineItem datetime={FIXED_DATETIME} />)

      expect(screen.getByText('2024/06/15')).toBeInTheDocument()
      expect(screen.getByText('03:30')).toBeInTheDocument()
    })

    it('実行環境のタイムゾーンが変わると表示も変わる', () => {
      process.env.TZ = 'Asia/Tokyo'
      render(<TimelineItem datetime={FIXED_DATETIME} />)

      expect(screen.getByText('2024/06/15')).toBeInTheDocument()
      expect(screen.getByText('12:30')).toBeInTheDocument()
    })
  })

  describe('timeZone を指定する場合', () => {
    it('実行環境のタイムゾーンに関係なく指定したタイムゾーンで表示する', () => {
      process.env.TZ = 'America/New_York'
      render(<TimelineItem datetime={FIXED_DATETIME} timeZone="Asia/Tokyo" />)

      expect(screen.getByText('2024/06/15')).toBeInTheDocument()
      expect(screen.getByText('12:30')).toBeInTheDocument()
    })

    it('日付をまたぐ変換でも、実行環境のタイムゾーンに関係なく同じ結果になる', () => {
      process.env.TZ = 'UTC'
      const { unmount } = render(
        <TimelineItem datetime={CROSS_DAY_DATETIME} timeZone="Asia/Tokyo" />,
      )

      expect(screen.getByText('2024/06/16')).toBeInTheDocument()
      expect(screen.getByText('08:30')).toBeInTheDocument()
      unmount()

      process.env.TZ = 'America/Los_Angeles'
      render(<TimelineItem datetime={CROSS_DAY_DATETIME} timeZone="Asia/Tokyo" />)

      expect(screen.getByText('2024/06/16')).toBeInTheDocument()
      expect(screen.getByText('08:30')).toBeInTheDocument()
    })

    it('timeFormat="HH:mm:ss" と組み合わせても正しく表示する', () => {
      render(<TimelineItem datetime={FIXED_DATETIME} timeZone="Asia/Tokyo" timeFormat="HH:mm:ss" />)

      expect(screen.getByText('12:30:45')).toBeInTheDocument()
    })

    it('timeFormat="none" と組み合わせると時刻を表示しない', () => {
      render(<TimelineItem datetime={FIXED_DATETIME} timeZone="Asia/Tokyo" timeFormat="none" />)

      expect(screen.queryByText('12:30')).not.toBeInTheDocument()
    })

    it('time要素の dateTime 属性は timeZone の影響を受けず、元の日時の ISO 文字列のまま', () => {
      const { container } = render(<TimelineItem datetime={FIXED_DATETIME} timeZone="Asia/Tokyo" />)

      expect(container.querySelector('time')).toHaveAttribute('dateTime', FIXED_DATETIME)
    })

    it('dateLabel を指定しても、time要素の dateTime 属性は元の日時のまま', () => {
      const { container } = render(
        <TimelineItem datetime={FIXED_DATETIME} timeZone="Asia/Tokyo" dateLabel="カスタムラベル" />,
      )

      expect(container.querySelector('time')).toHaveAttribute('dateTime', FIXED_DATETIME)
      expect(screen.getByText('カスタムラベル')).toBeInTheDocument()
      expect(screen.getByText('12:30')).toBeInTheDocument()
    })
  })
})
