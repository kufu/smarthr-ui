import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EnvironmentProvider, FormControl, IntlProvider } from 'smarthr-ui'
import { describe, expect, it } from 'vitest'

import { RichTextEditor } from '../RichTextEditor/RichTextEditor'

import type { RichTextJSON } from '../types'
import type { ReactNode } from 'react'

const Wrapper = ({ children }: { children: ReactNode }) => (
  <IntlProvider locale="ja">
    <EnvironmentProvider>{children}</EnvironmentProvider>
  </IntlProvider>
)

const H1_DOC: RichTextJSON = {
  type: 'doc',
  content: [{ type: 'heading', attrs: { level: 1 }, content: [{ type: 'text', text: '見出し' }] }],
}

const renderAllLevels = async () => {
  render(
    <FormControl label="エディタのラベル">
      <RichTextEditor features={['heading']} />
    </FormControl>,
    { wrapper: Wrapper },
  )
  await waitFor(() => expect(screen.getByRole('textbox')).toBeInTheDocument())
}

const selectOption = async (user: ReturnType<typeof userEvent.setup>, name: string) => {
  await user.click(screen.getByRole('button', { name: /^段落スタイル:/ }))
  await user.click(screen.getByRole('option', { name }))
  // 選択後の本文へのフォーカスは Tiptap が次のフレームで行う。続けて開き直すと、
  // 遅れて本文へ移ったフォーカスでドロップダウンが閉じる
  await act(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

const renderEditor = async () => {
  render(
    <FormControl label="エディタのラベル">
      <RichTextEditor defaultValue={H1_DOC} features={['heading']} headingLevels={[2, 3]} />
    </FormControl>,
    {
      wrapper: Wrapper,
    },
  )
  await waitFor(() => expect(screen.getByRole('textbox')).toBeInTheDocument())
}

describe('HeadingDropdown', () => {
  it('許可外のレベルの見出しでも現在の書式を表示する', async () => {
    await renderEditor()

    expect(screen.getByRole('button', { name: '段落スタイル: 見出し1' })).toBeInTheDocument()
  })

  it('選択肢は許可レベルだけ出す', async () => {
    const user = userEvent.setup()
    await renderEditor()

    await user.click(screen.getByRole('button', { name: '段落スタイル: 見出し1' }))

    const listbox = screen.getByRole('listbox')
    expect(within(listbox).getByRole('option', { name: '標準テキスト' })).toBeInTheDocument()
    expect(within(listbox).getByRole('option', { name: '見出し2' })).toBeInTheDocument()
    expect(within(listbox).getByRole('option', { name: '見出し3' })).toBeInTheDocument()
    expect(within(listbox).queryByRole('option', { name: '見出し1' })).not.toBeInTheDocument()
    expect(within(listbox).queryByRole('option', { name: '見出し4' })).not.toBeInTheDocument()
  })
})

describe('HeadingDropdown の適用', () => {
  it('同じ見出しを2回選んでも解除されない', async () => {
    const user = userEvent.setup()
    await renderAllLevels()

    await selectOption(user, '見出し1')
    expect(document.querySelector('.ProseMirror h1')).not.toBeNull()

    await selectOption(user, '見出し1')
    expect(document.querySelector('.ProseMirror h1')).not.toBeNull()
  })

  it('別のレベルを選ぶと切り替わる', async () => {
    const user = userEvent.setup()
    await renderAllLevels()

    await selectOption(user, '見出し1')
    await selectOption(user, '見出し2')

    expect(document.querySelector('.ProseMirror h1')).toBeNull()
    expect(document.querySelector('.ProseMirror h2')).not.toBeNull()
  })

  it('標準テキストを選ぶと段落に戻る', async () => {
    const user = userEvent.setup()
    await renderAllLevels()

    await selectOption(user, '見出し1')
    await selectOption(user, '標準テキスト')

    expect(document.querySelector('.ProseMirror h1')).toBeNull()
    expect(document.querySelector('.ProseMirror p')).not.toBeNull()
  })

  describe('溢れて tabIndex を持つ listbox 自身にフォーカスがあるとき', () => {
    const openAndFocusListbox = async (user: ReturnType<typeof userEvent.setup>) => {
      await renderAllLevels()
      const trigger = screen.getByRole('button', { name: /^段落スタイル:/ })
      await user.click(trigger)
      const listbox = screen.getByRole('listbox')
      // jsdom にはレイアウトが無く Scroller の溢れ検知が働かないため、溢れたときに設定される tabIndex を直接再現する
      listbox.setAttribute('tabindex', '0')
      listbox.focus()
      expect(listbox).toHaveFocus()

      return trigger
    }

    it.each([['Escape'], ['Tab']])('%s で閉じて、トリガーにフォーカスが戻る', async (key) => {
      const user = userEvent.setup()
      const trigger = await openAndFocusListbox(user)

      await user.keyboard(`{${key}}`)

      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(trigger).toHaveFocus()
    })

    it('option 上の Escape は二重に処理されず、閉じてトリガーにフォーカスが戻る', async () => {
      const user = userEvent.setup()
      await renderAllLevels()
      const trigger = screen.getByRole('button', { name: /^段落スタイル:/ })
      await user.click(trigger)
      screen.getAllByRole('option')[0].focus()

      await user.keyboard('{Escape}')

      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
      expect(trigger).toHaveFocus()
    })
  })
})
