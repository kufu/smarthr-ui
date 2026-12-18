import { draw } from '@smarthr/patternomaly'
import { opacify } from 'polished'

import {
  type SingleToneLevel,
  createSingleToneColorGenerator,
  getColor,
  getRadarColor,
} from './colors'
import {
  BORDER_DASHES,
  OTHER_CHART_COLOR,
  PATTERN_SIZE,
  POINT_STYLES,
  SHAPE_TYPES,
  SINGLE_CHART_COLORS,
  SMARTHR_DEFAULT_COLORS,
} from './constants'

import type { ChartData } from 'chart.js'

type DecorateBarChartWithColorsOptions = {
  disablePatterns?: boolean
  singleTone?: boolean
  toneFrom?: SingleToneLevel
  toneTo?: SingleToneLevel
  stacked?: boolean
}

export const decorateBarChartWithColors =
  (options: DecorateBarChartWithColorsOptions = {}) =>
  (chartData: ChartData<'bar'>): ChartData<'bar'> => {
    const {
      disablePatterns = false,
      singleTone = false,
      toneFrom = 0,
      toneTo = 5,
      stacked = false,
    } = options

    const singleToneColorGenerator = createSingleToneColorGenerator(
      chartData.datasets.length,
      toneFrom,
      toneTo,
    )

    for (let i = 0; i < chartData.datasets.length; i++) {
      const color = singleTone ? singleToneColorGenerator(i) : getColor(i)

      if (!disablePatterns && i > 0) {
        chartData.datasets[i].backgroundColor = draw(
          SHAPE_TYPES[i % SHAPE_TYPES.length],
          color,
          undefined,
          PATTERN_SIZE,
        )
      } else {
        chartData.datasets[i].backgroundColor = color
      }

      if (stacked && i > 0) {
        chartData.datasets[i].borderSkipped = false
      }

      chartData.datasets[i].borderColor = color
      chartData.datasets[i].hoverBorderColor = SMARTHR_DEFAULT_COLORS.OUTLINE
      chartData.datasets[i].hoverBorderWidth = 4
    }

    return chartData
  }

export const decorateLineChartWithColors = (chartData: ChartData<'line'>): ChartData<'line'> => {
  for (let i = 0; i < chartData.datasets.length; i++) {
    const color = getColor(i)
    chartData.datasets[i].backgroundColor = color
    chartData.datasets[i].borderColor = color
    chartData.datasets[i].borderDash = BORDER_DASHES[i % BORDER_DASHES.length]
    chartData.datasets[i].hoverBorderColor = SMARTHR_DEFAULT_COLORS.OUTLINE
    chartData.datasets[i].hoverBorderWidth = 4
    chartData.datasets[i].pointStyle = POINT_STYLES[i % POINT_STYLES.length]
    chartData.datasets[i].pointRadius = 8
  }

  return chartData
}

export const decorateRadarChartWithColors = (chartData: ChartData<'radar'>): ChartData<'radar'> => {
  for (let i = 0; i < chartData.datasets.length; i++) {
    const color = getRadarColor(i)
    chartData.datasets[i].backgroundColor = opacify(0.2, color)
    chartData.datasets[i].borderColor = color
    chartData.datasets[i].borderDash = [...BORDER_DASHES[i % BORDER_DASHES.length]]
    chartData.datasets[i].hoverBorderColor = SMARTHR_DEFAULT_COLORS.OUTLINE
    chartData.datasets[i].hoverBorderWidth = 4
    chartData.datasets[i].pointStyle = POINT_STYLES[i % POINT_STYLES.length]
    chartData.datasets[i].pointRadius = 8
    chartData.datasets[i].fill = true
  }

  return chartData
}

type DecorateDoughnutChartWithColorsOptions = {
  disablePatterns?: boolean
}

export const decorateDoughnutChartWithColors =
  (options: DecorateDoughnutChartWithColorsOptions = {}) =>
  (chartData: ChartData<'doughnut'>): ChartData<'doughnut'> => {
    const { disablePatterns = false } = options

    for (let i = 0; i < chartData.datasets.length; i++) {
      chartData.datasets[i].backgroundColor = []

      for (let j = 0; j < chartData.datasets[i].data.length; j++) {
        const color = getColor(j)

        if (!disablePatterns && i > 0) {
          chartData.datasets[i].backgroundColor[j] = draw(
            SHAPE_TYPES[i % SHAPE_TYPES.length],
            color,
            undefined,
            PATTERN_SIZE,
          )
        } else {
          chartData.datasets[i].backgroundColor[j] = color
        }
      }

      // 隣接する色が直接触れるとコントラストを確保できず境界が判別しづらいが、
      // borderWidth で枠を付けると輪郭全周に線が乗って外周がぼやけるため、
      // 継ぎ目だけを doughnutSegmentDividerPlugin に描かせる。
      chartData.datasets[i].borderWidth = 0
      chartData.datasets[i].hoverBorderColor = SMARTHR_DEFAULT_COLORS.OUTLINE
      chartData.datasets[i].hoverBorderWidth = 4
    }

    return chartData
  }

type DecorateProgressDoughnutChartWithColorsOptions = {
  tone: number
  rounded: boolean
}

export const decorateProgressDoughnutChartWithColors =
  (options: DecorateProgressDoughnutChartWithColorsOptions) =>
  (chartData: ChartData<'doughnut'>): ChartData<'doughnut'> => {
    const { tone, rounded } = options

    const lastIndex = SINGLE_CHART_COLORS.length - 1
    // SINGLE_CHART_COLORS[0] は最も淡く、disabled に見えてコントラスト比も確保できない
    // ため tone として選ばせない（型でも 1 以上に絞っている）。
    const index = Math.min(lastIndex, Math.max(1, Math.trunc(tone)))
    // hover 時は 1 段濃い色を使う（最濃色のときはそのまま）。定義済みトークン内で
    // 完結させ、コントラストを保つ。
    const hoverIndex = Math.min(lastIndex, index + 1)

    const progressColor = SINGLE_CHART_COLORS[index]
    const progressHoverColor = SINGLE_CHART_COLORS[hoverIndex]
    const trackColor = OTHER_CHART_COLOR

    for (let i = 0; i < chartData.datasets.length; i++) {
      chartData.datasets[i].backgroundColor = []

      if (rounded) {
        chartData.datasets[i].backgroundColor = ['transparent', trackColor]
        chartData.datasets[i].hoverBackgroundColor = ['transparent', trackColor]
        chartData.datasets[i].hoverBorderColor = ['transparent', SMARTHR_DEFAULT_COLORS.OUTLINE]
      } else {
        chartData.datasets[i].backgroundColor = [progressColor, trackColor]
        chartData.datasets[i].hoverBackgroundColor = [progressHoverColor, trackColor]
        chartData.datasets[i].hoverBorderColor = [
          SMARTHR_DEFAULT_COLORS.OUTLINE,
          SMARTHR_DEFAULT_COLORS.OUTLINE,
        ]
      }

      const empty = chartData.datasets[0].data.reduce((acc, prev) => acc + prev, 0) <= 0

      // 合計 0 のときはトラックしか描かれておらず選べるものがない。tooltip も出さないため、
      // hover の枠だけ出て操作できるように見えるのを避ける。
      chartData.datasets[i].hoverBorderWidth = empty ? 0 : 4
      chartData.datasets[i].borderWidth = 0

      // 枠を arc の内側に描く。既定（center）だと外周の外側にはみ出し、canvas 端
      // ぎりぎりのリングでは hover 枠が見切れるため、inner で内側に寄せて防ぐ。
      chartData.datasets[i].borderAlign = 'inner'
    }

    return chartData
  }
