'use client'

import { useId, useMemo, useRef, useState } from 'react'
import { Doughnut } from 'react-chartjs-2'
import { FaChartPieIcon, FaTableIcon, SegmentedControl, Text, VisuallyHiddenText } from 'smarthr-ui'

import { createDoughnutChartOptions, registerChartComponents } from '../../config'
import {
  CUTOUT_BY_THICKNESS,
  DOUGHNUT_SEGMENT_DIVIDER_WIDTH,
  SMARTHR_DEFAULT_COLORS,
  getChartColors,
} from '../../helper'
import { doughnutSegmentDividerPlugin } from '../../plugins'
import { DoughnutCenterContent, useChartAreaTracker } from '../DoughnutCenterContent'
import { TableView } from '../internal/TableView/TableView'

import type { ChartViewType, SingleToneLevel } from '../../helper'
import type { Chart, ChartData, ChartDataset, ChartOptions, Plugin } from 'chart.js'

// Chart.jsのコンポーネントをモジュールレベルで登録
registerChartComponents()

const VIEW_OPTIONS = [
  {
    value: 'chart',
    content: <FaChartPieIcon />,
    ariaLabel: 'グラフ',
  },
  {
    value: 'table',
    content: <FaTableIcon />,
    ariaLabel: 'テーブル',
  },
]

/**
 * 濃淡の範囲。第一系列を from、最終系列を to の濃さにして、間を均等に配分する。
 * from > to にすれば第一系列を濃くでき、範囲を狭めれば濃淡差を抑えられる。
 * 範囲の段数より系列が多いと色が重複するので、そのときは柄で見分ける。
 * 系列が1つのときは from と to の濃い側を使う。系列数が変わっても強調される系列の
 * 色が変わらないようにするためで、1系列のときの色を確定させたい場合は
 * from と to を同じ値にする
 */
export type SingleToneRange = {
  from: SingleToneLevel
  to: SingleToneLevel
}

type Props = {
  // 色などはpropsで渡せないようにする
  data: ChartData<'doughnut'>
  title?: string
  thickness?: 'S' | 'M' | 'L'
  /** ドーナツの穴の中央に重ねる内容 */
  children?: React.ReactNode
  className?: string
  options?: Partial<ChartOptions<'doughnut'>>
  onChangeView?: (value: ChartViewType) => void
  defaultView?: ChartViewType
  /**
   * ドーナツグラフの柄を無効化するか
   */
  disablePatterns?: boolean
  /**
   * 指定すると、系列の色をカテゴリ配色ではなく同系色の濃淡
   * （SINGLE_CHART_COLORS）にする。値は濃淡の範囲
   */
  singleTone?: SingleToneRange
}

export const DoughnutChart: React.FC<Props> = ({
  data,
  title,
  thickness = 'M',
  children,
  className,
  options: externalOptions,
  disablePatterns,
  onChangeView,
  defaultView = 'chart',
  singleTone,
}) => {
  const [view, setView] = useState<ChartViewType>(defaultView)
  const chartId = useId()
  const chartRef = useRef<Chart<'doughnut'>>(null)
  const segmentCount = data.labels?.length ?? data.datasets[0]?.data.length ?? 0

  const hasSingleTone = Boolean(singleTone)
  const singleToneFrom = singleTone?.from
  const singleToneTo = singleTone?.to
  const chartColors = useMemo(
    () =>
      getChartColors<'doughnut'>(segmentCount, {
        disablePatterns,
        singleTone: hasSingleTone,
        toneFrom: singleToneFrom,
        toneTo: singleToneTo,
      }),
    [segmentCount, disablePatterns, hasSingleTone, singleToneFrom, singleToneTo],
  )

  const { chartArea, chartAreaPlugin } = useChartAreaTracker()

  const ariaLabel = useMemo(() => {
    const prefix = title ? `${title} ` : ''
    return `${prefix}ドーナツグラフ ${segmentCount}個の項目`
  }, [title, segmentCount])

  const enhancedData: ChartData<'doughnut'> = useMemo(
    () => ({
      ...data,
      datasets: data.datasets.map((dataset) => ({
        ...dataset,
        backgroundColor: chartColors.map(
          (c) => c.backgroundColor,
        ) as ChartDataset<'doughnut'>['backgroundColor'],
        // 隣接する色が直接触れるとコントラストを確保できず境界が判別しづらいが、
        // borderWidth で枠を付けると輪郭全周に線が乗って外周がぼやけるため、
        // 継ぎ目だけを doughnutSegmentDividerPlugin に描かせる。
        borderWidth: 0,
        hoverBorderColor: chartColors[0]?.hoverBorderColor,
        hoverBorderWidth: chartColors[0]?.hoverBorderWidth,
      })),
    }),
    [data, chartColors],
  )

  const chartOptions: ChartOptions<'doughnut'> = useMemo(
    () =>
      createDoughnutChartOptions({
        ...externalOptions,
        cutout: externalOptions?.cutout ?? CUTOUT_BY_THICKNESS[thickness],
        plugins: {
          ...externalOptions?.plugins,
          title: { display: false },
          keyboardNavigation: {
            ...externalOptions?.plugins?.keyboardNavigation,
            liveRegionId: chartId,
          },
          doughnutSegmentDivider: {
            // チャートは Base（WHITE）の上に置かれる前提。BACKGROUND は Base の背後に
            // 敷く色（#f8f7f6）なので、白背景の上では薄い線として残ってしまう。
            color: SMARTHR_DEFAULT_COLORS.WHITE,
            width: DOUGHNUT_SEGMENT_DIVIDER_WIDTH,
          },
        },
      }) as ChartOptions<'doughnut'>,
    [thickness, chartId, externalOptions],
  )

  // chartAreaPlugin は children の有無に関わらず常に渡す。react-chartjs-2 は plugins を
  // chart 生成時（mount 時）にしか読まないため、children が後から付いたときに追加しても
  // 登録されず、chartArea が null のままで中央コンテンツが出なくなる。
  const plugins = useMemo(
    () => [doughnutSegmentDividerPlugin as Plugin<'doughnut'>, chartAreaPlugin],
    [chartAreaPlugin],
  )

  const handleViewChange = (value: string) => {
    setView(value as ChartViewType)
    onChangeView?.(value as ChartViewType)
  }

  return (
    <div className={`shr-flex shr-h-full shr-w-full shr-flex-col ${className ?? ''}`}>
      <VisuallyHiddenText as="output" role="status" id={chartId}></VisuallyHiddenText>
      <div className="shr-grid shr-shrink-0 shr-grid-cols-[1fr_auto_1fr]">
        {title && (
          <Text styleType="blockTitle" className="shr-col-start-2 shr-self-center">
            {title}
          </Text>
        )}
        <SegmentedControl
          value={view}
          size="S"
          className="shr-col-start-3 shr-justify-self-end"
          onClickOption={handleViewChange}
          options={VIEW_OPTIONS}
        />
      </div>
      <div className="shr-relative shr-min-h-0 shr-flex-1">
        {view === 'chart' ? (
          <>
            <Doughnut
              ref={chartRef}
              role="application"
              data={enhancedData}
              plugins={plugins}
              tabIndex={0}
              // tooltip は canvas の中に描かれるため、position 指定された中央コンテンツより
              // 後ろに隠れてしまう。canvas 自体を前面に上げて中央コンテンツを背面に回す
              className="shr-relative shr-z-1"
              aria-label={ariaLabel}
              options={chartOptions}
            />
            <DoughnutCenterContent chartArea={chartArea}>{children}</DoughnutCenterContent>
          </>
        ) : (
          <TableView data={enhancedData} caption={title} options={chartOptions} />
        )}
      </div>
    </div>
  )
}
