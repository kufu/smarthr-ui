import { act, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { IntlProvider } from 'smarthr-ui'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { keyboardNavigationPlugin } from '../../plugins'
import { DoughnutChart } from '../DoughnutChart'

import { BarChart } from './BarChart'
import { LineChart } from './LineChart'
import { RadarChart } from './RadarChart'

import type { Chart, ChartData, ChartOptions } from 'chart.js'
import type { ReactNode } from 'react'

// jsdomにCanvasがないため、柄の生成をモックする
vi.mock('@smarthr/patternomaly', () => ({
  draw: vi.fn(() => ({ type: 'pattern' }) as unknown as CanvasPattern),
}))

// jsdomにCanvasがないため、グラフ描画をモックする。
// react-chartjs-2と同じく、マウント後のeffectでグラフを初期化(pluginのafterInitを実行)し、
// アンマウント時に破棄する
vi.mock('react-chartjs-2', () => {
  const FakeChart = ({
    data,
    options,
    ref: _ref,
    plugins: _plugins,
    ...rest
  }: {
    data: ChartData
    options: ChartOptions
    ref?: unknown
    plugins?: unknown
  }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
      let active: Array<{ datasetIndex: number; index: number }> = []
      const chart = {
        canvas: canvasRef.current,
        data,
        getActiveElements: () => active,
        setActiveElements: (elements: typeof active) => {
          active = elements
        },
        tooltip: { setActiveElements: () => {} },
        update: () => {},
      } as unknown as Chart

      keyboardNavigationPlugin.afterInit(chart, {}, options.plugins?.keyboardNavigation ?? {})

      return () => keyboardNavigationPlugin.beforeDestroy(chart)
      // HINT: react-chartjs-2と同じく、初期化はマウント時の1回だけ行う
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return <canvas {...rest} ref={canvasRef} />
  }

  return { Bar: FakeChart, Line: FakeChart, Radar: FakeChart, Doughnut: FakeChart }
})

const data = {
  labels: ['項目A', '項目B'],
  datasets: [{ label: '系列1', data: [1, 2] }],
}

const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))

describe('グラフのキーボード操作時の読み上げ', () => {
  let container: HTMLElement
  let root: ReturnType<typeof createRoot>

  const render = (chart: ReactNode) => {
    act(() => root.render(<IntlProvider locale="ja">{chart}</IntlProvider>))
  }
  const getStatus = () => container.querySelector<HTMLElement>('[role="status"]')!
  const press = (key: string) => {
    const canvas = container.querySelector('canvas')!

    canvas.focus()
    canvas.dispatchEvent(new KeyboardEvent('keydown', { key }))
  }
  const clickButton = (label: string) =>
    act(() => container.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!.click())

  beforeEach(() => {
    vi.useFakeTimers()
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    container = document.body.appendChild(document.createElement('div'))
    root = createRoot(container)
  })

  afterEach(() => {
    act(() => root.unmount())
    container.remove()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it.each([
    ['BarChart', <BarChart key="bar" data={data} disablePatterns />],
    ['LineChart', <LineChart key="line" data={data} />],
    ['RadarChart', <RadarChart key="radar" data={data} />],
    ['DoughnutChart', <DoughnutChart key="doughnut" data={data} disablePatterns />],
  ])('%s: 矢印キーで移動した位置を遅らせてrole="status"の要素に写す', async (_, chart) => {
    render(chart)

    const status = getStatus()

    expect(container.querySelectorAll('[role="status"]')).toHaveLength(1)
    expect(status.textContent).toBe('')
    // pluginが書き込む先(idの付いた要素)は支援技術から隠し、role="status"の要素と同じ親の下にある
    expect(status.previousElementSibling?.id).not.toBe('')
    expect(status.previousElementSibling?.getAttribute('aria-hidden')).toBe('true')
    // グラフの初期化時に、書き込む先の要素が見つかっている
    expect(console.warn).not.toHaveBeenCalled()

    press('ArrowRight')
    await advance(99)
    expect(status.textContent).toBe('')
    await advance(1)
    expect(status.textContent).toBe('系列1 項目A 1')

    press('ArrowRight')
    await advance(100)
    expect(status.textContent).toBe('系列1 項目B 2')

    press('Escape')
    await advance(100)
    expect(status.textContent).toBe('')
    expect(console.warn).not.toHaveBeenCalled()
  })

  it('矢印キーを続けて押した場合は、止まった位置だけを写す', async () => {
    render(<BarChart data={data} disablePatterns />)

    const status = getStatus()
    const observed = vi.fn()
    const observer = new MutationObserver(observed)
    observer.observe(status, { childList: true, subtree: true, characterData: true })

    press('ArrowRight')
    await advance(50)
    press('ArrowRight')
    await advance(100)

    expect(status.textContent).toBe('系列1 項目B 2')
    expect(observed).toHaveBeenCalledTimes(1)
    observer.disconnect()
  })

  it('表に切り替えてからグラフに戻しても、作り直されたグラフの操作を写す', async () => {
    render(<BarChart data={data} disablePatterns />)

    clickButton('テーブル')
    expect(container.querySelector('canvas')).toBeNull()
    clickButton('グラフ')

    press('ArrowRight')
    await advance(100)
    expect(getStatus().textContent).toBe('系列1 項目A 1')
    expect(console.warn).not.toHaveBeenCalled()
  })

  it('位置を読み上げたあとで表に切り替えると内容を空にし、グラフに戻して同じ位置を選ぶと再び写す', async () => {
    render(<BarChart data={data} disablePatterns />)

    press('ArrowRight')
    await advance(100)
    expect(getStatus().textContent).toBe('系列1 項目A 1')

    clickButton('テーブル')
    await advance(100)
    expect(getStatus().textContent).toBe('')

    clickButton('グラフ')
    press('ArrowRight')
    await advance(100)
    expect(getStatus().textContent).toBe('系列1 項目A 1')
    expect(console.warn).not.toHaveBeenCalled()
  })

  it('位置を写す前に表に切り替えた場合は、切り替えたあとに古い位置を写さない', async () => {
    render(<BarChart data={data} disablePatterns />)

    const status = getStatus()
    const observed = vi.fn()
    const observer = new MutationObserver(observed)
    observer.observe(status, { childList: true, subtree: true, characterData: true })

    press('ArrowRight')
    await advance(50)
    clickButton('テーブル')
    await advance(200)

    expect(status.textContent).toBe('')
    expect(observed).not.toHaveBeenCalled()
    observer.disconnect()
  })
})
