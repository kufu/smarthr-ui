import { render, screen } from '@testing-library/react'

import { IntlProvider } from '../../intl'
import { FaCircleInfoIcon } from '../Icon'

import { Button } from './Button'

describe('Button', () => {
  it('ブラウザ翻訳で読み上げ用テキストが置換されても loading を解除できる', () => {
    const { rerender } = render(
      <IntlProvider locale="ja">
        <Button loading>button</Button>
      </IntlProvider>,
    )
    const loadingText = screen.getAllByText('処理中').find((element) => !element.closest('button'))!
    const translated = document.createElement('font')
    translated.textContent = 'Loading'
    loadingText.replaceChild(translated, loadingText.childNodes[0])

    rerender(
      <IntlProvider locale="ja">
        <Button>button</Button>
      </IntlProvider>,
    )

    expect(screen.getByRole('button', { name: 'button' })).toBeInTheDocument()
    expect(translated).not.toBeInTheDocument()
  })

  describe('loading', () => {
    it('ボタンの名前が「元の名前 + 処理中」になること', () => {
      render(
        <IntlProvider locale="ja">
          <Button loading>button</Button>
        </IntlProvider>,
      )

      expect(screen.getByRole('button', { name: /^button\s*処理中$/ })).toBeInTheDocument()
    })

    it('ボタンの中では通知せず、ボタンの外で処理中であることが通知されること', () => {
      render(
        <IntlProvider locale="ja">
          <Button loading>button</Button>
        </IntlProvider>,
      )

      const button = screen.getByRole('button')
      // HINT: live regionは、ボタンの外(LoadingStatus)の1つだけになる
      const status = screen.getByRole('status', { hidden: true })

      expect(button.querySelector('[class*="smarthr-ui-LiveRegion"]')).not.toBeInTheDocument()
      expect(button).not.toContainElement(status)
      expect(status.parentElement).toHaveTextContent('処理中')
    })
  })

  describe('アイコンのみのボタンのloading', () => {
    it('アイコンの代替テキストが、ボタンの名前として残ること', () => {
      render(
        <IntlProvider locale="ja">
          <Button loading>
            <FaCircleInfoIcon alt="情報" />
          </Button>
        </IntlProvider>,
      )

      const button = screen.getByRole('button', { name: /^情報/ })

      // 表示上は、アイコンがloaderに差し替わる
      const body = button.querySelector('.smarthr-ui-Button-body')!

      expect(body.querySelector('.smarthr-ui-Loader')).toBeInTheDocument()
      expect(body.querySelector('.smarthr-ui-Icon')).not.toBeInTheDocument()

      // 「元の名前 + 処理中」の順になる
      const text = button.textContent

      expect(text.indexOf('情報')).toBeGreaterThanOrEqual(0)
      expect(text.indexOf('情報')).toBeLessThan(text.indexOf('処理中'))
    })

    it('ボタンの外に、処理中であることが通知されること', () => {
      render(
        <IntlProvider locale="ja">
          <Button loading>
            <FaCircleInfoIcon alt="情報" />
          </Button>
        </IntlProvider>,
      )

      expect(screen.getAllByText('処理中').some((element) => !element.closest('button'))).toBe(true)
    })
  })

  describe('disabled時のアイコン色', () => {
    it('固定colorを持つprefixアイコンでも、aria-disabled時に無効化色へ揃えるクラスが付与される', () => {
      render(
        <IntlProvider locale="ja">
          <Button disabled prefix={<FaCircleInfoIcon color="MAIN" />}>
            button
          </Button>
        </IntlProvider>,
      )
      const wrapper = screen.getByRole('button')
      expect(wrapper).toHaveClass('[&_.smarthr-ui-Icon]:aria-disabled:!shr-text-color-inherit')
      expect(wrapper).toHaveClass('[&_.smarthr-ui-Icon]:aria-disabled:shr-fill-current')
    })
  })

  describe('disabledReason', () => {
    it('オブジェクト形式で指定した場合、ツールチップに理由が表示される(従来通り)', () => {
      render(
        <IntlProvider locale="ja">
          <Button disabled disabledReason={{ text: 'ボタンが無効な理由' }}>
            button
          </Button>
        </IntlProvider>,
      )

      expect(screen.getByText('ボタンが無効な理由')).toBeInTheDocument()
    })

    it('ReactNode(文字列)を直接指定した場合も、ツールチップに理由が表示される', () => {
      render(
        <IntlProvider locale="ja">
          <Button disabled disabledReason="ボタンが無効な理由">
            button
          </Button>
        </IntlProvider>,
      )

      expect(screen.getByText('ボタンが無効な理由')).toBeInTheDocument()
    })

    it('disabled でない場合、disabledReason を指定しても無効化ラッパーが描画されない', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <Button disabledReason="ボタンが無効な理由">button</Button>
        </IntlProvider>,
      )

      expect(container.querySelector('.smarthr-ui-Button-disabledWrapper')).not.toBeInTheDocument()
      expect(screen.queryByText('ボタンが無効な理由')).not.toBeInTheDocument()
    })
  })

  describe('onClick', () => {
    it('disabled / loading でない場合、発火する', async () => {
      const onClick = vi.fn()
      render(<Button onClick={onClick}>button</Button>)
      screen.getByText('button').click()
      expect(onClick).toHaveBeenCalled()
    })

    it('disabled の場合、発火しない', () => {
      const onClick = vi.fn()
      render(
        <IntlProvider locale="ja">
          <Button disabled onClick={onClick}>
            button
          </Button>
        </IntlProvider>,
      )
      screen.getByText('button').click()
      expect(onClick).not.toHaveBeenCalled()
    })

    it('loading の場合、発火しない', () => {
      const onClick = vi.fn()
      render(
        <IntlProvider locale="ja">
          <Button loading onClick={onClick}>
            button
          </Button>
        </IntlProvider>,
      )
      screen.getByText('button').click()
      expect(onClick).not.toHaveBeenCalled()
    })

    describe('form 要素でラップされている場合', () => {
      it('disabled / loading でない場合、発火する', () => {
        const onSubmit = vi.fn((e) => e.preventDefault())
        render(
          <IntlProvider locale="ja">
            <form onSubmit={onSubmit}>
              <Button type="submit">button</Button>
            </form>
          </IntlProvider>,
        )
        screen.getByText('button').click()
        expect(onSubmit).toHaveBeenCalled()
      })

      it('disabled の場合、発火しない', () => {
        const onSubmit = vi.fn()
        render(
          <IntlProvider locale="ja">
            <form onSubmit={onSubmit}>
              <Button type="submit" disabled>
                button
              </Button>
            </form>
          </IntlProvider>,
        )
        screen.getByText('button').click()
        expect(onSubmit).not.toHaveBeenCalled()
      })

      it('loading の場合、発火しない', () => {
        const onSubmit = vi.fn()
        render(
          <IntlProvider locale="ja">
            <form onSubmit={onSubmit}>
              <Button type="submit" loading>
                button
              </Button>
            </form>
          </IntlProvider>,
        )
        screen.getByText('button').click()
        expect(onSubmit).not.toHaveBeenCalled()
      })
    })
  })
})
