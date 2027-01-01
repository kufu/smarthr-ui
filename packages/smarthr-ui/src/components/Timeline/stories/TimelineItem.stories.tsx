import { Timeline } from '../Timeline'
import { TimelineItem } from '../TimelineItem'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/Timeline/TimelineItem',
  component: TimelineItem,
  render: (args) => <TimelineItem {...args} />,
  // HINT: TimelineItem(li要素)は、Timeline(ol要素)の直下で使う
  decorators: [
    (Story) => (
      <Timeline>
        <Story />
      </Timeline>
    ),
  ],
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
    <>
      {[undefined, 'HH:mm:ss', 'HH:mm', 'none'].map((timeFormat) => (
        <TimelineItem
          {...args}
          key={timeFormat}
          timeFormat={timeFormat as 'HH:mm:ss' | 'HH:mm' | 'none'}
        />
      ))}
    </>
  ),
}

export const TimeZone: StoryObj<typeof TimelineItem> = {
  name: 'timeZone',
  args: {
    // UTC 2024-06-15T23:30:00.000Z: タイムゾーンによって日付・時刻の表示が変わる例
    datetime: '2024-06-15T23:30:00.000Z',
  },
  render: (args) => (
    <>
      {[undefined, 'UTC', 'Asia/Tokyo', 'America/New_York'].map((timeZone) => (
        <TimelineItem {...args} key={timeZone ?? 'undefined'} timeZone={timeZone} />
      ))}
    </>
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
