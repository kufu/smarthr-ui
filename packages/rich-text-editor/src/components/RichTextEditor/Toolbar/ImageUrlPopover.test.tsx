import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EnvironmentProvider, FormControl, IntlProvider } from 'smarthr-ui'
import { describe, expect, it } from 'vitest'

import { RichTextEditor } from '../RichTextEditor/RichTextEditor'

import type { ReactNode } from 'react'

const Wrapper = ({ children }: { children: ReactNode }) => (
  <IntlProvider locale="ja">
    <EnvironmentProvider>{children}</EnvironmentProvider>
  </IntlProvider>
)

const INVALID_MESSAGE = 'URLの形式が正しくありません。'

const openUrlPopover = async (user: ReturnType<typeof userEvent.setup>) => {
  render(
    <FormControl label="エディタのラベル">
      <RichTextEditor features={['image']} />
    </FormControl>,
    { wrapper: Wrapper },
  )
  await waitFor(() =>
    expect(screen.getByRole('textbox', { name: 'エディタのラベル' })).toBeInTheDocument(),
  )
  await user.click(screen.getByRole('button', { name: '画像を挿入' }))
  await user.click(screen.getByRole('menuitem', { name: 'URLから挿入' }))
  // 入力欄は次のフレームでフォーカスを取る。待たずに操作すると、後から届いたフォーカスに奪われる
  await waitFor(() => expect(screen.getByRole('textbox', { name: /^画像URL/ })).toHaveFocus())
}

describe('ImageUrlPopover', () => {
  describe('閉じたあとのフォーカス', () => {
    const trigger = () => screen.getByRole('button', { name: '画像を挿入' })

    it('Escape でトリガーに戻る', async () => {
      const user = userEvent.setup()
      await openUrlPopover(user)

      await user.type(screen.getByRole('textbox', { name: /^画像URL/ }), '{Escape}')

      expect(trigger()).toHaveFocus()
    })

    it('挿入に成功したときはエディタへ移る', async () => {
      const user = userEvent.setup()
      await openUrlPopover(user)

      await user.type(
        screen.getByRole('textbox', { name: /^画像URL/ }),
        'https://example.com/a.png',
      )
      await user.click(screen.getByRole('button', { name: '挿入' }))

      // Tiptap の focus コマンドは requestAnimationFrame 越しに実行される
      await waitFor(() => expect(document.querySelector('.ProseMirror')).toHaveFocus())
    })

    it('外側をクリックしたときはクリック先からフォーカスを奪わない', async () => {
      const user = userEvent.setup()
      await openUrlPopover(user)
      const outside = document.createElement('input')
      document.body.appendChild(outside)

      await user.click(outside)

      expect(outside).toHaveFocus()
      outside.remove()
    })
  })

  it('スキームだけでホストがないURLは挿入できない', async () => {
    const user = userEvent.setup()
    await openUrlPopover(user)

    await user.type(screen.getByRole('textbox', { name: '画像URL' }), 'https://')
    await user.click(screen.getByRole('button', { name: '挿入' }))

    expect(screen.getByText(INVALID_MESSAGE)).toBeInTheDocument()
    expect(document.querySelector('.ProseMirror img')).toBeNull()
  })

  it('エラー文は形式の誤りだけを伝えるため、入力できるURLの条件は説明文としてエラー時も入力欄に関連付けておく', async () => {
    const user = userEvent.setup()
    await openUrlPopover(user)

    const input = screen.getByRole('textbox', { name: '画像URL' })
    await user.type(input, 'example.com/a.png')
    await user.click(screen.getByRole('button', { name: '挿入' }))

    expect(screen.getByText(INVALID_MESSAGE)).toBeInTheDocument()
    expect(input).toHaveAccessibleDescription(
      expect.stringContaining('http:// または https:// から始まるURLを入力してください。'),
    )
  })

  it('開いているあいだはトリガーがダイアログを開いた状態を伝え、押すとメニューを開かずに閉じる', async () => {
    const user = userEvent.setup()
    await openUrlPopover(user)
    const trigger = screen.getByRole('button', { name: '画像を挿入' })

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog')

    await user.click(trigger)

    expect(screen.queryByRole('dialog', { name: 'URLから挿入' })).not.toBeInTheDocument()
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveFocus()
  })

  it('開いているあいだにトリガーで Enter を押すと、メニューを開かずに閉じる', async () => {
    const user = userEvent.setup()
    await openUrlPopover(user)
    const trigger = screen.getByRole('button', { name: '画像を挿入' })

    trigger.focus()
    await user.keyboard('{Enter}')

    expect(screen.queryByRole('dialog', { name: 'URLから挿入' })).not.toBeInTheDocument()
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
