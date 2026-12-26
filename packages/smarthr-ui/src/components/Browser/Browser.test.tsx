import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { IntlProvider } from '../../intl'

import { Browser } from './Browser'

describe('Browser', () => {
  test('アイテムが存在するとき、最初の要素がタブストップになる', async () => {
    const onSelectItem = vi.fn()
    render(
      <IntlProvider locale="ja">
        <Browser
          onSelectItem={onSelectItem}
          items={[
            { value: '1', label: 'アイテム1' },
            { value: '2', label: 'アイテム2' },
            { value: '3', label: 'アイテム3' },
          ]}
        />
        <a href="/">次の要素</a>
      </IntlProvider>,
    )
    await userEvent.keyboard('[Tab]')
    expect(screen.getByRole('radio', { name: 'アイテム1' })).toHaveFocus()
    await userEvent.keyboard('[Tab]')
    expect(screen.getByRole('link', { name: '次の要素' })).toHaveFocus()
  })

  test('値を指定しない場合、最初の要素が選択された状態になり、矢印キーで操作できる', async () => {
    const onSelectItem = vi.fn()
    render(
      <IntlProvider locale="ja">
        <Browser
          onSelectItem={onSelectItem}
          items={[
            { value: '1', label: 'アイテム1' },
            { value: '2', label: 'アイテム2' },
          ]}
        />
      </IntlProvider>,
    )
    expect(screen.getByRole('radio', { name: 'アイテム1' })).toBeChecked()
    await userEvent.keyboard('[Tab]')
    expect(screen.getByRole('radio', { name: 'アイテム1' })).toHaveFocus()
    await userEvent.keyboard('[ArrowDown]')
    expect(onSelectItem).toHaveBeenCalledWith('2')
  })

  test('存在しない値を指定した場合も、最初の要素が選択された状態になる', async () => {
    const onSelectItem = vi.fn()
    render(
      <IntlProvider locale="ja">
        <Browser
          value="unknown"
          onSelectItem={onSelectItem}
          items={[
            { value: '1', label: 'アイテム1' },
            { value: '2', label: 'アイテム2' },
          ]}
        />
      </IntlProvider>,
    )
    expect(screen.getByRole('radio', { name: 'アイテム1' })).toBeChecked()
    await userEvent.keyboard('[Tab][ArrowDown]')
    expect(onSelectItem).toHaveBeenCalledWith('2')
  })

  test('値を指定すると、ラジオボタンがチェックされ、タブストップになる', async () => {
    render(
      <IntlProvider locale="ja">
        <Browser
          value="2"
          items={[
            { value: '1', label: 'アイテム1' },
            { value: '2', label: 'アイテム2' },
            { value: '3', label: 'アイテム3' },
          ]}
        />
        <a href="/">次の要素</a>
      </IntlProvider>,
    )
    expect(screen.getByRole('radio', { name: 'アイテム2' })).toBeChecked()
    await userEvent.keyboard('[Tab]')
    expect(screen.getByRole('radio', { name: 'アイテム2' })).toHaveFocus()
    await userEvent.keyboard('[Tab]')
    expect(screen.getByRole('link', { name: '次の要素' })).toHaveFocus()
  })

  test.each([
    ['ArrowUp', '2-1'],
    ['ArrowDown', '2-3'],
    ['ArrowRight', '3-1'],
    ['ArrowLeft', '1-1'],
  ])('%sを押すと、%sが選択される', async (key, expected) => {
    const onSelectItem = vi.fn()
    render(
      <IntlProvider locale="ja">
        <Browser
          value="2-2"
          onSelectItem={onSelectItem}
          items={[
            {
              value: '1-1',
              label: 'アイテム1-1',
              children: [
                {
                  value: '2-1',
                  label: 'アイテム2-1',
                },
                {
                  value: '2-2',
                  label: 'アイテム2-2',
                  children: [{ value: '3-1', label: 'アイテム3-1' }],
                },
                {
                  value: '2-3',
                  label: 'アイテム2-3',
                },
              ],
            },
            {
              value: '1-2',
              label: 'アイテム1-2',
            },
            { value: '1-3', label: 'アイテム1-3' },
          ]}
        />
        ,
      </IntlProvider>,
    )

    await userEvent.click(screen.getByRole('radio', { name: 'アイテム2-1' }))
    await userEvent.keyboard(`[${key}]`)
    expect(onSelectItem).toHaveBeenCalledWith(expected)
  })
})
