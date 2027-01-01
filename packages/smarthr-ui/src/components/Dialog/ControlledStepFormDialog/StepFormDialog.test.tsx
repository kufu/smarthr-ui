import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { type FC, useState } from 'react'

import { IntlProvider } from '../../../intl'
import { Button } from '../../Button'

import { ControlledStepFormDialog, StepFormDialogItem } from './client'

const STEPS = [
  { id: 'step-1', stepNumber: 1 },
  { id: 'step-2', stepNumber: 2 },
  { id: 'step-3', stepNumber: 3 },
]

describe('ControlledStepFormDialog', () => {
  // HINT: ステップの切り替え時にスクロール位置を戻す処理が呼ぶ Element.prototype.scroll は、jsdomに実装されていない
  const originalScroll = Element.prototype.scroll

  beforeAll(() => {
    Element.prototype.scroll = () => {}
  })
  afterAll(() => {
    Element.prototype.scroll = originalScroll
  })

  // closeWithoutHelper: 2ステップ目のsubmitで、helpers.close を使わず isOpen だけを false にする
  const DialogTemplate: FC<{ closeWithoutHelper?: boolean }> = ({ closeWithoutHelper }) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
      <IntlProvider locale="ja">
        <Button onClick={() => setIsOpen(true)}>ダイアログを開く</Button>
        <ControlledStepFormDialog
          isOpen={isOpen}
          stepLength={STEPS.length}
          firstStep={STEPS[0]}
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
          onClickClose={() => setIsOpen(false)}
          heading="ステップフォーム"
          submitButton="次へ"
        >
          {STEPS.map(({ id, stepNumber }) => (
            <StepFormDialogItem key={id} id={id} stepNumber={stepNumber}>
              {`ステップ${stepNumber}の内容`}
            </StepFormDialogItem>
          ))}
        </ControlledStepFormDialog>
      </IntlProvider>
    )
  }

  const open = async () => {
    await userEvent.click(screen.getByRole('button', { name: 'ダイアログを開く' }))

    return screen.findByRole('dialog')
  }
  const submit = () => userEvent.click(screen.getByRole('button', { name: '次へ' }))
  // HINT: 閉じるアニメーションの完了後に、ダイアログがDOMから取り除かれる
  const waitForClosed = () =>
    waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), { timeout: 1000 })
  const expectFirstStep = () => {
    expect(screen.getByRole('dialog', { name: 'ステップフォーム（1/3）' })).toBeVisible()
    expect(screen.getByText('ステップ1の内容')).toBeVisible()
    expect(screen.queryByRole('button', { name: '戻る' })).toBeNull()
  }

  it('submitで次のステップへ進み、戻るボタンで前のステップへ戻る', async () => {
    render(<DialogTemplate />)

    await open()
    expectFirstStep()

    await submit()
    expect(screen.getByRole('dialog', { name: 'ステップフォーム（2/3）' })).toBeVisible()
    expect(screen.getByText('ステップ2の内容')).toBeVisible()

    await userEvent.click(screen.getByRole('button', { name: '戻る' }))
    expectFirstStep()
  })

  describe('途中のステップで閉じて開き直した場合、最初のステップから始まる', () => {
    it('Escapeキーで閉じた場合', async () => {
      render(<DialogTemplate />)

      await open()
      await submit()
      expect(screen.getByText('ステップ2の内容')).toBeVisible()

      await userEvent.keyboard('{Escape}')
      await waitForClosed()

      await open()
      expectFirstStep()
    })

    it('利用側が isOpen を false にするだけで閉じた場合', async () => {
      render(<DialogTemplate closeWithoutHelper />)

      await open()
      await submit()
      expect(screen.getByText('ステップ2の内容')).toBeVisible()

      await submit()
      await waitForClosed()

      await open()
      expectFirstStep()
    })

    it('閉じるボタンで閉じた場合', async () => {
      render(<DialogTemplate />)

      await open()
      await submit()
      expect(screen.getByText('ステップ2の内容')).toBeVisible()

      await userEvent.click(screen.getByRole('button', { name: 'キャンセル' }))
      await waitForClosed()

      await open()
      expectFirstStep()
    })

    it('onSubmit の helpers.close で閉じた場合', async () => {
      render(<DialogTemplate />)

      await open()
      await submit()
      await submit()
      expect(screen.getByText('ステップ3の内容')).toBeVisible()

      await submit()
      await waitForClosed()

      await open()
      expectFirstStep()
    })
  })

  it('開き直した後も、進んだ分だけ戻るボタンで戻れる(前回の履歴を引き継がない)', async () => {
    render(<DialogTemplate />)

    await open()
    await submit()
    await submit()
    expect(screen.getByText('ステップ3の内容')).toBeVisible()

    await userEvent.keyboard('{Escape}')
    await waitForClosed()

    await open()
    expectFirstStep()

    await submit()
    expect(screen.getByText('ステップ2の内容')).toBeVisible()

    await userEvent.click(screen.getByRole('button', { name: '戻る' }))
    expectFirstStep()
  })

  it('閉じるアニメーションの間は、閉じた時点のステップを表示し続ける', async () => {
    render(<DialogTemplate />)

    await open()
    await submit()
    expect(screen.getByText('ステップ2の内容')).toBeVisible()

    await userEvent.keyboard('{Escape}')

    // HINT: 閉じるアニメーションの途中(DOMから取り除かれる前)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('ステップ2の内容')).toBeInTheDocument()
    expect(screen.queryByText('ステップ1の内容')).toBeNull()

    await waitForClosed()
  })
})
