import { multi20Datasets, radarMultiSmall, radarSingleSmall } from '../__stories__/testData'

import { Chart } from './Chart'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta<typeof Chart> = {
  title: 'Charts/Chart/Radar',
  component: Chart,
  decorators: [
    (Story) => (
      <div className="shr-h-[500px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj<typeof Chart>

export const Playground: Story = {
  args: {
    type: 'radar',
    data: radarSingleSmall,
    title: 'Radar Chart',
  },
  argTypes: {
    data: {
      control: 'object',
    },
    title: {
      control: 'text',
    },
    options: {
      control: 'object',
    },
  },
}

export const Default: Story = {
  args: {
    type: 'radar',
    data: radarSingleSmall,
  },
}

export const MultipleDatasets: Story = {
  args: {
    type: 'radar',
    data: radarMultiSmall,
  },
}

export const ManyDatasets: Story = {
  args: {
    type: 'radar',
    data: {
      labels: ['企画力', '実行力', '協調性', '分析力', 'コミュニケーション'],
      datasets: multi20Datasets,
    },
  },
}

export const Title: Story = {
  name: 'title',
  args: {
    type: 'radar',
    data: radarSingleSmall,
    title: 'Title',
  },
  argTypes: {
    title: {
      control: 'text',
    },
  },
}

export const WithCustomRScale: Story = {
  name: 'with custom r scale',
  args: {
    type: 'radar',
    data: radarMultiSmall,
    title: 'カスタムスケール',
    options: {
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 25,
          },
        },
      },
    },
  },
}

export const TableView: Story = {
  name: 'default table view',
  args: {
    type: 'radar',
    data: radarMultiSmall,
    defaultView: 'table',
  },
}
