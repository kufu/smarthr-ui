import { Fieldset } from '../../FormGroup'
import { Cluster, Stack } from '../../Layout'
import { RadioButton } from '../RadioButton'

import type { Meta, StoryObj } from '@storybook/react-vite'

// HINT: 実際の使い方と同じく、ラジオボタンをFieldsetで囲んで検証する
// グループの名前を表示するとVRTの見た目が変わるため、VRTに限り、グループの名前を視覚的に隠している
// (unrecommendedHideは、通常のストーリーやプロダクトでは基本的に使わない)
const HIDDEN_LEGEND = { text: 'ラベル', unrecommendedHide: true }

export default {
  title: 'Components/RadioButton/VRT',
  render: (args) => (
    <Stack>
      {[undefined, 'hover', 'focus-visible'].map((id) => (
        <Fieldset key={id} legend={HIDDEN_LEGEND}>
          <Cluster id={id} gap={2}>
            {[false, true].map((checked) =>
              [false, true].map((disabled) => (
                <RadioButton
                  {...args}
                  key={`${id}-${checked}-${disabled}`}
                  disabled={disabled}
                  checked={checked}
                />
              )),
            )}
          </Cluster>
        </Fieldset>
      ))}
    </Stack>
  ),
  args: {
    children: 'ラジオボタン',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} as Meta<typeof RadioButton>

export const VRT: StoryObj<typeof RadioButton> = {
  parameters: {
    pseudo: {
      hover: ['#hover .smarthr-ui-RadioButton-radioButton'],
      focusVisible: ['#focus-visible .smarthr-ui-RadioButton-radioButton'],
    },
  },
}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
