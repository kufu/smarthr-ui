import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { LiveRegion } from './LiveRegion'

const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))

describe('LiveRegion', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('見えている文を、遅らせて role="status" の要素に写す', async () => {
    const { rerender } = render(<LiveRegion>読み込み中</LiveRegion>)
    const status = screen.getByRole('status')

    expect(status).toHaveTextContent('')
    expect(screen.getByText('読み込み中', { ignore: '[role="status"]' })).toHaveAttribute(
      'aria-hidden',
      'true',
    )

    await advance(99)
    expect(status).toHaveTextContent('')
    await advance(1)
    expect(status).toHaveTextContent('読み込み中')

    rerender(<LiveRegion>完了しました</LiveRegion>)
    await advance(99)
    expect(status).toHaveTextContent('読み込み中')
    await advance(1)
    expect(status).toHaveTextContent('完了しました')
  })

  it('遅延のあいだに元の文へ戻った場合は、書き直さない', async () => {
    const { rerender } = render(<LiveRegion>読み込み中</LiveRegion>)
    const status = screen.getByRole('status')
    await advance(100)

    const observed = vi.fn()
    const observer = new MutationObserver(observed)
    observer.observe(status, { childList: true, subtree: true, characterData: true })

    rerender(<LiveRegion>{''}</LiveRegion>)
    await advance(50)
    rerender(<LiveRegion>読み込み中</LiveRegion>)
    await advance(100)

    expect(status).toHaveTextContent('読み込み中')
    expect(observed).not.toHaveBeenCalled()
    observer.disconnect()
  })

  it('announceDelay で遅延を変えられる', async () => {
    render(<LiveRegion announceDelay={300}>読み込み中</LiveRegion>)

    await advance(299)
    expect(screen.getByRole('status')).toHaveTextContent('')
    await advance(1)
    expect(screen.getByRole('status')).toHaveTextContent('読み込み中')
  })

  it('skipInitialAnnounce では、最初から同じ文を入れておき、変化だけを写す', async () => {
    const { rerender } = render(<LiveRegion skipInitialAnnounce>読み込み中</LiveRegion>)
    const status = screen.getByRole('status')

    expect(status).toHaveTextContent('読み込み中')

    rerender(<LiveRegion skipInitialAnnounce>完了しました</LiveRegion>)
    await advance(100)
    expect(status).toHaveTextContent('完了しました')
  })

  it('visuallyHidden では全体を隠し、role は指定したものに変えられる', async () => {
    render(
      <LiveRegion role="alert" visuallyHidden>
        エラーです
      </LiveRegion>,
    )
    await advance(100)

    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent('エラーです')
    expect(alert.parentElement).toHaveClass('smarthr-ui-VisuallyHiddenText')
  })
})
