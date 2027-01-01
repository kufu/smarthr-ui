'use client'

import {
  type FC,
  type ReactNode,
  type RefObject,
  createContext,
  useMemo,
  useRef,
  useState,
} from 'react'

import { useLatest } from '../../../../hooks/useLatest'

import type { StepItem } from '../type'

type StepFormDialogContextType = {
  currentStep: StepItem
  /** 指定したステップへ進む(現在のステップを履歴に積む) */
  gotoStep: (nextStep: StepItem) => void
  /** 履歴をひとつ戻る(履歴が無い場合は最初のステップへ戻る) */
  backStep: () => void
  scrollerRef: RefObject<HTMLDivElement | null>
}
export const StepFormDialogContext = createContext<StepFormDialogContextType>({
  currentStep: { id: '', stepNumber: 0 },
  gotoStep: () => {},
  backStep: () => {},
  scrollerRef: { current: null },
})

type StepState = {
  currentStep: StepItem
  /** 戻るボタンで戻る先のステップ(進んだ順) */
  history: StepItem[]
}

type Props = {
  children: ReactNode
  firstStep: StepItem
  isOpen: boolean
}
export const StepFormDialogProvider: FC<Props> = ({ children, firstStep, isOpen }) => {
  const [stepState, setStepState] = useState<StepState>(() => ({
    currentStep: firstStep,
    history: [],
  }))
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen)
  const scrollerRef = useRef<HTMLDivElement>(null)

  // HINT: ダイアログを開くたびに、最初のステップから始める。
  // 閉じ方(閉じるボタン・Escapeキー・利用側でisOpenをfalseにする)によらず、次に開いたときに前回の状態を引き継がないようにする。
  // 閉じたときではなく開くときに戻すのは、閉じるアニメーションの間、閉じた時点のステップを表示し続けるため。
  // レンダー中に前回のisOpenと比較してstateを調整することで、開いた直後に前回のステップが一瞬表示されることも避けている
  if (prevIsOpen !== isOpen) {
    setPrevIsOpen(isOpen)

    if (isOpen) {
      setStepState({ currentStep: firstStep, history: [] })
    }
  }

  const latest = useLatest({ firstStep })

  const functions = useMemo(
    () => ({
      gotoStep: (nextStep: StepItem) => {
        setStepState(({ currentStep, history }) => ({
          currentStep: nextStep,
          history: [...history, currentStep],
        }))
      },
      backStep: () => {
        setStepState(({ history }) => ({
          currentStep: history[history.length - 1] ?? latest.firstStep,
          history: history.slice(0, -1),
        }))
      },
    }),
    [latest],
  )

  const value = useMemo(
    () => ({
      currentStep: stepState.currentStep,
      gotoStep: functions.gotoStep,
      backStep: functions.backStep,
      scrollerRef,
    }),
    [stepState.currentStep, functions],
  )

  return <StepFormDialogContext.Provider value={value}>{children}</StepFormDialogContext.Provider>
}
