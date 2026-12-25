'use client'

import { type FC, type FocusEvent, useEffect, useMemo, useRef, useState } from 'react'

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

  const latest = useLatest({
    onFocus,
    onBlur,
    onFormatValue,
    value,
    defaultValue,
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
      baseCallbackRef: (node: HTMLInputElement | null) => {
        if (node && latest.value === undefined && latest.defaultValue !== undefined) {
          formatCurrencyValue(latest.defaultValue)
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

  const callbackRef = useOnce(functions.baseCallbackRef)

  const mergedRef = useMergeRefs(innerRef, callbackRef, ref)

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
