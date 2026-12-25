'use client'

import { type FC, type FocusEvent, useEffect, useMemo, useRef, useState } from 'react'

import { useAnimationFrame } from '../../../../hooks/client/useAnimationFrame'
import { useMergeRefs } from '../../../../hooks/client/useMergeRefs'
import { useOnce } from '../../../../hooks/client/useOnce'
import { useLatest } from '../../../../hooks/useLatest'
import { formatNumericString } from '../../../../libs/formatNumericString'
import { Input } from '../Input'

import type { ExtendElementPropsWithRef } from '../../../../types'

type Props = ExtendElementPropsWithRef<
  typeof Input,
  {
    /** 通貨の値 */
    value?: string
    /** デフォルトで表示する通貨の値 */
    defaultValue?: string
    /** 入力値がフォーマットされたときに発火するコールバック関数 */
    onFormatValue?: (value: string) => void
  },
  { omit: 'type' }
>

export const CurrencyInput: FC<Props> = ({
  onFormatValue,
  onFocus,
  onBlur,
  value,
  defaultValue,
  className,
  ref,
  ...rest
}) => {
  const innerRef = useRef<HTMLInputElement>(null)
  const [isFocused, setIsFocused] = useState(false)
  const resetFrame = useAnimationFrame()

  const latest = useLatest({
    onFocus,
    onBlur,
    onFormatValue,
    value,
    defaultValue,
    resetFrame,
    isFocused,
  })

  const functions = useMemo(() => {
    const formatValue = (formatted = '') => {
      if (innerRef.current && formatted !== innerRef.current.value) {
        innerRef.current.value = formatted
        latest.onFormatValue?.(formatted)
      }
    }
    const removeComma = (raw: string) => raw.replace(/,/g, '')
    const formatCurrencyValue = (raw = '') => {
      // HINT: フォーカス中は通常の入力時と同様にカンマなしの値にする(カンマがあると入力継続時に不正な値になる)。
      // autoFocusを指定した場合、マウント時点でフォーカスされているが、isFocusedにはまだ反映されていない。
      // そのためisFocusedではなく、実際にフォーカスされているかどうかで判定する
      formatValue(innerRef.current?.matches(':focus') ? removeComma(raw) : formatNumericString(raw))
    }

    return {
      initialFormatCallbackRef: (node: HTMLInputElement | null) => {
        if (node && latest.value === undefined && latest.defaultValue !== undefined) {
          formatCurrencyValue(latest.defaultValue)
        }
      },
      // HINT: StrictModeの開発環境ではref callbackがattach→detach→再attachされる。
      // reset listenerはattachのたびに登録し直す必要があるため、
      // 初回のみ実行されるuseOnceでは包まずこのref callbackで都度登録する
      resetListenerCallbackRef: (node: HTMLInputElement | null) => {
        const associatedForm = node?.form
        // HINT: form.reset()(React 19のaction成功時の自動resetを含む)で
        // ネイティブの初期値への復帰により失われるフォーマット(カンマ区切り等)をかけ直す。
        // - 非制御時はdefaultValue、制御時もvalue属性の文字列(フォーマット前の値)にそのまま戻される
        // - 制御時はresetされてもvalueが変わらず再レンダリングが発生しないため、ここでフォーマットし直す必要がある
        // resetイベントは実際に値がリセットされる前に発火するため、次のフレームで値を読み直す。
        // フォーカス中は通常の入力時と同様にカンマなしの値にする(カンマがあると入力継続時に不正な値になる)。
        // 初期値にカンマが含まれている場合("1,000"など)、ネイティブのresetはその文字列をそのまま戻すため、
        // フォーカス時(handleFocus)と同様にカンマを取り除く。
        // フォーカスが外れた際はisFocusedを監視しているuseEffectが改めてフォーマットする
        const handleReset = () => {
          latest.resetFrame.request(() => {
            if (!innerRef.current) {
              return
            }

            // HINT: 制御時はvalueを正とする(isFocusedを監視しているuseEffectと同じ)
            const raw = latest.value ?? innerRef.current.value

            if (latest.isFocused) {
              formatValue(removeComma(raw))
            } else {
              formatCurrencyValue(raw)
            }
          })
        }

        associatedForm?.addEventListener('reset', handleReset)

        return () => {
          associatedForm?.removeEventListener('reset', handleReset)
          latest.resetFrame.cancel()
        }
      },
      formatCurrencyValue,
      handleFocus: (e: FocusEvent<HTMLInputElement>) => {
        setIsFocused(true)
        formatValue(removeComma(e.currentTarget.value))

        latest.onFocus?.(e)
      },
      handleBlur: (e: FocusEvent<HTMLInputElement>) => {
        setIsFocused(false)

        latest.onBlur?.(e)
      },
    }
  }, [latest])

  const initialFormatCallbackRef = useOnce(functions.initialFormatCallbackRef)

  const mergedRef = useMergeRefs(
    innerRef,
    initialFormatCallbackRef,
    functions.resetListenerCallbackRef,
    ref,
  )

  useEffect(() => {
    if (!isFocused) {
      if (value !== undefined) {
        // for controlled component
        functions.formatCurrencyValue(value)
      } else if (innerRef.current) {
        // for uncontrolled component
        functions.formatCurrencyValue(innerRef.current.value)
      }
    }
  }, [isFocused, value, functions])

  return (
    <Input
      {...rest}
      ref={mergedRef}
      type="text"
      value={value}
      defaultValue={defaultValue}
      className={`smarthr-ui-CurrencyInput${className ? ` ${className}` : ''}`}
      onFocus={functions.handleFocus}
      onBlur={functions.handleBlur}
    />
  )
}
