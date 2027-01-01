import { useArgs } from 'storybook/preview-api'

import { Button } from '../../../../Button'
import { FormControl } from '../../../../FormGroup'
import { FaCirclePlusIcon } from '../../../../Icon'
import { Stack } from '../../../../Layout'
import { SingleCombobox } from '../SingleCombobox'

import type { Meta, StoryObj } from '@storybook/react-vite'

export const defaultItems = {
  'option 1': {
    label: 'option 1',
    value: 'value-1',
    data: {
      option: 'option 1',
    },
  },
  'option 2': {
    label: 'option 2',
    value: 'value-2',
    data: {
      option: 'option 2',
    },
  },
  'option 3': {
    label: 'option 3',
    value: 'value-3',
    disabled: true,
    data: {
      option: 'option 3',
    },
  },
  'option 4': {
    label: 'option 4',
    value: 'value-4',
    data: {
      option: 'option 4',
    },
  },
  'option 5': {
    label: 'option 5',
    value: 'value-5',
    data: {
      option: 'option 5',
    },
  },
  'アイテムのラベルが長い場合（ダミーテキストダミーテキストダミーテキストダミーテキスト）': {
    label: 'アイテムのラベルが長い場合（ダミーテキストダミーテキストダミーテキストダミーテキスト）',
    value: 'value-6',
    data: {
      option:
        'アイテムのラベルが長い場合（ダミーテキストダミーテキストダミーテキストダミーテキスト）',
    },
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
    data: {
      option: 'アイテムのラベルがReactNodeの場合',
    },
  },
}

export const prefixes = { なし: '', あり: <FaCirclePlusIcon /> }

export default {
  title: 'Components/Combobox/SingleCombobox',
  component: SingleCombobox,
  render: (args) => {
    const [, setArgs] = useArgs()
    const { selectedItem } = args

    // HINT: 入力要素は、ラベルを持つFormControlの中で使う
    return (
      <FormControl label="ラベル">
        <SingleCombobox
          {...args}
          onClearClick={
            selectedItem !== undefined ? () => setArgs({ selectedItem: null }) : undefined
          }
          onSelect={
            selectedItem !== undefined
              ? (item) => setArgs({ selectedItem: item.data?.option })
              : undefined
          }
        />
      </FormControl>
    )
  },
  args: {
    items: Object.values(defaultItems),
    selectedItem: null,
  },
  argTypes: {
    items: { control: 'object' },
    readOnly: {
      control: { type: 'boolean' },
    },
    selectedItem: {
      control: { type: 'select' },
      options: Object.keys(defaultItems),
      mapping: defaultItems,
    },
    emptySelectionFallbackItem: {
      control: { type: 'select' },
      options: Object.keys(defaultItems),
      mapping: defaultItems,
    },
    prefix: {
      control: 'radio',
      options: Object.keys(prefixes),
      mapping: prefixes,
    },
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
  excludeStories: ['defaultItems', 'prefixes'],
} as Meta<typeof SingleCombobox<{ option: string }>>

export const Playground: StoryObj<typeof SingleCombobox> = {}

export const SelectedItem: StoryObj<typeof SingleCombobox> = {
  name: 'selectedItem',
  args: {
    selectedItem: defaultItems['option 2'],
  },
}

export const DefaultItem: StoryObj<typeof SingleCombobox> = {
  name: 'emptySelectionFallbackItem',
  args: {
    selectedItem: undefined,
    emptySelectionFallbackItem: defaultItems['option 4'],
  },
}

export const Prefix: StoryObj<typeof SingleCombobox> = {
  name: 'prefix',
  render: (args) => (
    <Stack>
      {(['なし', 'あり'] as const).map((key) => (
        <FormControl key={key} label={`prefix: ${key}`}>
          <SingleCombobox {...args} prefix={prefixes[key]} />
        </FormControl>
      ))}
    </Stack>
  ),
}

export const Disabled: StoryObj<typeof SingleCombobox> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}

export const ReadOnly: StoryObj<typeof SingleCombobox> = {
  name: 'readOnly',
  args: {
    readOnly: true,
  },
}

export const Error: StoryObj<typeof SingleCombobox> = {
  name: 'error',
  args: {
    error: true,
  },
}

export const Creatable: StoryObj<typeof SingleCombobox> = {
  name: 'creatable',
  args: {
    creatable: true,
    dropdownHelpMessage: '新しいアイテムを追加できます。',
  },
}

export const IsLoading: StoryObj<typeof SingleCombobox> = {
  name: 'isLoading',
  args: {
    isLoading: true,
  },
}

export const IsFilteringDisabled: StoryObj<typeof SingleCombobox> = {
  name: 'disableFiltering',
  args: {
    disableFiltering: true,
  },
}

export const Width: StoryObj<typeof SingleCombobox> = {
  name: 'width',
  args: {
    width: '20rem',
  },
}

export const DropdownHelpMessage: StoryObj<typeof SingleCombobox> = {
  name: 'dropdownHelpMessage',
  args: {
    dropdownHelpMessage: 'ヘルプメッセージ',
  },
}

export const DropdownWidth: StoryObj<typeof SingleCombobox> = {
  name: 'dropdownWidth',
  args: {
    dropdownWidth: '30rem',
  },
}

export const DropdownWidthOnRightEdge: StoryObj<typeof SingleCombobox> = {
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

export const NoResultText: StoryObj<typeof SingleCombobox> = {
  name: 'noResultText',
  args: {
    items: [],
    noResultText: '該当する商品が見つかりません',
  },
}

export const FormReset: StoryObj<typeof SingleCombobox> = {
  name: 'form.reset()の挙動確認(非制御)',
  render: () => (
    <form>
      <Stack>
        <FormControl label="ラベル">
          <SingleCombobox
            name="single_combobox_reset_demo"
            defaultSelectedItem={defaultItems['option 2']}
            items={Object.values(defaultItems)}
          />
        </FormControl>
        <Button type="reset">リセット</Button>
      </Stack>
    </form>
  ),
}

export const FormResetWithPreventDefault: StoryObj<typeof SingleCombobox> = {
  name: 'form.reset()がキャンセルされた場合の挙動確認(非制御)',
  render: () => (
    <form onReset={(e) => e.preventDefault()}>
      <Stack>
        <FormControl label="ラベル">
          <SingleCombobox
            name="single_combobox_reset_cancel_demo"
            defaultSelectedItem={defaultItems['option 2']}
            items={Object.values(defaultItems)}
          />
        </FormControl>
        <Button type="reset">リセット(キャンセルされるはず)</Button>
      </Stack>
    </form>
  ),
}
