import { Chip } from '../../Chip'
import { Table } from '../Table'
import { Td } from '../Td'
import { TdRadioButton } from '../TdRadioButton'
import { Th } from '../Th'

import type { Meta, StoryFn, StoryObj } from '@storybook/react-vite'

const Template: StoryFn<typeof Td> = (args) => (
  <Table>
    <tbody>
      <tr>
        <Td {...args} />
      </tr>
    </tbody>
  </Table>
)

export default {
  title: 'Components/Table/Td',
  component: Td,
  render: Template,
  argTypes: {
    fixed: { description: 'TableReel を組み合わせると機能します。' },
  },
  args: {
    children: '表データ',
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof Td>

export const Playground: StoryObj<typeof Td> = {}

export const Align: StoryObj<typeof Td> = {
  name: 'align',
  render: (args) => (
    <Table borderType="both">
      <tbody>
        <tr>
          <Td {...args}>align: undefined</Td>
          <Td {...args} align="left">
            align: left
          </Td>
          <Td {...args} align="right">
            align: right
          </Td>
        </tr>
      </tbody>
    </Table>
  ),
}

export const VAlign: StoryObj<typeof Td> = {
  name: 'vAlign',
  render: (args) => (
    <Table>
      <tbody>
        <tr className="shr-h-[4em]">
          <Td {...args}>vAlign: undefined</Td>
          <Td {...args} vAlign="middle">
            vAlign: <Chip>middle</Chip>
          </Td>
          <Td {...args} vAlign="baseline">
            vAlign: <Chip>baseline</Chip>
          </Td>
        </tr>
      </tbody>
    </Table>
  ),
}

export const CheckableFor: StoryObj<typeof Td> = {
  name: 'checkableFor',
  render: (args) => (
    <Table>
      <thead>
        <tr>
          <Th>
            <span className="shr-sr-only">選択</span>
          </Th>
          <Th>氏名</Th>
          <Th>部署</Th>
        </tr>
      </thead>
      <tbody>
        {[
          { id: 'crew-1', nameId: 'crew-1-name', name: '草野 栄一郎', department: '人事部' },
          { id: 'crew-2', nameId: 'crew-2-name', name: '内海 透', department: '開発部' },
          {
            id: 'crew-3',
            nameId: 'crew-3-name',
            name: '芹澤 宏昭',
            department: '営業部',
            disabled: true,
          },
        ].map(({ id, nameId, name, department, disabled }) => (
          <tr key={id}>
            <TdRadioButton
              id={id}
              name="crew"
              disabled={disabled}
              value={id}
              aria-labelledby={nameId}
            />
            <Td {...args} id={nameId} checkableFor={id}>
              {name}
            </Td>
            <Td {...args}>{department}</Td>
          </tr>
        ))}
      </tbody>
    </Table>
  ),
}

export const Nullable: StoryObj<typeof Td> = {
  name: 'nullable',
  args: { nullable: true, children: undefined },
}

export const Fixed: StoryObj<typeof Td> = {
  name: 'fixed',
  render: (args) => (
    <div className="shr-w-[50vw]" style={{ height: '5rem' }}>
      <Table fixedHead>
        <thead>
          <tr>
            <Th fixed="left">fixed: left</Th>
            <Th fixed="left">fixed: left</Th>
            {[...Array(20)].map((_, i) => (
              <Th key={i}>表カラム{i + 1}</Th>
            ))}
            <Th fixed="right">fixed: left</Th>
            <Th fixed="right">fixed: left</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td {...args} fixed="left">
              fixed: left
            </Td>
            <Td {...args} fixed="left">
              fixed: left
            </Td>
            {[...Array(20)].map((_, i) => (
              <Td {...args} key={i}>
                表データ{i + 1}
              </Td>
            ))}
            <Td {...args} fixed="right">
              fixed: right
            </Td>
            <Td {...args} fixed="right">
              fixed: right
            </Td>
          </tr>
          <tr>
            <Td {...args} fixed="left">
              fixed: left
            </Td>
            <Td {...args} fixed="left">
              fixed: left
            </Td>
            {[...Array(20)].map((_, i) => (
              <Td {...args} key={i}>
                表データ{i + 1}
              </Td>
            ))}
            <Td {...args} fixed="right">
              fixed: right
            </Td>
            <Td {...args} fixed="right">
              fixed: right
            </Td>
          </tr>
        </tbody>
      </Table>
    </div>
  ),
}

export const ContentWidth: StoryObj<typeof Td> = {
  name: 'contentWidth',
  render: (args) => (
    <Table>
      <tbody>
        <tr>
          <Td {...args} contentWidth={5}>
            表データ1
          </Td>
          <Td {...args} contentWidth="100px">
            表データ2
          </Td>
          <Td contentWidth={{ base: 10, min: 5, max: 20 }}>表データ3</Td>
          <Td>表データ4</Td>
          <Td>表データ5</Td>
        </tr>
      </tbody>
    </Table>
  ),
}
