import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { act } from 'react'

import { IntlProvider } from '../../../../intl'
import { AnchorButton, Button } from '../../../Button'
import { MessageDialog, RemoteDialogTrigger } from '../../../Dialog'

import { DropdownMenuButton } from './DropdownMenuButton'

// DropdownContent は requestAnimationFrame 経由でフォーカスを当てる
const waitForAnimationFrame = () =>
  act(async () => {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve())
    })
  })

describe('DropdownMenuButton', () => {
  describe('trigger', () => {
    it('文字列を直接指定した場合、トリガーボタンにラベルが表示される', () => {
      render(
        <IntlProvider locale="ja">
          <DropdownMenuButton trigger="その他の操作">
            <Button>操作1</Button>
          </DropdownMenuButton>
        </IntlProvider>,
      )

      expect(screen.getByRole('button', { name: /その他の操作/ })).toBeInTheDocument()
    })

    it('オブジェクト形式(text)で指定した場合、トリガーボタンにラベルが表示される', () => {
      render(
        <IntlProvider locale="ja">
          <DropdownMenuButton trigger={{ text: 'その他の操作', size: 'S' }}>
            <Button>操作1</Button>
          </DropdownMenuButton>
        </IntlProvider>,
      )

      expect(screen.getByRole('button', { name: /その他の操作/ })).toBeInTheDocument()
    })
  })

  describe('メニュー項目にRemoteDialogTriggerがある場合', () => {
    const template = (
      <IntlProvider locale="ja">
        <DropdownMenuButton trigger="その他の操作">
          <RemoteDialogTrigger targetId="remote-dialog">
            <Button>ダイアログを開く</Button>
          </RemoteDialogTrigger>
        </DropdownMenuButton>
        <MessageDialog id="remote-dialog" heading="リモートダイアログ">
          ダイアログの内容
        </MessageDialog>
      </IntlProvider>
    )

    it('クリックするとダイアログが開き、メニュー自体も閉じること', async () => {
      const user = userEvent.setup()
      render(template)

      await user.click(screen.getByRole('button', { name: /その他の操作/ }))
      await waitForAnimationFrame()
      expect(screen.getByRole('button', { name: /その他の操作/ })).toHaveAttribute(
        'aria-expanded',
        'true',
      )

      await user.click(screen.getByRole('menuitem', { name: 'ダイアログを開く' }))

      expect(screen.getByRole('dialog')).toBeInTheDocument()
      // RemoteDialogTriggerはDropdownCloserより先にキャプチャフェーズで処理されるため、
      // ダイアログが開くと同時にメニュー自体も閉じる
      expect(screen.getByRole('button', { name: /その他の操作/ })).toHaveAttribute(
        'aria-expanded',
        'false',
      )
    })
  })

  describe('無効なメニュー項目がある場合', () => {
    const template = (
      <IntlProvider locale="ja">
        <DropdownMenuButton trigger="その他の操作">
          <Button>操作1</Button>
          <Button disabled disabledReason="操作できない理由">
            操作2
          </Button>
          <Button disabled>操作3</Button>
          <Button>操作4</Button>
        </DropdownMenuButton>
      </IntlProvider>
    )

    it('無効な理由が、メニュー項目自身の説明として紐づくこと', async () => {
      const user = userEvent.setup()
      render(template)

      await user.click(screen.getByRole('button', { name: /その他の操作/ }))
      await waitForAnimationFrame()

      const item = screen.getByRole('menuitem', { name: '操作2' })

      expect(item).toHaveAccessibleDescription('操作できない理由')
      // menuの中に、menuitem以外のフォーカスできる要素を出力しない
      expect(screen.getByRole('menu').querySelector('[tabindex]')).toBeNull()
    })

    it('矢印キーで、無効なメニュー項目にも移動できること', async () => {
      const user = userEvent.setup()
      render(template)

      await user.click(screen.getByRole('button', { name: /その他の操作/ }))
      await waitForAnimationFrame()

      act(() => screen.getByRole('menuitem', { name: '操作1' }).focus())

      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: '操作2' })).toHaveFocus()

      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: '操作3' })).toHaveFocus()

      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: '操作4' })).toHaveFocus()

      await user.keyboard('{ArrowUp}')
      expect(screen.getByRole('menuitem', { name: '操作3' })).toHaveFocus()
    })
  })

  describe('hrefを持たないAnchorButtonがある場合', () => {
    it('矢印キーでの移動が、フォーカスできないAnchorButtonで止まらないこと', async () => {
      const user = userEvent.setup()
      render(
        <IntlProvider locale="ja">
          <DropdownMenuButton trigger="その他の操作">
            <Button>操作1</Button>
            <AnchorButton>操作2</AnchorButton>
            <Button>操作3</Button>
          </DropdownMenuButton>
        </IntlProvider>,
      )

      await user.click(screen.getByRole('button', { name: /その他の操作/ }))
      await waitForAnimationFrame()

      act(() => screen.getByRole('menuitem', { name: '操作1' }).focus())

      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: '操作3' })).toHaveFocus()

      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: '操作1' })).toHaveFocus()

      await user.keyboard('{ArrowUp}')
      expect(screen.getByRole('menuitem', { name: '操作3' })).toHaveFocus()
    })
  })

  describe('hrefを持たず、遷移できない理由を持つAnchorButtonがある場合', () => {
    it('矢印キーで、理由を持つAnchorButtonに移動でき、理由がその説明として紐づくこと', async () => {
      const user = userEvent.setup()
      render(
        <IntlProvider locale="ja">
          <DropdownMenuButton trigger="その他の操作">
            <Button>操作1</Button>
            <AnchorButton inactiveReason="遷移できない理由">操作2</AnchorButton>
            <AnchorButton>操作3</AnchorButton>
            <Button>操作4</Button>
          </DropdownMenuButton>
        </IntlProvider>,
      )

      await user.click(screen.getByRole('button', { name: /その他の操作/ }))
      await waitForAnimationFrame()

      const withReason = screen.getByText('操作2').closest('a')!

      act(() => screen.getByRole('menuitem', { name: '操作1' }).focus())

      await user.keyboard('{ArrowDown}')
      expect(withReason).toHaveFocus()
      expect(withReason).toHaveAccessibleDescription('遷移できない理由')
      expect(withReason).toHaveAttribute('aria-disabled', 'true')

      // 理由を持たないAnchorButton(操作3)はフォーカスできないため、飛ばして次の項目へ移動する
      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: '操作4' })).toHaveFocus()

      await user.keyboard('{ArrowUp}')
      expect(withReason).toHaveFocus()
    })
  })

  describe('trigger.onlyIcon を指定した場合', () => {
    it('クリックでメニューを開くと、トリガのツールチップが閉じる', async () => {
      const user = userEvent.setup()
      render(
        <IntlProvider locale="ja">
          <DropdownMenuButton trigger={{ text: 'その他の操作', onlyIcon: true }}>
            <Button>操作1</Button>
          </DropdownMenuButton>
        </IntlProvider>,
      )
      const trigger = screen.getByRole('button', { name: 'その他の操作' })
      const getTooltip = () => document.querySelector<HTMLElement>('.smarthr-ui-Tooltip-popup')!

      await user.hover(trigger)
      expect(getTooltip()).toHaveAttribute('aria-hidden', 'false')

      // ポインタはトリガの上に置いたまま
      await user.click(trigger)
      await waitForAnimationFrame()

      expect(trigger).toHaveAttribute('aria-expanded', 'true')
      expect(getTooltip()).toHaveAttribute('aria-hidden', 'true')
    })
  })
})
