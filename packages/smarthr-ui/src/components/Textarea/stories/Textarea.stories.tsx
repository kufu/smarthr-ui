import { FormControl } from '../../FormGroup'
import { Stack } from '../../Layout'
import { Textarea } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/Textarea',
  component: Textarea,
  // HINT: 入力要素は、ラベルを持つFormControlの中で使う
  render: (args) => (
    <FormControl label="ラベル">
      <Textarea {...args} />
    </FormControl>
  ),
  argTypes: {
    disabled: { description: '非活性', type: 'boolean' },
  },
  args: {},
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof Textarea>

export const Playground: StoryObj<typeof Textarea> = {
  args: {},
}

export const Disabled: StoryObj<typeof Textarea> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}

export const Error: StoryObj<typeof Textarea> = {
  name: 'error',
  args: {
    error: true,
  },
}

export const Width: StoryObj<typeof Textarea> = {
  name: 'width',
  render: (args) => (
    <Stack>
      {['15em', '50%', 200].map((width) => (
        <FormControl key={width} label={`width: ${width}`}>
          <Textarea {...args} width={width} />
        </FormControl>
      ))}
    </Stack>
  ),
}

export const AutoFocus: StoryObj<typeof Textarea> = {
  name: 'autoFocus',
  args: {
    autoFocus: true,
  },
}

export const AutoResize: StoryObj<typeof Textarea> = {
  name: 'autoResize',
  args: {
    autoResize: true,
  },
}

export const MaxRows: StoryObj<typeof Textarea> = {
  name: 'maxRows',
  args: {
    autoResize: true,
    maxRows: 10,
  },
}

export const Rows: StoryObj<typeof Textarea> = {
  name: 'rows',
  args: {
    rows: 3,
  },
}

export const MaxLetters: StoryObj<typeof Textarea> = {
  name: 'maxLetters',
  args: {
    maxLetters: 100,
  },
}

export const Placeholder: StoryObj<typeof Textarea> = {
  name: 'placeholder（非推奨）',
  args: {
    placeholder: 'テキストエリア',
  },
}
