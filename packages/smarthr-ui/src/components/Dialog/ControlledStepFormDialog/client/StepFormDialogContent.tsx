'use client'

import {
  type ComponentPropsWithoutRef,
  type FC,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
  memo,
  useContext,
  useMemo,
} from 'react'

import { useLatest } from '../../../../hooks/useLatest'
import { Button } from '../../../Button'
import { Cluster } from '../../../Layout'
import { Section } from '../../../SectioningContent'
import { DialogBody } from '../../DialogBody'
import { DialogContentResponseStatusMessage } from '../../DialogContentResponseStatusMessage'
import { DialogHeading } from '../../DialogHeading'
import { dialogContentClassNameGenerator } from '../../dialogContentClassNameGenerator'

import { StepFormDialogContext } from './StepFormDialogProvider'

import type { useResponseStatus } from '../../../../hooks/useResponseStatus'
import type { ExtendElementPropsWithRef } from '../../../../types'
import type { CommonButtonType, StepItem } from '../type'

type StepFormHelpers = {
  /** 指定したステップに移動する関数 */
  goto: (nextStep: StepItem) => void
  /** ダイアログを閉じる関数 */
  close: () => void
  /** 現在のステップ情報 */
  currentStep: StepItem
}

type Props = ExtendElementPropsWithRef<
  typeof DialogBody,
  {
    /** ダイアログタイトル */
    heading: ComponentPropsWithoutRef<typeof DialogHeading>
    /** 現在のStepNo */
    activeStep: number
    /** submitボタン */
    submitButton: CommonButtonType
    /**
     * アクションボタンをクリックした時に発火するコールバック関数
     * @param e フォームイベント
     * @param helpers ステップ操作用のヘルパー関数群
     */
    handleSubmit: (e: FormEvent<HTMLFormElement>, helpers: StepFormHelpers) => void
    /** キャンセルボタン */
    closeButton: CommonButtonType
    /** 戻るボタン */
    backButton: CommonButtonType
    handleClickClose: (e?: MouseEvent<HTMLButtonElement>) => void
    responseStatus: ReturnType<typeof useResponseStatus>
    /** ステップの総数 */
    stepLength: number
    handleClickBack?: () => void
  }
>

const BUTTON_COLUMN_GAP = {
  row: 0.5,
  column: 1,
} as const

const CLASS_NAMES = (() => {
  const { wrapper, actionArea, buttonArea, message } = dialogContentClassNameGenerator()

  return {
    wrapper: wrapper(),
    actionArea: actionArea(),
    buttonArea: buttonArea(),
    message: message(),
  }
})()

export const StepFormDialogContent: FC<Props> = ({
  children,
  heading,
  activeStep,
  contentBgColor,
  contentPadding,
  submitButton,
  closeButton,
  backButton,
  stepLength,
  handleSubmit,
  handleClickClose,
  responseStatus,
  handleClickBack,
}) => {
  const { currentStep, gotoStep, backStep, scrollerRef } = useContext(StepFormDialogContext)

  const latest = useLatest({
    handleClickClose,
    handleSubmit,
    handleClickBack,
    currentStep,
    gotoStep,
    backStep,
    scrollerRef,
  })

  const functions = useMemo(() => {
    // HINT: ステップの状態(現在のステップ・履歴)は、次に開くときにStepFormDialogProviderが最初の状態へ戻す
    const handleCloseAction = (e?: MouseEvent<HTMLButtonElement>) => {
      latest.handleClickClose(e)
    }

    // HINT: stepが切り替わるごとにbodyのscroll位置を先頭に戻す処理
    const resetScroll = () => {
      latest.scrollerRef.current?.scroll(0, 0)
    }

    return {
      handleCloseAction,
      handleSubmitAction: (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        // HINT: React Potals などで擬似的にformがネストしている場合など、stopPropagationを実行しないと
        // 親formが意図せずsubmitされてしまう場合がある
        e.stopPropagation()

        const helpers: StepFormHelpers = {
          goto: (nextStep: StepItem) => {
            latest.gotoStep(nextStep)
            resetScroll()
          },
          close: handleCloseAction,
          currentStep: latest.currentStep,
        }

        latest.handleSubmit(e, helpers)
      },
      handleBackAction: () => {
        latest.handleClickBack?.()

        latest.backStep()
        resetScroll()
      },
    }
  }, [latest])

  const stepText = stepLength > 1 ? `（${activeStep}/${stepLength}）` : ''

  return (
    // eslint-disable-next-line smarthr-ui/a11y-prohibit-sectioning-content-in-form
    <Section>
      <form onSubmit={functions.handleSubmitAction}>
        <div className={CLASS_NAMES.wrapper}>
          <DialogHeading
            id={heading.id}
            // TODO: 文字列・数値以外(要素など)が渡された場合も、見出しとして表示されるように直す
            // - heading.sub・heading.text は ReactNode で、文字列以外を渡されると、次の2箇所は [object Object] になる
            // - 直すと公開コンポーネントの出力が変わるため、別に対応する(https://github.com/kufu/smarthr-ui/issues/7995)
            // oxlint-disable-next-line typescript/no-base-to-string, typescript/restrict-template-expressions -- 上記のTODOのとおり。文字列・数値が渡された場合は、意図どおりに連結される
            sub={heading.sub ? `${heading.sub}${stepText}` : undefined}
            // oxlint-disable-next-line typescript/no-base-to-string, typescript/restrict-template-expressions -- 同上(上記のTODOのとおり)
            text={heading.sub ? heading.text : `${heading.text}${stepText}`}
          />
          <DialogBody
            ref={scrollerRef}
            contentPadding={contentPadding}
            contentBgColor={contentBgColor}
          >
            {children}
          </DialogBody>
          <div className={CLASS_NAMES.actionArea}>
            <Cluster justify="space-between" gap={{ row: 0.5, column: 2 }}>
              {!backButton.hidden && activeStep > 1 && (
                <BackButton
                  disabled={backButton.disabled || responseStatus.isProcessing}
                  text={backButton.text}
                  variant={backButton.theme}
                  handleClick={functions.handleBackAction}
                />
              )}
              <Cluster gap={BUTTON_COLUMN_GAP} className={CLASS_NAMES.buttonArea}>
                {!closeButton.hidden && (
                  <CloseButton
                    disabled={closeButton.disabled || responseStatus.isProcessing}
                    text={closeButton.text}
                    variant={closeButton.theme}
                    handleClick={functions.handleCloseAction}
                  />
                )}
                {!submitButton.hidden && (
                  <SubmitButton
                    disabled={submitButton.disabled}
                    loading={responseStatus.isProcessing}
                    text={submitButton.text}
                    variant={submitButton.theme}
                  />
                )}
              </Cluster>
            </Cluster>
            <DialogContentResponseStatusMessage
              responseStatus={responseStatus}
              className={CLASS_NAMES.message}
            />
          </div>
        </div>
      </form>
    </Section>
  )
}

const BackButton = memo<{
  handleClick: () => void
  variant: CommonButtonType['theme']
  disabled: boolean
  text: ReactNode
}>(({ handleClick, variant, disabled, text }) => (
  <Button
    disabled={disabled}
    variant={variant}
    className="smarthr-ui-Dialog-backButton"
    onClick={handleClick}
  >
    {text}
  </Button>
))

const CloseButton = memo<{
  handleClick: (e: MouseEvent<HTMLButtonElement>) => void
  variant: CommonButtonType['theme']
  disabled: boolean
  text: ReactNode
}>(({ handleClick, variant, disabled, text }) => (
  <Button
    disabled={disabled}
    variant={variant}
    className="smarthr-ui-Dialog-closeButton"
    onClick={handleClick}
  >
    {text}
  </Button>
))

const SubmitButton = memo<{
  variant: CommonButtonType['theme']
  disabled: boolean | undefined
  loading: boolean
  text: ReactNode
}>(({ variant, disabled, loading, text }) => (
  <Button
    type="submit"
    disabled={disabled}
    loading={loading}
    variant={variant}
    className="smarthr-ui-Dialog-actionButton"
  >
    {text}
  </Button>
))
