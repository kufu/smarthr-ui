import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

import { Table } from './Table'
import { Td } from './Td'
import { TdCheckbox } from './TdCheckbox'
import { TdRadioButton } from './TdRadioButton'
import { Th } from './Th'

describe('Td', () => {
  describe('checkableFor', () => {
    const rows = [
      { id: 'crew-1', nameId: 'crew-1-name', name: '草野 栄一郎' },
      { id: 'crew-2', nameId: 'crew-2-name', name: '内海 透' },
    ]
    const NAME_ID = 'crew-1-name'

    it('指定しない場合、セルの内容はlabel要素で囲まれない', () => {
      const { container } = render(
        <Table>
          <tbody>
            <tr>
              <Td>氏名</Td>
            </tr>
          </tbody>
        </Table>,
      )

      expect(container.querySelector('label')).not.toBeInTheDocument()
      expect(container.querySelector('td')).toHaveTextContent('氏名')
    })

    it('セルの内容をクリックすると、指定したラジオボタンが選択される', async () => {
      const user = userEvent.setup()

      render(
        <Table>
          <thead>
            <tr>
              <Th>選択</Th>
              <Th>氏名</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ id, nameId, name }) => (
              <tr key={id}>
                <TdRadioButton id={id} name="crew" value={id} aria-labelledby={nameId} />
                <Td id={nameId} checkableFor={id}>
                  {name}
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>,
      )

      await user.click(screen.getByText('内海 透'))

      expect(screen.getByRole('radio', { name: '内海 透' })).toBeChecked()
      expect(screen.getByRole('radio', { name: '草野 栄一郎' })).not.toBeChecked()
    })

    it('セルの内容をクリックするたびに、指定したチェックボックスの選択が切り替わる', async () => {
      const user = userEvent.setup()

      render(
        <Table>
          <thead>
            <tr>
              <Th>選択</Th>
              <Th>氏名</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ id, nameId, name }) => (
              <tr key={id}>
                <TdCheckbox id={id} name="crew" value={id} aria-labelledby={nameId} />
                <Td id={nameId} checkableFor={id}>
                  {name}
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>,
      )

      const checkbox = screen.getByRole('checkbox', { name: '草野 栄一郎' })

      await user.click(screen.getByText('草野 栄一郎'))
      expect(checkbox).toBeChecked()

      await user.click(screen.getByText('草野 栄一郎'))
      expect(checkbox).not.toBeChecked()
      expect(screen.getByRole('checkbox', { name: '内海 透' })).not.toBeChecked()
    })

    it('同じ行の複数のセルに指定できる', async () => {
      const user = userEvent.setup()

      render(
        <Table>
          <tbody>
            <tr>
              <TdCheckbox id="crew-1" name="crew" aria-labelledby={NAME_ID} />
              <Td checkableFor="crew-1">001</Td>
              <Td id={NAME_ID} checkableFor="crew-1">
                草野 栄一郎
              </Td>
            </tr>
          </tbody>
        </Table>,
      )

      const checkbox = screen.getByRole('checkbox', { name: '草野 栄一郎' })

      await user.click(screen.getByText('001'))
      expect(checkbox).toBeChecked()

      await user.click(screen.getByText('草野 栄一郎'))
      expect(checkbox).not.toBeChecked()
    })

    it('入力要素の名前は aria-labelledby で指定したものになり、セルの内容が重複して読み上げられない', () => {
      render(
        <Table>
          <tbody>
            <tr>
              <TdCheckbox id="crew-1" name="crew" aria-labelledby={NAME_ID} />
              <Td checkableFor="crew-1">001</Td>
              <Td id={NAME_ID} checkableFor="crew-1">
                草野 栄一郎
              </Td>
            </tr>
          </tbody>
        </Table>,
      )

      expect(screen.getByRole('checkbox')).toHaveAccessibleName('草野 栄一郎')
    })

    it('入力要素が disabled の場合、セルの内容をクリックしても選択されない', async () => {
      const user = userEvent.setup()

      render(
        <Table>
          <tbody>
            <tr>
              <TdCheckbox id="crew-1" name="crew" disabled aria-labelledby={NAME_ID} />
              <Td id={NAME_ID} checkableFor="crew-1">
                草野 栄一郎
              </Td>
            </tr>
          </tbody>
        </Table>,
      )

      await user.click(screen.getByText('草野 栄一郎'))

      expect(screen.getByRole('checkbox', { name: '草野 栄一郎' })).not.toBeChecked()
    })

    it('セルの余白はlabel要素が持ち、nullable の判定もlabel要素で行う', () => {
      const { container } = render(
        <Table>
          <tbody>
            <tr>
              <TdCheckbox id="crew-1" name="crew" aria-labelledby={NAME_ID} />
              <Td id={NAME_ID} checkableFor="crew-1" nullable />
            </tr>
          </tbody>
        </Table>,
      )

      const td = container.querySelector('td#crew-1-name')!
      const label = td.querySelector('label')!

      expect(td).toHaveClass('shr-p-0')
      expect(label).toHaveAttribute('for', 'crew-1')
      expect(label).toHaveClass('shr-px-1', 'shr-py-0.5', "empty:after:shr-content-['-----']")
      expect(td).not.toHaveClass("empty:after:shr-content-['-----']")
    })
  })
})
