import { render, screen } from '@testing-library/react'

import { IntlProvider } from '../../intl'
import { FaCircleInfoIcon } from '../Icon'

import { AnchorButton } from './AnchorButton'

import type { ComponentPropsWithoutRef } from 'react'

describe('AnchorButton', () => {
  test('target="_blank"を指定した場合にアイコンを表示する', () => {
    render(
      <IntlProvider locale="ja">
        <AnchorButton target="_blank" href="/">
          新規作成
        </AnchorButton>
      </IntlProvider>,
    )
    expect(screen.getByRole('link', { name: /新規作成\s?別タブで開く/ })).toBeVisible()
  })

  describe('無効化時のアイコン色', () => {
    it('固定colorを持つprefixアイコンでも、href未指定時に無効化色へ揃えるクラスが付与される', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton prefix={<FaCircleInfoIcon color="MAIN" />}>新規作成</AnchorButton>
        </IntlProvider>,
      )
      const wrapper = screen.getByText('新規作成').closest('a')
      expect(wrapper).toHaveClass('[&:not([href])_.smarthr-ui-Icon]:!shr-text-color-inherit')
      expect(wrapper).toHaveClass('[&:not([href])_.smarthr-ui-Icon]:shr-fill-current')
    })
  })

  describe('inactiveReason', () => {
    it('オブジェクト形式で指定した場合、ツールチップに理由が表示される(従来通り)', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton inactiveReason={{ text: '遷移できない理由' }}>新規作成</AnchorButton>
        </IntlProvider>,
      )

      expect(screen.getByText('遷移できない理由')).toBeInTheDocument()
    })

    it('ReactNode(文字列)を直接指定した場合も、ツールチップに理由が表示される', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton inactiveReason="遷移できない理由">新規作成</AnchorButton>
        </IntlProvider>,
      )

      expect(screen.getByText('遷移できない理由')).toBeInTheDocument()
    })

    it('遷移できない理由が、フォーカスできる無効なリンクの説明として紐づくこと', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton inactiveReason="遷移できない理由">新規作成</AnchorButton>
        </IntlProvider>,
      )

      const link = screen.getByRole('link', { name: '新規作成' })

      expect(link).toHaveAccessibleDescription('遷移できない理由')
      expect(link).toHaveAttribute('aria-disabled', 'true')
      expect(link).toHaveAttribute('tabindex', '0')
    })

    it('inactiveReason を指定していない場合、href が無くてもフォーカスの対象にしない', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton>新規作成</AnchorButton>
        </IntlProvider>,
      )

      const anchor = screen.getByText('新規作成').closest('a')!

      // 無効なリンクであることは伝えるが、伝える理由が無いため、フォーカスはできないままにする
      expect(anchor).not.toHaveAttribute('tabindex')
      expect(anchor).toHaveAttribute('role', 'link')
      expect(anchor).toHaveAttribute('aria-disabled', 'true')
    })

    it('href が空文字列の場合、有効なリンクとして出力されるため、inactiveReason を指定しても無効化ラッパーが描画されない', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <AnchorButton href="" inactiveReason="遷移できない理由">
            新規作成
          </AnchorButton>
        </IntlProvider>,
      )

      const anchor = screen.getByText('新規作成').closest('a')!

      expect(anchor).toHaveAttribute('href', '')
      expect(anchor).not.toHaveAttribute('aria-disabled')
      expect(anchor).not.toHaveAttribute('tabindex')
      expect(container.querySelector('.smarthr-ui-Button-disabledWrapper')).not.toBeInTheDocument()
      expect(screen.queryByText('遷移できない理由')).not.toBeInTheDocument()
    })

    it('tabIndex を明示的に指定した場合、指定した値を優先する', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton inactiveReason="遷移できない理由" tabIndex={-1}>
            新規作成
          </AnchorButton>
        </IntlProvider>,
      )

      expect(screen.getByRole('link', { name: '新規作成' })).toHaveAttribute('tabindex', '-1')
    })

    it('href を指定している場合、inactiveReason を指定しても無効化ラッパーが描画されない', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <AnchorButton href="/" inactiveReason="遷移できない理由">
            新規作成
          </AnchorButton>
        </IntlProvider>,
      )

      expect(container.querySelector('.smarthr-ui-Button-disabledWrapper')).not.toBeInTheDocument()
      expect(screen.queryByText('遷移できない理由')).not.toBeInTheDocument()
    })
  })

  describe('href を指定していない場合', () => {
    it('無効なリンクとして支援技術に伝わる', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton>新規作成</AnchorButton>
        </IntlProvider>,
      )

      const link = screen.getByRole('link', { name: '新規作成' })
      expect(link).toHaveAttribute('aria-disabled', 'true')
      // HINT: 無効な理由が無い場合、伝える内容が無いため、フォーカスはできないままにする
      expect(link).not.toHaveAttribute('tabindex')
    })

    it('href を指定している場合、無効なリンクとして扱わない', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton href="/">新規作成</AnchorButton>
        </IntlProvider>,
      )

      const link = screen.getByRole('link', { name: '新規作成' })
      expect(link).not.toHaveAttribute('aria-disabled')
      expect(link).not.toHaveAttribute('role')
    })

    it('href が空文字列の場合、有効なリンクとして出力されるため、無効なリンクとして扱わない', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton href="">リンク</AnchorButton>
        </IntlProvider>,
      )

      const link = screen.getByText('リンク').closest('a')!

      expect(link).toHaveAttribute('href', '')
      expect(link).not.toHaveAttribute('aria-disabled')
      expect(link).not.toHaveAttribute('role')
    })

    it('elementAs を指定している場合、href が無くても無効なリンクとして扱わない', () => {
      // HINT: 遷移先をhref以外の属性(to など)で受け取るコンポーネントを想定
      const CustomLink = ({
        to,
        children,
        ...rest
      }: ComponentPropsWithoutRef<'a'> & { to: string }) => (
        <a {...rest} href={to}>
          {children}
        </a>
      )

      render(
        <IntlProvider locale="ja">
          <AnchorButton elementAs={CustomLink} to="/path">
            新規作成
          </AnchorButton>
        </IntlProvider>,
      )

      const link = screen.getByRole('link', { name: '新規作成' })
      expect(link).toHaveAttribute('href', '/path')
      expect(link).not.toHaveAttribute('aria-disabled')
    })

    it('aria-disabled を明示的に指定した場合、指定した値を優先する', () => {
      render(
        <IntlProvider locale="ja">
          <AnchorButton aria-disabled={false}>新規作成</AnchorButton>
        </IntlProvider>,
      )

      expect(screen.getByRole('link', { name: '新規作成' })).toHaveAttribute(
        'aria-disabled',
        'false',
      )
    })
  })
})
