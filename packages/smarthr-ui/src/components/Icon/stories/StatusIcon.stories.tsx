import { Cluster, Stack } from '../../Layout'
import { StatusIcon } from '../client'
import { colorSet } from '../generateIcon'

import type { Meta, StoryObj } from '@storybook/react-vite'

const STATUSES = ['info', 'success', 'warning', 'error', 'sync'] as const

export default {
  title: 'Components/Icon/StatusIcon',
  component: StatusIcon,
  render: (args) => <StatusIcon {...args} />,
  argTypes: {
    color: {
      options: Object.keys(colorSet),
    },
  },
  args: {
    status: 'success',
    bold: false,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof StatusIcon>

export const Playground: StoryObj<typeof StatusIcon> = {}

export const Status: StoryObj<typeof StatusIcon> = {
  name: 'status',
  render: (args) => (
    <Stack as="ul" gap={0.75} className="shr-list-none">
      {STATUSES.map((status) => (
        <li key={status}>
          <Cluster inline align="center">
            <StatusIcon {...args} status={status} />
            <span>{status}</span>
          </Cluster>
        </li>
      ))}
    </Stack>
  ),
}

export const Bold: StoryObj<typeof StatusIcon> = {
  name: 'bold',
  render: (args) => (
    <Stack>
      {[false, true].map((bold) => (
        <Cluster key={String(bold)} align="center">
          <span>{String(bold)}</span>
          {STATUSES.map((status) => (
            <StatusIcon {...args} key={status} status={status} bold={bold} />
          ))}
        </Cluster>
      ))}
    </Stack>
  ),
}
