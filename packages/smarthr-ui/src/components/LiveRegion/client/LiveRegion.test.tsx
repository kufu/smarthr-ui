import { act, render, screen } from '@testing-library/react'

import { LiveRegion } from './LiveRegion'

describe('LiveRegion', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    // HINT: jsdomはinnerTextを実装していないため、textContentで代用する
    Object.defineProperty(HTMLElement.prototype, 'innerText', {
      configurable: true,
      get() {
        return this.textContent
      },
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    Reflect.deleteProperty(HTMLElement.prototype, 'innerText')
  })

  const advance = (ms: number) => act(() => vi.advanceTimersByTime(ms))

  it('見えている内容は、支援技術から隠さないこと(内容に含まれるリンクを利用できること)', () => {
    render(
      <LiveRegion>
        メッセージ<a href="/help">ヘルプ</a>
      </LiveRegion>,
    )

    expect(screen.getByRole('link', { name: 'ヘルプ' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'ヘルプ' }).closest('[aria-hidden]')).toBeNull()
  })

  it('読み上げ用の要素は、空の状態で出力し、遅延して内容を反映すること', () => {
    render(<LiveRegion>メッセージ</LiveRegion>)

    const status = screen.getByRole('status')

    expect(status).toBeEmptyDOMElement()

    advance(100)

    expect(status).toHaveTextContent('メッセージ')
  })

  it('読み上げ用の要素の内容は、通知した後に空に戻ること(見えている内容と二重に読み上げられないようにする)', () => {
    render(<LiveRegion>メッセージ</LiveRegion>)

    const status = screen.getByRole('status')

    advance(100)
    expect(status).toHaveTextContent('メッセージ')

    advance(7000)
    expect(status).toBeEmptyDOMElement()
  })

  it('空に戻した後に内容が変わった場合、変更後の内容を通知すること', async () => {
    const { rerender } = render(<LiveRegion>メッセージ1</LiveRegion>)

    const status = screen.getByRole('status')

    advance(100)
    advance(7000)
    expect(status).toBeEmptyDOMElement()

    rerender(<LiveRegion>メッセージ2</LiveRegion>)
    // MutationObserverのコールバックを待つ
    await act(async () => {
      await Promise.resolve()
    })
    advance(100)

    expect(status).toHaveTextContent('メッセージ2')
  })

  it('visuallyHiddenを指定した場合、通知用の内容を支援技術から隠すこと', () => {
    const { container } = render(<LiveRegion visuallyHidden>処理中</LiveRegion>)

    expect(container.querySelector('.smarthr-ui-LiveRegion-visibleContent')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  })

  it('skipInitialAnnounceを指定した場合、最初の内容は通知しないこと', () => {
    render(<LiveRegion skipInitialAnnounce>メッセージ</LiveRegion>)

    advance(100)

    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })
})
