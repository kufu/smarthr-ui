import { action } from 'storybook/actions'

import { Badge } from '../../Badge'
import { TabBar } from '../TabBar'
import { TabItem } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/TabBar/TabItem',
  component: TabItem,
  render: (args) => <TabItem {...args} />,
  // HINT: TabItem(tab)は、TabBar(tablist)の中で使う
  decorators: [
    (Story) => (
      <TabBar>
        <Story />
      </TabBar>
    ),
  ],
  args: {
    children: 'タブ',
    id: 'tab1',
    onClick: action('clicked'),
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} as Meta<typeof TabItem>

export const TabItemControl: StoryObj<typeof TabItem> = {
  name: 'Playground',
  args: {
    selected: true,
    disabled: false,
  },
}

export const Selected: StoryObj<typeof TabItem> = {
  name: 'selected',
  args: {
    selected: true,
  },
}

export const Suffix: StoryObj<typeof TabItem> = {
  name: 'suffix',
  args: {
    suffix: <Badge count={1} />,
  },
}

export const Disabled: StoryObj<typeof TabItem> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}

export const DisabledReason: StoryObj<typeof TabItem> = {
  name: 'disabledReason',
  args: {
    disabled: true,
    disabledReason: '無効な理由',
  },
}
