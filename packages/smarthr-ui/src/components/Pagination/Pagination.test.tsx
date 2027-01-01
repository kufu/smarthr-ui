import { render, screen } from '@testing-library/react'

import { IntlProvider } from '../../intl'

import { Pagination } from './Pagination'

describe('Pagination', () => {
  describe('hrefTemplateを指定した場合', () => {
    const renderPagination = (current: number) =>
      render(
        <IntlProvider locale="ja">
          <Pagination total={5} current={current} hrefTemplate={(page) => `/items?page=${page}`} />
        </IntlProvider>,
      )

    it('現在のページは、無効なリンクとして伝わる', () => {
      renderPagination(3)

      const currentPage = screen.getByRole('link', { current: 'page' })

      expect(currentPage).toHaveAttribute('aria-disabled', 'true')
      expect(currentPage).not.toHaveAttribute('href')
    })

    it('現在のページ以外は、遷移できるリンクとして伝わる', () => {
      renderPagination(3)

      const otherPage = screen.getByRole('link', { name: /2/ })

      expect(otherPage).toHaveAttribute('href', '/items?page=2')
      expect(otherPage).not.toHaveAttribute('aria-disabled')
    })

    it('先頭のページでは、前のページへ戻るリンクが無効なリンクとして伝わる', () => {
      renderPagination(1)

      const disabledLinks = screen
        .getAllByRole('link')
        .filter((link) => link.getAttribute('aria-disabled') === 'true')

      // 現在のページ + 最初へ + 前へ
      expect(disabledLinks).toHaveLength(3)
      disabledLinks.forEach((link) => expect(link).not.toHaveAttribute('href'))
    })
  })
})
