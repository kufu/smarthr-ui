import { Cluster, Stack } from '../../Layout'
import { StatusIcon } from '../client'

import type { StoryObj } from '@storybook/react-vite'

const STATUSES = ['info', 'success', 'warning', 'error', 'sync'] as const

export default {
  title: 'Components/Icon/StatusIcon/VRT',
  render: () => (
    <Stack>
      {[false, true].map((bold) => (
        <Cluster key={String(bold)}>
          {STATUSES.map((status) => (
            <StatusIcon key={status} status={status} bold={bold} />
          ))}
        </Cluster>
      ))}
    </Stack>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
}

export const VRT = {}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
