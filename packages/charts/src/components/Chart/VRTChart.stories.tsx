import { Stack } from 'smarthr-ui'

import { multiSmall, radarMultiSmall, radarSingleSmall, singleSmall } from '../__stories__/testData'

import { Chart } from './Chart'

import type { ComponentPropsWithoutRef } from 'react'

export default {
  title: 'Charts/Chart/VRT',
  render: (args: ComponentPropsWithoutRef<typeof Stack>) => (
    <Stack {...args}>
      {/* Bar型 パターン1: 単一データセット、タイトルあり、標準サイズ */}
      <Chart
        type="bar"
        data={singleSmall}
        title="Bar型 - 単一データセット"
        className="shr-h-[500px]"
      />

      {/* Bar型 パターン2: 複数データセット(3個)、タイトルあり、標準サイズ */}
      <Chart
        type="bar"
        data={multiSmall}
        title="Bar型 - 複数データセット"
        className="shr-h-[500px]"
      />

      {/* Line型 パターン3: 単一データセット、タイトルあり、標準サイズ */}
      <Chart
        type="line"
        data={singleSmall}
        title="Line型 - 単一データセット"
        className="shr-h-[500px]"
      />

      {/* Line型 パターン4: 複数データセット(3個)、タイトルあり、標準サイズ */}
      <Chart
        type="line"
        data={multiSmall}
        title="Line型 - 複数データセット"
        className="shr-h-[500px]"
      />

      {/* Radar型 パターン5: 単一データセット、タイトルあり、標準サイズ */}
      <Chart
        type="radar"
        data={radarSingleSmall}
        title="Radar型 - 単一データセット"
        className="shr-h-[500px]"
      />

      {/* Radar型 パターン6: 複数データセット(3個)、タイトルあり、標準サイズ */}
      <Chart
        type="radar"
        data={radarMultiSmall}
        title="Radar型 - 複数データセット"
        className="shr-h-[500px]"
      />
    </Stack>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
  },
  tags: ['!autodocs'],
}

export const VRT = {}

export const VRTForcedColors = {
  ...VRT,
  parameters: {
    chromatic: { forcedColors: 'active' },
  },
}
