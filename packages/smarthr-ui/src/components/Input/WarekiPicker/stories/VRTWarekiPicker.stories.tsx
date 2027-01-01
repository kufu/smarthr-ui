import dayjs from 'dayjs'
import { userEvent, within } from 'storybook/test'

import { FormControl } from '../../../FormGroup'
import { Cluster } from '../../../Layout'
import { WarekiPicker } from '../client'

import type { Meta, StoryObj } from '@storybook/react-vite'

// HINT: 実際の使い方と同じく、入力要素をFormControlで囲んで検証する
// ラベルを表示するとVRTの見た目が変わるため、VRTに限り、ラベルを視覚的に隠している
// (unrecommendedHideは、通常のストーリーやプロダクトでは基本的に使わない)
const HIDDEN_LABEL = { text: 'ラベル', unrecommendedHide: true }

export default {
  title: 'Components/WarekiPicker/VRT',
  component: WarekiPicker,
  render: (args) => {
    const value = '2024/11/06'
    const width = '100%'
    const formatDate = (date: Date | null) => dayjs(date).format('YYYY年MM月DD')

    const matrices = [
      { error: false, disabled: false },
      { error: false, disabled: true },
      { error: true, disabled: false },
      { error: true, disabled: true },
    ]

    return (
      <Cluster>
        {matrices.map((m) => (
          <>
            <FormControl label={HIDDEN_LABEL}>
              <WarekiPicker
                {...args}
                name="warekipicker_default"
                disabled={m.disabled}
                error={m.error}
              />
            </FormControl>
            <FormControl label={HIDDEN_LABEL}>
              <WarekiPicker
                name="warekipicker_value"
                disabled={m.disabled}
                value={value}
                error={m.error}
              />
            </FormControl>
            {/* HINT: width="100%" の基準が変わらないよう、FormControlも幅いっぱいにする */}
            <FormControl className="shr-w-full" label={HIDDEN_LABEL}>
              <WarekiPicker
                name="warekipicker_width"
                disabled={m.disabled}
                error={m.error}
                width={width}
              />
            </FormControl>
            <FormControl label={HIDDEN_LABEL}>
              <WarekiPicker
                name="warekipicker_formatdate"
                disabled={m.disabled}
                value={value}
                error={m.error}
                formatDate={formatDate}
              />
            </FormControl>
            <FormControl label={HIDDEN_LABEL}>
              <WarekiPicker
                name="warekipicker_narrow"
                disabled={m.disabled}
                value={value}
                error={m.error}
                formatDate={formatDate}
                width="240px"
              />
            </FormControl>
          </>
        ))}
      </Cluster>
    )
  },
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
} satisfies Meta<typeof WarekiPicker>

export const VRT = {}

export const VRTForcedColors: StoryObj = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

export const VRTExpanded: StoryObj = {
  render: (args) => (
    <FormControl label={HIDDEN_LABEL}>
      <WarekiPicker {...args} className="shr-h-[500px] shr-min-w-[500px]" />
    </FormControl>
  ),
  args: {
    value: '2024/11/06',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('combobox'))
    const calendarHeader = await within(canvasElement.ownerDocument.body).findByText('2024年11月')
    await userEvent.click(calendarHeader)
  },
}

export const VRTExpandedForcedColor: StoryObj = {
  ...VRTExpanded,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

export const VRTExpandedFromTo: StoryObj = {
  ...VRTExpanded,
  args: {
    value: '2024/11/06',
    from: dayjs('2024/11/03').toDate(),
    to: dayjs('2024/11/09').toDate(),
  },
}

export const VRTExpandedFromToForcedColor: StoryObj = {
  ...VRTExpandedFromTo,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}

export const VRTExpandedBottom: StoryObj = {
  ...VRTExpanded,
  render: (args) => (
    <div className="shr-relative shr-h-[100vh] shr-w-full">
      <FormControl label={HIDDEN_LABEL}>
        <WarekiPicker {...args} className="shr-absolute shr-bottom-0" />
      </FormControl>
    </div>
  ),
}
