import { Cluster, Stack } from '../../Layout'
import { RadioButtonPanel } from '../RadioButtonPanel'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/RadioButtonPanel/VRT',
  render: (args) => (
    <Stack>
      {[undefined, 'hover', 'focus-visible'].map((id) =>
        [false, true].map((checked) => (
          <Cluster key={id} id={id} gap={2}>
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
        )),
      )}
    </Stack>
  ),
  args: {
    label: 'ラジオボタンパネル',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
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

export const VRTBorderless: StoryObj<typeof RadioButtonPanel> = {
  ...VRT,
  args: {
    bordered: false,
  },
}

export const VRTForcedColors: StoryObj<typeof RadioButtonPanel> = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

export const VRTBorderlessForcedColors: StoryObj<typeof RadioButtonPanel> = {
  ...VRTBorderless,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
