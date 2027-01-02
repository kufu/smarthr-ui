import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'

import { IntlProvider } from '../../../../intl'
import { FormControl } from '../../../FormGroup'

import { SingleCombobox } from './SingleCombobox'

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
  const clearButton = () => screen.getByRole('button', { name: 'クリア' })

  const template = ({
    name,
    items,
    selectedItem,
    ...rest
  }: Partial<ComponentPropsWithRef<typeof SingleCombobox>>) => (
    <IntlProvider locale="ja">
      <form>
        <FormControl label="コンボボックス">
          <SingleCombobox
            {...rest}
            name={name || 'default'}
            selectedItem={
              selectedItem !== undefined ? selectedItem : { label: 'option 1', value: 'value-1' }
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

    // リストボックスからアイテムを選択して、選択イベントの発火を確認
    await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
    expect(onSelect).toHaveBeenCalledWith({ label: 'option 2', value: 'value-2' })
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    // 選択によってオプションボタンがDOMから消えても、フォーカスがコンボボックスに残っていること
    expect(combobox()).toHaveFocus()
  })

  it('アイテムを選択解除できること', async () => {
    const onClear = vi.fn()
    render(template({ onClear }))

    // 削除ボタンをクリックして削除イベントの発火を確認
    await userEvent.click(clearButton())
    expect(onClear).toHaveBeenCalledWith()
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

  it('未選択のままblurすると、入力値がクリアされて未選択の表示に戻ること', async () => {
    const onChangeInput = vi.fn()
    render(template({ selectedItem: null, onChangeInput }))

    // 入力すると絞り込まれる
    await userEvent.click(combobox())
    await userEvent.type(combobox(), 'option 2')
    expect(screen.getAllByRole('option')).toHaveLength(1)

    // 外側クリックでblurする
    await userEvent.click(document.body)
    expect(listbox()).not.toBeInTheDocument()

    // blurすると手入力値が破棄され、未選択の表示(空)に戻ること
    expect(combobox()).toHaveValue('')

    // 制御コンポーネントとして検索語を管理する親にも、クリアされたことが通知されること
    expect(onChangeInput).toHaveBeenLastCalledWith(
      expect.objectContaining({ target: expect.objectContaining({ value: '' }) }),
    )

    // 再度フォーカスしたとき、絞り込みも解除されすべての選択肢が表示されること
    await userEvent.click(combobox())
    expect(screen.getAllByRole('option')).toHaveLength(5)
  })

  it('選択済み状態で手入力後にblurすると、入力値が選択中アイテムのラベルに戻ること', async () => {
    render(template({}))

    await userEvent.click(combobox())
    await userEvent.clear(combobox())
    await userEvent.type(combobox(), 'option 2')
    expect(combobox()).toHaveValue('option 2')

    // 外側クリックでblurする
    await userEvent.click(document.body)

    // 選択を変えていないため、入力値が選択中アイテム(option 1)のラベルに戻ること
    expect(combobox()).toHaveValue('option 1')
  })

  it('未選択のままblurしてemptySelectionFallbackItemが選択された場合は、絞り込みが解除されること', async () => {
    // 実際の利用方法を模して、親コンポーネントがselectedItemを状態として管理する
    const FallbackItemComboboxWrapper = () => {
      const [selectedItem, setSelectedItem] = useState<ComboboxItem<string> | null>(null)

      return (
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                selectedItem={selectedItem}
                emptySelectionFallbackItem={{ label: 'option 1', value: 'value-1' }}
                onSelect={setSelectedItem}
                onChangeSelected={setSelectedItem}
                items={[
                  { label: 'option 1', value: 'value-1' },
                  { label: 'option 2', value: 'value-2' },
                  { label: 'option 3', value: 'value-3' },
                ]}
              />
            </FormControl>
          </form>
        </IntlProvider>
      )
    }

    render(<FallbackItemComboboxWrapper />)

    await userEvent.click(combobox())
    await userEvent.type(combobox(), 'option 2')
    expect(screen.getAllByRole('option')).toHaveLength(1)

    // 未選択のままblurするとemptySelectionFallbackItemが選択され、inputの表示値もそのラベルになる
    await userEvent.click(document.body)
    expect(combobox()).toHaveValue('option 1')

    // 選択中アイテムのラベルは手入力値ではないため、絞り込みには使われないこと
    await userEvent.click(combobox())
    expect(screen.getAllByRole('option')).toHaveLength(3)
  })

  it('disableFilteringがtrueの場合、入力値に一致しないitemsも絞り込まれず表示されること', async () => {
    render(template({ selectedItem: null, disableFiltering: true }))

    await userEvent.click(combobox())
    await userEvent.type(combobox(), 'option 2')
    expect(screen.getAllByRole('option')).toHaveLength(5)
  })

  it('disableFilteringにfalseを明示した場合でも、未入力(選択中アイテムのラベル表示のみ)では絞り込まれないこと', async () => {
    render(template({ disableFiltering: false }))

    await userEvent.click(combobox())
    expect(screen.getAllByRole('option')).toHaveLength(5)
  })

  it('コンボボックスがフォーカスされていないときに選択解除ボタンを押下してもリストボックスが表示されること', async () => {
    const onClear = vi.fn()
    render(template({ onClear }))

    // 選択解除ボタンをクリックしてリストボックスが表示されることを確認
    await userEvent.click(clearButton())
    expect(listbox()).toBeInTheDocument()
  })

  it('新しいアイテムを追加できること', async () => {
    const onAdd = vi.fn()
    render(template({ onAdd, creatable: true, selectedItem: null }))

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

  it('creatableで新しく追加したアイテムをselectedItemに指定すると、値・表示が更新されること', async () => {
    const initialItems: Array<ComboboxItem<string>> = [
      { label: 'option 1', value: 'value-1' },
      { label: 'option 2', value: 'value-2' },
    ]

    // 実際の利用方法を模して、親コンポーネントがitems・selectedItemを状態として管理し、
    // onAddで追加された値をitemsに加えた上でselectedItemに指定する
    const CreatableComboboxWrapper = () => {
      const [items, setItems] = useState(initialItems)
      const [selectedItem, setSelectedItem] = useState<ComboboxItem<string> | null>(null)

      return (
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                selectedItem={selectedItem}
                creatable
                onAdd={(value) => {
                  const newItem = { label: value, value }
                  setItems((current) => [...current, newItem])
                  setSelectedItem(newItem)
                }}
                onChangeSelected={setSelectedItem}
                items={items}
              />
            </FormControl>
            {/* 手入力を経由せず外部からselectedItemを差し替えるための操作(実際のアプリでの「別のUIから選択を変更する」相当) */}
            <button
              type="button"
              onClick={() => setSelectedItem(items.find((item) => item.value === 'value-1')!)}
            >
              option 1を外部から選択
            </button>
          </form>
        </IntlProvider>
      )
    }

    render(<CreatableComboboxWrapper />)

    await userEvent.click(combobox())
    await userEvent.type(combobox(), '新しいアイテム')
    await userEvent.click(screen.getByRole('option', { name: '「新しいアイテム」を追加' }))

    // 追加したアイテムがinputの表示値として反映される
    expect(combobox()).toHaveValue('新しいアイテム')

    // 再度リストボックスを開くと、追加したアイテムが選択肢として一覧に含まれ、選択中(aria-selected)であること
    await userEvent.click(combobox())
    expect(screen.getByRole('option', { name: '新しいアイテム' })).toHaveAttribute(
      'aria-selected',
      'true',
    )

    // 手入力を経由せず外部からselectedItemが変わった場合も、inputの表示値が正しく更新されること
    // (レンダー中の同期処理が効いているかの確認になる)
    await userEvent.click(screen.getByRole('button', { name: 'option 1を外部から選択' }))
    expect(combobox()).toHaveValue('option 1')
  })

  it('ReactNodeのアイテムを選択すると、入力値がlabelTextになること', async () => {
    const element = <span>アイコン付きラベル</span>
    const items: Array<ComboboxItem<string>> = [
      { label: 'option 1', value: 'value-1' },
      { label: element, value: 'value-2', labelText: 'ラベル2' },
    ]

    // selectedItemはcontrolledなため、選択結果を反映するためのラッパーを用意する
    const Wrapper = () => {
      const [selectedItem, setSelectedItem] = useState<ComboboxItem<string> | null>(null)

      return (
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                selectedItem={selectedItem}
                onChangeSelected={setSelectedItem}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>
      )
    }

    render(<Wrapper />)

    await userEvent.click(combobox())
    await userEvent.click(screen.getByRole('option', { name: 'アイコン付きラベル' }))

    // ReactNodeの表示内容ではなく、labelTextがinputの値として反映される
    expect(combobox()).toHaveValue('ラベル2')
  })

  it('JSX内の表示内容とは異なるlabelTextで検索されること', async () => {
    const element = <span>アイコン付きラベル</span>
    render(
      template({
        selectedItem: null,
        items: [
          { label: 'option 1', value: 'value-1' },
          { label: element, value: 'value-2', labelText: '検索用テキスト' },
        ],
      }),
    )

    await userEvent.click(combobox())
    // JSXの表示内容(「アイコン付きラベル」)には含まれない、labelTextの方の文字列で検索する
    await userEvent.type(combobox(), '検索用')

    // labelTextに一致するアイテムが検索結果に残り、一致しないアイテムは除外されること
    expect(screen.getByRole('option', { name: 'アイコン付きラベル' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: 'option 1' })).not.toBeInTheDocument()
  })

  it('creatableで入力値が既存アイテムのlabelTextと一致する場合、新規追加候補が出ないこと', async () => {
    const onAdd = vi.fn()
    render(
      template({
        onAdd,
        creatable: true,
        selectedItem: null,
        items: [{ label: 'option 1', value: 'value-1' }],
      }),
    )

    await userEvent.click(combobox())
    await userEvent.type(combobox(), 'option 1')

    // 既存アイテムのlabelText(未指定のためlabel)と完全一致するため、新規追加候補は表示されない
    expect(screen.queryByRole('option', { name: '「option 1」を追加' })).not.toBeInTheDocument()
  })

  it('disabled なコンボボックスではアイテムの選択・解除ができないこと', async () => {
    const onClear = vi.fn()
    render(template({ onClear, disabled: true }))

    // コンボボックスをクリックしてもリストボックスが表示されないことを確認
    await userEvent.click(combobox())
    expect(listbox()).not.toBeInTheDocument()

    // 選択解除ボタンが表示されていない(data-clear-button-hidden属性がtrueになっている)
    expect(screen.getByRole('group')).toHaveAttribute('data-clear-button-hidden', 'true')
  })

  it('readOnly なコンボボックスではアイテムの選択・解除ができないこと', async () => {
    const onClear = vi.fn()
    render(template({ onClear, readOnly: true }))

    // コンボボックスをクリックしてもリストボックスが表示されないことを確認
    await userEvent.click(combobox())
    expect(listbox()).not.toBeInTheDocument()

    // 選択解除ボタンが表示されていない(data-clear-button-hidden属性がtrueになっている)
    expect(screen.getByRole('group')).toHaveAttribute('data-clear-button-hidden', 'true')
  })

  it('キーボードで操作できること', async () => {
    const onSelect = vi.fn()
    render(template({ onSelect, selectedItem: null }))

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
    expect(onSelect).toHaveBeenCalledWith({ label: 'option 2', value: 'value-2' })
  })

  it('キーボードで操作しても親要素のformがsubmitされないこと', async () => {
    const onSubmit = vi.fn()
    render(
      <IntlProvider locale="ja">
        <form onSubmit={onSubmit}>
          <FormControl label="コンボボックス">
            <SingleCombobox
              name="default"
              selectedItem={{ label: 'option 1', value: 'value-1' }}
              items={[
                { label: 'option 1', value: 'value-1' },
                { label: 'option 2', value: 'value-2' },
              ]}
            />
          </FormControl>
        </form>
        ,
      </IntlProvider>,
    )

    await userEvent.keyboard('{tab}')
    await userEvent.keyboard('{enter}')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  describe('非制御(uncontrolled)', () => {
    const items = [
      { label: 'option 1', value: 'value-1' },
      { label: 'option 2', value: 'value-2' },
    ]

    it('selectedItem を指定しない場合、アイテムを選択すると入力欄に選択ラベルが反映される', async () => {
      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox name="default" items={items} />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))

      expect(combobox()).toHaveValue('option 2')
    })

    it('非制御の場合、クリアボタンでクリアされ入力欄が空になる', async () => {
      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox name="default" items={items} />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 1' }))
      expect(combobox()).toHaveValue('option 1')

      await userEvent.click(clearButton())

      expect(combobox()).toHaveValue('')
    })

    it('defaultSelectedItem のみ指定した場合、初期表示に反映される', () => {
      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                defaultSelectedItem={{ label: 'option 1', value: 'value-1' }}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      expect(combobox()).toHaveValue('option 1')
    })

    it('非制御で defaultSelectedItem を指定した場合、クリア後にblurしても空のまま維持される', async () => {
      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                defaultSelectedItem={{ label: 'option 1', value: 'value-1' }}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(clearButton())
      expect(combobox()).toHaveValue('')

      await userEvent.click(combobox())
      await userEvent.click(document.body)

      expect(combobox()).toHaveValue('')
    })

    it('非制御で選択を変更後、form.reset()を呼ぶとdefaultSelectedItemに戻ること', async () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                defaultSelectedItem={{ label: 'option 1', value: 'value-1' }}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
      expect(combobox()).toHaveValue('option 2')

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(combobox()).toHaveValue('option 1')
    })

    it('非制御でdefaultSelectedItemを指定しない場合、form.reset()を呼ぶと未選択に戻ること', async () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox name="default" items={items} />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 1' }))
      expect(combobox()).toHaveValue('option 1')

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(combobox()).toHaveValue('')
    })

    it('未選択のまま検索文字列を入力した状態でform.reset()を呼ぶと、入力値がクリアされること', async () => {
      const onChangeInput = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox name="default" onChangeInput={onChangeInput} items={items} />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.type(combobox(), 'option 2')
      expect(combobox()).toHaveValue('option 2')
      onChangeInput.mockClear()

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(combobox()).toHaveValue('')

      // 絞り込みも解除されすべての選択肢が表示されること
      await userEvent.click(combobox())
      expect(screen.getAllByRole('option')).toHaveLength(items.length)

      // HINT: 親がonChangeInputで検索語を管理し絞り込みに使っている場合、reset後も
      // 古い検索語が残ったままになってしまうため、空文字で通知されることを確認する
      expect(onChangeInput).toHaveBeenCalledOnce()
      expect(onChangeInput).toHaveBeenCalledWith(
        expect.objectContaining({ target: expect.objectContaining({ value: '' }) }),
      )
    })

    it('検索文字列を入力していない状態でform.reset()を呼んでも、onChangeInputは呼ばれないこと', async () => {
      const onChangeInput = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox name="default" onChangeInput={onChangeInput} items={items} />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(onChangeInput).not.toHaveBeenCalled()
    })

    it('form.reset()で選択状態が変わる場合、onChangeSelectedがdefaultSelectedItemで呼ばれること', async () => {
      const onChangeSelected = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                defaultSelectedItem={{ label: 'option 1', value: 'value-1' }}
                onChangeSelected={onChangeSelected}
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
      expect(onChangeSelected).toHaveBeenCalledWith({ label: 'option 1', value: 'value-1' })
    })

    it('form.reset()で選択状態が変わらない場合、onChangeSelectedは呼ばれないこと', async () => {
      const onChangeSelected = vi.fn()
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                defaultSelectedItem={{ label: 'option 1', value: 'value-1' }}
                onChangeSelected={onChangeSelected}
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

    it('制御時(selectedItem指定)は、form.reset()を呼んでも表示が変わらないこと', async () => {
      const ControlledComboboxWrapper = () => {
        const [selectedItem, setSelectedItem] = useState<ComboboxItem<string> | null>({
          label: 'option 2',
          value: 'value-2',
        })

        return (
          <IntlProvider locale="ja">
            <form>
              <FormControl label="コンボボックス">
                <SingleCombobox
                  name="default"
                  selectedItem={selectedItem}
                  onChangeSelected={setSelectedItem}
                  items={items}
                />
              </FormControl>
            </form>
          </IntlProvider>
        )
      }

      const { container } = render(<ControlledComboboxWrapper />)

      expect(combobox()).toHaveValue('option 2')

      await act(async () => {
        container.querySelector('form')!.reset()
        await Promise.resolve()
      })

      expect(combobox()).toHaveValue('option 2')
    })

    it('onResetでpreventDefault()が呼ばれた場合、選択状態が変更されないこと', async () => {
      // HINT: resetFrame(requestAnimationFrame)での判定が、ネイティブイベントのtarget phaseと
      // Reactの合成イベント(onReset, bubble phase)の実行順序に依存するテストのため、
      // 同期実行する通常モックではなく実際の非同期なrequestAnimationFrameで検証する。
      // ただしjsdom環境ではonResetのディスパッチがtarget phaseと同期的に完結するため、
      // resetFrameをqueueMicrotaskにしてもこのテストは通ってしまう(デグレを検知できない)。
      // 実ブラウザでのみ、ネイティブのbutton[type=reset]操作時にonResetのディスパッチが
      // 1フレーム以上遅延する現象を実機で確認し、requestAnimationFrameでの対応が必要と判断した
      vi.spyOn(window, 'requestAnimationFrame').mockRestore()

      const { container } = render(
        <IntlProvider locale="ja">
          <form onReset={(e) => e.preventDefault()}>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                defaultSelectedItem={{ label: 'option 1', value: 'value-1' }}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))
      expect(combobox()).toHaveValue('option 2')

      await act(async () => {
        container.querySelector('form')!.reset()
        await new Promise((resolve) => requestAnimationFrame(resolve))
      })

      expect(combobox()).toHaveValue('option 2')
    })

    it('selectedItem と onChangeSelected を指定した場合(制御)、操作だけでは表示が変わらない', async () => {
      const onChangeSelected = vi.fn()

      render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                selectedItem={null}
                onChangeSelected={onChangeSelected}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(combobox())
      await userEvent.click(screen.getByRole('option', { name: 'option 2' }))

      expect(onChangeSelected).toHaveBeenCalledWith({ label: 'option 2', value: 'value-2' })
      expect(combobox()).toHaveValue('')
    })

    it('制御時、selectedItem が外部から更新されると入力欄の表示が切り替わる', () => {
      const { rerender } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                selectedItem={{ label: 'option 1', value: 'value-1' }}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      expect(combobox()).toHaveValue('option 1')

      rerender(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                selectedItem={{ label: 'option 2', value: 'value-2' }}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      expect(combobox()).toHaveValue('option 2')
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

    it('選択済みの場合、選択値を持つ値を表すselectがnameでFormDataから取得できること', () => {
      const { container } = render(template({ name: 'department' }))

      const formData = new FormData(container.querySelector('form')!)

      expect(formData.get('department')).toBe('value-1')
    })

    it('非制御(uncontrolled)でクリア後、FormDataの値が空文字でFormDataから取得できること', async () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                name="default"
                defaultSelectedItem={{ label: 'option 1', value: 'value-1' }}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      await userEvent.click(clearButton())

      const formData = new FormData(container.querySelector('form')!)

      expect(formData.get('default')).toBe('')
    })

    it('未選択の場合、値を表すselectの値が空文字でFormDataから取得できること', () => {
      const { container } = render(template({ name: 'department', selectedItem: null }))

      const formData = new FormData(container.querySelector('form')!)

      expect(formData.get('department')).toBe('')
    })

    it('name を指定しない場合、値を表すselectがレンダリングされないこと', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <FormControl label="コンボボックス">
              {/* eslint-disable-next-line smarthr-ui/a11y-input-has-name-attribute */}
              <SingleCombobox
                selectedItem={{ label: 'option 1', value: 'value-1' }}
                items={items}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      expect(container.querySelectorAll('select')).toHaveLength(0)
    })

    it('disabledの場合、値を表すselectにもdisabledが反映されること', () => {
      const { container } = render(template({ name: 'department', disabled: true }))

      const formValueSelect = container.querySelector('select[name="department"]')

      expect(formValueSelect).toBeDisabled()
    })

    it('requiredかつ未選択の場合、検索文字列を入力しただけではフォームの妥当性を満たさないこと', async () => {
      render(template({ required: true, selectedItem: null }))

      await userEvent.type(combobox(), 'option')

      expect(combobox()).toHaveProperty('validity.valid', false)
    })

    it('requiredでも選択済みなら検索用テキストボックスの妥当性を満たすこと', () => {
      render(template({ required: true }))

      expect(combobox()).toHaveProperty('validity.valid', true)
    })

    it('titleが指定されている場合、requiredの妥当性エラーメッセージにtitleの値が使われること', () => {
      render(template({ required: true, selectedItem: null, title: '選択項目を指定してください' }))

      expect(combobox()).toHaveProperty('validationMessage', '選択項目を指定してください')
    })

    it('titleが指定されていない場合、requiredの妥当性エラーメッセージにデフォルトの文言が使われること', () => {
      render(template({ required: true, selectedItem: null }))

      expect(combobox()).toHaveProperty('validationMessage', '選択してください')
    })

    it('form属性で外部のformと関連付けた場合、値を表すselect・検索用inputともにその外部formに関連付けられること', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form id="external-form" />
          <form>
            <FormControl label="コンボボックス">
              <SingleCombobox
                form="external-form"
                name="department"
                selectedItem={{ label: 'option 1', value: 'value-1' }}
                items={[{ label: 'option 1', value: 'value-1' }]}
              />
            </FormControl>
          </form>
        </IntlProvider>,
      )

      const formData = new FormData(container.querySelector('#external-form') as HTMLFormElement)

      expect(formData.get('department')).toBe('value-1')
      expect(combobox()).toHaveAttribute('form', 'external-form')
    })

    it('値を表すselectは、hidden inputではなくselect要素として描画され、form.elementsからnameで取得できること', () => {
      const { container } = render(template({ name: 'department' }))

      const form = container.querySelector('form')!
      const formValueSelect = form.elements.namedItem('department')

      expect(formValueSelect).toBeInstanceOf(HTMLSelectElement)
      expect(formValueSelect).toHaveProperty('type', 'select-one')
      expect(formValueSelect).toHaveValue('value-1')
      expect(container.querySelector('input[type="hidden"]')).not.toBeInTheDocument()
    })

    it('値を表すselectは、Tabキーでの移動と支援技術の対象から外れていること', () => {
      const { container } = render(template({ name: 'department' }))

      const formValueSelect = container.querySelector('select[name="department"]')

      expect(formValueSelect).toHaveAttribute('tabindex', '-1')
      expect(formValueSelect).toHaveAttribute('aria-hidden', 'true')
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    })

    it('forの無いlabelで包んだ場合、labelが値を表すselectではなく、検索用テキストボックスに関連付けられること', () => {
      const { container } = render(
        <IntlProvider locale="ja">
          <form>
            <label>
              部署
              {/* eslint-disable-next-line smarthr-ui/a11y-input-in-form-control -- labelで直接包んだ場合の関連付けを確認する */}
              <SingleCombobox
                name="department"
                selectedItem={null}
                items={[{ label: 'option 1', value: 'value-1' }]}
              />
            </label>
          </form>
        </IntlProvider>,
      )

      expect(container.querySelector('label')!.control).toBe(screen.getByRole('combobox'))
    })

    it('値を表すselectのfocus()を呼び出した場合、検索用テキストボックスにフォーカスが移ること', () => {
      const { container } = render(template({ name: 'department' }))

      act(() => container.querySelector<HTMLSelectElement>('select[name="department"]')!.focus())

      expect(combobox()).toHaveFocus()
    })

    it('値を表すselectのfocus()を呼び出した場合、select自身はフォーカスを受けず、selectからfocusoutが発火しないこと', () => {
      const { container } = render(template({ name: 'department' }))

      const formValueSelect = container.querySelector<HTMLSelectElement>(
        'select[name="department"]',
      )!
      const onFocusIn = vi.fn()
      const onFocusOut = vi.fn()
      formValueSelect.addEventListener('focusin', onFocusIn)
      formValueSelect.addEventListener('focusout', onFocusOut)

      act(() => formValueSelect.focus())

      expect(combobox()).toHaveFocus()
      expect(onFocusIn).not.toHaveBeenCalled()
      expect(onFocusOut).not.toHaveBeenCalled()
    })

    it('値を表すselectのfocus()に渡したオプションが、検索用テキストボックスのfocus()に渡されること', () => {
      const { container } = render(template({ name: 'department' }))

      const focus = vi.spyOn(combobox(), 'focus')

      act(() =>
        container
          .querySelector<HTMLSelectElement>('select[name="department"]')!
          .focus({ preventScroll: true }),
      )

      expect(focus).toHaveBeenCalledWith({ preventScroll: true })
    })

    it('focus()を経由せずに値を表すselectがフォーカスを受けた場合も、検索用テキストボックスにフォーカスが移ること', () => {
      const { container } = render(template({ name: 'department' }))

      fireEvent.focus(container.querySelector('select[name="department"]')!)

      expect(combobox()).toHaveFocus()
    })

    it('制御(controlled)でform.reset()を実行しても、選択値がFormDataから取得できること', () => {
      const { container } = render(template({ name: 'department' }))

      const form = container.querySelector('form')!

      act(() => form.reset())

      expect(new FormData(form).get('department')).toBe('value-1')
    })
  })
})

test('groupロールが付与されている', async () => {
  const onClearClick = vi.fn()

  render(
    <IntlProvider locale="ja">
      <form>
        <FormControl label="コンボボックス">
          <SingleCombobox
            name="default"
            selectedItem={{ label: 'option 1', value: 'value-1' }}
            onClearClick={onClearClick}
            items={[
              { label: 'option 1', value: 'value-1' },
              { label: 'option 2', value: 'value-2' },
            ]}
          />
        </FormControl>
      </form>
    </IntlProvider>,
  )

  await userEvent.click(within(screen.getByRole('group')).getByRole('button', { name: 'クリア' }))
  expect(onClearClick).toBeCalled()
})
