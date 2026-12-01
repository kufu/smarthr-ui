import {
  chartJsOptionsExamples,
  multi20Datasets,
  multiSmall,
  singleSmall,
} from '../__stories__/testData'

import { Chart } from './Chart'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta<typeof Chart> = {
  title: 'Charts/Chart/Line',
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
    type: 'line',
    data: singleSmall,
    title: 'Line Chart',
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
    type: 'line',
    data: singleSmall,
  },
}

export const MultipleDatasets: Story = {
  args: {
    type: 'line',
    data: multiSmall,
  },
}

export const ManyDatasets: Story = {
  args: {
    type: 'line',
    data: {
      labels: ['A', 'B', 'C', 'D', 'E'],
      datasets: multi20Datasets,
    },
  },
}

export const Title: Story = {
  name: 'title',
  args: {
    type: 'line',
    data: singleSmall,
    title: 'Title',
  },
  argTypes: {
    title: {
      control: 'text',
    },
  },
}

export const WithChartJsOptions: Story = {
  name: 'with Chart.js options',
  args: {
    type: 'line',
    data: {
      labels: [
        'レベル1',
        'レベル2',
        'レベル3',
        'レベル3',
        'レベル3',
        'レベル3',
        'レベル3',
        'レベル3',
        'レベル3',
        'レベル4',
        'レベル5',
      ],
      datasets: [
        {
          label: '人数',
          data: [95, 48, 138, 138, 138, 138, 138, 138, 138, 88, 42],
        },
      ],
    },
    options: {
      ...chartJsOptionsExamples.customScales,
      ...chartJsOptionsExamples.datalabelsWithBorder,
    },
  },
}

export const TableView: Story = {
  name: 'default table view',
  args: {
    type: 'line',
    data: multiSmall,
    defaultView: 'table',
  },
}
