import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'

import { IntlProvider } from '../../../../intl'
import { FormControl } from '../../../FormGroup'

import { MultiCombobox } from './MultiCombobox'

import type { ComboboxItem } from '../types'
import type { ComponentPropsWithRef } from 'react'

describe('SingleCombobox', () => {
  beforeEach(() => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0)
      return 0
    })
  })

  const combobox = () => screen.getByRole('combobox', { name: 'コンボボックス' })
  const listbox = () => screen.queryByRole('listbox')
  const deleteButtons = () => screen.getAllByRole('button', { name: /を削除$/ })

  const template = ({
    name,
    items,
    selectedItems,
    ...rest
  }: Partial<ComponentPropsWithRef<typeof MultiCombobox>>) => (
    <IntlProvider locale="ja">
      <form>
        <FormControl label="コンボボックス">
          <MultiCombobox
            {...rest}
            name={name || 'default'}
            selectedItems={
              selectedItems !== undefined
                ? selectedItems
                : [{ label: 'option 1', value: 'value-1' }]
            }
            items={
              items || [
                { label: 'option 1', value: 'value-1' },
                { label: 'option 2', value: 'value-2' },
                { label: 'option 3', value: 'value-3' },
                { label: 'option 4', value: 'value-4' },
                { label: 'option 5', value: 'value-5' },
              ]
            }
          />
        </FormControl>
      </form>
    </IntlProvider>
  )

  it('アイテムを選択できること', async () => {
    const onSelect = vi.fn()
    render(template({ onSelect }))

    // コンボボックスをクリックしてリストボックスを表示
    await userEvent.click(combobox())
    expect(combobox()).toHaveFocus()
    expect(screen.queryByRole('listbox')).toBeInTheDocument()

    // リストボックスからアイテムを2種続けて選択して、選択イベントの発火を確認
    await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
    expect(onSelect).toHaveBeenCalledWith({ label: 'option 2', value: 'value-2' })
    await userEvent.click(screen.getByRole('option', { name: 'option 4' }))
    expect(onSelect).toHaveBeenCalledWith({ label: 'option 4', value: 'value-4' })

    // リストボックスは開かれたままになっている
    expect(screen.queryByRole('listbox')).toBeInTheDocument()
    // 選択によってオプションボタンが再レンダリングされても、フォーカスがコンボボックスに残っていること
    expect(combobox()).toHaveFocus()
  })

  it('アイテムを選択解除できること', async () => {
    const onDelete = vi.fn()
    render(
      template({
        selectedItems: [
          { label: 'option 1', value: 'value-1' },
          { label: 'option 3', value: 'value-3' },
        ],
        onDelete,
      }),
    )

    // 削除ボタンをクリックすると、クリックしたアイテムが onDelete で渡される
    await userEvent.click(deleteButtons()[0])
    expect(onDelete).toHaveBeenCalledWith({ label: 'option 1', value: 'value-1' })
    await userEvent.click(deleteButtons()[1])
    expect(onDelete).toHaveBeenCalledWith({ label: 'option 3', value: 'value-3' })
  })

  it('リストボックスを開閉できること', async () => {
    render(template({}))

    // クリックで開く
    await userEvent.click(combobox())
    expect(listbox()).toBeInTheDocument()

    // 外側クリックで閉じる
    await userEvent.click(document.body)
    expect(listbox()).not.toBeInTheDocument()

    // 再度クリックで開く
    await userEvent.click(combobox())
    expect(listbox()).toBeInTheDocument()

    // ESCで閉じる
    await userEvent.keyboard('{escape}')
    expect(listbox()).not.toBeInTheDocument()
  })

  it('入力途中の文字列がある状態で閉じると、再度開いたときに文字列が残っていないこと', async () => {
    render(template({}))

    // 検索文字列を入力する
    await userEvent.click(combobox())
    await userEvent.type(combobox(), 'option')
    expect(combobox()).toHaveValue('option')

    // 何も選択せずに外側クリックで閉じる
    await userEvent.click(document.body)
    expect(listbox()).not.toBeInTheDocument()

    // 再度開いても入力値が残っていないこと
    await userEvent.click(combobox())
    expect(combobox()).toHaveValue('')
    expect(screen.getAllByRole('option')).toHaveLength(5)
  })

  it('リストボックスが展開されているときのESCキー入力はdocumentまで伝搬せず、閉じているときは伝搬すること', async () => {
    const handleDocumentKeyDown = vi.fn()
    document.addEventListener('keydown', handleDocumentKeyDown)

    try {
      render(template({}))

      await userEvent.click(combobox())
      expect(listbox()).toBeInTheDocument()

      // 1回目のESC: リストボックスを閉じるだけで、documentへは伝搬しない
      await userEvent.keyboard('{escape}')
      expect(listbox()).not.toBeInTheDocument()
      expect(handleDocumentKeyDown).not.toHaveBeenCalled()

      // 2回目のESC: リストボックスは既に閉じているため、documentまで伝搬する
      await userEvent.keyboard('{escape}')
      expect(handleDocumentKeyDown).toHaveBeenCalledTimes(1)
    } finally {
      document.removeEventListener('keydown', handleDocumentKeyDown)
    }
  })

  it('コンボボックスがフォーカスされていないときに選択解除ボタンを押下してもリストボックスが表示されないこと', async () => {
    const onDelete = vi.fn()
    render(template({ onDelete }))

    // 選択解除ボタンをクリックしてもリストボックスが表示されないことを確認
    await userEvent.click(deleteButtons()[0])
    expect(listbox()).not.toBeInTheDocument()
  })

  it('disableFilteringがtrueの場合、入力値に一致しないitemsも絞り込まれず表示されること', async () => {
    render(template({ selectedItems: [], disableFiltering: true }))

    await userEvent.click(combobox())
    await userEvent.type(combobox(), 'option 2')
    expect(screen.getAllByRole('option')).toHaveLength(5)
  })

  it('新しいアイテムを追加できること', async () => {
    const onAdd = vi.fn()
    render(template({ onAdd, creatable: true, selectedItems: [] }))

    // コンボボックスをクリックしてリストボックスを表示
    await userEvent.click(combobox())
    expect(listbox()).toBeInTheDocument()

    // 新しいアイテムを入力する
    await userEvent.type(combobox(), '新しいアイテム')
    expect(listbox()).toHaveTextContent('「新しいアイテム」を追加')

    // 新しいアイテムをクリックして、追加イベントの発火を確認
    await userEvent.click(screen.getByRole('option', { name: '「新しいアイテム」を追加' }))
    expect(onAdd).toHaveBeenCalledWith('新しいアイテム')
  })

  it('deletable でないコンボボックスアイテムは削除できないこと', async () => {
    const onDelete = vi.fn()
    render(
      template({
        selectedItems: [
          { label: 'option 1', value: 'value-1', deletable: false },
          { label: 'option 2', value: 'value-2', deletable: true },
          { label: 'option 3', value: 'value-3', deletable: false },
        ],
        onDelete,
      }),
    )

    // 選択中のアイテムは3つあるが、削除ボタンは1つしか表示されていない
    expect(deleteButtons()).toHaveLength(1)

    // その1つをクリックした場合、deletable なアイテムで onDelete が呼ばれる
    await userEvent.click(deleteButtons()[0])
    expect(onDelete).toHaveBeenCalledWith({ label: 'option 2', value: 'value-2', deletable: true })
  })

  it('disabled なコンボボックスではアイテムの選択・解除ができないこと', async () => {
    const onDelete = vi.fn()
    render(template({ onDelete, disabled: true }))

    // コンボボックスをクリックしてもリストボックスが表示されないことを確認
    await userEvent.click(combobox())
    expect(listbox()).not.toBeInTheDocument()

    // 選択解除ボタンをクリックしても onDelete が呼ばれないことを確認
    await userEvent.click(deleteButtons()[0])
    expect(onDelete).not.toHaveBeenCalled()
  })

  it('キーボードでリストボックスからアイテムを追加できること', async () => {
    const onSelect = vi.fn()
    render(template({ onSelect, selectedItems: [] }))

    await userEvent.keyboard('{tab}')
    await userEvent.keyboard('{arrowdown}')
    await userEvent.keyboard('{arrowdown}')
    await userEvent.keyboard('{arrowdown}')
    await userEvent.keyboard('{enter}')
    expect(onSelect).toHaveBeenCalledWith({ label: 'option 3', value: 'value-3' })

    await userEvent.keyboard('{arrowup}')
    await userEvent.keyboard('{arrowup}')
    await userEvent.keyboard('{arrowup}')
    await userEvent.keyboard('{arrowup}')
    await userEvent.keyboard('{enter}')
    expect(onSelect).toHaveBeenCalledWith({ label: 'option 4', value: 'value-4' })
  })

  it('キーボードでリストボックスからアイテムを削除できること', async () => {
    const onDelete = vi.fn()
    render(
      template({
        selectedItems: [
          { label: 'option 1', value: 'value-1' },
          { label: 'option 2', value: 'value-2' },
          { label: 'option 3', value: 'value-3' },
        ],
        onDelete,
      }),
    )

    // リストボックスを開く
    await userEvent.keyboard('{tab}')

    // 下矢印キーで選択中アイテムに移動し、Enter キーで削除できること
    await userEvent.keyboard('{arrowdown}')
    await userEvent.keyboard('{enter}')
    await userEvent.keyboard('{arrowdown}')
    await userEvent.keyboard('{enter}')
    await userEvent.keyboard('{arrowdown}')
    await userEvent.keyboard('{enter}')
    expect(onDelete).toHaveBeenCalledWith({ label: 'option 1', value: 'value-1' })
    expect(onDelete).toHaveBeenCalledWith({ label: 'option 2', value: 'value-2' })
    expect(onDelete).toHaveBeenCalledWith({ label: 'option 3', value: 'value-3' })
  })

  it('キーボードで選択中アイテムのフォーカス移動ができること', async () => {
    render(
      template({
        selectedItems: [
          { label: 'option 1', value: 'value-1' },
          { label: 'option 2', value: 'value-2' },
          { label: 'option 3', value: 'value-3' },
        ],
      }),
    )

    // リストボックスを開く
    await userEvent.keyboard('{tab}')

    // 適当にキー入力
    await userEvent.keyboard('ops')

    // カーソルを左に移動をしても、キャレットがテキストの先頭にない間は削除ボタンにフォーカスが移動しないこと
    await userEvent.keyboard('{arrowleft}')
    expect(deleteButtons()[2]).not.toHaveFocus()
    await userEvent.keyboard('{arrowleft}')
    expect(deleteButtons()[2]).not.toHaveFocus()
    await userEvent.keyboard('{arrowleft}')
    expect(deleteButtons()[2]).not.toHaveFocus()

    // キャレットが先頭にある状態でカーソルを左に移動すると、末尾の削除ボタンにフォーカスが移動すること
    await userEvent.keyboard('{arrowleft}')
    expect(deleteButtons()[2]).toHaveFocus()

    // 削除ボタンにフォーカスがある状態でさらに手前の削除ボタンに移動できること
    await userEvent.keyboard('{arrowleft}')
    expect(deleteButtons()[1]).toHaveFocus()
    await userEvent.keyboard('{arrowleft}')
    expect(deleteButtons()[0]).toHaveFocus()

    // 一番手前の削除ボタンにフォーカスがある場合は、左矢印キーを押下してもこれ以上フォーカス移動できないこと
    await userEvent.keyboard('{arrowleft}')
    expect(deleteButtons()[0]).toHaveFocus()

    // 末尾日の削除ボタンにフォーカスがある場合、右矢印キーを押下すると input いフォーカスが移動すること
    await userEvent.keyboard('{arrowright}')
    await userEvent.keyboard('{arrowright}')
    await userEvent.keyboard('{arrowright}')
    expect(deleteButtons()[2]).not.toHaveFocus()
    expect(combobox()).toHaveFocus()
  })

  it('キーボードで選択中アイテムにフォーカス移動して削除できること', async () => {
    const onDelete = vi.fn()
    render(
      template({
        selectedItems: [
          { label: 'option 1', value: 'value-1' },
          { label: 'option 2', value: 'value-2' },
        ],
        onDelete,
      }),
    )

    // リストボックスを開く
    await userEvent.keyboard('{tab}')

    // 選択中のアイテムにフォーカスを移動
    await userEvent.keyboard('{arrowleft}')
    expect(deleteButtons()[1]).toHaveFocus()

    // Enter キーで削除
    await userEvent.keyboard('{enter}')
    expect(onDelete).toHaveBeenCalledWith({ label: 'option 2', value: 'value-2' })
  })

  it('Backspaceキーでアイテムを削除できること', async () => {
    const onDelete = vi.fn()
    render(
      template({
        selectedItems: [
          { label: 'option 1', value: 'value-1' },
          { label: 'option 2', value: 'value-2' },
        ],
        onDelete,
      }),
    )

    // リストボックスを開く
    await userEvent.keyboard('{tab}')

    // Backspace キーで末尾のアイテムが削除されること
    await userEvent.keyboard('{backspace}')
    expect(onDelete).toHaveBeenCalledWith({ label: 'option 2', value: 'value-2' })

    // Backspace によって削除した末尾アイテムはテキスト化されること
    expect(combobox()).toHaveValue('option 2')
  })

  it('BackspaceキーでReactNodeアイテムを削除すると、入力値にlabelTextが復元されること', async () => {
    const onDelete = vi.fn()
    const element = <span>アイコン付きラベル</span>
    render(
      template({
        selectedItems: [
          { label: 'option 1', value: 'value-1' },
          { label: element, value: 'value-2', labelText: 'ラベル2' },
        ],
        onDelete,
      }),
    )

    // リストボックスを開く
    await userEvent.keyboard('{tab}')

    // Backspace キーで末尾のアイテム(ReactNodeラベル)が削除されること
    await userEvent.keyboard('{backspace}')
    expect(onDelete).toHaveBeenCalledWith({
      label: element,
      value: 'value-2',
      labelText: 'ラベル2',
    })

    // Backspace によって削除した末尾アイテムはlabelTextとしてテキスト化されること
    expect(combobox()).toHaveValue('ラベル2')
  })

  it('制御時、selectedItems が外部から更新されると選択済みチップの表示が切り替わる', () => {
    const { rerender } = render(
      template({
        selectedItems: [{ label: 'option 1', value: 'value-1' }],
      }),
    )

    expect(screen.getByText('option 1')).toBeInTheDocument()
    expect(screen.queryByText('option 2')).not.toBeInTheDocument()

    rerender(
      template({
        selectedItems: [{ label: 'option 2', value: 'value-2' }],
      }),
    )

    expect(screen.queryByText('option 1')).not.toBeInTheDocument()
    expect(screen.getByText('option 2')).toBeInTheDocument()
  })

  it('制御時、selectedItems が空の場合のみ required 属性が付与される', () => {
    const { rerender } = render(
      template({
        selectedItems: [],
        required: true,
      }),
    )

    expect(combobox()).toBeRequired()

    rerender(
      template({
        selectedItems: [{ label: 'option 1', value: 'value-1' }],
        required: true,
      }),
    )

    expect(combobox()).not.toBeRequired()
  })

  it('制御時、selectedItems が空の場合のみ placeholder が表示される', () => {
    const { rerender } = render(
      template({
        selectedItems: [],
        placeholder: 'プレースホルダー',
      }),
    )

    expect(screen.getByText('プレースホルダー')).toBeInTheDocument()

    rerender(
      template({
        selectedItems: [{ label: 'option 1', value: 'value-1' }],
        placeholder: 'プレースホルダー',
      }),
    )

    expect(screen.queryByText('プレースホルダー')).not.toBeInTheDocument()
  })

  describe('非制御(uncontrolled)', () => {
    const items = [
      { label: 'option 1', value: 'value-1' },
      { label: 'option 2', value: 'value-2' },
    ]

    it('selectedItems を指定しない場合、アイテムを選択するとチップが追加される', async () => {
      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox name="default" items={items} />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 1' }))

      expect(within(screen.getByRole('listitem')).getByText('option 1')).toBeInTheDocument()
    })

    it('defaultSelectedItems を指定した場合、初期表示にチップが反映される', () => {
      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                items={items}
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      expect(screen.getByText('option 1')).toBeInTheDocument()
    })

    it('非制御の場合、削除ボタンでチップが削除される', async () => {
      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                items={items}
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(deleteButtons()[0])

      expect(screen.queryByText('option 1')).not.toBeInTheDocument()
    })

    it('selectedItems と onChangeSelected を指定した場合(制御)、操作だけでは表示が変わらない', async () => {
      const onChangeSelected = vi.fn()

      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                selectedItems={[]}
                onChangeSelected={onChangeSelected}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 1' }))

      expect(onChangeSelected).toHaveBeenCalledWith([{ label: 'option 1', value: 'value-1' }])
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
    })

    it('非制御で選択を変更後、form.reset()を呼ぶとdefaultSelectedItemsに戻ること', async () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
      await userEvent.keyboard('{escape}')
      expect(screen.getByText('option 1')).toBeInTheDocument()
      expect(screen.getByText('option 2')).toBeInTheDocument()

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(screen.getByText('option 1')).toBeInTheDocument()
      expect(screen.queryByText('option 2')).not.toBeInTheDocument()
    })

    it('非制御でdefaultSelectedItemsを指定しない場合、form.reset()を呼ぶと未選択に戻ること', async () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox name="default" items={items} />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 1' }))
      await userEvent.keyboard('{escape}')
      expect(screen.getByText('option 1')).toBeInTheDocument()

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(screen.queryByText('option 1')).not.toBeInTheDocument()
    })

    it('form.reset()で選択状態が変わる場合、onChangeSelectedがdefaultSelectedItemsで呼ばれること', async () => {
      const onChangeSelected = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                onChangeSelected={onChangeSelected}
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
      onChangeSelected.mockClear()

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(onChangeSelected).toHaveBeenCalledTimes(1)
      expect(onChangeSelected).toHaveBeenCalledWith([{ label: 'option 1', value: 'value-1' }])
    })

    it('form.reset()で選択状態が変わらない場合、onChangeSelectedは呼ばれないこと', async () => {
      const onChangeSelected = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                onChangeSelected={onChangeSelected}
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(onChangeSelected).not.toHaveBeenCalled()
    })

    it('制御時(selectedItems指定)は、form.reset()を呼んでも表示が変わらないこと', async () => {
      const ControlledComboboxWrapper = () => {
        const [selectedItems, setSelectedItems] = useState<Array<ComboboxItem<string>>>([
          { label: 'option 2', value: 'value-2' },
        ])

        return (
          <IntlProvider locale="ja">
            <form>
              <FormControl label="コンボボックス">
                <MultiCombobox
                  name="default"
                  selectedItems={selectedItems}
                  onChangeSelected={setSelectedItems}
                  items={items}
                />
              </FormControl>
            </form>
          </IntlProvider>
        )
      }

      const { container } = render(<ControlledComboboxWrapper />)

      expect(screen.getByText('option 2')).toBeInTheDocument()

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(screen.getByText('option 2')).toBeInTheDocument()
    })

    it('onResetでpreventDefault()が呼ばれた場合、選択状態が変更されないこと', async () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form onReset={(e) => e.preventDefault()}>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
      await userEvent.keyboard('{escape}')
      expect(screen.getByText('option 1')).toBeInTheDocument()
      expect(screen.getByText('option 2')).toBeInTheDocument()

      // HINT: resetFrame(requestAnimationFrame)での判定が、ネイティブイベントのtarget phaseと
      // Reactの合成イベント(onReset, bubble phase)の実行順序に依存するテストのため、
      // 同期実行する通常モックではなく実際の非同期なrequestAnimationFrameで検証する。
      // ただしjsdom環境ではonResetのディスパッチがtarget phaseと同期的に完結するため、
      // resetFrameをqueueMicrotaskにしてもこのテストは通ってしまう(デグレを検知できない)。
      // 実ブラウザでのみ、ネイティブのbutton[type=reset]操作時にonResetのディスパッチが
      // 1フレーム以上遅延する現象を実機で確認し、requestAnimationFrameでの対応が必要と判断した
      vi.spyOn(window, 'requestAnimationFrame').mockRestore()

      await act(async () => {
        container.querySelector('form')!.reset()
        await new Promise((resolve) => requestAnimationFrame(resolve))
      })

      expect(screen.getByText('option 1')).toBeInTheDocument()
      expect(screen.getByText('option 2')).toBeInTheDocument()
    })

    it('選択状態を変更していない場合でも、form.reset()で検索文字列がクリアされ、onChangeInputが一度だけ呼ばれること', async () => {
      const onChangeInput = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                onChangeInput={onChangeInput}
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.type(combobox(), 'option')
      expect(combobox()).toHaveValue('option')
      onChangeInput.mockClear()

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(combobox()).toHaveValue('')
      expect(onChangeInput).toHaveBeenCalledTimes(1)
    })

    it('選択状態が変わる場合、form.reset()でonChangeInputが重複して呼ばれないこと', async () => {
      const onChangeInput = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                onChangeInput={onChangeInput}
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
      await userEvent.keyboard('{escape}')
      await userEvent.type(combobox(), 'option')
      onChangeInput.mockClear()

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(combobox()).toHaveValue('')
      expect(onChangeInput).toHaveBeenCalledTimes(1)
    })
  })

  describe('hidden inputのイベント', () => {
    const items = [
      { label: 'option 1', value: 'value-1' },
      { label: 'option 2', value: 'value-2' },
    ]

    // HINT: イベント発火時点のFormDataを記録し、最新の値が反映された後に発火していることも検証する
    const setup = (props: Partial<ComponentPropsWithRef<typeof MultiCombobox>> = {}) => {
      const events: Array<[string, FormDataEntryValue[]]> = []
      const record = (e: Event) => {
        const target = e.target as HTMLInputElement

        if (target.name === 'department') {
          events.push([e.type, new FormData(target.form!).getAll('department')])
        }
      }
      const element = (override: typeof props = {}) => (
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox {...props} {...override} name="department" items={items} />
            </FormControl>
          </form>
        </IntlProvider>
      )
      const { container, rerender } = render(element())
      const form = container.querySelector('form')!

      ;['input', 'change', 'focusout'].forEach((type) => form.addEventListener(type, record))

      return { events, form, rerender: (override: typeof props) => rerender(element(override)) }
    }

    it('選択・削除時に、値が反映された状態でinput・changeが発火すること', async () => {
      const { events } = setup()

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 1' }))
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
      expect(events).toEqual([
        ['input', ['value-1']],
        ['change', ['value-1']],
        ['input', ['value-1', 'value-2']],
        ['change', ['value-1', 'value-2']],
      ])

      events.length = 0
      await userEvent.click(deleteButtons()[0])
      expect(events).toEqual([
        ['input', ['value-2']],
        ['change', ['value-2']],
      ])
    })

    it('フォーカスが外れた時にfocusoutが1度だけ発火すること', async () => {
      const { events } = setup()

      await userEvent.click(combobox())
      await userEvent.click(document.body)
      expect(events).toEqual([['focusout', ['']]])
    })

    it('Escapeで候補を閉じただけでは発火せず、その後フォーカスが外れた時にfocusoutが発火すること', async () => {
      const { events } = setup({ defaultSelectedItems: items })

      await userEvent.click(combobox())
      await userEvent.keyboard('{Escape}')
      expect(events).toEqual([])

      await userEvent.keyboard('{Backspace}')
      await waitFor(() =>
        expect(events).toEqual([
          ['input', ['value-1']],
          ['change', ['value-1']],
        ]),
      )

      events.length = 0
      await userEvent.tab()
      expect(events).toEqual([['focusout', ['value-1']]])
    })

    it('コンポーネント内の削除ボタンへフォーカスが移っただけではfocusoutが発火しないこと', async () => {
      const { events } = setup({ defaultSelectedItems: items })

      await userEvent.click(combobox())
      await userEvent.keyboard('{Escape}{ArrowLeft}')
      expect(deleteButtons()).toContain(document.activeElement)
      expect(events).toEqual([])

      await userEvent.click(document.body)
      expect(events).toEqual([['focusout', ['value-1', 'value-2']]])
    })

    it('候補を閉じた状態で削除ボタンを押した場合も、値が反映された後にfocusoutが1度だけ発火すること', async () => {
      const { events } = setup({ defaultSelectedItems: items })

      await userEvent.click(deleteButtons()[0])
      await userEvent.click(document.body)
      await waitFor(() =>
        expect(events).toEqual([
          ['input', ['value-2']],
          ['change', ['value-2']],
          ['focusout', ['value-2']],
        ]),
      )
    })

    it('親からの値の変更では発火しないこと', () => {
      const { events, form, rerender } = setup({ selectedItems: [items[0]] })

      rerender({ selectedItems: items })
      expect(new FormData(form).getAll('department')).toEqual(['value-1', 'value-2'])
      expect(events).toEqual([])
    })

    it('未選択の場合、hidden inputのfocus()で検索用のテキストボックスにフォーカスが移ること', () => {
      const { form } = setup()

      // HINT: フォームライブラリは、検証エラーのある項目をform.elementsから探してfocus()を呼ぶ
      ;(form.elements.namedItem('department') as HTMLInputElement).focus()
      expect(combobox()).toHaveFocus()
    })

    it('選択によってhidden inputが増えても、どのhidden inputのfocus()でもフォーカスが移ること', () => {
      const { form } = setup({ selectedItems: items })
      const inputs = Array.from(form.elements).filter(
        (element): element is HTMLInputElement =>
          element instanceof HTMLInputElement && element.name === 'department',
      )

      expect(inputs).toHaveLength(2)
      inputs.forEach((input) => {
        combobox().blur()
        input.focus()
        expect(combobox()).toHaveFocus()
      })
    })
  })

  describe('FormData', () => {
    const items = [
      { label: 'option 1', value: 'value-1' },
      { label: 'option 2', value: 'value-2' },
    ]

    it('検索用のinputにはnameが設定されず、検索文字列がFormDataに含まれないこと', async () => {
      const { container } = render(template({ name: 'department' }))

      await userEvent.type(combobox(), 'option')

      expect(combobox()).not.toHaveValue('')
      expect(combobox()).not.toHaveAttribute('name')

      const formData = new FormData(container.querySelector('form')!)

      expect(Array.from(new Set(formData.keys()))).toEqual(['department'])
    })

    it('選択済みの場合、選択値を持つhidden inputがnameでFormDataから複数取得できること', () => {
      const { container } = render(
        template({
          name: 'department',
          selectedItems: [
            { label: 'option 1', value: 'value-1' },
            { label: 'option 2', value: 'value-2' },
          ],
        }),
      )

      const formData = new FormData(container.querySelector('form')!)

      expect(formData.getAll('department')).toEqual(['value-1', 'value-2'])
    })

    it('非制御(uncontrolled)で削除後、hidden inputの値が空文字でFormDataから取得できること', async () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                name="default"
                items={items}
                defaultSelectedItems={[{ label: 'option 1', value: 'value-1' }]}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(deleteButtons()[0])

      const formData = new FormData(container.querySelector('form')!)

      expect(formData.getAll('default')).toEqual([''])
    })

    it('未選択の場合、hidden inputの値が空文字でFormDataから取得できること', () => {
      const { container } = render(template({ name: 'department', selectedItems: [] }))

      const formData = new FormData(container.querySelector('form')!)

      expect(formData.get('department')).toBe('')
    })

    it('name を指定しない場合、hidden inputがレンダリングされないこと', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              {/* eslint-disable-next-line smarthr-ui/a11y-input-has-name-attribute */}
              <MultiCombobox
                selectedItems={[{ label: 'option 1', value: 'value-1' }]}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      expect(container.querySelectorAll('input[type="hidden"]')).toHaveLength(0)
    })

    it('nameに利用者自身が`[]`を付けた場合、そのまま使われ二重にならないこと', () => {
      const { container } = render(
        template({
          name: 'department[]',
          selectedItems: [{ label: 'option 1', value: 'value-1' }],
        }),
      )

      const formData = new FormData(container.querySelector('form')!)

      expect(formData.getAll('department[]')).toEqual(['value-1'])

      // eslint-disable-next-line smarthr/best-practice-for-nested-attributes-array-index -- 二重に[]が付かないことを確認するテスト用セレクタであり、実際のname属性ではない
      const doubledNameSelector = 'input[type="hidden"][name="department[][]"]'
      expect(container.querySelector(doubledNameSelector)).not.toBeInTheDocument()
    })

    it('disabledの場合、hidden inputにもdisabledが反映されること', () => {
      const { container } = render(template({ name: 'department', disabled: true }))

      const hiddenInput = container.querySelector('input[type="hidden"][name="department"]')

      expect(hiddenInput).toBeDisabled()
    })

    it('requiredかつ選択項目が無い場合、検索文字列を入力しただけではフォームの妥当性を満たさないこと', async () => {
      render(template({ required: true, selectedItems: [] }))

      await userEvent.type(combobox(), 'option')

      expect(combobox()).toHaveProperty('validity.valid', false)
    })

    it('requiredでも選択項目があれば検索用テキストボックスの妥当性を満たすこと', () => {
      render(template({ required: true }))

      expect(combobox()).toHaveProperty('validity.valid', true)
    })

    it('titleが指定されている場合、requiredの妥当性エラーメッセージにtitleの値が使われること', () => {
      render(
        template({
          required: true,
          selectedItems: [],
          title: '少なくとも1つ選択してください',
        }),
      )

      expect(combobox()).toHaveProperty('validationMessage', '少なくとも1つ選択してください')
    })

    it('titleが指定されていない場合、requiredの妥当性エラーメッセージにデフォルトの文言が使われること', () => {
      render(template({ required: true, selectedItems: [] }))

      expect(combobox()).toHaveProperty('validationMessage', '1つ以上選択してください')
    })

    it('form属性で外部のformと関連付けた場合、hidden input・検索用inputともにその外部formに関連付けられること', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form id="external-form" />
          <form>
            <FormControl label="コンボボックス">
              <MultiCombobox
                form="external-form"
                name="department"
                selectedItems={[{ label: 'option 1', value: 'value-1' }]}
                items={[{ label: 'option 1', value: 'value-1' }]}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      const formData = new FormData(container.querySelector('#external-form') as HTMLFormElement)

      expect(formData.getAll('department')).toEqual(['value-1'])
      expect(combobox()).toHaveAttribute('form', 'external-form')
    })
  })
})
