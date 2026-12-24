import { DraggableArea } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/DraggableArea/VRT',
  component: DraggableArea,
  args: {
    isOpen: true,
    heading: 'ドラッグ可能なエリアのタイトル',
    children: 'エリアコンテンツ',
    footer: 'エリアフッター',
    top: 10,
    left: 10,
    right: 10,
    bottom: 10,
    width: '20em',
    height: '10em',
    size: 'M',
    resizable: true,
    contentBgColor: 'BACKGROUND',
    contentPadding: {
      block: 1,
      inline: 1.5,
    },
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof DraggableArea>

export const VRT: StoryObj<typeof DraggableArea> = {}

export const VRTForcedColors: StoryObj<typeof DraggableArea> = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

export const VRTLongHeading: StoryObj<typeof DraggableArea> = {
  args: {
    heading:
      'DraggableArea?%20%20%20%20%20%20%20%20%20%20&amp;%20%20%20%20%20%20=%20%20%20%20%20%20%20%20-%20%20%20%20%20%20%20%20--%20%20%20%20%20%20%20%20_%20%20%20%20%20%20%20%20__%20%20%20%20%20%20%20%20',
  },
}
