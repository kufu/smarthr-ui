import { Stack } from '../../Layout'
import { Chip } from '../Chip'

import type { Meta } from '@storybook/react-vite'

export default {
  title: 'Components/Chip/VRT',
  render: (args) => (
    <Stack align="flex-start">
      {[undefined, true].map((disabled) =>
        ['grey', 'blue', 'green', 'orange', 'red'].map((color) => (
          <Chip {...args} key={`${disabled}${color}`} disabled={disabled} color={color as any} />
        )),
      )}
    </Stack>
  ),
  args: {
    children: 'ラベル',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
    // 無効な状態(disabled)の表示を含む。無効な状態の表示は、コントラスト比の基準の対象外
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof Chip>

export const VRT = {}

export const VRTForcedColors = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
