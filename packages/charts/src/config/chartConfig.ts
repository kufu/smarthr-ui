'use client'

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
} from 'chart.js'
import annotationPlugin from 'chartjs-plugin-annotation'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import deepmerge from 'deepmerge'

import {
  BORDER_DASHES,
  CHART_COLORS,
  FONT_FAMILY,
  RADAR_CHART_COLORS,
  SMARTHR_DEFAULT_COLORS,
} from '../helper'
import { keyboardNavigationPlugin } from '../plugins'

import type { ChartOptions, ChartType, LegendOptions } from 'chart.js'

/**
 * Chart.jsの必要な要素を登録
 */
export const registerChartComponents = () => {
  ChartJS.register(
    CategoryScale,
    LinearScale,
    RadialLinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
    ChartDataLabels,
    annotationPlugin,
    keyboardNavigationPlugin,
  )
}

/** Lineチャートのレジェンドはポインターではなく線にしたいが、lineDash を簡単に指定できないため generateLabels を使っている */
/** TODO: 折れ線グラフはレジェンドを線+ポイントにしたい */
const generateLegendOptions = <TType extends ChartType>(
  chartType: TType,
): Partial<LegendOptions<TType>['labels']> => {
  if (chartType === 'line' || chartType === 'radar') {
    const colors = chartType === 'radar' ? RADAR_CHART_COLORS : CHART_COLORS
    return {
      font: { family: FONT_FAMILY },
      usePointStyle: true,
      pointStyleWidth: 48,
      generateLabels: (chart) =>
        chart.data.datasets.map((dataset, index) => ({
          // HINT: 系列名(label)を指定していないデータセットでは undefined になる。
          // Chart.js の既定の generateLabels も同じ値をそのまま渡しているため、値は変えずに、型の指定だけを合わせている
          text: dataset.label as string,
          fontColor: SMARTHR_DEFAULT_COLORS.TEXT_BLACK,
          strokeStyle: colors[index % colors.length],
          lineDash: BORDER_DASHES[index % BORDER_DASHES.length],
          lineWidth: 4,
          pointStyle: 'line',
          datasetIndex: index,
          hidden: !chart.isDatasetVisible(index),
        })),
    }
  }
  return {
    font: { family: FONT_FAMILY },
    pointStyle: 'rect',
    pointStyleWidth: 48,
  }
}

type CreateBaseChartOptionsReturn<T extends ChartType> = T extends 'line'
  ? Partial<ChartOptions<'line'>>
  : T extends 'radar'
    ? Partial<ChartOptions<'radar'>>
    : Partial<ChartOptions<'bar'>>

// FIXME:borderWidth, cornerRadiusはnumberなため、定義された値を使うことができない
const createBaseChartOptions = <T extends ChartType>({
  chartType,
  options = {},
}: {
  chartType: T
  // HINT: T が型引数のままだと ChartOptions<T> は解決されず、plugins を参照できない。
  // この関数が参照する範囲(plugins と plugins.tooltip)だけを交差型で示している。どのチャートの種類のオプションも、この形を満たす
  options?: Partial<ChartOptions<T>> & { plugins?: { tooltip?: object } }
}): CreateBaseChartOptionsReturn<T> => {
  // 内部で保護する設定を定義
  const internalTooltipConfig = {
    backgroundColor: SMARTHR_DEFAULT_COLORS.BACKGROUND,
    titleColor: SMARTHR_DEFAULT_COLORS.TEXT_BLACK,
    bodyColor: SMARTHR_DEFAULT_COLORS.TEXT_BLACK,
    borderColor: SMARTHR_DEFAULT_COLORS.BORDER,
    borderWidth: 1,
    cornerRadius: 4,
  }

  const internalLegendLabels = generateLegendOptions(chartType)

  // 外部オプションからinternalTooltipConfigの指定を保護したオプションを作成
  const safeExternalOptions = {
    ...options,
    plugins: {
      ...options.plugins,
      tooltip: {
        ...options.plugins?.tooltip,
        ...internalTooltipConfig,
      },
    },
  }

  const baseDefaults = {
    animation: false,
    responsive: true,
    maintainAspectRatio: false,
    events: ['mousemove', 'mouseout', 'click', 'touchstart', 'touchmove', 'keydown', 'keyup'],
    plugins: {
      ...options.plugins,
      legend: {
        position: 'bottom' as const,
        labels: internalLegendLabels,
      },
      tooltip: internalTooltipConfig,
      datalabels: {
        display: false,
      },
    },
  }

  // 外部オプションとベースデフォルトをマージ
  return deepmerge(baseDefaults, safeExternalOptions) as unknown as CreateBaseChartOptionsReturn<T>
}

export const createBarChartOptions = (
  options: Partial<ChartOptions<'bar'>> = {},
): Partial<ChartOptions<'bar'>> => {
  const baseOptions = createBaseChartOptions({
    chartType: 'bar',
    options,
  })

  const scalesDefaults = {
    scales: {
      x: {
        grid: {
          color: SMARTHR_DEFAULT_COLORS.BORDER,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: SMARTHR_DEFAULT_COLORS.BORDER,
        },
      },
    },
  }

  // scalesDefaultsをベースに、baseOptionsをマージ(外部設定を優先)
  return deepmerge(scalesDefaults, baseOptions) as Partial<ChartOptions<'bar'>>
}

export const createLineChartOptions = (
  options: Partial<ChartOptions<'line'>> = {},
): Partial<ChartOptions<'line'>> => {
  const baseOptions = createBaseChartOptions({
    chartType: 'line',
    options,
  })

  const scalesDefaults = {
    scales: {
      x: {
        grid: {
          color: SMARTHR_DEFAULT_COLORS.BORDER,
        },
      },
      y: {
        grid: {
          color: SMARTHR_DEFAULT_COLORS.BORDER,
        },
      },
    },
  }

  // scalesDefaultsをベースに、baseOptionsをマージ(外部設定を優先)
  return deepmerge(scalesDefaults, baseOptions) as Partial<ChartOptions<'line'>>
}

export const createRadarChartOptions = (
  options: Partial<ChartOptions<'radar'>> = {},
): Partial<ChartOptions<'radar'>> => {
  const baseOptions = createBaseChartOptions({
    chartType: 'radar',
    options,
  })

  const scalesDefaults = {
    scales: {
      r: {
        beginAtZero: true,
        grid: {
          color: SMARTHR_DEFAULT_COLORS.BORDER,
        },
        angleLines: {
          color: SMARTHR_DEFAULT_COLORS.BORDER,
        },
        pointLabels: {
          font: { family: FONT_FAMILY },
        },
      },
    },
  }

  // scalesDefaultsをベースに、baseOptionsをマージ(外部設定を優先)
  return deepmerge(scalesDefaults, baseOptions) as Partial<ChartOptions<'radar'>>
}

export const createDoughnutChartOptions = (
  options: Partial<ChartOptions<'doughnut'>> = {},
): Partial<ChartOptions<'doughnut'>> => {
  const baseOptions = createBaseChartOptions({
    chartType: 'doughnut',
    options,
  })

  return baseOptions as unknown as Partial<ChartOptions<'doughnut'>>
}
