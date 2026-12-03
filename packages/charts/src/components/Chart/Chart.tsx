'use client'

import { type ComponentPropsWithoutRef, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { registerChartComponents } from '../../config'

import { BarChart } from './BarChart'
import { LineChart } from './LineChart'
import { RadarChart } from './RadarChart'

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

const classNameGenerator = tv({
  base: 'shr-h-[500px]',
})

export const Chart: React.FC<Props> = ({ className, ...rest }) => {
  const classNames = useMemo(() => classNameGenerator({ className }), [className])

  return (
    <div className={classNames}>
      <InnerChart {...rest} />
    </div>
  )
}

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
