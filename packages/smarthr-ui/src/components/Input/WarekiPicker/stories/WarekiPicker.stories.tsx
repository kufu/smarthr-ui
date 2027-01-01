import dayjs from 'dayjs'
import { userEvent, within } from 'storybook/test'

import { FormControl } from '../../../FormGroup'
import { WarekiPicker } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/WarekiPicker',
  component: WarekiPicker,
  // HINT: 入力要素は、ラベルを持つFormControlの中で使う
  render: (args) => (
    <FormControl label="ラベル">
      <WarekiPicker {...args} />
    </FormControl>
  ),
  args: {},
  argTypes: {
    value: {
      control: 'text',
    },
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof WarekiPicker>

export const Playground: StoryObj<typeof WarekiPicker> = {
  args: {},
}

export const Value: StoryObj<typeof WarekiPicker> = {
  name: 'value',
  args: {
    value: '2024-11-06',
  },
}

export const Disabled: StoryObj<typeof WarekiPicker> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}

export const PlaceHolder: StoryObj<typeof WarekiPicker> = {
  name: 'placeholder',
  args: {
    placeholder: '日付を選択してください',
  },
}

export const Error: StoryObj<typeof WarekiPicker> = {
  name: 'error',
  args: {
    error: true,
  },
}

export const Width: StoryObj<typeof WarekiPicker> = {
  name: 'width',
  args: {
    width: '500px',
  },
}

export const From: StoryObj<typeof WarekiPicker> = {
  name: 'from',
  args: {
    from: dayjs().subtract(3, 'day').toDate(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('combobox'))
  },
}

export const To: StoryObj<typeof WarekiPicker> = {
  name: 'to',
  args: {
    to: dayjs().add(3, 'day').toDate(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('combobox'))
  },
}

export const ParseInput: StoryObj<typeof WarekiPicker> = {
  name: 'parseInput',
  args: {
    value: '2024年11月06日',
    parseInput: (input) => dayjs(input.replace(/年|月/g, '-').replace(/日/g, '')).toDate(),
  },
}

export const FormatDate: StoryObj<typeof WarekiPicker> = {
  name: 'formatDate',
  args: {
    formatDate: (date) => dayjs(date).format('YYYY年MM月DD日'),
  },
}

export const FormReset: StoryObj<typeof WarekiPicker> = {
  name: 'form.reset()の挙動確認(非制御)',
  render: () => (
    <form>
      <FormControl label="ラベル">
        <WarekiPicker name="wareki" defaultValue="2024-09-25" />
      </FormControl>
      <button type="reset">リセット</button>
    </form>
  ),
}

export const FormResetWithPreventDefault: StoryObj<typeof WarekiPicker> = {
  name: 'form.reset()がキャンセルされた場合の挙動確認(非制御)',
  render: () => (
    <form onReset={(e) => e.preventDefault()}>
      <FormControl label="ラベル">
        <WarekiPicker name="wareki" defaultValue="2024-09-25" />
      </FormControl>
      <button type="reset">リセット(キャンセルされるはず)</button>
    </form>
  ),
}
