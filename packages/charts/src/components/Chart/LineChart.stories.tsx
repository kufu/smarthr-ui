import { Cluster, Stack, Text } from 'smarthr-ui'

import {
  chartJsOptionsExamples,
  monthlyByDepartment,
  multi20Datasets,
  multiSmall,
  singleSmall,
} from '../__stories__/testData'

import { LineChart } from './LineChart'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta<typeof LineChart> = {
  title: 'Charts/Chart/LineChart',
  component: LineChart,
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

type Story = StoryObj<typeof LineChart>

export const Playground: Story = {
  args: {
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
    data: singleSmall,
  },
}

export const MultipleDatasets: Story = {
  args: {
    data: multiSmall,
  },
}

export const ManyDatasets: Story = {
  args: {
    data: {
      labels: ['A', 'B', 'C', 'D', 'E'],
      datasets: multi20Datasets,
    },
  },
}

export const Title: Story = {
  name: 'title',
  args: {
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
    data: multiSmall,
    defaultView: 'table',
  },
}

export const NarrowContainer: Story = {
  name: '狭いコンテナでのテーブル表示の比較',
  render: (args) => (
    <Cluster gap={2}>
      <Stack gap={0.5}>
        <Text styleType="subBlockTitle">その場で切り替え</Text>
        <div className="shr-h-[240px] shr-w-[320px] shr-border shr-border-solid shr-border-default">
          <LineChart {...args} defaultView="table" tableDisplay="toggle" />
        </div>
      </Stack>
      <Stack gap={0.5}>
        <Text styleType="subBlockTitle">ダイアログで表示</Text>
        <div className="shr-h-[240px] shr-w-[320px] shr-border shr-border-solid shr-border-default">
          <LineChart {...args} tableDisplay="dialog" />
        </div>
      </Stack>
      <Stack gap={0.5}>
        <Text styleType="subBlockTitle">モードレスダイアログで表示</Text>
        <div className="shr-h-[240px] shr-w-[320px] shr-border shr-border-solid shr-border-default">
          <LineChart {...args} tableDisplay="modeless" />
        </div>
      </Stack>
    </Cluster>
  ),
  args: {
    data: monthlyByDepartment,
    title: '部署別の入社人数',
  },
}
