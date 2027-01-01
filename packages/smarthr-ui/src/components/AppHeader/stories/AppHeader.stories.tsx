import { AppHeader } from '../AppHeader'

import { args } from './args'

import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Components/AppHeader',
  component: AppHeader,
  args,
  parameters: {
    // TODO: ブランド色の背景の上の白文字が、コントラスト比の基準を満たしていない(color-contrast)
    // 配色の見直しが必要なため、既知の違反として警告にしている: https://github.com/kufu/smarthr-ui/issues/7942
    a11y: { test: 'todo' },
  },
} satisfies Meta<typeof AppHeader>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const LazyFeatures: Story = {
  args: {
    fetchFeatures: () =>
      new Promise((resolve) => {
        setTimeout(() => resolve(args.features ?? []), 1000)
      }),
  },
}
