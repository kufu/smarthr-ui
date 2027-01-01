import { Stack } from '../../Layout'
import { LiveRegion } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/LiveRegion/VRT',
  component: LiveRegion,
  render: () => (
    <Stack>
      <LiveRegion>保存しました。</LiveRegion>
      <LiveRegion role="alert">保存に失敗しました。</LiveRegion>
      <LiveRegion visuallyHidden={true}>視覚的に隠した内容</LiveRegion>
    </Stack>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof LiveRegion>

export const VRT = {}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
