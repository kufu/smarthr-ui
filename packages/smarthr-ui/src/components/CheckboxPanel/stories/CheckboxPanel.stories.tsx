import { CheckboxPanel } from '../CheckboxPanel'

import type { Meta, StoryObj } from '@storybook/react-vite'

const _asOptions = { なし: undefined, '<span>': 'span', '<p>': 'p' }

export default {
  title: 'Components/CheckboxPanel',
  component: CheckboxPanel,
  render: (args) => <CheckboxPanel {...args} />,
  argTypes: {
    checked: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    bordered: {
      control: 'boolean',
    },
    as: {
      control: 'radio',
      options: Object.keys(_asOptions),
      mapping: _asOptions,
    },
    children: {
      control: 'text',
    },
  },
  args: {
    label: 'チェックボックスパネル',
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof CheckboxPanel>

export const Playground: StoryObj<typeof CheckboxPanel> = {
  args: {},
}

export const Checked: StoryObj<typeof CheckboxPanel> = {
  name: 'checked',
  args: {
    checked: true,
  },
}

export const Disabled: StoryObj<typeof CheckboxPanel> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}

export const As: StoryObj<typeof CheckboxPanel> = {
  name: 'as',
  args: {
    as: 'span',
  },
}

export const Children: StoryObj<typeof CheckboxPanel> = {
  name: 'children',
  args: {
    children: '説明のテキストです。',
  },
}

export const Bordered: StoryObj<typeof CheckboxPanel> = {
  name: 'bordered',
  args: {
    bordered: false,
    children: '説明のテキストです。',
  },
}
