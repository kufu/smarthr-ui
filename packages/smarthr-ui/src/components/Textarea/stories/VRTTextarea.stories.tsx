import { FormControl } from '../../FormGroup'
import { Stack } from '../../Layout'
import { Textarea } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

// HINT: 実際の使い方と同じく、入力要素をFormControlで囲んで検証する
// ラベルを表示するとVRTの見た目が変わるため、VRTに限り、ラベルを視覚的に隠している
// (unrecommendedHideは、通常のストーリーやプロダクトでは基本的に使わない)
const HIDDEN_LABEL = { text: 'ラベル', unrecommendedHide: true }

export default {
  title: 'Components/Textarea/VRT',
  render: (args) => (
    <Stack>
      {[undefined, 'focus-visible'].map((id) => (
        <Stack key={id} id={id} align="flex-start">
          <FormControl label={HIDDEN_LABEL}>
            <Textarea {...args} disabled />
          </FormControl>
          <FormControl label={HIDDEN_LABEL}>
            <Textarea {...args} error />
          </FormControl>
          <FormControl label={HIDDEN_LABEL}>
            <Textarea {...args} width="20em" />
          </FormControl>
          <FormControl label={HIDDEN_LABEL}>
            <Textarea {...args} rows={3} />
          </FormControl>
          <FormControl label={HIDDEN_LABEL}>
            <Textarea {...args} maxLetters={5} />
          </FormControl>
          <FormControl label={HIDDEN_LABEL}>
            <Textarea {...args} value="テキスト" maxLetters={5} />
          </FormControl>
          <FormControl label={HIDDEN_LABEL}>
            <Textarea {...args} value="テキストエ" maxLetters={5} />
          </FormControl>
          <FormControl label={HIDDEN_LABEL}>
            <Textarea {...args} value="テキストエリア" maxLetters={5} />
          </FormControl>
        </Stack>
      ))}
    </Stack>
  ),
  parameters: {
    pseudo: {
      focusVisible: ['#focus-visible textarea'],
    },
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof Textarea>

export const VRT = {}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
