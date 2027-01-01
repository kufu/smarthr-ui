import { action } from 'storybook/actions'

import { FaGearIcon } from '../../Icon'
import { Stack } from '../../Layout'
import { StatusLabel } from '../../StatusLabel'
import { SideNav } from '../SideNav'
import { SideNavItemAnchor, SideNavItemButton } from '../SideNavItemButton'

import type { Meta, StoryObj } from '@storybook/react-vite'

export const _sideNavItems = [
  {
    id: 'id-1',
    children: 'サイドナビ1',
    current: true,
  },
  {
    id: 'id-2',
    children: 'サイドナビ2',
    current: false,
  },
  {
    id: 'id-3',
    children: 'サイドナビ3',
    current: false,
    prefix: <StatusLabel>ラベル</StatusLabel>,
  },
  {
    id: 'id-4',
    children: 'サイドナビ3',
    current: false,
    prefix: <FaGearIcon />,
    suffix: <StatusLabel>ラベル</StatusLabel>,
  },
]

export default {
  title: 'Components/SideNav',
  component: SideNav,
  render: (args) => (
    <SideNav {...args}>
      {/* oxlint-disable-next-line react/jsx-key -- keyは、commonAttrsに含めてスプレッドで渡している */}
      {_sideNavItems.map((item, index) => {
        const commonAttrs = {
          key: item.id,
          id: item.id,
          current: item.current,
          prefix: item.prefix,
          children: item.children,
        }

        return index % 2 === 0 ? (
          <SideNavItemButton {...commonAttrs} />
        ) : (
          <SideNavItemAnchor {...commonAttrs} href={`#${index}`} />
        )
      })}
    </SideNav>
  ),
  excludeStories: ['_sideNavItems'],
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof SideNav>

export const Playground: StoryObj<typeof SideNav> = {
  args: {},
}

export const Size: StoryObj<typeof SideNav> = {
  name: 'size',
  render: (args) => (
    <Stack>
      {([undefined, 'M', 'S'] as const).map((size, i) => (
        <SideNav {...args} key={i} size={size}>
          {_sideNavItems.map((item) => (
            <SideNavItemButton
              key={item.id + i}
              id={item.id + i}
              current={item.current}
              prefix={item.prefix}
            >
              {item.children}
            </SideNavItemButton>
          ))}
        </SideNav>
      ))}
    </Stack>
  ),
}

export const BgColor: StoryObj<typeof SideNav> = {
  name: 'bgColor',
  render: (args) => (
    <Stack>
      {([undefined, 'COLUMN', 'WHITE'] as const).map((bgColor, i) => (
        <SideNav {...args} key={i} bgColor={bgColor}>
          {_sideNavItems.map((item) => (
            <SideNavItemButton
              key={item.id + i}
              id={item.id + i}
              current={item.current}
              prefix={item.prefix}
            >
              {item.children}
            </SideNavItemButton>
          ))}
        </SideNav>
      ))}
    </Stack>
  ),
}

export const Rounded: StoryObj<typeof SideNav> = {
  name: 'rounded',
  render: (args) => (
    <Stack>
      {[undefined, true, 'all', 'top', 'right', 'bottom', 'left'].map((rounded, i) => (
        <SideNav {...args} key={i} rounded={rounded as any}>
          {_sideNavItems.map((item) => (
            <SideNavItemButton
              key={item.id + i}
              id={item.id + i}
              current={item.current}
              prefix={item.prefix}
            >
              {item.children}
            </SideNavItemButton>
          ))}
        </SideNav>
      ))}
    </Stack>
  ),
}

export const OnClick: StoryObj<typeof SideNav> = {
  name: 'onClick',
  render: (args) => (
    <SideNav {...args}>
      {/* oxlint-disable-next-line react/jsx-key -- keyは、commonAttrsに含めてスプレッドで渡している */}
      {_sideNavItems.map((item, index) => {
        const commonAttrs = {
          key: item.id,
          id: item.id,
          current: item.current,
          prefix: item.prefix,
          children: item.children,
          onClick: () => action('clicked')(item.id),
        }

        return index % 2 === 0 ? (
          <SideNavItemButton {...commonAttrs} />
        ) : (
          <SideNavItemAnchor {...commonAttrs} href={`#${index}`} />
        )
      })}
    </SideNav>
  ),
}
