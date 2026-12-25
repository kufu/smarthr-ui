import { render, screen, waitFor } from '@testing-library/react'

import { Input } from '../../Input'

import { Fieldset } from './Fieldset'
import { FormControl } from './FormControl'

import type { ReactNode } from 'react'

describe('Fieldset', () => {
  it('子要素が可視ラベルを持つフォームコントロール要素の場合、アクセシブルネームは可視ラベルになる', async () => {
    render(
      <form>
        <Fieldset legend="fieldset-legend">
          <FormControl label="form-control-label">
            <Input name="test" />
          </FormControl>
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('textbox', { name: 'form-control-label' })).toBeInTheDocument()
  })

  it('子要素が可視ラベルを持たないaria-labelを持つフォームコントロール要素の場合、アクセシブルネームにlegend文言を追加する', async () => {
    render(
      <form>
        <Fieldset legend="fieldset-legend">
          <Input name="test1" aria-label="input-accessible-name-1" />
          <Input name="test2" aria-label="input-accessible-name-2" />
        </Fieldset>
      </form>,
    )

    expect(
      screen.getByRole('textbox', { name: 'input-accessible-name-1 fieldset-legend' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', { name: 'input-accessible-name-2 fieldset-legend' }),
    ).toBeInTheDocument()
  })

  it('子要素がlabel.unrecommendedHide:trueを持つフォームコントロール要素の場合、アクセシブルネームにlegend文言を追加する', async () => {
    render(
      <form>
        <Fieldset legend="fieldset-legend">
          <FormControl label={{ text: 'form-control-label1', unrecommendedHide: true }}>
            <Input name="test1" />
          </FormControl>
          <FormControl label={{ text: 'form-control-label2', unrecommendedHide: true }}>
            <Input name="test2" />
          </FormControl>
        </Fieldset>
      </form>,
    )

    expect(
      screen.getByRole('textbox', { name: 'form-control-label1 fieldset-legend' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('textbox', { name: 'form-control-label2 fieldset-legend' }),
    ).toBeInTheDocument()
  })

  it('子要素が可視ラベルを持たないaria-labelを持つフォームコントロール要素であってもラベルが重複する内容の場合、アクセシブルネームにlegend文言を追加しない', async () => {
    render(
      <form>
        <Fieldset legend="追加されないラベル1">
          <FormControl label={{ text: '追加されないラベル1の子ラベル', unrecommendedHide: true }}>
            <Input name="test1" />
          </FormControl>
        </Fieldset>
        <Fieldset legend="追加されないラベル2の親ラベル">
          <FormControl label={{ text: '追加されないラベル2', unrecommendedHide: true }}>
            <Input name="test1" />
          </FormControl>
        </Fieldset>
      </form>,
    )

    expect(
      screen.getByRole('textbox', { name: '追加されないラベル1の子ラベル' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: '追加されないラベル2' })).toBeInTheDocument()
  })

  it('legendが変更されても、アクセシブルネームに古いlegend文言が蓄積されない', async () => {
    const { rerender } = render(
      <form>
        <Fieldset legend="旧legend">
          <Input name="test" aria-label="input-accessible-name" />
        </Fieldset>
      </form>,
    )

    rerender(
      <form>
        <Fieldset legend="新legend">
          <Input name="test" aria-label="input-accessible-name" />
        </Fieldset>
      </form>,
    )

    await waitFor(() =>
      expect(
        screen.getByRole('textbox', { name: 'input-accessible-name 新legend' }),
      ).toBeInTheDocument(),
    )
  })

  it('errorMessagesが指定されている場合、子のinput要素にaria-invalidが付与される', () => {
    render(
      <form>
        <Fieldset errorMessages="error" legend="fieldset-legend">
          <Input name="test" aria-label="input-accessible-name" />
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('errorMessagesが指定されていない場合、子のinput要素にaria-invalidが付与されない', () => {
    render(
      <form>
        <Fieldset legend="fieldset-legend">
          <Input name="test" aria-label="input-accessible-name" />
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('autoBindErrorInput:falseの場合、errorMessagesが指定されていても子のinput要素にaria-invalidが付与されない', () => {
    render(
      <form>
        <Fieldset errorMessages="error" autoBindErrorInput={false} legend="fieldset-legend">
          <Input name="test" aria-label="input-accessible-name" />
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid')
  })

  it('Fieldset > FormControlのように入れ子の場合、内側のFormControlが付与したaria-invalidを外側のFieldsetが消さない', () => {
    render(
      <form>
        <Fieldset legend="fieldset-legend">
          <FormControl errorMessages="error" label="label">
            <Input name="test" aria-label="input-accessible-name" />
          </FormControl>
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('外側のFieldsetがerrorMessagesを持つ場合、errorMessagesを持たない内側のFormControlの入力要素にもaria-invalidが付与される', () => {
    render(
      <form>
        <Fieldset errorMessages="error" legend="fieldset-legend">
          <FormControl label="label">
            <Input name="test" aria-label="input-accessible-name" />
          </FormControl>
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  it('3階層のネストで中間のFormControlが付与したaria-invalidを最も外側のFieldsetが消さない', () => {
    render(
      <form>
        <Fieldset legend="outer-legend">
          <Fieldset errorMessages="error" legend="middle-legend">
            <FormControl label="label">
              <Input name="test" aria-label="input-accessible-name" />
            </FormControl>
          </Fieldset>
        </Fieldset>
      </form>,
    )

    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  // HINT: FormControlのlabelと構造を揃え、subActionAreaの有無でLabelClusterの親が変わらないようにする
  describe.each([
    ['subActionAreaが指定されていない場合', undefined],
    [
      'subActionAreaが指定されている場合',
      <button key="sub" type="button">
        sub
      </button>,
    ],
  ])('%s', (_, subActionArea) => {
    it('可視legendがwrapper直下に配置されない', () => {
      const { container } = render(
        <form>
          <Fieldset legend="fieldset-legend" subActionArea={subActionArea}>
            <Input name="test" aria-label="input-accessible-name" />
          </Fieldset>
        </form>,
      )

      const wrapper = container.querySelector('.smarthr-ui-FormControl')
      const legend = container.querySelector('.smarthr-ui-FormControl-label')

      expect(legend).not.toBeNull()
      expect(legend!.parentElement).not.toBe(wrapper)
    })
  })

  describe('errorMessagesGroup', () => {
    const getReceiver = (legend: string) =>
      screen
        .getByRole('group', { name: legend })
        .querySelector<HTMLElement>('[data-smarthr-ui-error-messages-receiver]')
    const getDescribedbyIds = (element: HTMLElement) =>
      (element.getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean)
    // HINT: メッセージ1件を囲む、idを持つ要素(入力要素のaria-describedbyが指す要素)を返す
    const getMessageGroup = (text: string) =>
      screen.getByText(text).closest<HTMLElement>('div[id]')!

    it('groupを指定したメッセージはFieldsetのタイトルの下に、指定していないメッセージはFormControlに表示される', async () => {
      render(
        <form>
          <Fieldset errorMessagesGroup="name" legend="姓名">
            <FormControl
              errorMessages={['個別のエラー', { text: '全体のエラー', group: 'name' }]}
              label="姓"
            >
              <Input name="last" />
            </FormControl>
            <FormControl label="名">
              <Input name="first" />
            </FormControl>
          </Fieldset>
        </form>,
      )

      const receiver = getReceiver('姓名')!
      const lastName = screen.getByRole('textbox', { name: '姓' })
      const lastNameFormControl = lastName.closest<HTMLElement>('.smarthr-ui-FormControl')!

      expect(receiver).toContainElement(screen.getByText('全体のエラー'))
      expect(receiver).not.toContainElement(screen.getByText('個別のエラー'))
      expect(lastNameFormControl).toContainElement(screen.getByText('個別のエラー'))
      expect(lastNameFormControl).not.toContainElement(screen.getByText('全体のエラー'))
      // HINT: 受け皿は、Fieldset自身のメッセージと同じく入力要素より前に置く
      expect(
        receiver.compareDocumentPosition(lastName) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy()

      await waitFor(() =>
        expect(getDescribedbyIds(lastName)).toEqual(
          expect.arrayContaining([
            getMessageGroup('個別のエラー').id,
            getMessageGroup('全体のエラー').id,
          ]),
        ),
      )
      expect(lastName).toHaveAttribute('aria-invalid', 'true')
      expect(screen.getByRole('textbox', { name: '名' })).not.toHaveAttribute('aria-invalid')
      expect(getDescribedbyIds(screen.getByRole('group', { name: '姓名' }))).toContain(receiver.id)
    })

    it('groupを指定したメッセージしかない場合も、入力要素にaria-invalidが付与される', () => {
      render(
        <form>
          <Fieldset errorMessagesGroup="name" legend="姓名">
            <FormControl errorMessages={{ text: '全体のエラー', group: 'name' }} label="姓">
              <Input name="last" />
            </FormControl>
          </Fieldset>
        </form>,
      )

      expect(getReceiver('姓名')).toContainElement(screen.getByText('全体のエラー'))
      expect(screen.getByRole('textbox', { name: '姓' })).toHaveAttribute('aria-invalid', 'true')
    })

    it('複数のFormControlのメッセージが、同じFieldsetにまとめて表示される', () => {
      render(
        <form>
          <Fieldset errorMessages="Fieldsetのエラー" errorMessagesGroup="name" legend="姓名">
            <FormControl errorMessages={{ text: '姓のエラー', group: 'name' }} label="姓">
              <Input name="last" />
            </FormControl>
            <FormControl errorMessages={{ text: '名のエラー', group: 'name' }} label="名">
              <Input name="first" />
            </FormControl>
          </Fieldset>
        </form>,
      )

      const receiver = getReceiver('姓名')!

      expect(receiver).toContainElement(screen.getByText('姓のエラー'))
      expect(receiver).toContainElement(screen.getByText('名のエラー'))
      expect(receiver).not.toContainElement(screen.getByText('Fieldsetのエラー'))
      // HINT: Fieldset自身のメッセージと同じ間隔で並ぶよう、同じ要素の中で自身のメッセージの直後に置く
      expect(getMessageGroup('Fieldsetのエラー').nextElementSibling).toBe(receiver)
      expect(getMessageGroup('姓のエラー').id).not.toBe(getMessageGroup('名のエラー').id)
    })

    it('Fieldsetが入れ子の場合、groupの名前が一致する祖先のFieldsetに表示される', () => {
      render(
        <form>
          <Fieldset errorMessagesGroup="profile" legend="本人情報">
            <Fieldset errorMessagesGroup="name" legend="姓名">
              <FormControl
                errorMessages={[
                  { text: '姓名のエラー', group: 'name' },
                  { text: '本人情報のエラー', group: 'profile' },
                ]}
                label="姓"
              >
                <Input name="last" />
              </FormControl>
            </Fieldset>
          </Fieldset>
        </form>,
      )

      expect(getReceiver('姓名')).toContainElement(screen.getByText('姓名のエラー'))
      expect(getReceiver('姓名')).not.toContainElement(screen.getByText('本人情報のエラー'))
      expect(getReceiver('本人情報')).toContainElement(screen.getByText('本人情報のエラー'))
    })

    it('同じ名前のFieldsetが祖先に複数ある場合、近い方に表示される', () => {
      render(
        <form>
          <Fieldset errorMessagesGroup="same" legend="外側">
            <Fieldset errorMessagesGroup="same" legend="内側">
              <FormControl errorMessages={{ text: 'エラー', group: 'same' }} label="姓">
                <Input name="last" />
              </FormControl>
            </Fieldset>
          </Fieldset>
        </form>,
      )

      expect(getReceiver('内側')).toContainElement(screen.getByText('エラー'))
      expect(getReceiver('外側')).toBeEmptyDOMElement()
    })

    it('名前に記号や空白が含まれていても、一致するFieldsetに表示される', () => {
      const group = 'a"b] c\\d'

      render(
        <form>
          <Fieldset errorMessagesGroup={group} legend="姓名">
            <FormControl errorMessages={{ text: 'エラー', group }} label="姓">
              <Input name="last" />
            </FormControl>
          </Fieldset>
        </form>,
      )

      expect(getReceiver('姓名')).toContainElement(screen.getByText('エラー'))
    })

    it('Fieldset自身のerrorMessagesでも、祖先のFieldsetに表示できる。自分自身は対象にならない', () => {
      render(
        <form>
          <Fieldset errorMessagesGroup="outer" legend="外側">
            <Fieldset
              errorMessagesGroup="inner"
              errorMessages={[
                { text: '外側へのエラー', group: 'outer' },
                { text: '自分へのエラー', group: 'inner' },
              ]}
              legend="内側"
            >
              <Input name="last" aria-label="姓" />
            </Fieldset>
          </Fieldset>
        </form>,
      )

      expect(getReceiver('外側')).toContainElement(screen.getByText('外側へのエラー'))
      // HINT: 一致する祖先が無いため、内側のFieldset自身のメッセージとして表示される
      expect(getReceiver('内側')).toBeEmptyDOMElement()
      expect(screen.getByRole('group', { name: '内側' })).toContainElement(
        screen.getByText('自分へのエラー'),
      )
    })

    it.each([
      ['祖先にFieldsetが無い', (formControl: ReactNode) => <form>{formControl}</form>],
      [
        'Fieldsetの名前が一致しない',
        (formControl: ReactNode) => (
          <form>
            <Fieldset errorMessagesGroup="other" legend="姓名">
              {formControl}
            </Fieldset>
          </form>
        ),
      ],
      [
        'FieldsetにerrorMessagesGroupが指定されていない',
        (formControl: ReactNode) => (
          <form>
            <Fieldset legend="姓名">{formControl}</Fieldset>
          </form>
        ),
      ],
      [
        '名前が一致するFieldsetが祖先ではない',
        (formControl: ReactNode) => (
          <form>
            <Fieldset errorMessagesGroup="name" legend="姓名">
              <Input name="other" aria-label="other" />
            </Fieldset>
            {formControl}
          </form>
        ),
      ],
    ])('%s場合、メッセージはFormControlに表示される', async (_, wrap) => {
      render(
        wrap(
          // eslint-disable-next-line smarthr/a11y-form-control-in-form -- wrap側でformで囲んでいる
          <FormControl errorMessages={{ text: 'エラー', group: 'name' }} label="姓">
            <Input name="last" />
          </FormControl>,
        ),
      )

      const input = screen.getByRole('textbox', { name: '姓' })

      expect(input.closest('.smarthr-ui-FormControl:not(fieldset)')).toContainElement(
        screen.getByText('エラー'),
      )
      expect(input).toHaveAttribute('aria-invalid', 'true')
      await waitFor(() => expect(getDescribedbyIds(input)).toContain(getMessageGroup('エラー').id))
    })

    it('メッセージの追加・削除に追従する', async () => {
      const Component = ({
        errorMessages,
      }: {
        errorMessages?: Array<{ text: string; group: string }>
      }) => (
        <form>
          <Fieldset errorMessagesGroup="name" legend="姓名">
            <FormControl errorMessages={errorMessages} label="姓">
              <Input name="last" />
            </FormControl>
          </Fieldset>
        </form>
      )
      const { rerender } = render(<Component />)
      const input = screen.getByRole('textbox', { name: '姓' })

      expect(getReceiver('姓名')).toBeEmptyDOMElement()

      rerender(<Component errorMessages={[{ text: 'エラー1', group: 'name' }]} />)

      expect(getReceiver('姓名')).toContainElement(screen.getByText('エラー1'))
      await waitFor(() => expect(input).toHaveAttribute('aria-invalid', 'true'))

      rerender(<Component errorMessages={[{ text: 'エラー2', group: 'name' }]} />)

      expect(screen.queryByText('エラー1')).not.toBeInTheDocument()
      expect(getReceiver('姓名')).toContainElement(screen.getByText('エラー2'))

      rerender(<Component />)

      expect(getReceiver('姓名')).toBeEmptyDOMElement()
      await waitFor(() => expect(input).not.toHaveAttribute('aria-invalid'))
      expect(getDescribedbyIds(input)).toEqual([])
    })

    it('errorMessagesGroupを指定していないFieldsetには、受け皿が出力されない', () => {
      render(
        <form>
          <Fieldset legend="姓名">
            <Input name="last" aria-label="姓" />
          </Fieldset>
        </form>,
      )

      const fieldset = screen.getByRole('group', { name: '姓名' })

      expect(fieldset).not.toHaveAttribute('data-smarthr-ui-error-messages-group')
      expect(fieldset).not.toHaveAttribute('aria-describedby')
      expect(
        fieldset.querySelector('[data-smarthr-ui-error-messages-receiver]'),
      ).not.toBeInTheDocument()
    })
  })
})
