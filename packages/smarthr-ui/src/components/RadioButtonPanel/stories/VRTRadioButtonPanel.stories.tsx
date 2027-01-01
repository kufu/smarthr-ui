import { Fieldset } from '../../FormGroup'
import { Cluster, Stack } from '../../Layout'
import { RadioButtonPanel } from '../RadioButtonPanel'

import type { Meta, StoryObj } from '@storybook/react-vite'

// HINT: 実際の使い方と同じく、ラジオボタンをFieldsetで囲んで検証する
// グループの名前を表示するとVRTの見た目が変わるため、VRTに限り、グループの名前を視覚的に隠している
// (unrecommendedHideは、通常のストーリーやプロダクトでは基本的に使わない)
const HIDDEN_LEGEND = { text: 'ラベル', unrecommendedHide: true }

export default {
  title: 'Components/RadioButtonPanel/VRT',
  render: (args) => (
    <Stack>
      {[undefined, 'hover', 'focus-visible'].map((id) =>
        [false, true].map((checked) => (
          <Fieldset key={id} legend={HIDDEN_LEGEND}>
            <Cluster id={id} gap={2}>
              {[false, true].map((disabled) => (
                <>
                  <div>
                    <RadioButtonPanel
                      {...args}
                      key={`${id}-${checked}-${disabled}`}
                      disabled={disabled}
                      checked={checked}
                    />
                  </div>
                  <div>
                    <RadioButtonPanel
                      {...args}
                      key={`${id}-${checked}-${disabled}`}
                      disabled={disabled}
                      checked={checked}
                    >
                      説明テキスト
                    </RadioButtonPanel>
                  </div>
                </>
              ))}
            </Cluster>
          </Fieldset>
        )),
      )}
    </Stack>
  ),
  args: {
    label: 'ラジオボタンパネル',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
    // 無効な状態(disabled)の表示を含む。無効な入力要素の説明文は、コントラスト比の基準の対象外
    // (ラベルはaxeが対象から外すが、説明文は外さないため、ルールごと外している)
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
  tags: ['!autodocs'],
} as Meta<typeof RadioButtonPanel>

export const VRT: StoryObj<typeof RadioButtonPanel> = {
  parameters: {
    pseudo: {
      hover: ['#hover .smarthr-ui-RadioButton-radioButton'],
      focusVisible: ['#focus-visible .smarthr-ui-RadioButton-radioButton'],
    },
  },
}

export const VRTForcedColors: StoryObj<typeof RadioButtonPanel> = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
