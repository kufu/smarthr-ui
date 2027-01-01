import { Cluster, Stack } from '../../Layout'
import { CheckboxPanel } from '../CheckboxPanel'

import type { Meta, StoryObj } from '@storybook/react-vite'

export default {
  title: 'Components/CheckboxPanel/VRT',
  render: (args) => (
    <Stack>
      {[undefined, 'hover', 'focus-visible'].map((id) =>
        [false, true].map((checked) => (
          <Cluster key={id} id={id} gap={2}>
            {[false, true].map((disabled) => (
              <>
                <div>
                  <CheckboxPanel
                    {...args}
                    key={`${id}-${checked}-${disabled}`}
                    disabled={disabled}
                    checked={checked}
                  />
                </div>
                <div>
                  <CheckboxPanel
                    {...args}
                    key={`${id}-${checked}-${disabled}`}
                    disabled={disabled}
                    checked={checked}
                  >
                    説明テキスト
                  </CheckboxPanel>
                </div>
              </>
            ))}
          </Cluster>
        )),
      )}
    </Stack>
  ),
  args: {
    label: 'チェックボックスパネル',
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} as Meta<typeof CheckboxPanel>

export const VRT: StoryObj<typeof CheckboxPanel> = {
  parameters: {
    pseudo: {
      hover: ['#hover .smarthr-ui-Checkbox-checkbox'],
      focusVisible: ['#focus-visible .smarthr-ui-Checkbox-checkbox'],
    },
  },
}

export const VRTBorderless: StoryObj<typeof CheckboxPanel> = {
  ...VRT,
  args: {
    bordered: false,
  },
}

export const VRTForcedColors: StoryObj<typeof CheckboxPanel> = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

export const VRTBorderlessForcedColors: StoryObj<typeof CheckboxPanel> = {
  ...VRTBorderless,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
