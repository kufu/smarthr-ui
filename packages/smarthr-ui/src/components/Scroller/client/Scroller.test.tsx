import { render, screen } from '@testing-library/react'

import { Scroller } from './Scroller'

describe('Scroller', () => {
  it('as を指定しない場合は div として描画する', () => {
    render(<Scroller>内容</Scroller>)

    expect(screen.getByText('内容').tagName).toBe('DIV')
  })

  it('as で指定した要素として描画する', () => {
    render(<Scroller as="ul">内容</Scroller>)

    expect(screen.getByText('内容').tagName).toBe('UL')
  })
})
