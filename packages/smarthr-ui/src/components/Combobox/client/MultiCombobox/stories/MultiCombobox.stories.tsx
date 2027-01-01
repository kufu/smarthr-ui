import { useArgs } from 'storybook/preview-api'

import { Button } from '../../../../Button'
import { FormControl } from '../../../../FormGroup'
import { Stack } from '../../../../Layout'
import { MultiCombobox } from '../MultiCombobox'

import type { Meta, StoryObj } from '@storybook/react-vite'

export const defaultItems = {
  'option 1': {
    label: 'option 1',
    value: 'value-1',
    data: {
      name: 'test',
      age: 23,
    },
  },
  'option 2': {
    label: 'option 2',
    value: 'value-2',
    data: {
      name: 'test 2',
      age: 34,
    },
  },
  'option 3': {
    label: 'option 3',
    value: 'value-3',
    disabled: true,
  },
  'option 4': {
    label: 'option 4',
    value: 'value-4',
  },
  'option 5': {
    label: 'option 5',
    value: 'value-5',
  },
  'アイテムのラベルが長い場合（ダミーテキストダミーテキストダミーテキストダミーテキスト）': {
    label: 'アイテムのラベルが長い場合（ダミーテキストダミーテキストダミーテキストダミーテキスト）',
    value: 'value-6',
  },
  アイテムのラベルがReactNodeの場合: {
    label: (
      <Stack as="span" gap={0.25}>
        <span>アイテムのラベルがReactNodeの場合</span>
        <span>（ダミーテキストダミーテキストダミーテキストダミーテキスト）</span>
      </Stack>
    ),
    labelText:
      'アイテムのラベルがReactNodeの場合（ダミーテキストダミーテキストダミーテキストダミーテキスト）',
    value: 'value-7',
  },
}

export default {
  title: 'Components/Combobox/MultiCombobox',
  component: MultiCombobox,
  render: (args) => {
    const [_, setArgs] = useArgs()
    // HINT: selectedItems が未指定(非制御)の場合は MultiCombobox 自身の内部状態管理に任せ、
    // args への反映は行わない(反映すると非制御のつもりが突然制御状態になってしまう)
    const { selectedItems } = args

    // HINT: 入力要素は、ラベルを持つFormControlの中で使う
    return (
      <FormControl label="ラベル">
        <MultiCombobox
          {...args}
          onDelete={
            selectedItems
              ? (item) =>
                  setArgs({
                    selectedItems: selectedItems.filter(
                      (selectedItem) => selectedItem.value !== item.value,
                    ),
                  })
              : undefined
          }
          onSelect={
            selectedItems
              ? (item) =>
                  setArgs({
                    selectedItems: [...selectedItems, item],
                  })
              : undefined
          }
        />
      </FormControl>
    )
  },
  args: {
    items: Object.values(defaultItems),
    selectedItems: [],
  },
  argTypes: {
    items: { control: 'object' },
    selectedItems: { control: 'object' },
    dropdownHelpMessage: {
      control: { type: 'select' },
      options: ['文字列', 'ReactNode'],
      mapping: {
        文字列: 'ヘルプメッセージ',
        ReactNode: <span className="shr-text-danger">React Nodeを渡したメッセージ</span>,
      },
    },
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  excludeStories: ['defaultItems'],
} as Meta<typeof MultiCombobox<{ option: string }>>

export const Playground: StoryObj<typeof MultiCombobox> = {}

export const SelectedItems: StoryObj<typeof MultiCombobox> = {
  name: 'selectedItems',
  args: {
    selectedItems: [defaultItems['option 1'], defaultItems['option 4']],
  },
}

export const Disabled: StoryObj<typeof MultiCombobox> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}

export const Error: StoryObj<typeof MultiCombobox> = {
  name: 'error',
  args: {
    error: true,
  },
}

export const Creatable: StoryObj<typeof MultiCombobox> = {
  name: 'creatable',
  args: {
    creatable: true,
    dropdownHelpMessage: '新しいアイテムを追加できます。',
  },
}

export const IsLoading: StoryObj<typeof MultiCombobox> = {
  name: 'isLoading',
  args: {
    isLoading: true,
  },
}

export const IsFilteringDisabled: StoryObj<typeof MultiCombobox> = {
  name: 'disableFiltering',
  args: {
    disableFiltering: true,
  },
}

export const Width: StoryObj<typeof MultiCombobox> = {
  name: 'width',
  args: {
    width: '20rem',
  },
}

export const DropdownHelpMessage: StoryObj<typeof MultiCombobox> = {
  name: 'dropdownHelpMessage',
  args: {
    dropdownHelpMessage: 'ヘルプメッセージ',
  },
}

export const DropdownWidth: StoryObj<typeof MultiCombobox> = {
  name: 'dropdownWidth',
  args: {
    dropdownWidth: '30rem',
  },
}

export const DropdownWidthOnRightEdge: StoryObj<typeof MultiCombobox> = {
  name: 'dropdownWidth（画面の右端に寄せた場合）',
  decorators: [
    (Story) => (
      <div className="shr-flex shr-justify-end">
        <Story />
      </div>
    ),
  ],
  args: {
    dropdownWidth: '30rem',
  },
}

export const NoResultText: StoryObj<typeof MultiCombobox> = {
  name: 'noResultText',
  args: {
    items: [],
    noResultText: '該当するユーザーが見つかりません',
  },
}

export const Deletable: StoryObj<typeof MultiCombobox> = {
  name: 'deletable',
  args: {
    selectedItems: [
      defaultItems['option 1'],
      { ...defaultItems['option 2'], deletable: false },
      { label: 'option 3', value: 'value-3' },
    ],
  },
}

export const FormReset: StoryObj<typeof MultiCombobox> = {
  name: 'form.reset()の挙動確認(非制御)',
  render: () => (
    <form>
      <Stack>
        <FormControl label="ラベル">
          <MultiCombobox
            name="multi_combobox_reset_demo"
            defaultSelectedItems={[defaultItems['option 1'], defaultItems['option 2']]}
            items={Object.values(defaultItems)}
          />
        </FormControl>
        <Button type="reset">リセット</Button>
      </Stack>
    </form>
  ),
}

export const FormResetWithPreventDefault: StoryObj<typeof MultiCombobox> = {
  name: 'form.reset()がキャンセルされた場合の挙動確認(非制御)',
  render: () => (
    <form onReset={(e) => e.preventDefault()}>
      <Stack>
        <FormControl label="ラベル">
          <MultiCombobox
            name="multi_combobox_reset_cancel_demo"
            defaultSelectedItems={[defaultItems['option 1'], defaultItems['option 2']]}
            items={Object.values(defaultItems)}
          />
        </FormControl>
        <Button type="reset">リセット(キャンセルされるはず)</Button>
      </Stack>
    </form>
  ),
}
