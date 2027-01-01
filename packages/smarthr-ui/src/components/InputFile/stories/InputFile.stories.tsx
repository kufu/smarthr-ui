import { action } from 'storybook/actions'

import { Fieldset, FormControl } from '../../FormGroup'
import { Stack } from '../../Layout'
import { Groupbox } from '../../Panel'
import { InputFile } from '../InputFile'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/InputFile',
  component: InputFile,
  // HINT: 入力要素は、ラベルを持つFormControlの中で使う
  render: (args) => (
    <FormControl label="ラベル">
      <InputFile {...args} />
    </FormControl>
  ),
  argTypes: {
    label: { control: 'text' },
    multiple: { control: 'boolean' },
  },
  args: {
    label: 'ファイルを選択',
  },
  parameters: {
    chromatic: { disableSnapshot: true },
  },
} satisfies Meta<typeof InputFile>

export const Playground: StoryObj<typeof InputFile> = {
  args: {},
}

export const Label: StoryObj<typeof InputFile> = {
  name: 'label',
  args: { label: 'ファイルを選択' },
}

export const Size: StoryObj<typeof InputFile> = {
  name: 'size',
  render: (args) => (
    <Stack>
      {([undefined, 'M', 'S'] as const).map((size) => (
        <FormControl key={String(size)} label={`size: ${size}`}>
          <InputFile {...args} size={size} />
        </FormControl>
      ))}
    </Stack>
  ),
}

export const Variant: StoryObj<typeof InputFile> = {
  name: 'variant',
  parameters: {
    // TODO: variant="skeleton"(白文字)が、背景とのコントラスト比の基準を満たしていない(color-contrast)
    // 配色の見直しが必要なため、既知の違反として警告にしている: https://github.com/kufu/smarthr-ui/issues/7942
    a11y: { test: 'todo' },
  },
  render: (args) => (
    <Stack align="flex-start">
      {([undefined, 'secondary', 'tertiary', 'text'] as const).map((variant) => (
        <FormControl key={String(variant)} label={`variant: ${variant}`}>
          <InputFile {...args} variant={variant} />
        </FormControl>
      ))}
      <Groupbox bgColor="GREY_20">
        <FormControl label="variant: skeleton">
          <InputFile {...args} variant="skeleton" />
        </FormControl>
      </Groupbox>
    </Stack>
  ),
}

export const Multiple: StoryObj<typeof InputFile> = {
  name: 'multiple',
  args: { multiple: true },
}

export const MultipleAppendable: StoryObj<typeof InputFile> = {
  name: 'multiple.appendable',
  args: { multiple: { appendable: true } },
}

// HINT: ドラッグ&ドロップでも accept に一致するファイルだけが選択されることを確かめるためのストーリー。
// 許可していない形式のファイルをドロップすると、ファイルリストに追加されず、onChange にも渡らない
export const Accept: StoryObj<typeof InputFile> = {
  name: 'accept',
  args: { onChange: action('onChange') },
  render: (args) => (
    <form>
      <Stack gap={2}>
        {(
          [
            ['画像（JPEG・PNG）と PDF', '.jpg,.jpeg,.png,.pdf'],
            ['CSV', '.csv'],
          ] as const
        ).map(([title, accept]) => (
          <Fieldset key={accept} legend={`${title}のみ許可（accept="${accept}"）`}>
            <Stack align="flex-start">
              <FormControl label="multiple 未指定">
                <InputFile {...args} accept={accept} />
              </FormControl>
              <FormControl label="multiple">
                <InputFile {...args} accept={accept} multiple />
              </FormControl>
              <FormControl label="multiple.appendable">
                <InputFile {...args} accept={accept} multiple={{ appendable: true }} />
              </FormControl>
            </Stack>
          </Fieldset>
        ))}
      </Stack>
    </form>
  ),
}

export const Disabled: StoryObj<typeof InputFile> = {
  name: 'disabled',
  args: { disabled: true },
}

export const Error: StoryObj<typeof InputFile> = {
  name: 'error',
  args: { error: true },
}

export const HasFileList: StoryObj<typeof InputFile> = {
  name: 'hasFileList',
  render: (args) => (
    <Stack>
      {[true, false].map((hasFileList) => (
        <FormControl key={String(hasFileList)} label={`hasFileList: ${hasFileList}`}>
          <InputFile {...args} hasFileList={hasFileList as any} />
        </FormControl>
      ))}
    </Stack>
  ),
}

export const Previewable: StoryObj<typeof InputFile> = {
  name: 'previewable',
  args: { previewable: true, multiple: { appendable: true } },
}

export const PreviewableSearchable: StoryObj<typeof InputFile> = {
  name: 'previewable.searchable',
  args: { previewable: { searchable: false }, multiple: { appendable: true } },
}

export const OnChange: StoryObj<typeof InputFile> = {
  name: 'onChange',
  args: { onChange: action('changed') },
}

export const DefaultExistingFiles: StoryObj<typeof InputFile> = {
  name: 'defaultExistingFiles',
  args: {
    multiple: { appendable: true },
    previewable: true,
    defaultExistingFiles: [
      {
        name: 'sample.pdf',
        url: '/fixtures/sample-japanese-pdf.pdf',
        contentType: 'application/pdf',
      },
      { name: 'sample.png', url: '/fixtures/sample-png.png', contentType: 'image/png' },
      { name: 'sample.jpg', url: '/fixtures/sample-jpeg.jpg' },
    ],
    onDeleteExistingFile: action('deleteExistingFile'),
  },
}
