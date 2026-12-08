import { Text } from 'smarthr-ui'

import { doughnutSmall } from '../__stories__/testData'

import { DoughnutChart } from './DoughnutChart'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta: Meta<typeof DoughnutChart> = {
  title: 'Charts/DoughnutChart',
  component: DoughnutChart,
  decorators: [
    (Story) => (
      <div className="shr-h-[400px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    chromatic: { disableSnapshot: true },
  },
}

export default meta

type Story = StoryObj<typeof DoughnutChart>

export const Playground: Story = {
  args: {
    data: doughnutSmall,
    title: 'Doughnut Chart',
    thickness: 'M',
  },
  argTypes: {
    data: { control: 'object' },
    title: { control: 'text' },
    thickness: { control: 'radio', options: ['S', 'M', 'L'] },
    options: { control: 'object' },
    disablePatterns: { control: 'boolean' },
    singleTone: { control: 'object' },
  },
}

export const Default: Story = {
  args: {
    data: doughnutSmall,
  },
}

export const Title: Story = {
  name: 'title',
  args: {
    data: doughnutSmall,
    title: '雇用形態の内訳',
  },
}

export const WithoutPattern: Story = {
  name: 'disablePatterns',
  args: {
    data: doughnutSmall,
    disablePatterns: true,
  },
}

export const WithCenterContent: Story = {
  name: 'with center content',
  args: {
    data: doughnutSmall,
    children: (
      <>
        <Text size="XXL" weight="bold">
          1,200人
        </Text>
        <Text size="S" color="TEXT_GREY">
          雇用形態の内訳
        </Text>
      </>
    ),
  },
}

export const SingleTone: Story = {
  name: 'singleTone',
  args: {
    data: doughnutSmall,
    disablePatterns: true,
    singleTone: { from: 0, to: 5 },
  },
}

export const TableView: Story = {
  name: 'default table view',
  args: {
    data: doughnutSmall,
    defaultView: 'table',
  },
}
