'use client'

import { useMemo, useRef } from 'react'
import { Doughnut } from 'react-chartjs-2'
import { VisuallyHiddenText } from 'smarthr-ui'

import { createDoughnutChartOptions, registerChartComponents } from '../../config'
import {
  CUTOUT_BY_THICKNESS,
  SMARTHR_DEFAULT_COLORS,
  decorateProgressDoughnutChartWithColors,
} from '../../helper'
import { roundedProgressPlugin } from '../../plugins'
import { DoughnutCenterContent, useChartAreaTracker } from '../DoughnutCenterContent'

import type { Chart, ChartData, ChartOptions, Plugin, TooltipItem } from 'chart.js'

// Chart.jsのコンポーネントをモジュールレベルで登録
registerChartComponents()

const fillWithFullTrackIfEmpty = (chartData: ChartData<'doughnut'>) => {
  const empty = chartData.datasets[0].data.reduce((acc, prev) => acc + prev, 0) <= 0
  if (empty) {
    chartData.datasets[0].data = [0, 1]
  }
  return chartData
}

type Props = {
  /**
   * 進捗と残りの2セグメント。ラベルと値。
   * data[0] = 進捗、data[1] = 残り（トラック）。
   */
  data: {
    labels: [string, string]
    datasets: [{ data: [number, number] }]
  }
  /**
   * 中央（穴の中）に重ねる内容。
   * 何の進捗かという文脈は見出しなど利用者側で与える（chart.js の title は
   * canvas 上部に文字を描いてドーナツを縮めてしまうため受け取らない）。
   */
  children?: React.ReactNode
  /** ドーナツの太さ。既定 'S' */
  thickness?: 'S' | 'M' | 'L'
  /**
   * 進捗の帯の端を丸くするか。既定 false。
   * 丸端は進捗が極小のときに帯の長さより大きな塊として描かれ、実際の値より
   * 多く見えてしまうため、既定は角端にしている。
   */
  rounded?: boolean
  /** 進捗色の濃淡。既定は基準色 tone=1 */
  tone?: 1 | 2 | 3 | 4 | 5
  className?: string
  options?: Partial<ChartOptions<'doughnut'>>
}

export const ProgressDoughnutChart: React.FC<Props> = ({
  data,
  children,
  thickness = 'S',
  tone = 1,
  rounded = false,
  className,
  options: externalOptions,
}) => {
  const chartRef = useRef<Chart<'doughnut'>>(null)
  const { chartArea, chartAreaPlugin } = useChartAreaTracker()

  const { isEmpty, progress } = useMemo(() => {
    const [progressValue, remainingValue] = data.datasets[0].data
    const total = progressValue + remainingValue
    const empty = total <= 0

    return {
      isEmpty: empty,
      // 支援技術には円弧ではなく <progress> として見せるため、その属性を data から算出する。
      progress: {
        // 進捗セグメントのラベルが「何の進捗か」を表す（例: インストール済）
        label: data.labels[0],
        max: empty ? 1 : total,
        value: progressValue,
      },
    }
  }, [data])

  const chartData: ChartData<'doughnut'> = useMemo(
    () =>
      decorateProgressDoughnutChartWithColors({ rounded, tone })(fillWithFullTrackIfEmpty(data)),
    [data, rounded, tone],
  )

  const chartOptions: ChartOptions<'doughnut'> = useMemo(
    () =>
      createDoughnutChartOptions({
        ...externalOptions,
        cutout: externalOptions?.cutout ?? CUTOUT_BY_THICKNESS[thickness],
        plugins: {
          ...externalOptions?.plugins,
          title: { display: false },
          legend: { display: false },
          tooltip: {
            enabled: !isEmpty,
            labelColor: (_ctx: TooltipItem<'doughnut'>) => ({
              borderColor: '#000',
              backgroundColor: '#000',
            }),
          },
          roundedProgress: rounded
            ? {
                segmentIndex: 0,
                color: '#000', // colors.progress,
                hoverColor: '#000', // colors.progressHover,
                hoverBorderColor: SMARTHR_DEFAULT_COLORS.OUTLINE,
                hoverBorderWidth: 4,
              }
            : false,
        },
      }) as ChartOptions<'doughnut'>,
    [thickness, rounded, isEmpty, externalOptions],
  )

  // chartAreaPlugin は children の有無に関わらず常に渡す。react-chartjs-2 は plugins を
  // chart 生成時（mount 時）にしか読まないため、children が後から付いたときに追加しても
  // 登録されず、chartArea が null のままで中央コンテンツが出なくなる。
  const plugins = useMemo(
    () => [roundedProgressPlugin as Plugin<'doughnut'>, chartAreaPlugin],
    [chartAreaPlugin],
  )

  return (
    <div className={`shr-relative shr-h-full shr-w-full ${className ?? ''}`}>
      {/*
        このコンポーネントは「グラフ」ではなく「丸くなった <progress>」として扱う。
        そのため円弧の canvas は支援技術から隠し、代わりに視覚的に隠した <progress>
        を見せる（キーボードで円弧を辿る必要がなくなるため tabIndex や
        keyboardNavigation も持たない）。
      */}
      <Doughnut
        ref={chartRef}
        data={chartData}
        plugins={plugins}
        // tooltip は canvas の中に描かれるため、position 指定された中央コンテンツより
        // 後ろに隠れてしまう。canvas 自体を前面に上げて中央コンテンツを背面に回す
        className="shr-relative shr-z-1"
        aria-hidden="true"
        options={chartOptions}
      />
      {/*
        名前は <label> で囲まず aria-label で与える。<label> のテキストは
        「読み上げ順に現れるテキストノード」と「progress のアクセシブルネーム」を
        兼ねてしまい、VoiceOver では停止点が2つに分かれて同じ語を2回聞くことになる。
        割合（65% など）は支援技術が max / value から算出するので持たせない。
      */}
      <VisuallyHiddenText
        as="progress"
        value={progress.value}
        max={progress.max}
        aria-label={progress.label}
      />
      {/*
        中央の内容は進捗を視覚的に言い換えたものなので、<progress> と二重に
        読み上げられないよう支援技術からは隠す。
      */}
      <DoughnutCenterContent chartArea={chartArea} ariaHidden>
        {children}
      </DoughnutCenterContent>
    </div>
  )
}
