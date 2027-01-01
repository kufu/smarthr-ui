import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

// HINT: classNameの衝突の解決(shr-プレフィックス)を、利用時と同じ設定で確認する
import '../../configureTwMerge'
import { Fieldset } from '../FormGroup'

import { CheckboxPanel } from './CheckboxPanel'

describe('CheckboxPanel', () => {
  it('defaultChecked を指定した場合(非制御)、初期状態でチェックされる', () => {
    render(
      <form>
        <Fieldset legend="CheckboxPanel">
          <CheckboxPanel name="checkbox" value="a" defaultChecked label="選択肢A" />
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('checkbox', { name: '選択肢A' })).toBeChecked()
  })

  it('非制御の場合、ユーザー操作によりそれぞれ独立してチェック状態が切り替わる', async () => {
    const user = userEvent.setup()

    render(
      <form>
        <Fieldset legend="CheckboxPanel">
          <CheckboxPanel name="checkbox" value="a" defaultChecked label="選択肢A" />
          <CheckboxPanel name="checkbox" value="b" label="選択肢B" />
        </Fieldset>
      </form>,
    )

    const checkboxA = screen.getByRole('checkbox', { name: '選択肢A' })
    const checkboxB = screen.getByRole('checkbox', { name: '選択肢B' })

    await user.click(checkboxB)

    expect(checkboxA).toBeChecked()
    expect(checkboxB).toBeChecked()

    await user.click(checkboxA)

    expect(checkboxA).not.toBeChecked()
    expect(checkboxB).toBeChecked()
  })

  it('children を指定した場合、説明としてチェックボックスに紐づく', () => {
    render(
      <form>
        <Fieldset legend="CheckboxPanel">
          <CheckboxPanel name="checkbox" label="選択肢A">
            説明のテキスト
          </CheckboxPanel>
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('checkbox', { name: '選択肢A' })).toHaveAccessibleDescription(
      '説明のテキスト',
    )
  })

  it('説明やパネルの余白をクリックした場合も、チェック状態が切り替わる', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    const { container } = render(
      <form>
        <Fieldset legend="CheckboxPanel">
          <CheckboxPanel name="checkbox" onChange={onChange} label="選択肢A">
            説明のテキスト
          </CheckboxPanel>
        </Fieldset>
      </form>,
    )

    const checkbox = screen.getByRole('checkbox', { name: '選択肢A' })

    await user.click(screen.getByText('説明のテキスト'))

    expect(checkbox).toBeChecked()

    await user.click(container.querySelector('.smarthr-ui-CheckboxPanel')!)

    expect(checkbox).not.toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(2)
  })

  it('ラベルをクリックした場合、チェック状態は1回だけ切り替わる', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
      <form>
        <Fieldset legend="CheckboxPanel">
          <CheckboxPanel name="checkbox" onChange={onChange} label="選択肢A" />
        </Fieldset>
      </form>,
    )

    await user.click(screen.getByText('選択肢A'))

    expect(screen.getByRole('checkbox', { name: '選択肢A' })).toBeChecked()
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('disabled の場合、パネルをクリックしてもチェック状態は切り替わらない', async () => {
    const user = userEvent.setup()

    const { container } = render(
      <form>
        <Fieldset legend="CheckboxPanel">
          <CheckboxPanel name="checkbox" disabled label="選択肢A" />
        </Fieldset>
      </form>,
    )

    await user.click(container.querySelector('.smarthr-ui-CheckboxPanel')!)

    expect(screen.getByRole('checkbox', { name: '選択肢A' })).not.toBeChecked()
  })

  it('bordered に false を指定した場合、枠線と角丸を表示しない', () => {
    const { container } = render(
      <form>
        <Fieldset legend="CheckboxPanel">
          <CheckboxPanel name="checkbox" value="a" label="選択肢A" />
          <CheckboxPanel name="checkbox" value="b" bordered={false} label="選択肢B" />
        </Fieldset>
      </form>,
    )

    const [bordered, borderless] = container.querySelectorAll('.smarthr-ui-CheckboxPanel')

    expect(bordered).toHaveClass('shr-border-shorthand', 'shr-rounded-l')
    expect(bordered).not.toHaveClass('shr-rounded-none')
    expect(borderless).toHaveClass('shr-rounded-none', 'forced-colors:shr-border-none')
    expect(borderless).not.toHaveClass('shr-border-shorthand')
    expect(borderless).not.toHaveClass('shr-rounded-l')
  })
})
