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

  // HINT: actのコールバックが値を返すと、actの戻り値の型がPromiseになる。同期的に実行するため、値を返さない形にしている
  const advance = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms)
    })
  // HINT: MutationObserverのコールバックはマイクロタスクで実行されるため、それを待つ
  const flushMutationObserver = () =>
    act(async () => {
      await Promise.resolve()
    })

  it('読み上げ用の要素は、空の状態で出力し、遅延して内容を反映すること', () => {
    render(<LiveRegion>メッセージ</LiveRegion>)

    const status = screen.getByRole('status')

    expect(status).toBeEmptyDOMElement()

    advance(99)
    expect(status).toBeEmptyDOMElement()

    advance(1)
    expect(status).toHaveTextContent('メッセージ')
  })

  it('内容が変化した場合、遅延して読み上げ用の要素に反映すること', async () => {
    const { rerender } = render(<LiveRegion>メッセージ1</LiveRegion>)

    const status = screen.getByRole('status')

    advance(100)
    expect(status).toHaveTextContent('メッセージ1')

    rerender(<LiveRegion>メッセージ2</LiveRegion>)
    await flushMutationObserver()

    expect(status).toHaveTextContent('メッセージ1')

    advance(100)
    expect(status).toHaveTextContent('メッセージ2')
  })

  it('announceDelayを指定した場合、指定した時間が経過してから内容を反映すること', () => {
    render(<LiveRegion announceDelay={1000}>メッセージ</LiveRegion>)

    const status = screen.getByRole('status')

    advance(999)
    expect(status).toBeEmptyDOMElement()

    advance(1)
    expect(status).toHaveTextContent('メッセージ')
  })

  it('skipInitialAnnounceを指定した場合、最初の内容は遅延させずに出力し、その後の変化は遅延して反映すること', async () => {
    const { rerender } = render(<LiveRegion skipInitialAnnounce>メッセージ1</LiveRegion>)

    const status = screen.getByRole('status')

    // HINT: 最初から内容が入っている要素は、内容が変化していないため通知されない
    expect(status).toHaveTextContent('メッセージ1')

    rerender(<LiveRegion skipInitialAnnounce>メッセージ2</LiveRegion>)
    await flushMutationObserver()

    expect(status).toHaveTextContent('メッセージ1')

    advance(100)
    expect(status).toHaveTextContent('メッセージ2')
  })

  it('visuallyHiddenを指定しない場合、読み上げ用の要素だけを視覚的に隠すこと', () => {
    const { container } = render(<LiveRegion>メッセージ</LiveRegion>)

    expect(container.firstElementChild).not.toHaveClass('smarthr-ui-VisuallyHiddenText')
    expect(screen.getByRole('status')).toHaveClass('smarthr-ui-VisuallyHiddenText')
  })

  it('visuallyHiddenを指定した場合、全体を視覚的に隠すこと', () => {
    const { container } = render(<LiveRegion visuallyHidden>メッセージ</LiveRegion>)

    expect(container.firstElementChild).toHaveClass('smarthr-ui-VisuallyHiddenText')
    expect(container.firstElementChild).toContainElement(screen.getByRole('status'))

    advance(100)
    expect(screen.getByRole('status')).toHaveTextContent('メッセージ')
  })

  it('roleを指定した場合、読み上げ用の要素に設定すること', () => {
    render(<LiveRegion role="alert">メッセージ</LiveRegion>)

    const alert = screen.getByRole('alert')

    expect(screen.queryByRole('status')).toBeNull()
    expect(alert).toBeEmptyDOMElement()

    advance(100)
    expect(alert).toHaveTextContent('メッセージ')
  })

  it('idは内容を囲む要素に、それ以外の属性はもっとも外側の要素に設定すること', () => {
    const { container } = render(
      <LiveRegion id="message" className="wrapper" data-testid="live-region">
        メッセージ
      </LiveRegion>,
    )

    const wrapper = screen.getByTestId('live-region')

    expect(wrapper).toBe(container.firstElementChild)
    expect(wrapper).toHaveClass('wrapper')
    expect(wrapper).not.toHaveAttribute('id')
    expect(container.querySelector('#message')).toHaveTextContent('メッセージ')
    expect(container.querySelector('#message')).not.toBe(screen.getByRole('status'))
  })
})
