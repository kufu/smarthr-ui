import { FaCaretDownIcon, FaCirclePlusIcon } from '../../Icon'
import { Cluster, Stack } from '../../Layout'
import { Groupbox } from '../../Panel'
import { AnchorButton } from '../AnchorButton'

import type { StoryFn, StoryObj } from '@storybook/react-vite'
import type { ComponentPropsWithoutRef } from 'react'

type Variant = ComponentPropsWithoutRef<typeof AnchorButton>['variant']

/**
 * $ pict anchor-button.txt
 * size    disabled inactiveReason prefix suffix wide
 * s       true     なし           なし   なし   true
 * default false    なし           なし   あり   false
 * s       false    なし           あり   なし   false
 * default true     あり           なし   あり   false
 * s       false    なし           なし   あり   true
 * default true     あり           あり   なし   false
 * s       true     あり           あり   なし   false
 * default true     なし           あり   なし   true
 */
const _cases: Array<ComponentPropsWithoutRef<typeof AnchorButton>> = [
  {
    size: 'S',
    href: undefined,
    inactiveReason: undefined,
    prefix: undefined,
    suffix: undefined,
    wide: true,
  },
  {
    size: 'M',
    href: '#',
    inactiveReason: undefined,
    prefix: undefined,
    suffix: <FaCaretDownIcon />,
    wide: false,
  },
  {
    size: 'S',
    href: '#',
    inactiveReason: undefined,
    prefix: <FaCirclePlusIcon />,
    suffix: undefined,
    wide: false,
  },
  {
    size: 'M',
    href: undefined,
    inactiveReason: { text: 'ボタンが無効な理由' },
    prefix: undefined,
    suffix: <FaCaretDownIcon />,
    wide: false,
  },
  {
    size: 'S',
    href: '#',
    inactiveReason: undefined,
    prefix: undefined,
    suffix: <FaCaretDownIcon />,
    wide: true,
  },
  {
    size: 'M',
    href: undefined,
    inactiveReason: { text: 'ボタンが無効な理由' },
    prefix: <FaCirclePlusIcon />,
    suffix: undefined,
    wide: false,
  },
  {
    size: 'S',
    href: undefined,
    inactiveReason: { text: 'ボタンが無効な理由' },
    prefix: <FaCirclePlusIcon />,
    suffix: undefined,
    wide: false,
  },
  {
    size: 'M',
    href: undefined,
    inactiveReason: undefined,
    prefix: <FaCirclePlusIcon />,
    suffix: undefined,
    wide: true,
  },
  {
    size: 'M',
    href: undefined,
    inactiveReason: undefined,
    prefix: <FaCirclePlusIcon color="MAIN" />,
    suffix: undefined,
    wide: false,
  },
]

const Template: StoryFn<typeof AnchorButton> = (args) => (
  <Stack>
    {[undefined, 'hover', 'focus-visible'].map((id) => (
      <Stack key={id} id={id}>
        {(['secondary', 'primary', 'danger', 'text', 'skeleton'] as Variant[]).map((variant) => (
          <Groupbox key={variant} bgColor={variant === 'skeleton' ? 'GREY_20' : 'WHITE'}>
            <Cluster align="center">
              {_cases.map((props, index) => (
                <AnchorButton {...args} {...props} key={index} variant={variant} />
              ))}
            </Cluster>
          </Groupbox>
        ))}
      </Stack>
    ))}
  </Stack>
)

export default {
  title: 'Components/Button/AnchorButton/VRT',
  render: Template,
  args: {
    children: 'ボタン',
  },
  parameters: {
    pseudo: {
      hover: ['#hover .smarthr-ui-AnchorButton'],
      focusVisible: ['#focus-visible .smarthr-ui-AnchorButton'],
    },
    chromatic: { disableSnapshot: false },
    // TODO: variant="skeleton"(白文字)が、背景とのコントラスト比の基準を満たしていない(color-contrast)
    // 配色の見直しが必要なため、既知の違反として警告にしている: https://github.com/kufu/smarthr-ui/issues/7942
    a11y: { test: 'todo' },
  },
  tags: ['!autodocs'],
}

export const VRT = {}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
