import { Fieldset } from '../../FormGroup'
import { RadioButton } from '../RadioButton'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/RadioButton',
  component: RadioButton,
  // HINT: ラジオボタンは、グループの名前を持つFieldsetの中で使う
  render: (args) => (
    <Fieldset legend="ラベル">
      <RadioButton {...args} />
    </Fieldset>
  ),
  args: {
    children: 'ラジオボタン',
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof RadioButton>

export const Playground: StoryObj<typeof RadioButton> = {
  args: {},
}

export const Checked: StoryObj<typeof RadioButton> = {
  name: 'checked',
  args: {
    checked: true,
  },
}

export const Disabled: StoryObj<typeof RadioButton> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}
