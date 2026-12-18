import { useState } from 'react'
import { action } from 'storybook/actions'

import { Button } from '../../Button'
import { DraggableArea } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/DraggableArea',
  component: DraggableArea,
  render: ({ heading, onClickClose, ...rest }) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>エリアを開く</Button>
        <DraggableArea
          {...rest}
          isOpen={open}
          onClickClose={onClickClose ?? (() => setOpen(false))}
          heading={heading || 'ドラッグ可能なエリア'}
        >
          エリアコンテンツ
        </DraggableArea>
      </>
    )
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof DraggableArea>

export const Playground: StoryObj<typeof DraggableArea> = {}

export const Heading: StoryObj<typeof DraggableArea> = {
  name: 'heading',
  args: {
    heading: 'ドラッグ可能なエリアのタイトル',
  },
}

export const Footer: StoryObj<typeof DraggableArea> = {
  name: 'footer',
  args: {
    footer: 'エリアフッター',
  },
}

export const OnClickClose: StoryObj<typeof DraggableArea> = {
  name: 'onClickClose',
  args: {
    onClickClose: action('onClickClose'),
  },
}

export const OnPressEscape: StoryObj<typeof DraggableArea> = {
  name: 'onPressEscape',
  args: {
    onPressEscape: action('onPressEscape'),
  },
}

export const Width: StoryObj<typeof DraggableArea> = {
  name: 'width（非推奨）',
  args: {
    width: '20em',
  },
}

export const Size: StoryObj<typeof DraggableArea> = {
  name: 'size',
  args: {
    size: 'M',
  },
}

export const Height: StoryObj<typeof DraggableArea> = {
  name: 'height',
  args: {
    height: '10em',
  },
}

export const Top: StoryObj<typeof DraggableArea> = {
  name: 'top',
  args: {
    top: 0,
  },
}

export const Left: StoryObj<typeof DraggableArea> = {
  name: 'left',
  args: {
    left: 0,
  },
}

export const Right: StoryObj<typeof DraggableArea> = {
  name: 'right',
  args: {
    right: 0,
  },
}

export const Bottom: StoryObj<typeof DraggableArea> = {
  name: 'bottom',
  args: {
    bottom: 0,
  },
}

export const PortalParent: StoryObj<typeof DraggableArea> = {
  name: 'portalParent',
  render: (args) => {
    const [parentEl, setParentEl] = useState<HTMLDivElement | null>(null)
    const [open, setOpen] = useState(false)

    return (
      <>
        <div ref={setParentEl}>
          <Button onClick={() => setOpen(true)}>エリアを開く</Button>
        </div>
        <DraggableArea
          {...args}
          portalParent={parentEl ?? undefined}
          isOpen={open}
          onClickClose={() => setOpen(false)}
          heading="ポータルに開いたエリア"
        >
          エリアコンテンツ
        </DraggableArea>
      </>
    )
  },
}

export const ContentBgColor: StoryObj<typeof DraggableArea> = {
  name: 'contentBgColor',
  args: {
    contentBgColor: 'BACKGROUND',
  },
}

export const ContentPadding: StoryObj<typeof DraggableArea> = {
  name: 'contentPadding',
  args: {
    contentPadding: {
      block: 1,
      inline: 1.5,
    },
  },
}

export const Resizable: StoryObj<typeof DraggableArea> = {
  name: 'resizable',
  args: {
    resizable: true,
  },
}
