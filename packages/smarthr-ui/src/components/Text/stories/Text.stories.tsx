import { FaAddressBookIcon } from '../../Icon'
import { Stack } from '../../Layout'
import { Table, Td, Th } from '../../Table'
import { TextLink } from '../../TextLink'
import { Text } from '../Text'

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ElementType } from 'react'

const asOptions = { なし: undefined, '<p>': 'p', '<h1>': 'h1' }

export default {
  title: 'Components/Text',
  component: Text,
  render: (args) => <Text {...args} />,
  argTypes: {
    as: {
      control: 'radio',
      options: Object.keys(asOptions),
      mapping: asOptions,
    },
  },
  args: {
    children: 'well-working 労働にまつわる社会課題をなくし、誰もがその人らしく働ける社会をつくる',
    italic: false,
    emphasis: false,
    as: 'なし' as unknown as ElementType,
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} as Meta<typeof Text>

export const TextControl: StoryObj<typeof Text> = {
  name: 'Playground',
}

export const Size: StoryObj<typeof Text> = {
  name: 'size',
  render: (args) => (
    <Stack>
      <Text {...args} size="XXS" />
      <Text {...args} size="XS" />
      <Text {...args} size="S" />
      <Text {...args} size="M" />
      <Text {...args} size="L" />
      <Text {...args} size="XL" />
      <Text {...args} size="XXL" />
    </Stack>
  ),
}

export const Weight: StoryObj<typeof Text> = {
  name: 'weight',
  render: (args) => (
    <Stack>
      <Text {...args} weight="normal" />
      <Text {...args} weight="bold" />
    </Stack>
  ),
}

export const Color: StoryObj<typeof Text> = {
  name: 'color',
  render: (args) => (
    <Stack>
      <Text {...args} color="TEXT_BLACK" />
      <Text {...args} color="TEXT_WHITE" className="shr-bg-black" />
      <Text {...args} color="TEXT_GREY" />
      <Text {...args} color="TEXT_LINK" />
      <Text {...args} color="inherit" />
    </Stack>
  ),
}

// HINT: 無効な状態の文字色は、コントラスト比の基準の対象外。
// 他の色のコントラスト比は検査したいため、colorのストーリーから分けて、このストーリーだけ検査の対象から外している
export const ColorDisabled: StoryObj<typeof Text> = {
  name: 'color: TEXT_DISABLED',
  args: {
    color: 'TEXT_DISABLED',
  },
  parameters: {
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
}

export const Italic: StoryObj<typeof Text> = {
  name: 'italic',
  args: {
    italic: true,
  },
}

export const Leading: StoryObj<typeof Text> = {
  name: 'leading',
  render: (args) => (
    <Stack>
      <Text {...args} leading="NONE" />
      <Text {...args} leading="TIGHT" />
      <Text {...args} leading="NORMAL" />
      <Text {...args} leading="LOOSE" />
    </Stack>
  ),
}

export const WhiteSpace: StoryObj<typeof Text> = {
  name: 'whiteSpace',
  render: (args) => (
    <Stack gap={3} className="shr-w-[10em]">
      <Text {...args} whiteSpace="normal" />
      <Text {...args} whiteSpace="nowrap" />
      <Text {...args} whiteSpace="pre" />
      <Text {...args} whiteSpace="pre-line" />
      <Text {...args} whiteSpace="pre-wrap" />
    </Stack>
  ),
  args: {
    children:
      'well-working\n\n労働にまつわる社会課題をなくし、誰もがその人らしく働ける社会をつくる',
  },
}

export const Emphasis: StoryObj<typeof Text> = {
  name: 'emphasis',
  args: {
    emphasis: true,
  },
}

export const StyleType: StoryObj<typeof Text> = {
  name: 'styleType',
  args: {
    weight: undefined,
  },
  render: (args) => (
    <Stack>
      <Text {...args} styleType="screenTitle" />
      <Text {...args} styleType="sectionTitle" />
      <Text {...args} styleType="blockTitle" />
      <Text {...args} styleType="subBlockTitle" />
      <Text {...args} styleType="subSubBlockTitle" />
    </Stack>
  ),
}

export const As: StoryObj<typeof Text> = {
  name: 'as',
  render: (args) => (
    <Stack>
      <Text {...args} as="h1" />
      <Text {...args} as="p" />
    </Stack>
  ),
}

export const Icon: StoryObj<typeof Text> = {
  name: 'icon',
  render: (args) => (
    <Stack>
      <Text {...args} size="XXS" />
      <Text {...args} size="XS" />
      <Text {...args} size="S" />
      <Text {...args} size="M" />
      <Text {...args} size="L" />
      <Text {...args} size="XL" />
      <Text {...args} size="XXL" />
    </Stack>
  ),
  args: {
    icon: <FaAddressBookIcon />,
  },
}

export const IconSuffix: StoryObj<typeof Text> = {
  name: 'icon.suffix',
  render: (args) => (
    <Stack>
      <Text {...args} size="XXS" />
      <Text {...args} size="XS" />
      <Text {...args} size="S" />
      <Text {...args} size="M" />
      <Text {...args} size="L" />
      <Text {...args} size="XL" />
      <Text {...args} size="XXL" />
    </Stack>
  ),
  args: {
    icon: {
      suffix: <FaAddressBookIcon />,
    },
  },
}

export const IconGap: StoryObj<typeof Text> = {
  name: 'icon.gap',
  render: (args) => (
    <Stack>
      {/* eslint-disable-next-line smarthr-ui/best-practice-for-object-props -- icon.gapのバリエーション比較の一貫性のため */}
      <Text {...args} icon={{ prefix: <FaAddressBookIcon /> }}>
        default 0.25
      </Text>
      <Text {...args} icon={{ prefix: <FaAddressBookIcon />, gap: 0.5 }}>
        0.5
      </Text>
      <Text {...args} icon={{ prefix: <FaAddressBookIcon />, gap: 1 }}>
        1
      </Text>
      <Text {...args} icon={{ suffix: <FaAddressBookIcon /> }}>
        default 0.25
      </Text>
      <Text {...args} icon={{ suffix: <FaAddressBookIcon />, gap: 0.5 }}>
        0.5
      </Text>
      <Text {...args} icon={{ suffix: <FaAddressBookIcon />, gap: 1 }}>
        1
      </Text>
    </Stack>
  ),
}

export const MaxLines: StoryObj<typeof Text> = {
  name: 'maxLines',
  render: ({ children, ...rest }) => (
    <Stack>
      {([undefined, 1, 2, 3, 4, 5, 6] as const).map((maxLines) => (
        <div key={maxLines}>
          <b>maxLines: {maxLines || '未指定'}</b>
          <br />
          <Text {...rest} maxLines={maxLines}>
            {children}
            {children}
            {children}
            {children}
            {children}
            {children}
            {children}
            {children}
            {children}
            {children}
          </Text>
        </div>
      ))}
    </Stack>
  ),
}

export const MaxLinesTooltip: StoryObj<typeof Text> = {
  name: 'maxLines(tooltip)',
  render: ({ children, ...rest }) => (
    <Stack>
      {[1, 2, 3].map((max) => (
        <div key={max} style={{ width: '20em' }}>
          <b>max: {max}</b>
          <br />
          <Text {...rest} maxLines={{ max: max as 1 | 2 | 3, tooltip: true }}>
            {children}
            {children}
            {children}
          </Text>
        </div>
      ))}
    </Stack>
  ),
}

// HINT: 親が flex / grid でない場所で、省略されていない短い文章にツールチップが付かないことを確かめる
export const MaxLinesTooltipWithShortText: StoryObj<typeof Text> = {
  name: 'maxLines(tooltip) with short text',
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  render: ({ children }) => (
    <div className="shr-max-w-[40em]">
      <Table layout="fixed">
        <thead>
          <tr>
            <Th scope="col" contentWidth="4em">
              max
            </Th>
            <Th scope="col">短い文章</Th>
            <Th scope="col">長い文章</Th>
          </tr>
        </thead>
        <tbody>
          {([1, 2, 3] as const).map((max) => (
            <tr key={max}>
              <Th scope="row">{max}</Th>
              <Td>
                <Text maxLines={{ max, tooltip: true }}>短い文章</Text>
              </Td>
              <Td>
                <Text maxLines={{ max, tooltip: true }}>
                  {children}
                  {children}
                  {children}
                </Text>
              </Td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  ),
}

export const MaxLinesInTextLink: StoryObj<typeof Text> = {
  name: 'maxLines=1 in TextLink',
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  render: ({ children }) => (
    <div className="shr-max-w-[40em]">
      <Table layout="fixed">
        <thead>
          <tr>
            <Th scope="col" contentWidth="8em">
              文章の長さ
            </Th>
            <Th scope="col">Tooltip なし</Th>
            <Th scope="col">Tooltip あり</Th>
          </tr>
        </thead>
        <tbody>
          {[
            { label: '短い', text: '短い文章' },
            { label: '長い', text: children },
          ].map(({ label, text }) => (
            <tr key={label}>
              <Th scope="row">{label}</Th>
              <Td>
                <TextLink href="https://example.com/" target="_blank">
                  <Text maxLines={1}>{text}</Text>
                </TextLink>
              </Td>
              <Td>
                <TextLink href="https://example.com/" target="_blank">
                  <Text maxLines={{ max: 1, tooltip: true }}>{text}</Text>
                </TextLink>
              </Td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  ),
}
