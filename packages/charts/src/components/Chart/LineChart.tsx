'use client'

import { useId, useMemo, useRef, useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Button,
  Cluster,
  ControlledMessageDialog,
  FaChartLineIcon,
  FaTableIcon,
  FaTableListIcon,
  ModelessDialog,
  SegmentedControl,
  Text,
  VisuallyHiddenText,
} from 'smarthr-ui'

import { createLineChartOptions, registerChartComponents } from '../../config'
import { getLineChartColors } from '../../helper'
import { TableView } from '../internal/TableView/TableView'

import type { ChartViewType } from '../../helper'
import type { Chart, ChartData, ChartOptions } from 'chart.js'

// Chart.jsのコンポーネントをモジュールレベルで登録
registerChartComponents()

const VIEW_OPTIONS = [
  {
    value: 'chart',
    content: <FaChartLineIcon />,
    ariaLabel: 'グラフ',
  },
  {
    value: 'table',
    content: <FaTableIcon />,
    ariaLabel: 'テーブル',
  },
]

type Props = {
  // 色などはpropsで渡せないようにする
  // TODO:もっと簡単なデータの型を作る
  data: ChartData<'line'>
  title?: string
  options?: Partial<ChartOptions<'line'>>
  onChangeView?: (value: ChartViewType) => void
  defaultView?: ChartViewType
  /** TODO: 比較検証用の仮prop。テーブルの表示方法が決まったら削除する */
  tableDisplay?: 'toggle' | 'dialog' | 'modeless' | 'both'
}

export const LineChart: React.FC<Props> = ({
  data,
  title,
  options: externalOptions,
  onChangeView,
  defaultView = 'chart',
  tableDisplay = 'both',
}) => {
  const [view, setView] = useState<ChartViewType>(defaultView)
  const [isTableDialogOpen, setIsTableDialogOpen] = useState(false)
  const chartId = useId()
  const chartRef = useRef<Chart<'line'>>(null)
  const chartColors = useMemo(
    () => getLineChartColors(data.datasets.length),
    [data.datasets.length],
  )

  const ariaLabel = useMemo(() => {
    const datasetCount = data.datasets.length
    const pointCount = data.datasets[0].data.length
    const prefix = title ? `${title} ` : ''
    return `${prefix}線グラフ ${datasetCount}個のデータ ${pointCount}個のポイント`
  }, [title, data])

  const enhancedData: ChartData<'line'> = useMemo(
    () => ({
      ...data,
      datasets: data.datasets.map((dataset, index) => ({
        ...dataset,
        ...chartColors[index],
      })),
    }),
    [data, chartColors],
  )

  const chartOptions: ChartOptions<'line'> = useMemo(
    () =>
      createLineChartOptions({
        ...externalOptions,
        plugins: {
          ...externalOptions?.plugins,
          title: { display: false },
          keyboardNavigation: {
            ...externalOptions?.plugins?.keyboardNavigation,
            liveRegionId: chartId,
          },
        },
      }),
    [chartId, externalOptions],
  )

  const handleViewChange = (value: string) => {
    setView(value as ChartViewType)
    onChangeView?.(value as ChartViewType)
  }

  const handleOpenTableDialog = () => setIsTableDialogOpen(true)
  const handleCloseTableDialog = () => setIsTableDialogOpen(false)

  return (
    <div className="shr-flex shr-h-full shr-w-full shr-flex-col">
      <VisuallyHiddenText as="output" role="status" id={chartId}></VisuallyHiddenText>
      <div className="shr-grid shr-shrink-0 shr-grid-cols-[1fr_auto_1fr]">
        {title && (
          <Text styleType="blockTitle" className="shr-col-start-2 shr-self-center">
            {title}
          </Text>
        )}
        <Cluster inline align="center" className="shr-col-start-3 shr-justify-self-end">
          {(tableDisplay === 'toggle' || tableDisplay === 'both') && (
            <SegmentedControl
              value={view}
              size="S"
              onClickOption={handleViewChange}
              options={VIEW_OPTIONS}
            />
          )}
          {tableDisplay !== 'toggle' && (
            <Button size="S" onClick={handleOpenTableDialog}>
              {/* TODO: smarthr-ui-charts自身が翻訳プロバイダーを持ったら翻訳する */}
              {/* eslint-disable-next-line smarthr/require-i18n-text */}
              <FaTableListIcon alt="テーブルで表示" />
            </Button>
          )}
        </Cluster>
      </div>
      <div className="shr-relative shr-min-h-0 shr-flex-1">
        {view === 'chart' ? (
          <Line
            ref={chartRef}
            role="application"
            data={enhancedData}
            tabIndex={0}
            aria-label={ariaLabel}
            options={chartOptions}
          />
        ) : (
          <TableView data={enhancedData} caption={title} options={chartOptions} />
        )}
      </div>
      {tableDisplay === 'modeless' ? (
        <ModelessDialog
          isOpen={isTableDialogOpen}
          resizable
          size="L"
          onClickClose={handleCloseTableDialog}
          onPressEscape={handleCloseTableDialog}
          heading={title ?? 'テーブル'}
        >
          <TableView data={enhancedData} caption={title} options={chartOptions} />
        </ModelessDialog>
      ) : (
        <ControlledMessageDialog
          isOpen={isTableDialogOpen}
          size="L"
          onClickClose={handleCloseTableDialog}
          heading={title ?? 'テーブル'}
        >
          <TableView data={enhancedData} caption={title} options={chartOptions} />
        </ControlledMessageDialog>
      )}
    </div>
  )
}
