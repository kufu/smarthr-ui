import { Button } from '../../Button'
import { Header } from '../Header'
import { HeaderDropdownMenuButton } from '../HeaderDropdownMenuButton'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/Header/HeaderDropdownMenuButton',
  component: HeaderDropdownMenuButton,
  render: (args) => (
    <Header>
      <HeaderDropdownMenuButton {...args}>
        <Button>ボタン</Button>
      </HeaderDropdownMenuButton>
    </Header>
  ),
  argTypes: {
    trigger: { control: 'text' },
  },
  args: {
    trigger: 'ボタン',
  },
  parameters: {
    chromatic: { disableSnapshot: true },
    // TODO: ブランド色の背景の上の白文字が、コントラスト比の基準を満たしていない(color-contrast)
    // 配色の見直しが必要なため、既知の違反として警告にしている: https://github.com/kufu/smarthr-ui/issues/7942
    a11y: { test: 'todo' },
  },
} satisfies Meta<typeof HeaderDropdownMenuButton>

export const Playground: StoryObj<typeof HeaderDropdownMenuButton> = {
  args: {},
}
