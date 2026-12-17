import { act, render, screen, waitFor, within } from '@testing-library/react'

import { dispatchInputErrorMessages } from '../../../libs/inputErrorMessages'
import { WarningIcon } from '../../Icon'
import { Input } from '../../Input'

import { Fieldset } from './Fieldset'
import { FormControl } from './FormControl'

describe('FormControl', () => {
  it('errorMessagesが指定されている場合、子のinput要素にaria-invalidが付与される', () => {
    render(
      <form>
        <FormControl errorMessages="error" label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('errorMessagesが指定されていない場合、子のinput要素にaria-invalidが付与されない', () => {
    render(
      <form>
        <FormControl label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('autoBindErrorInput:falseの場合、errorMessagesが指定されていても子のinput要素にaria-invalidが付与されない', () => {
    render(
      <form>
        <FormControl errorMessages="error" autoBindErrorInput={false} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('errorMessagesを指定していなくても、子のinput要素が自身のerror propでaria-invalidを付与している場合は消されない', () => {
    render(
      <form>
        <FormControl label="label">
          <Input name="test" error />
        </FormControl>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('errorMessagesをObject形式で指定した場合、textが表示され、子のinput要素にaria-invalidが付与される', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={{ text: 'error' }} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage')).toHaveTextContent(
      'error',
    )
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage-Icon')).toBeInTheDocument()
  })

  it('errorMessagesのiconを指定した場合はアイコンが差し替わり、nullの場合は非表示になる', () => {
    const { container } = render(
      <form>
        <FormControl
          errorMessages={[
            'default',
            { text: 'warning', icon: <WarningIcon data-testid="custom-icon" /> },
            { text: 'no icon', icon: null },
          ]}
          label="label"
        >
          <Input name="test" />
        </FormControl>
      </form>,
    )

    const messages = container.querySelectorAll('.smarthr-ui-FormControl-errorMessage')

    expect(messages).toHaveLength(3)
    expect(messages[0].querySelector('.smarthr-ui-FormControl-errorMessage-Icon')).not.toBeNull()
    expect(messages[1].querySelector('.smarthr-ui-FormControl-errorMessage-Icon')).toBeNull()
    expect(messages[1].querySelector('[data-testid="custom-icon"]')).not.toBeNull()
    expect(messages[2].querySelector('svg')).toBeNull()
    expect(messages[2]).toHaveTextContent('no icon')
  })

  it('errorMessagesがinvalid:falseのものだけの場合、表示とaria-describedbyへの関連付けはされるが、aria-invalidは付与されない', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={{ text: 'warning', invalid: false }} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    const input = screen.getByRole('textbox')

    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage')).toHaveTextContent(
      'warning',
    )
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(input).toHaveAttribute(
      'aria-describedby',
      container.querySelector('.smarthr-ui-FormControl-errorMessage')!.parentElement!.id,
    )
  })

  it('errorMessagesにinvalid:falseとそれ以外が混在する場合、指定した順に表示され、aria-invalidが付与される', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={[{ text: 'warning', invalid: false }, 'error']} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(
      Array.from(container.querySelectorAll('.smarthr-ui-FormControl-errorMessage')).map(
        (e) => e.textContent,
      ),
    ).toEqual(['warning', 'error'])
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('errorMessagesの要素が配列の場合、従来どおりそのまま表示される', () => {
    const { container } = render(
      <form>
        <FormControl errorMessages={[['error1', 'error2']]} label="label">
          <Input name="test" />
        </FormControl>
      </form>,
    )

    expect(container.querySelector('.smarthr-ui-FormControl-errorMessage')).toHaveTextContent(
      'error1error2',
    )
  })

  it('suffixを持つInputのaria-labelledbyに、label id・input id・suffix idが順に合流する', () => {
    render(
      <form>
        <FormControl label="定員">
          <Input name="test" suffix="名" />
        </FormControl>
      </form>,
    )

    const textbox = screen.getByRole('textbox')
    const labelledBy = textbox.getAttribute('aria-labelledby')!.split(' ')
    const labelId = screen.getByText('定員').closest('.smarthr-ui-FormControl-label')!.id

    expect(labelledBy).toHaveLength(3)
    expect(labelledBy[0]).toBe(labelId)
    expect(textbox).toHaveAccessibleName('定員 名')
  })

  it('利用者が指定したaria-labelledbyは保持されたまま、label/prefix/suffix idが合流する', () => {
    const externalLabelId = 'external-label'

    render(
      <form>
        <span id={externalLabelId}>外部ラベル</span>
        <FormControl label="定員">
          <Input name="test" aria-labelledby={externalLabelId} suffix="名" />
        </FormControl>
      </form>,
    )

    const textbox = screen.getByRole('textbox')
    const labelledBy = textbox.getAttribute('aria-labelledby')!.split(' ')
    const labelId = screen.getByText('定員').closest('.smarthr-ui-FormControl-label')!.id

    expect(labelledBy[0]).toBe(labelId)
    expect(labelledBy).toContain(externalLabelId)
    expect(textbox).toHaveAccessibleName('定員 外部ラベル 名')
  })

  // HINT: labelが縦方向のwrapper直下に来るとalign-items:stretchで全幅に広がり、
  // テキストが無い部分をクリックしても入力要素にフォーカスが移ってしまう
  describe.each([
    ['subActionAreaが指定されていない場合', undefined],
    [
      'subActionAreaが指定されている場合',
      <button key="sub" type="button">
        sub
      </button>,
    ],
  ])('%s', (_, subActionArea) => {
    it('label要素がwrapper直下に配置されない', () => {
      const { container } = render(
        <form>
          <FormControl label="label" subActionArea={subActionArea}>
            <Input name="test" />
          </FormControl>
        </form>,
      )

      const wrapper = container.querySelector('.smarthr-ui-FormControl')
      const label = container.querySelector('.smarthr-ui-FormControl-label')

      expect(label).not.toBeNull()
      expect(label!.parentElement).not.toBe(wrapper)
    })
  })

  describe('子の入力要素が出したメッセージ', () => {
    const dispatch = (input: HTMLElement, messages: string[]) => {
      act(() => {
        // HINT: 入力値自体は正常な場合の通知(警告)を想定し、invalid: false で通知する
        dispatchInputErrorMessages(
          input,
          messages.map((text) => ({ text, invalid: false })),
        )
      })
    }

    it('invalid: falseの場合、メッセージは表示されるが、子のinput要素にaria-invalidは付与されないこと', async () => {
      render(
        <form>
          <FormControl label="label">
            <Input name="test" />
          </FormControl>
        </form>,
      )
      const input = screen.getByRole('textbox')

      dispatch(input, ['入力要素のエラー'])

      const message = screen.getByText('入力要素のエラー')

      expect(message).toBeInTheDocument()
      expect(input).not.toHaveAttribute('aria-invalid')
      // HINT: aria-describedbyはMutationObserver経由で非同期に反映される
      await waitFor(() => {
        expect(input.getAttribute('aria-describedby')?.split(' ')).toContain(
          message.closest('[id]')?.id,
        )
      })

      dispatch(input, [])

      expect(screen.queryByText('入力要素のエラー')).not.toBeInTheDocument()
      await waitFor(() => {
        expect(input).not.toHaveAttribute('aria-describedby')
      })
    })

    it('errorMessagesと併せて表示され、aria-invalidはerrorMessagesの有無に従うこと', () => {
      render(
        <form>
          <FormControl errorMessages="error" label="label">
            <Input name="test" />
          </FormControl>
        </form>,
      )
      const input = screen.getByRole('textbox')

      dispatch(input, ['入力要素のエラー'])

      expect(screen.getByText('error')).toBeInTheDocument()
      expect(screen.getByText('入力要素のエラー')).toBeInTheDocument()
      expect(input).toHaveAttribute('aria-invalid', 'true')
    })

    it('Fieldset > FormControlの場合、直近のFormControlにだけ表示されること', () => {
      render(
        <form>
          <Fieldset data-testid="fieldset" legend="legend">
            <FormControl data-testid="form-control" label="label">
              <Input name="test" />
            </FormControl>
          </Fieldset>
        </form>,
      )

      dispatch(screen.getByRole('textbox'), ['入力要素のエラー'])

      expect(screen.getAllByText('入力要素のエラー')).toHaveLength(1)
      expect(
        within(screen.getByTestId('form-control')).getByText('入力要素のエラー'),
      ).toBeInTheDocument()
    })
  })
})
