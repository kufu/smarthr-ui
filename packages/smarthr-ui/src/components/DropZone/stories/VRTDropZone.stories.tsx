import { Stack } from '../../Layout'
import { DropZone } from '../DropZone'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/DropZone/VRT',
  render: (args) => (
    <Stack>
      <DropZone {...args} />
      <DropZone {...args}>children あり</DropZone>
      <DropZone {...args} disabled />
      <DropZone {...args} error />
      <DropZone {...args} selectButtonLabel="Choose File" />
    </Stack>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof DropZone>

export const VRT = {}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

const rejectedFilesPlay = ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const dropZones = canvasElement.querySelectorAll('.smarthr-ui-DropZone')

  for (const dropZone of Array.from(dropZones)) {
    const dataTransfer = new DataTransfer()

    dataTransfer.items.add(new File([''], '連絡.msg'))
    dataTransfer.items.add(new File([''], '一覧.csv'))
    // HINT: fireEvent.dropは実ブラウザのDataTransferの中身を引き継げないため、DragEventを直接発火させる
    dropZone.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer }))
  }
}

export const VRTRejectedFiles: StoryObj<typeof DropZone> = {
  render: () => (
    <Stack>
      <DropZone name="rejected" accept=".pdf" onSelectFiles={() => undefined} />
      <DropZone name="rejected_children" accept=".pdf" onSelectFiles={() => undefined}>
        ここにPDFをドラッグ&ドロップ
      </DropZone>
    </Stack>
  ),
  play: rejectedFilesPlay,
}

export const VRTRejectedFilesForcedColors: StoryObj<typeof DropZone> = {
  render: VRTRejectedFiles.render,
  play: rejectedFilesPlay,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
