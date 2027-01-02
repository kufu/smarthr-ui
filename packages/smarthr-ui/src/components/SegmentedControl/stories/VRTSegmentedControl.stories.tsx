import { userEvent } from 'storybook/test'

import { FaChartAreaIcon, FaChartBarIcon, FaChartLineIcon } from '../../Icon'
import { Stack } from '../../Layout'
import { SegmentedControl } from '../client'

import type { StoryObj } from '@storybook/react-vite'
import type { ComponentPropsWithRef } from 'react'

type Option = ComponentPropsWithRef<typeof SegmentedControl>['options'][number]

const chartBarIcon = <FaChartBarIcon />
const chartAreaIcon = <FaChartAreaIcon />
const chartLineIcon = <FaChartLineIcon />

const textOptions = (disabled: boolean): Option[] => [
  { value: '1', content: '部署', disabled },
  { value: '2', content: '従業員', disabled },
  { value: '3', content: '部署と従業員', disabled },
]

const iconOptions = (disabled: boolean): Option[] => [
  // HINT: アイコンのみの選択肢には、ariaLabelで名前を付ける
  { value: '1', content: chartBarIcon, ariaLabel: '棒グラフ', disabled },
  { value: '2', content: chartAreaIcon, ariaLabel: '面グラフ', disabled },
  { value: '3', content: chartLineIcon, ariaLabel: '折れ線グラフ', disabled },
]

export default {
  title: 'Components/SegmentedControl/VRT',
  /* ペアワイズ法による網羅 */
  // options.content options.disabled        value   size
  // icon            true                    null    default
  // text            false                   null    s
  // text            true                    3       s
  // text            false                   1       default
  // icon            false                   3       default
  // icon            true                    1       s
  // icon            false                   1       s
  render: () => (
    <Stack>
      <SegmentedControl value={null} size="M" options={iconOptions(true)} />
      <SegmentedControl value={null} size="S" options={textOptions(false)} />
      <SegmentedControl value="3" size="S" options={textOptions(true)} />
      <SegmentedControl value="1" size="M" options={textOptions(false)} />
      <SegmentedControl value="3" size="M" options={iconOptions(false)} />
      <SegmentedControl value="1" size="S" options={iconOptions(true)} />
      <SegmentedControl value="1" size="S" options={iconOptions(false)} />
    </Stack>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
}

export const VRT = {}

export const VRTHover = {
  ...VRT,
  args: {
    id: 'hover',
  },
  parameters: {
    pseudo: {
      hover: ['#hover .smarthr-ui-SegmentedControl'],
    },
    // MEMO: VRT として機能していないので、解決するまでスナップショットを無効化
    chromatic: { disableSnapshot: true },
  },
}

export const VRTKeyboardFocus: StoryObj = {
  ...VRT,
  play: async () => {
    await userEvent.tab()
    await userEvent.tab()
  },
}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
