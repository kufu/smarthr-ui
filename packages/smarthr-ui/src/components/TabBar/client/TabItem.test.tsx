import { render, screen } from '@testing-library/react'

import { TabBar } from '../TabBar'

import { TabItem } from './TabItem'

describe('TabItem', () => {
  it('disabledReasonを指定した場合も、ボタンがtabとして扱われること', () => {
    render(
      <TabBar>
        <TabItem id="tab1" selected onClick={() => {}}>
          タブ1
        </TabItem>
        <TabItem id="tab2" disabled disabledReason="無効な理由" onClick={() => {}}>
          タブ2
        </TabItem>
      </TabBar>,
    )

    const tabs = screen.getAllByRole('tab')

    expect(tabs).toHaveLength(2)
    expect(tabs[1].tagName).toBe('BUTTON')
    expect(tabs[1]).toHaveAttribute('aria-selected', 'false')
    expect(tabs[1]).toHaveAttribute('aria-disabled', 'true')
    // HINT: tabの状態は、ボタンを包むTooltipには設定しない
    expect(tabs[1].closest('.smarthr-ui-Tooltip')).not.toHaveAttribute('aria-selected')
    expect(tabs[1].closest('.smarthr-ui-Tooltip')).not.toHaveAttribute('aria-disabled')
  })
})
