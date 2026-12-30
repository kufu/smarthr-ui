import { FaAddressBookIcon } from '../../Icon'
import { Cluster, Stack } from '../../Layout'
import { StatusLabel } from '../../StatusLabel'
import { Fieldset } from '../client'

import { _childrenOptions } from './Fieldset.stories'

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentPropsWithRef } from 'react'

export default {
  title: 'Components/Fieldset/VRT',
  render: (args) => (
    <Stack gap={4}>
      {[false, true].map((unrecommendedHide) =>
        [false, true].map((disabled) => (
          <Fieldset
            {...args}
            key={`${unrecommendedHide}${disabled}`}
            disabled={disabled}
            legend={
              {
                ...(args.legend as Record<string, unknown>),
                unrecommendedHide,
              } as ComponentPropsWithRef<typeof Fieldset>['legend']
            }
          >
            <Stack>
              <Fieldset
                legend={{
                  text: '入れ子になったフィールドセット',
                  styleType: 'subBlockTitle',
                }}
              >
                {_childrenOptions.radio}
              </Fieldset>
              {_childrenOptions.form}
            </Stack>
          </Fieldset>
        )),
      )}
    </Stack>
  ),
  args: {
    legend: {
      text: 'フィールドセットタイトル',
      icon: <FaAddressBookIcon />,
    },
    statusLabels: <StatusLabel>任意</StatusLabel>,
    subActionArea: (
      <Cluster justify="space-between">
        <div>サブアクションエリア（start)</div>
        <div>サブアクションエリア（end)</div>
      </Cluster>
    ),
    helpMessage: 'フィールドセットの補足となるヘルプメッセージを入れます。',
    exampleMessage: '入力欄に入れる入力例',
    errorMessages: ['入力されていません', '20文字以上入力してください。'],
    supplementaryMessage: '補足メッセージがあればここに入れます。',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof Fieldset>

export const VRT = {}

// HINT: legendを非表示にし、childrenより前に表示する要素が無い場合、childrenの上部に余白が出来ないことを確認する
// 枠線は、余白の有無を画面上で判別するためのもの
export const VRTUnrecommendedHideLegendOnly: StoryObj = {
  render: () => (
    <Stack gap={1}>
      {[undefined, '補足メッセージがあればここに入れます。'].map((supplementaryMessage) => (
        <div key={supplementaryMessage ?? 'none'} className="shr-border-shorthand">
          <Fieldset
            legend={{ text: 'フィールドセットタイトル', unrecommendedHide: true }}
            supplementaryMessage={supplementaryMessage}
          >
            {_childrenOptions.radio}
          </Fieldset>
        </div>
      ))}
    </Stack>
  ),
}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
