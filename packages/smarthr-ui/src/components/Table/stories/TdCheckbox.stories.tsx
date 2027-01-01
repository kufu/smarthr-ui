import { Table } from '../Table'
import { Td } from '../Td'
import { TdCheckbox } from '../TdCheckbox'

import type { Meta, StoryFn, StoryObj } from '@storybook/react-vite'

// HINT: TdCheckboxは、同じ行のセルのテキストを、aria-labelledbyで名前として参照する
const LABEL_ID = 'label-name'

const Template: StoryFn<typeof TdCheckbox> = (args) => (
  <Table>
    <tbody>
      <tr>
        <TdCheckbox {...args} aria-labelledby={LABEL_ID} />
        <Td id={LABEL_ID}>ラベル名</Td>
      </tr>
    </tbody>
  </Table>
)

export default {
  title: 'Components/Table/TdCheckbox',
  component: TdCheckbox,
  render: Template,
  argTypes: {
    checked: { control: 'boolean' },
  },
  args: {},
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof TdCheckbox>

export const Playground: StoryObj<typeof TdCheckbox> = {}

export const AriaLabelledBy: StoryObj<typeof TdCheckbox> = {
  name: 'aria-labelledby',
  render: (args) => (
    <Table>
      <tbody>
        <tr>
          <TdCheckbox {...args} vAlign="baseline" aria-labelledby={LABEL_ID} />
          <Td id={LABEL_ID}>ラベル名</Td>
        </tr>
      </tbody>
    </Table>
  ),
}

export const Checked: StoryObj<typeof TdCheckbox> = {
  name: 'checked',
  args: {
    checked: true,
  },
}

export const Mixed: StoryObj<typeof TdCheckbox> = {
  name: 'mixed',
  args: {
    checked: true,
    mixed: true,
  },
}

export const Error: StoryObj<typeof TdCheckbox> = {
  name: 'error',
  args: {
    error: true,
  },
}

export const VAlign: StoryObj<typeof TdCheckbox> = {
  name: 'vAlign',
  render: (args) => (
    <Table>
      <tbody>
        <tr className="shr-h-[4em]">
          <TdCheckbox {...args} aria-labelledby={LABEL_ID} />
          <TdCheckbox {...args} vAlign="middle" aria-labelledby={LABEL_ID} />
          <TdCheckbox {...args} vAlign="baseline" aria-labelledby={LABEL_ID} />
          <Td id={LABEL_ID}>ラベル名</Td>
        </tr>
      </tbody>
    </Table>
  ),
}
