import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type FC, useState } from 'react'

import { IntlProvider } from '../../../intl'
import { Button } from '../../Button'
import { RemoteDialogTrigger, StepFormDialog } from '../RemoteDialogTrigger'

import { ControlledStepFormDialog, StepFormDialogItem } from './client'

const STEPS = [
  { id: 'step-1', stepNumber: 1 },
  { id: 'step-2', stepNumber: 2 },
  { id: 'step-3', stepNumber: 3 },
]

const STEP_ITEMS = STEPS.map(({ id, stepNumber }) => (
  <StepFormDialogItem key={id} id={id} stepNumber={stepNumber}>
    {`ステップ${stepNumber}の内容`}
  </StepFormDialogItem>
))

describe('ControlledStepFormDialog', () => {
  // HINT: ステップの切り替え時にスクロール位置を戻す処理が呼ぶ Element.prototype.scroll は、jsdomに実装されていない
  // oxlint-disable-next-line typescript/unbound-method -- 退避した値は、afterAll で同じプロパティに代入して元に戻すだけで、関数として呼び出さない(jsdomでは undefined)
  const originalScroll = Element.prototype.scroll

  beforeAll(() => {
    Element.prototype.scroll = () => {}
  })
  afterAll(() => {
    Element.prototype.scroll = originalScroll
  })

  // HINT: 閉じるアニメーションの完了(DOMから取り除かれる)を実時間で待たないよう、フェイクタイマーで時間を進める。
  // shouldAdvanceTime は、Testing Library の findBy* などの待機を動かすために有効にしている
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
  })
  afterEach(() => {
    vi.runOnlyPendingTimers()
    vi.useRealTimers()
  })

  const setupUser = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime })

  type TemplateProps = {
    // 2ステップ目のsubmitで、helpers.close を使わず isOpen だけを false にする
    closeWithoutHelper?: boolean
    // 閉じるボタンを押しても、ダイアログを閉じない(確認を挟む場合などを想定)
    ignoreClose?: boolean
  }

  const DialogTemplate: FC<TemplateProps> = ({ closeWithoutHelper, ignoreClose }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [firstStep, setFirstStep] = useState(STEPS[0])

    return (
      <IntlProvider locale="ja">
        <Button onClick={() => setIsOpen(true)}>ダイアログを開く</Button>
        <Button onClick={() => setFirstStep(STEPS[1])}>最初のステップを変更</Button>
        <ControlledStepFormDialog
          isOpen={isOpen}
          stepLength={STEPS.length}
          firstStep={firstStep}
          onSubmit={(_, { currentStep, goto, close }) => {
            if (closeWithoutHelper && currentStep.id === 'step-2') {
              setIsOpen(false)

              return
            }

            const nextStep = STEPS[currentStep.stepNumber]

            if (nextStep) {
              goto(nextStep)
            } else {
              close()
            }
          }}
          onClickClose={() => {
            if (!ignoreClose) {
              setIsOpen(false)
            }
          }}
          heading="ステップフォーム"
          submitButton="次へ"
        >
          {STEP_ITEMS}
        </ControlledStepFormDialog>
      </IntlProvider>
    )
  }

  const open = async (user: ReturnType<typeof setupUser>) => {
    await user.click(screen.getByRole('button', { name: 'ダイアログを開く' }))

    return screen.findByRole('dialog')
  }
  const submit = (user: ReturnType<typeof setupUser>) =>
    user.click(screen.getByRole('button', { name: '次へ' }))
  // HINT: 閉じるアニメーションよりも十分に長い時間を進める。完了すると、ダイアログがDOMから取り除かれる
  const finishCloseAnimation = () => {
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByRole('dialog')).toBeNull()
  }
  const expectStep = (stepNumber: number) => {
    expect(
      screen.getByRole('dialog', { name: `ステップフォーム（${stepNumber}/${STEPS.length}）` }),
    ).toBeVisible()
    expect(screen.getByText(`ステップ${stepNumber}の内容`)).toBeVisible()
  }
  const expectFirstStep = () => {
    expectStep(1)
    expect(screen.queryByRole('button', { name: '戻る' })).toBeNull()
  }

  it('submitで次のステップへ進み、戻るボタンで前のステップへ戻る', async () => {
    const user = setupUser()
    render(<DialogTemplate />)

    await open(user)
    expectFirstStep()

    await submit(user)
    expectStep(2)

    await user.click(screen.getByRole('button', { name: '戻る' }))
    expectFirstStep()
  })

  describe('途中のステップで閉じて開き直した場合、最初のステップから始まる', () => {
    it('Escapeキーで閉じた場合', async () => {
      const user = setupUser()
      render(<DialogTemplate />)

      await open(user)
      await submit(user)
      expectStep(2)

      await user.keyboard('{Escape}')
      finishCloseAnimation()

      await open(user)
      expectFirstStep()
    })

    it('利用側が isOpen を false にするだけで閉じた場合', async () => {
      const user = setupUser()
      render(<DialogTemplate closeWithoutHelper />)

      await open(user)
      await submit(user)
      expectStep(2)

      await submit(user)
      finishCloseAnimation()

      await open(user)
      expectFirstStep()
    })

    it('閉じるボタンで閉じた場合', async () => {
      const user = setupUser()
      render(<DialogTemplate />)

      await open(user)
      await submit(user)
      expectStep(2)

      await user.click(screen.getByRole('button', { name: 'キャンセル' }))
      finishCloseAnimation()

      await open(user)
      expectFirstStep()
    })

    it('onSubmit の helpers.close で閉じた場合', async () => {
      const user = setupUser()
      render(<DialogTemplate />)

      await open(user)
      await submit(user)
      await submit(user)
      expectStep(3)

      await submit(user)
      finishCloseAnimation()

      await open(user)
      expectFirstStep()
    })
  })

  it('開き直した後も、進んだ分だけ戻るボタンで戻れる(前回の履歴を引き継がない)', async () => {
    const user = setupUser()
    render(<DialogTemplate />)

    await open(user)
    await submit(user)
    await submit(user)
    expectStep(3)

    await user.keyboard('{Escape}')
    finishCloseAnimation()

    await open(user)
    expectFirstStep()

    await submit(user)
    expectStep(2)

    await user.click(screen.getByRole('button', { name: '戻る' }))
    expectFirstStep()
  })

  it('閉じるアニメーションの間は、閉じた時点のステップを表示し続ける', async () => {
    const user = setupUser()
    render(<DialogTemplate />)

    await open(user)
    await submit(user)
    expectStep(2)

    await user.keyboard('{Escape}')

    // HINT: 閉じるアニメーションの途中(DOMから取り除かれる前)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('ステップ2の内容')).toBeInTheDocument()
    expect(screen.queryByText('ステップ1の内容')).toBeNull()

    finishCloseAnimation()
  })

  it('閉じるボタンを押しても、利用側がダイアログを閉じなかった場合は、ステップを変更しない', async () => {
    const user = setupUser()
    render(<DialogTemplate ignoreClose />)

    await open(user)
    await submit(user)
    expectStep(2)

    await user.click(screen.getByRole('button', { name: 'キャンセル' }))
    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expectStep(2)
    expect(screen.getByRole('button', { name: '戻る' })).toBeVisible()
  })

  it('閉じている間に firstStep が変更された場合、次に開いたとき、変更後のステップから始まる', async () => {
    const user = setupUser()
    render(<DialogTemplate />)

    await open(user)
    expectFirstStep()

    await user.keyboard('{Escape}')
    finishCloseAnimation()

    await user.click(screen.getByRole('button', { name: '最初のステップを変更' }))

    await open(user)
    expectStep(2)

    // HINT: 戻るボタンは、ステップの番号が 2 以上のときに表示される。履歴が無い場合は、最初のステップ(変更後)に留まる
    await user.click(screen.getByRole('button', { name: '戻る' }))
    expectStep(2)
  })

  describe('RemoteDialogTrigger で開閉する StepFormDialog', () => {
    const RemoteTemplate: FC = () => (
      <IntlProvider locale="ja">
        <RemoteDialogTrigger targetId="remote-step-form-dialog">
          <Button>ダイアログを開く</Button>
        </RemoteDialogTrigger>
        <StepFormDialog
          id="remote-step-form-dialog"
          stepLength={STEPS.length}
          firstStep={STEPS[0]}
          onSubmit={(_, { currentStep, goto, close }) => {
            const nextStep = STEPS[currentStep.stepNumber]

            if (nextStep) {
              goto(nextStep)
            } else {
              close()
            }
          }}
          heading="ステップフォーム"
          submitButton="次へ"
        >
          {STEP_ITEMS}
        </StepFormDialog>
      </IntlProvider>
    )

    it('途中のステップでEscapeキーで閉じて開き直した場合、最初のステップから始まる', async () => {
      const user = setupUser()
      render(<RemoteTemplate />)

      await open(user)
      await submit(user)
      expectStep(2)

      await user.keyboard('{Escape}')
      finishCloseAnimation()

      await open(user)
      expectFirstStep()
    })
  })
})
