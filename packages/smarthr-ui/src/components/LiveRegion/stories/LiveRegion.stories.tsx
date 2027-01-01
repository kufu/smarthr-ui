import { useState } from 'react'

import { Button } from '../../Button'
import { Stack } from '../../Layout'
import { LiveRegion } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/LiveRegion',
  component: LiveRegion,
  render: (args) => <LiveRegion {...args} />,
  args: {
    children: '保存しました。',
  },
  argTypes: {
    children: { control: 'text' },
    role: { control: 'radio', options: ['status', 'alert'] },
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof LiveRegion>

export const Playground: StoryObj<typeof LiveRegion> = {
  args: {},
}

export const Children: StoryObj<typeof LiveRegion> = {
  name: 'children',
  render: (args) => {
    const [count, setCount] = useState(0)

    return (
      <Stack align="flex-start">
        <Button onClick={() => setCount((current) => current + 1)}>件数を増やす</Button>
        <LiveRegion {...args}>{`${count}件`}</LiveRegion>
      </Stack>
    )
  },
}

export const AnnounceDelay: StoryObj<typeof LiveRegion> = {
  name: 'announceDelay',
  args: {
    announceDelay: 1000,
  },
}

export const SkipInitialAnnounce: StoryObj<typeof LiveRegion> = {
  name: 'skipInitialAnnounce',
  args: {
    skipInitialAnnounce: true,
  },
}

export const VisuallyHidden: StoryObj<typeof LiveRegion> = {
  name: 'visuallyHidden',
  args: {
    visuallyHidden: true,
  },
}

export const Role: StoryObj<typeof LiveRegion> = {
  name: 'role',
  args: {
    role: 'alert',
    children: '保存に失敗しました。',
  },
}
