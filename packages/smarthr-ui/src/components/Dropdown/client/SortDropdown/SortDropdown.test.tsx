import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { act } from 'react'

import { IntlProvider } from '../../../../intl'

import { SortDropdown } from './SortDropdown'

const waitForAnimationFrame = () =>
  act(async () => {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve())
    })
  })

const open = async () => {
  await userEvent.click(screen.getByRole('button', { expanded: false }))
  await waitForAnimationFrame()
}

describe('SortDropdown', () => {
  const onApply = vi.fn()

  beforeEach(async () => {
    onApply.mockClear()

    render(
      <IntlProvider locale="ja">
        <SortDropdown
          sortFields={[
            { label: '基準日', value: 'date', selected: true },
            { label: '組織図・名簿', value: 'organization' },
          ]}
          defaultOrder="asc"
          onApply={onApply}
        />
      </IntlProvider>,
    )

    await open()
    await userEvent.selectOptions(screen.getByRole('combobox'), 'organization')
    await userEvent.click(screen.getByRole('radio', { name: '降順' }))
  })

  it.each([
    ['キャンセル', () => userEvent.click(screen.getByRole('button', { name: 'キャンセル' }))],
    ['Esc キー', () => userEvent.keyboard('{Escape}')],
    ['外側のクリック', () => userEvent.click(document.body)],
    ['トリガーの再クリック', () => userEvent.click(screen.getByRole('button', { expanded: true }))],
  ])('%sで閉じると、適用済みの値に戻ること', async (_, close) => {
    await close()
    await waitForAnimationFrame()

    expect(onApply).not.toHaveBeenCalled()

    await open()

    expect(screen.getByRole('combobox')).toHaveValue('date')
    expect(screen.getByRole('radio', { name: '昇順' })).toBeChecked()
  })

  it('適用して閉じると、適用した値のままであること', async () => {
    await userEvent.click(screen.getByRole('button', { name: '適用' }))
    await waitForAnimationFrame()

    expect(onApply).toHaveBeenCalledTimes(1)
    expect(onApply).toHaveBeenCalledWith(
      expect.objectContaining({ field: '組織図・名簿', order: 'desc' }),
    )

    await open()

    expect(screen.getByRole('combobox')).toHaveValue('organization')
    expect(screen.getByRole('radio', { name: '降順' })).toBeChecked()
  })

  it('一度適用したあとに編集をキャンセルすると、初期値ではなく直近に適用した値に戻ること', async () => {
    await userEvent.click(screen.getByRole('button', { name: '適用' }))
    await waitForAnimationFrame()
    await open()

    await userEvent.selectOptions(screen.getByRole('combobox'), 'date')
    await userEvent.click(screen.getByRole('radio', { name: '昇順' }))

    expect(screen.getByRole('combobox')).toHaveValue('date')
    expect(screen.getByRole('radio', { name: '昇順' })).toBeChecked()

    await userEvent.click(screen.getByRole('button', { name: 'キャンセル' }))
    await waitForAnimationFrame()

    expect(onApply).toHaveBeenCalledTimes(1)

    await open()

    expect(screen.getByRole('combobox')).toHaveValue('organization')
    expect(screen.getByRole('radio', { name: '降順' })).toBeChecked()
  })

  it('適用せずに閉じたあと、編集せずに適用すると、適用済みの値で onApply が呼ばれること', async () => {
    // HINT: 開き直してから編集すると内部の選択状態が上書きされるため、
    // 再編集せずに適用し、キャンセル前の編集内容が残っていないことを確認する
    await userEvent.click(screen.getByRole('button', { name: 'キャンセル' }))
    await waitForAnimationFrame()
    await open()
    await userEvent.click(screen.getByRole('button', { name: '適用' }))
    await waitForAnimationFrame()

    expect(onApply).toHaveBeenCalledTimes(1)
    expect(onApply).toHaveBeenCalledWith(expect.objectContaining({ field: '基準日', order: 'asc' }))
    expect(screen.getByRole('button', { expanded: false })).toHaveTextContent('基準日（昇順）')
  })
})
