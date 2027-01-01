import { render, screen } from '@testing-library/react'

import { IntlProvider } from '../../intl'

import { Loader } from './Loader'

describe('Loader', () => {
  describe.each([undefined, 'status', 'alert'] as const)('roleが %s の場合', (role) => {
    it('LiveRegionを使って通知すること', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <Loader role={role} text="読み込んでいます。" />
        </IntlProvider>,
      )

      const loader = container.querySelector('.smarthr-ui-Loader')!
      const visibleContent = loader.querySelector(':scope > .smarthr-ui-LiveRegion-visibleContent')!

      expect(loader).not.toHaveAttribute('role')
      expect(visibleContent).toHaveAttribute('aria-hidden', 'true')
      expect(visibleContent.querySelector('.smarthr-ui-Loader-spinner')).toBeInTheDocument()
      expect(visibleContent).toHaveTextContent('読み込んでいます。')
      expect(screen.getByRole(role ?? 'status')).toHaveClass(
        'smarthr-ui-LiveRegion-visuallyHiddenText',
      )
    })
  })

  describe.each(['presentation', 'none', 'img'] as const)('roleが %s の場合', (role) => {
    it('LiveRegionを使わず、同じ中身を描画すること', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <Loader role={role} text="読み込んでいます。" className="custom" data-testid="loader" />
        </IntlProvider>,
      )

      const loader = container.querySelector('.smarthr-ui-Loader')!

      expect(loader).toHaveAttribute('role', role)
      expect(loader).toHaveClass('custom')
      expect(loader).toHaveAttribute('data-testid', 'loader')
      expect(loader.querySelector(':scope > .smarthr-ui-Loader-spinner')).toBeInTheDocument()
      expect(loader).toHaveTextContent('読み込んでいます。')

      expect(container.querySelector('[class*="smarthr-ui-LiveRegion"]')).not.toBeInTheDocument()
      expect(screen.queryByRole('status')).not.toBeInTheDocument()
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })

    it('代替テキストが支援技術から隠されないこと', () => {
      render(
        <IntlProvider locale="ja">
          <Loader role={role} />
        </IntlProvider>,
      )

      expect(screen.getByText('処理中').closest('[aria-hidden]')).toBeNull()
    })
  })
})
