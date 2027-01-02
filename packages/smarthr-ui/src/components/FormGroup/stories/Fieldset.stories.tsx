import { FaAddressBookIcon } from '../../Icon'
import { Input } from '../../Input'
import { Cluster, Stack } from '../../Layout'
import { RadioButton } from '../../RadioButton'
import { StatusLabel } from '../../StatusLabel'
import { STYLE_TYPE_MAP } from '../../Text'
import { Fieldset, FormControl } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export const _childrenOptions = {
  // HINT: Fieldsetのchildrenに渡す選択肢。meta の render で必ずFieldsetの中に描画されるが、
  // ルールはJSX上でFieldsetに囲まれているかしか判定できないため、この定義では無効にする
  /* eslint-disable smarthr-ui/a11y-input-in-form-control */
  radio: (
    <Cluster gap={1.25}>
      <RadioButton name="radio">あり</RadioButton>
      <RadioButton name="radio">なし</RadioButton>
    </Cluster>
  ),
  /* eslint-enable smarthr-ui/a11y-input-in-form-control */
  form: (
    <Cluster gap={1}>
      <FormControl
        label={{
          text: '姓',
          styleType: 'subBlockTitle',
        }}
      >
        <Input name="lastName" />
      </FormControl>
      <FormControl
        label={{
          text: '名',
          styleType: 'subBlockTitle',
        }}
      >
        <Input name="firstName" />
      </FormControl>
    </Cluster>
  ),
}

export default {
  title: 'Components/Fieldset',
  component: Fieldset,
  render: (args) => <Fieldset {...args} />,
  argTypes: {
    children: {
      control: 'radio',
      options: Object.keys(_childrenOptions),
      mapping: _childrenOptions,
    },
    disabled: { control: 'boolean' },
  },
  args: {
    legend: 'フィールドセットタイトル',
    children: _childrenOptions.radio,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
  excludeStories: ['_childrenOptions'],
} satisfies Meta<typeof Fieldset>

export const Default: StoryObj<typeof Fieldset> = {
  args: {
    helpMessage: 'フィールドセットの補足となるヘルプメッセージを入れます。',
    exampleMessage: '入力欄に入れる入力例',
    errorMessages: '入力されていません',
    supplementaryMessage: '補足メッセージがあればここに入れます。',
  },
}

export const Playground: StoryObj<typeof Fieldset> = {
  args: {},
}

export const Legend: StoryObj<typeof Fieldset> = {
  name: 'legend',
  args: {
    legend: '入力要素に紐づく名前',
  },
}

export const LegendStyleType: StoryObj<typeof Fieldset> = {
  name: 'legend.styleType',
  render: (args) => (
    <Stack>
      {[undefined, ...Object.keys(STYLE_TYPE_MAP)].map((legendType) => (
        <Fieldset
          {...args}
          key={legendType}
          legend={
            legendType
              ? {
                  text: legendType,
                  styleType: legendType,
                }
              : 'undefined'
          }
        />
      ))}
    </Stack>
  ),
}

export const UnrecommendedHideLegend: StoryObj<typeof Fieldset> = {
  name: 'legend.unrecommendedHide（非推奨）',
  args: {
    legend: {
      text: '入力要素に紐づく名前',
      unrecommendedHide: true,
    },
  },
}

export const LegendId: StoryObj<typeof Fieldset> = {
  name: 'legend.id',
  args: {
    legend: {
      text: '入力要素に紐づく名前',
      id: 'legend-id',
    },
  },
}

export const LegendIcon: StoryObj<typeof Fieldset> = {
  name: 'legend.icon',
  args: {
    legend: {
      text: '入力要素に紐づく名前',
      icon: <FaAddressBookIcon />,
    },
  },
}

export const SubActionArea: StoryObj<typeof Fieldset> = {
  name: 'subActionArea',
  args: {
    subActionArea: (
      <Cluster justify="space-between">
        <div>サブアクションエリア（start)</div>
        <div>サブアクションエリア（end)</div>
      </Cluster>
    ),
  },
}

export const InnerMargin: StoryObj<typeof Fieldset> = {
  name: 'innerMargin',
  args: {
    innerMargin: 0.75,
  },
}

export const StatusLabels: StoryObj<typeof Fieldset> = {
  name: 'statusLabels',
  args: {
    statusLabels: <StatusLabel>任意</StatusLabel>,
  },
}

export const HelpMessage: StoryObj<typeof Fieldset> = {
  name: 'helpMessage',
  args: {
    helpMessage: '入力要素に紐づくヘルプメッセージ',
  },
}

export const ExampleMessage: StoryObj<typeof Fieldset> = {
  name: 'exampleMessage',
  args: {
    exampleMessage: '入力要素に紐づく入力例',
  },
}

export const ErrorMessages: StoryObj<typeof Fieldset> = {
  name: 'errorMessages',
  args: {
    errorMessages: '入力要素に紐づくエラーメッセージ',
  },
}

export const ErrorMessagesGroup: StoryObj<typeof Fieldset> = {
  name: 'errorMessagesGroup',
  args: {
    legend: '姓名',
    errorMessagesGroup: 'name',
    children: (
      <Cluster gap={1}>
        <FormControl
          errorMessages={[
            '姓は漢字かひらがなで入力してください',
            { text: '姓名は合わせて10文字以内で入力してください', group: 'name' },
          ]}
          label={{ text: '姓', styleType: 'subBlockTitle' }}
        >
          <Input name="lastName" />
        </FormControl>
        <FormControl label={{ text: '名', styleType: 'subBlockTitle' }}>
          <Input name="firstName" />
        </FormControl>
      </Cluster>
    ),
  },
}

export const AutoBindErrorInput: StoryObj<typeof Fieldset> = {
  name: 'autoBindErrorInput',
  args: {
    autoBindErrorInput: false,
    errorMessages: '入力要素に紐づくエラーメッセージ',
  },
}

export const SupplementaryMessage: StoryObj<typeof Fieldset> = {
  name: 'supplementaryMessage',
  args: {
    supplementaryMessage: '入力要素に紐づく補足メッセージ',
  },
}

export const Disabled: StoryObj<typeof Fieldset> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}
