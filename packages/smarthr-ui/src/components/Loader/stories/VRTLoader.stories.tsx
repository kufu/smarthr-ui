import { Stack } from '../../Layout'
import { Loader } from '../Loader'

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentPropsWithoutRef } from 'react'

/**
 * $ pict loader.pict
 * size text type
 * m    なし  light
 * m    あり  primary
 * s    あり  light
 * s    なし  primary
 */
const _cases: Array<ComponentPropsWithoutRef<typeof Loader>> = [
  { size: 'M', text: undefined, type: 'light' },
  { size: 'M', text: '読込中', type: 'primary' },
  { size: 'S', text: '読込中', type: 'light' },
  { size: 'S', text: undefined, type: 'primary' },
]

export default {
  title: 'Components/Loader/VRT',
  render: (args) => (
    <Stack>
      {_cases.map((props, i) => (
        <div key={i} className={props.type === 'light' ? 'shr-bg-scrim' : ''}>
          <Loader {...args} {...props} />
        </div>
      ))}
    </Stack>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
    // TODO: type="light"の文言(白文字)が、スクリムの背景とのコントラスト比の基準を満たしていない(color-contrast)
    // 配色の見直しが必要なため、既知の違反として警告にしている: https://github.com/kufu/smarthr-ui/issues/7942
    a11y: { test: 'todo' },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof Loader>

export const VRT = {}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
