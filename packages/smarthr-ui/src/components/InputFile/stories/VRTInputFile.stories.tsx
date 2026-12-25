import { fireEvent, userEvent } from 'storybook/test'

import { Cluster, Stack } from '../../Layout'
import { Groupbox } from '../../Panel'
import { InputFile } from '../InputFile'

import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ComponentPropsWithoutRef } from 'react'

type Variant = ComponentPropsWithoutRef<typeof InputFile>['variant']

export default {
  title: 'Components/InputFile/VRT',
  render: (args) => (
    <Stack>
      {[undefined, 'hover', 'focus-within'].map((id) => (
        <Stack key={id} id={id}>
          {[undefined, 'M', 'S'].map((size) =>
            [false, true].map((disabled) =>
              [false, true].map((error) => (
                <InputFile
                  {...args}
                  key={`${size}-${disabled}-${error}`}
                  disabled={disabled}
                  error={error}
                  size={size as any}
                />
              )),
            ),
          )}
        </Stack>
      ))}
    </Stack>
  ),
  args: {
    label: 'ファイルを選択',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof InputFile>

export const VRT = {
  parameters: {
    pseudo: {
      hover: ['#hover span'],
      focusWithin: ['#focus-within span'],
    },
  },
}

export const VRTForcedColors: StoryObj = {
  parameters: {
    ...VRT.parameters,
    chromatic: { forcedColors: 'active' },
  },
}

export const VRTVariant: StoryObj<typeof InputFile> = {
  render: (args) => (
    <Stack>
      {[undefined, 'hover', 'focus-within'].map((id) => (
        <Stack key={id} id={id}>
          {(['secondary', 'tertiary', 'text', 'skeleton'] as Variant[]).map((variant) => (
            <Groupbox key={variant} bgColor={variant === 'skeleton' ? 'GREY_20' : 'WHITE'}>
              <Cluster align="center">
                {[false, true].map((disabled) =>
                  [false, true].map((error) => (
                    <InputFile
                      {...args}
                      key={`${disabled}-${error}`}
                      disabled={disabled}
                      error={error}
                      variant={variant}
                    />
                  )),
                )}
              </Cluster>
            </Groupbox>
          ))}
        </Stack>
      ))}
    </Stack>
  ),
  parameters: VRT.parameters,
}

export const VRTVariantForcedColors: StoryObj<typeof InputFile> = {
  render: VRTVariant.render,
  parameters: {
    ...VRT.parameters,
    chromatic: { forcedColors: 'active' },
  },
}

const previewablePlay = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const inputs = canvasElement.querySelectorAll<HTMLInputElement>('[data-smarthr-ui-input="true"]')
  const imageFile = new File([''], 'image.png', { type: 'image/png' })
  const pdfFile = new File([''], 'document.pdf', { type: 'application/pdf' })
  const textFile = new File([''], 'text.txt', { type: 'text/plain' })

  for (const input of Array.from(inputs)) {
    await userEvent.upload(input, [imageFile, pdfFile, textFile])
  }
}

export const VRTPreviewable: StoryObj<typeof InputFile> = {
  render: () => (
    <Stack>
      <InputFile name="previewablefalse" multiple previewable={false} label="previewable: false" />
      <InputFile name="previewabletrue" multiple previewable label="previewable: true" />
    </Stack>
  ),
  play: previewablePlay,
}

export const VRTPreviewableForcedColors: StoryObj<typeof InputFile> = {
  render: VRTPreviewable.render,
  play: previewablePlay,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

const previewableSearchablePlay = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const input = canvasElement.querySelector<HTMLInputElement>('[data-smarthr-ui-input="true"]')
  if (!input) return
  const pdfFile = new File([''], 'document.pdf', { type: 'application/pdf' })
  await userEvent.upload(input, [pdfFile])
  const previewButton = canvasElement.querySelector<HTMLButtonElement>(
    '.smarthr-ui-InputFile-fileName',
  )
  if (previewButton) {
    await userEvent.click(previewButton)
  }
}

export const VRTPreviewableSearchable: StoryObj<typeof InputFile> = {
  render: () => (
    <InputFile
      name="previewablesearchable"
      previewable={{ searchable: false }}
      label="previewable: { searchable: false }"
    />
  ),
  play: previewableSearchablePlay,
}

export const VRTPreviewableSearchableForcedColors: StoryObj<typeof InputFile> = {
  render: VRTPreviewableSearchable.render,
  play: previewableSearchablePlay,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

// HINT: userEvent.uploadはacceptに一致しないファイルを渡さず、input.filesへの再代入もできなくするため、
// ドラッグ&ドロップ後と同じくinput.filesを設定してからchangeを発火させる
const rejectedFilesPlay = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const inputs = canvasElement.querySelectorAll<HTMLInputElement>('[data-smarthr-ui-input="true"]')

  for (const [index, input] of Array.from(inputs).entries()) {
    const buff = new DataTransfer()

    buff.items.add(new File([''], '申請書.pdf', { type: 'application/pdf' }))
    Array.from({ length: index === 0 ? 1 : 5 }).forEach((_, i) => {
      buff.items.add(new File([''], `連絡${i + 1}.msg`))
    })

    input.files = buff.files
    await fireEvent.change(input)
  }
}

export const VRTRejectedFiles: StoryObj<typeof InputFile> = {
  render: (args) => (
    <Stack>
      <InputFile {...args} name="rejected" accept=".pdf" multiple />
      <InputFile {...args} name="rejected_many" accept=".pdf" multiple={{ appendable: true }} />
    </Stack>
  ),
  play: rejectedFilesPlay,
}

export const VRTRejectedFilesForcedColors: StoryObj<typeof InputFile> = {
  render: VRTRejectedFiles.render,
  play: rejectedFilesPlay,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
