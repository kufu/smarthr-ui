import { action } from 'storybook/actions'

import { UnstyledButton } from '../../Button'
import { FormControl } from '../../FormGroup'
import { FaCircleXmarkIcon, FaMagnifyingGlassIcon } from '../../Icon'
import { Stack } from '../../Layout'
import { SearchInput } from '../SearchInput'
import { CurrencyInput, Input } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

const _affixOptions = {
  あり: <FaMagnifyingGlassIcon alt="検索" />,
  なし: undefined,
}

export default {
  title: 'Components/Input',
  component: Input,
  subcomponents: { CurrencyInput, SearchInput },
  // HINT: 入力要素は、ラベルを持つFormControlの中で使う
  render: (args) => (
    <FormControl label="ラベル">
      <Input {...args} />
    </FormControl>
  ),
  argTypes: {
    prefix: {
      control: 'radio',
      options: Object.keys(_affixOptions),
      mapping: _affixOptions,
    },
    suffix: {
      control: 'radio',
      options: Object.keys(_affixOptions),
      mapping: _affixOptions,
    },
    readOnly: {
      control: 'boolean',
    },
  },
  args: {},
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} as Meta<typeof Input>

export const Playground: StoryObj<typeof Input> = {}

export const Type: StoryObj<typeof Input> = {
  name: 'type',
  render: (args) => (
    <Stack>
      {[undefined, 'text', 'number', 'password', 'date', 'datetime-local', 'time', 'month'].map(
        (type) => (
          <FormControl key={type} label={`type: ${type}`}>
            <Input {...args} type={type} />
          </FormControl>
        ),
      )}
    </Stack>
  ),
}

export const Disabled: StoryObj<typeof Input> = {
  name: 'disabled',
  args: {
    disabled: true,
  },
}

export const Error: StoryObj<typeof Input> = {
  name: 'error',
  args: {
    error: true,
  },
}

export const Prefix: StoryObj<typeof Input> = {
  name: 'prefix',
  args: {
    prefix: <FaMagnifyingGlassIcon alt="検索" />,
  },
}

export const Suffix: StoryObj<typeof Input> = {
  name: 'suffix',
  args: {
    suffix: <FaMagnifyingGlassIcon alt="検索" />,
  },
}

export const SubActionArea: StoryObj<typeof Input> = {
  name: 'subActionArea',
  args: {
    subActionArea: (
      <UnstyledButton>
        <FaCircleXmarkIcon alt="クリア" />
      </UnstyledButton>
    ),
  },
}

export const BgColor: StoryObj<typeof Input> = {
  name: 'bgColor',
  render: (args) => (
    <Stack>
      {(
        [
          undefined,
          'BACKGROUND',
          'COLUMN',
          'BASE_GREY',
          'OVER_BACKGROUND',
          'HEAD',
          'BORDER',
          'ACTION_BACKGROUND',
        ] as const
      ).map((bgColor) => (
        <FormControl key={bgColor} label={`bgColor: ${bgColor}`}>
          {/* HINT: 背景色を確認しやすいよう、幅いっぱいに表示する */}
          <Input {...args} bgColor={bgColor} width="100%" />
        </FormControl>
      ))}
    </Stack>
  ),
}

export const Placeholder: StoryObj<typeof Input> = {
  name: 'placeholder（非推奨）',
  args: {
    placeholder: 'プレースホルダー',
  },
}

export const Width: StoryObj<typeof Input> = {
  name: 'width',
  render: (args) => (
    <Stack>
      {['15em', '50%', 500].map((width) => (
        <FormControl key={width} label={`width: ${width}`}>
          <Input {...args} width={width} />
        </FormControl>
      ))}
    </Stack>
  ),
}

export const ReadOnly: StoryObj<typeof Input> = {
  name: 'readOnly',
  args: {
    readOnly: true,
    value: '読み取り専用',
  },
}

export const Handlers: StoryObj<typeof Input> = {
  name: 'handlers',
  render: (args) => (
    <FormControl label="ラベル">
      <Input {...args} onChange={action('onChange')} onBlur={action('onBlur')} />
    </FormControl>
  ),
}
