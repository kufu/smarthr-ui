import { act, render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

import { IntlProvider } from '../../../../intl'

import { Menu } from './Menu'

describe('Menu', () => {
  let scrollToSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
    document.body.style.overflow = ''
  })

  afterEach(() => {
    scrollToSpy.mockRestore()
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true })
    document.body.style.overflow = ''
  })

  const renderMenu = () =>
    render(
      <IntlProvider locale="ja">
        <Menu appName="テストアプリ" tenantSelector={null} additionalContent={null} />
      </IntlProvider>,
    )

  // HINT: 閉じたときのスクロール位置の復元は setTimeout で遅延実行されるため、タイマーを1回進める
  const flushTimeout = () => act(() => new Promise((resolve) => setTimeout(resolve, 0)))

  it('初回マウント時は、スクロール位置もbodyのoverflowも変更しない', async () => {
    renderMenu()
    await flushTimeout()

    expect(scrollToSpy).not.toHaveBeenCalled()
    expect(document.body.style.overflow).toBe('')
  })

  it('メニューを開いている間はbodyのスクロールを止め、閉じると開く前のスクロール位置に戻す', async () => {
    renderMenu()
    Object.defineProperty(window, 'scrollY', { value: 120, configurable: true })

    await userEvent.click(screen.getByRole('button', { name: 'メニューを開く' }))

    expect(document.body.style.overflow).toBe('hidden')
    expect(scrollToSpy).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'メニューを閉じる' }))

    expect(document.body.style.overflow).toBe('auto')
    await waitFor(() => expect(scrollToSpy).toHaveBeenCalledWith(0, 120))
    expect(scrollToSpy).toHaveBeenCalledTimes(1)
  })
})
