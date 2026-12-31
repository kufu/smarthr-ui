import { Stack } from '../../Layout'
import { Select } from '../Select'

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentPropsWithoutRef } from 'react'

/**
 * pict select.pict
 * disabled error width size    hasBlank
 * false    false なし   s       true
 * false    true  あり   default false
 * true     true  あり   s       true
 * true     false あり   default false
 * true     true  なし   s       false
 * false    false なし   default true
 */
const _cases: Array<Omit<ComponentPropsWithoutRef<typeof Select>, 'options'>> = [
  { disabled: false, error: false, width: undefined, size: 'S', hasBlank: true },
  { disabled: false, error: true, width: '15em', size: undefined, hasBlank: false },
  { disabled: true, error: true, width: '15em', size: 'S', hasBlank: true },
  { disabled: true, error: false, width: '15em', size: undefined, hasBlank: false },
  { disabled: true, error: true, width: undefined, size: 'S', hasBlank: false },
  { disabled: false, error: false, width: undefined, size: undefined, hasBlank: true },
]

export default {
  title: 'Components/Select/VRT',
  render: (args) => (
    <Stack align="flex-start" gap={2}>
      {[undefined, 'hover', 'focus-visible'].map((id) => (
        <Stack key={id} id={id} align="flex-start">
          {_cases.map((props, i) => (
            <Select {...args} {...props} key={i} />
          ))}
        </Stack>
      ))}
    </Stack>
  ),
  args: {
    options: [{ label: '選択肢1', value: '1' }],
    // HINT: 見た目を変えずに名前を設定するため、FormControlで囲まずにaria-labelを指定する
    'aria-label': 'VRT',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} as Meta<typeof Select>

export const VRT: StoryObj<typeof Select> = {
  parameters: {
    pseudo: {
      hover: ['#hover select'],
      focusVisible: ['#focus-visible select'],
    },
  },
}

export const VRTForcedColors: StoryObj<typeof Select> = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
