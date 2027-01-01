/* eslint-disable smarthr/a11y-anchor-has-href-attribute -- href未指定時の挙動を検証するテストのため */

import { fireEvent, render, screen } from '@testing-library/react'

import { IntlProvider } from '../../intl'
import { FaCircleInfoIcon } from '../Icon'

import { TextLink } from './TextLink'

import type { ComponentPropsWithoutRef } from 'react'

describe('TextLink', () => {
  describe('無効化時の見た目', () => {
    it('href未指定時に無効化色・カーソルのクラスが付与される', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink>リンク</TextLink>
        </IntlProvider>,
      )
      const anchor = screen.getByText('リンク').closest('a')
      expect(anchor).not.toHaveAttribute('href')
      expect(anchor).toHaveClass('[&:not([href])]:shr-text-disabled')
      expect(anchor).toHaveClass('[&:not([href])]:shr-cursor-not-allowed')
    })

    it('固定colorを持つprefixアイコンでも、href未指定時に無効化色へ揃えるクラスが付与される', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink prefix={<FaCircleInfoIcon color="MAIN" />}>リンク</TextLink>
        </IntlProvider>,
      )
      const anchor = screen.getByText('リンク').closest('a')
      expect(anchor).toHaveClass('[&:not([href])_.smarthr-ui-Icon]:!shr-text-color-inherit')
      expect(anchor).toHaveClass('[&:not([href])_.smarthr-ui-Icon]:shr-fill-current')
    })

    it('onClickのみ指定時は空文字のhrefが設定され、無効化扱いにならない(既存挙動の確認)', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink onClick={() => {}}>リンク</TextLink>
        </IntlProvider>,
      )
      const anchor = screen.getByText('リンク').closest('a')
      expect(anchor).toHaveAttribute('href', '')
    })

    it('href指定時はhref属性がそのまま設定される', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink href="/path">リンク</TextLink>
        </IntlProvider>,
      )
      expect(screen.getByRole('link', { name: 'リンク' })).toHaveAttribute('href', '/path')
    })
  })

  describe('href に空文字列を指定した場合', () => {
    it('href属性として出力し、無効なリンクとして扱わない', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink href="">リンク</TextLink>
        </IntlProvider>,
      )

      const anchor = screen.getByText('リンク').closest('a')!

      expect(anchor).toHaveAttribute('href', '')
      expect(anchor).not.toHaveAttribute('aria-disabled')
      expect(anchor).not.toHaveAttribute('role')
    })

    it('elementAs を指定している場合、空文字列のhrefをそのまま渡す', () => {
      const received: Array<string | undefined> = []
      const CustomLink = ({ href, children, ...rest }: ComponentPropsWithoutRef<'a'>) => {
        received.push(href)

        return (
          <a {...rest} href={href}>
            {children}
          </a>
        )
      }

      render(
        <IntlProvider locale="ja">
          <TextLink elementAs={CustomLink} href="">
            リンク
          </TextLink>
        </IntlProvider>,
      )

      expect(received).toEqual([''])
      expect(screen.getByText('リンク').closest('a')).toHaveAttribute('href', '')
    })

    it('onClick を指定していても、遷移を抑止しない', () => {
      const onClick = vi.fn()

      render(
        <IntlProvider locale="ja">
          <TextLink href="" onClick={onClick}>
            リンク
          </TextLink>
        </IntlProvider>,
      )

      // HINT: fireEventは、preventDefaultが呼ばれた場合にfalseを返す
      const notPrevented = fireEvent.click(screen.getByText('リンク').closest('a')!)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(notPrevented).toBe(true)
    })
  })

  describe('onClick の遷移の抑止', () => {
    it('href が未指定の場合、擬似的に設定したhrefで遷移しないよう抑止する', () => {
      const onClick = vi.fn()

      render(
        <IntlProvider locale="ja">
          <TextLink onClick={onClick}>リンク</TextLink>
        </IntlProvider>,
      )

      const notPrevented = fireEvent.click(screen.getByText('リンク').closest('a')!)

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(notPrevented).toBe(false)
    })

    it('href を指定している場合、遷移を抑止しない', () => {
      const onClick = vi.fn()

      render(
        <IntlProvider locale="ja">
          <TextLink href="#section" onClick={onClick}>
            リンク
          </TextLink>
        </IntlProvider>,
      )

      const notPrevented = fireEvent.click(screen.getByRole('link', { name: 'リンク' }))

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(notPrevented).toBe(true)
    })
  })

  describe('href を指定していない場合', () => {
    it('無効なリンクとして支援技術に伝わる', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink>リンク</TextLink>
        </IntlProvider>,
      )

      const link = screen.getByRole('link', { name: 'リンク' })
      expect(link).toHaveAttribute('aria-disabled', 'true')
      expect(link).not.toHaveAttribute('tabindex')
    })

    it('href に null を指定した場合も、指定していない場合と同じく無効なリンクとして扱う', () => {
      render(
        <IntlProvider locale="ja">
          {/* @ts-expect-error 型では許容していないが、JavaScriptから渡された場合の動作を検証する */}
          <TextLink href={null}>リンク</TextLink>
        </IntlProvider>,
      )

      const link = screen.getByRole('link', { name: 'リンク' })

      expect(link).not.toHaveAttribute('href')
      expect(link).toHaveAttribute('aria-disabled', 'true')
    })

    it('onClick を指定している場合、無効なリンクとして扱わない', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink onClick={() => {}}>リンク</TextLink>
        </IntlProvider>,
      )

      const anchor = screen.getByText('リンク').closest('a')
      expect(anchor).toHaveAttribute('href', '')
      expect(anchor).not.toHaveAttribute('aria-disabled')
      expect(anchor).not.toHaveAttribute('role')
    })

    it('href を指定している場合、無効なリンクとして扱わない', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink href="/path">リンク</TextLink>
        </IntlProvider>,
      )

      const link = screen.getByRole('link', { name: 'リンク' })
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
          <TextLink elementAs={CustomLink} to="/path">
            リンク
          </TextLink>
        </IntlProvider>,
      )

      const link = screen.getByRole('link', { name: 'リンク' })
      expect(link).toHaveAttribute('href', '/path')
      expect(link).not.toHaveAttribute('aria-disabled')
    })

    it('aria-disabled を明示的に指定した場合、指定した値を優先する', () => {
      render(
        <IntlProvider locale="ja">
          <TextLink aria-disabled={false}>リンク</TextLink>
        </IntlProvider>,
      )

      expect(screen.getByRole('link', { name: 'リンク' })).toHaveAttribute('aria-disabled', 'false')
    })
  })
})
