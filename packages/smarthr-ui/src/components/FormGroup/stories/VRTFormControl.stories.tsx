import { FaAddressBookIcon } from '../../Icon'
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
    // eslint-disable-next-line smarthr-ui/a11y-input-in-form-control -- FormControlのchildrenとして、render でFormControlの中に描画される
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
    errorMessages: ['入力されていません', '20文字以上入力してください。'],
    supplementaryMessage: '補足メッセージがあればここに入れます。',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} as Meta<typeof FormControl>

export const VRT = {}

export const VRTLabelPositionLeft: StoryObj<typeof FormControl> = {
  render: () => (
    <Stack gap={1.5}>
      <FormControl label={{ text: 'フォームコントロール', position: 'left' }}>
        <Input name="formcontrol_left" />
      </FormControl>
      <Cluster gap={1.5}>
        <FormControl label={{ text: '対象年月', position: 'left' }}>
          <Input name="formcontrol_left_1" />
        </FormControl>
        <FormControl
          statusLabels={<StatusLabel>任意</StatusLabel>}
          label={{ text: '部署', position: 'left' }}
        >
          <Input name="formcontrol_left_2" />
        </FormControl>
      </Cluster>
      <div className="shr-w-[16em]">
        <FormControl label={{ text: '幅が狭い場合も折り返さないラベル', position: 'left' }}>
          <Input name="formcontrol_left_3" />
        </FormControl>
      </div>
    </Stack>
  ),
}

export const VRTForcedColors: StoryObj = {
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
