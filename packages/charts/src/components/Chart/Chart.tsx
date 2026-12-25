'use client'

import { registerChartComponents } from '../../config'

import { BarChart } from './BarChart'
import { LineChart } from './LineChart'
import { RadarChart } from './RadarChart'

import type { ComponentPropsWithoutRef } from 'react'

registerChartComponents()

type ChartType = 'bar' | 'line' | 'radar'

type BaseProps<T extends ChartType> = {
  type: T
  className?: string
}

type BarProps = BaseProps<'bar'> & ComponentPropsWithoutRef<typeof BarChart>
type LineProps = BaseProps<'line'> & ComponentPropsWithoutRef<typeof LineChart>
type RadarProps = BaseProps<'radar'> & ComponentPropsWithoutRef<typeof RadarChart>

type Props = BarProps | LineProps | RadarProps

export const Chart: React.FC<Props> = ({ className, ...rest }) => (
  <div className={className}>
    <InnerChart {...rest} />
  </div>
)

const InnerChart: React.FC<Props> = (props) => {
  switch (props.type) {
    case 'bar': {
      const { type: _, ...rest } = props
      return <BarChart {...rest} />
    }
    case 'line': {
      const { type: _, ...rest } = props
      return <LineChart {...rest} />
    }
    case 'radar': {
      const { type: _, ...rest } = props
      return <RadarChart {...rest} />
    }
    default:
      return null
  }
}
