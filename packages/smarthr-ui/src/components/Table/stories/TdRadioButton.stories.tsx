import { Table } from '../Table'
import { Td } from '../Td'
import { TdRadioButton } from '../TdRadioButton'

import type { Meta, StoryFn, StoryObj } from '@storybook/react-vite'

// HINT: TdRadioButtonは、同じ行のセルのテキストを、aria-labelledbyで名前として参照する
const LABEL_ID = 'label-name'

const Template: StoryFn<typeof TdRadioButton> = (args) => (
  <Table>
    <tbody>
      <tr>
        <TdRadioButton {...args} aria-labelledby={LABEL_ID} />
        <Td id={LABEL_ID}>ラベル名</Td>
      </tr>
    </tbody>
  </Table>
)

export default {
  title: 'Components/Table/TdRadioButton',
  component: TdRadioButton,
  render: Template,
  argTypes: {
    checked: { control: 'boolean' },
  },
  args: {},
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof TdRadioButton>

export const Playground: StoryObj<typeof TdRadioButton> = {}

export const AriaLabelledBy: StoryObj<typeof TdRadioButton> = {
  name: 'aria-labelledby',
  render: (args) => (
    <Table>
      <tbody>
        <tr>
          <TdRadioButton {...args} vAlign="baseline" aria-labelledby={LABEL_ID} />
          <Td id={LABEL_ID}>ラベル名</Td>
        </tr>
      </tbody>
    </Table>
  ),
}

export const Checked: StoryObj<typeof TdRadioButton> = {
  name: 'checked',
  args: {
    checked: true,
  },
}

export const VAlign: StoryObj<typeof TdRadioButton> = {
  name: 'vAlign',
  render: (args) => (
    <Table>
      <tbody>
        <tr className="shr-h-[4em]">
          <TdRadioButton {...args} name="vAlign_group" aria-labelledby={LABEL_ID} />
          <TdRadioButton {...args} name="vAlign_group" vAlign="middle" aria-labelledby={LABEL_ID} />
          <TdRadioButton
            {...args}
            name="vAlign_group"
            vAlign="baseline"
            aria-labelledby={LABEL_ID}
          />
          <Td id={LABEL_ID}>ラベル名</Td>
        </tr>
      </tbody>
    </Table>
  ),
}
