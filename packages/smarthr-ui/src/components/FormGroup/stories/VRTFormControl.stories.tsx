import { FaAddressBookIcon, WarningIcon } from '../../Icon'
import { Input } from '../../Input'
import { Cluster, Stack } from '../../Layout'
import { StatusLabel } from '../../StatusLabel'
import { FormControl } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentPropsWithRef } from 'react'

export default {
  title: 'Components/FormControl/VRT',
  render: (args) => (
    <Stack gap={4}>
      {[false, true].map((unrecommendedHide) => (
        <FormControl
          {...args}
          key={unrecommendedHide.toString()}
          label={
            {
              ...(args.label as Record<string, unknown>),
              unrecommendedHide,
            } as ComponentPropsWithRef<typeof FormControl>['label']
          }
        />
      ))}
    </Stack>
  ),
  args: {
    children: <Input name="formcontrol_input" />,
    label: {
      text: 'フォームコントロール',
      icon: <FaAddressBookIcon />,
    },
    statusLabels: <StatusLabel>任意</StatusLabel>,
    subActionArea: (
      <Cluster justify="space-between">
        <div>サブアクションエリア（start)</div>
        <div>サブアクションエリア（end)</div>
      </Cluster>
    ),
    helpMessage: 'フォームコントロールの補足となるヘルプメッセージを入れます。',
    exampleMessage: '入力欄に入れる入力例',
    errorMessages: [
      '入力されていません',
      '20文字以上入力してください。',
      { text: '警告メッセージ', icon: <WarningIcon />, invalid: false },
      { text: 'アイコンなしのメッセージ', icon: null },
    ],
    supplementaryMessage: '補足メッセージがあればここに入れます。',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} as Meta<typeof FormControl>

export const VRT = {}

export const VRTForcedColors: StoryObj = {
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
