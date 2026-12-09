import { Stack } from '../../Layout'
import { TimelineItem } from '../TimelineItem'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/Timeline/TimelineItem',
  component: TimelineItem,
  render: (args) => <TimelineItem {...args} />,
  argTypes: {
    children: {
      control: false,
    },
  },
  args: {
    datetime: new Date(),
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof TimelineItem>

export const Playground: StoryObj<typeof TimelineItem> = {}

export const DateLabel: StoryObj<typeof TimelineItem> = {
  name: 'dateLabel',
  args: {
    dateLabel: '日付の代わりに表示するテキスト',
  },
}

export const TimeFormat: StoryObj<typeof TimelineItem> = {
  name: 'timeFormat',
  render: (args) => (
    <Stack>
      {[undefined, 'HH:mm:ss', 'HH:mm', 'none'].map((timeFormat) => (
        <div key={timeFormat}>
          <TimelineItem {...args} timeFormat={timeFormat as 'HH:mm:ss' | 'HH:mm' | 'none'} />
        </div>
      ))}
    </Stack>
  ),
}

export const TimeZone: StoryObj<typeof TimelineItem> = {
  name: 'timeZone',
  args: {
    // UTC 2024-06-15T23:30:00.000Z: タイムゾーンによって日付・時刻の表示が変わる例
    datetime: '2024-06-15T23:30:00.000Z',
  },
  render: (args) => (
    <Stack>
      {[undefined, 'UTC', 'Asia/Tokyo', 'America/New_York'].map((timeZone) => (
        <div key={timeZone ?? 'undefined'}>
          <TimelineItem {...args} timeZone={timeZone} />
        </div>
      ))}
    </Stack>
  ),
}

export const DateSuffixArea: StoryObj<typeof TimelineItem> = {
  name: 'dateSuffixArea',
  args: {
    dateSuffixArea: '日付のサフィックス領域',
  },
}

export const SideActionArea: StoryObj<typeof TimelineItem> = {
  name: 'sideActionArea',
  args: {
    sideActionArea: 'サイドアクション領域',
  },
}

export const Current: StoryObj<typeof TimelineItem> = {
  name: 'current',
  args: {
    current: true,
  },
}

export const Children: StoryObj<typeof TimelineItem> = {
  name: 'children',
  args: {
    children: 'タイムラインアイテム',
  },
}
