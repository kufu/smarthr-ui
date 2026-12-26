import { FileViewer } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/FileViewer',
  component: FileViewer,
  render: (args) => (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div tabIndex={0} className="shr-h-[90vh] shr-w-full shr-resize shr-overflow-auto">
      <FileViewer {...args} />
    </div>
  ),
  argTypes: {
    file: {
      control: 'select',
      options: [
        'Japanese PDF',
        'English PDF (long, multiple pages)',
        'JPEG 2000 in PDF',
        'JPEG',
        'PNG',
        'MP4',
      ],
      mapping: {
        'Japanese PDF': {
          url: '/fixtures/sample-japanese-pdf.pdf',
          contentType: 'application/pdf',
        },
        // HINT: PDFViewerのoptions.wasmUrl設定が正しく機能しているかの確認に使う
        'JPEG 2000 in PDF': {
          url: '/fixtures/sample-jpeg2000-pdf.pdf',
          contentType: 'application/pdf',
        },
        'English PDF (long, multiple pages)': {
          url: '/fixtures/sample-english-pdf.pdf',
          contentType: 'application/pdf',
        },
        JPEG: {
          url: '/fixtures/sample-jpeg.jpg',
          contentType: 'image/jpeg',
          alt: 'SmartHR (スマートエイチアール) ロゴ',
        },
        PNG: {
          url: '/fixtures/sample-png.png',
          contentType: 'image/png',
          alt: 'SmartHR (スマートエイチアール) ロゴ',
        },
        MP4: {
          url: '/fixtures/sample-mp4.mp4',
          contentType: 'video/mp4',
          alt: 'サンプル動画',
        },
      },
    },
  },
  args: {
    file: {
      url: '/fixtures/sample-japanese-pdf.pdf',
      contentType: 'application/pdf',
    },
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof FileViewer>

type Story = StoryObj<typeof FileViewer>

export const Playground: Story = {
  args: {},
}

export const Video: Story = {
  name: 'file (video)',
  args: {
    file: {
      url: '/fixtures/sample-mp4.mp4',
      contentType: 'video/mp4',
      alt: 'サンプル動画',
    },
  },
}

export const Width: Story = {
  name: 'width',
  args: {
    width: 80,
  },
}

export const ScaleSteps: Story = {
  name: 'scaleSteps',
  args: {
    scaleSteps: [0.5, 1, 1.5, 2],
  },
}

export const ScaleStep: Story = {
  name: 'scaleStep',
  args: {
    scaleStep: 1,
  },
}

export const Searchable: Story = {
  name: 'searchable',
  args: {
    searchable: false,
  },
}
