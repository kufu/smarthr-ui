'use client'

import {
  type ChangeEvent,
  type FC,
  startTransition,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react'
import { tv } from 'tailwind-variants'

import { useAnimationFrame } from '../../../hooks/client/useAnimationFrame'
import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useOnce } from '../../../hooks/client/useOnce'
import { useTheme } from '../../../hooks/client/useTheme'
import { useLatest } from '../../../hooks/useLatest'
import { Localizer } from '../../../intl'
import { defaultHtmlFontSize } from '../../../themes'
import { LiveRegion } from '../../LiveRegion'
import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import type { ExtendElementPropsWithRef } from '../../../types'

type Props = ExtendElementPropsWithRef<
  'textarea',
  {
    /** 入力値にエラーがあるかどうか */
    error?: boolean
    /** コンポーネントの幅 */
    width?: number | string
    /** 自動でフォーカスされるかどうか */
    autoFocus?: boolean
    /** 自動で広がるかどうか */
    autoResize?: boolean
    /** 最大行数。超えるとスクロールする。初期値は無限 */
    maxRows?: number
    /** 行数の初期値。省略した場合は2 */
    rows?: number
    /** 入力可能な最大文字数。あと何文字入力できるかの表示が追加される。html的なvalidateは発生しない */
    maxLetters?: number
    /**
     * placeholder属性は非推奨です。別途ヒント用要素の設置を検討してください。
     */
    placeholder?: string
  }
>
type TextareaValue = string | number | readonly string[]

const getStringLength = (value: TextareaValue) => {
  const formattedValue =
    typeof value === 'number' || typeof value === 'string'
      ? `${value}`
      : Array.isArray(value)
        ? value.join(',')
        : ''

  // https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/String/charCodeAt
  const surrogatePairs = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g
  return formattedValue.length - (formattedValue.match(surrogatePairs) || []).length
}

const classNameGenerator = tv({
  base: [
    'smarthr-ui-Textarea-textarea',
    // HINT: textareaはインラインブロックのため、既定(ベースライン揃え)のままでは、行の下端との間に余白ができる
    // FormControlの中などに置いた場合に、下に意図しない余白が出ないよう、下端で揃える
    'shr-align-bottom',
    'shr-border-shorthand shr-my-[unset] shr-box-border shr-rounded-m shr-bg-white shr-p-0.5 shr-text-base shr-leading-normal shr-text-black shr-opacity-100',
    'contrast-more:shr-border-high-contrast',
    'placeholder:shr-text-grey',
    'focus-visible:shr-focus-indicator',
    'disabled:shr-pointer-events-none disabled:shr-bg-column disabled:shr-text-disabled disabled:placeholder:shr-text-disabled',
    'aria-[invalid]:shr-border-danger',
  ],
})

const calculateIdealRows = (
  node: HTMLTextAreaElement | null | undefined,
  maxRows: number,
  lineHeightNormal: number,
): number => {
  if (!node) {
    return 0
  }

  // 現在の入力値に応じた行数
  const currentInputValueRows = Math.floor(
    node.scrollHeight / (defaultHtmlFontSize * lineHeightNormal),
  )

  return currentInputValueRows < maxRows ? currentInputValueRows : maxRows
}

export const Textarea: FC<Props> = ({ maxLetters, ...rest }) =>
  maxLetters ? (
    <MaxLettersTextarea {...rest} maxLetters={maxLetters} />
  ) : (
    <ActualTextarea {...rest} />
  )

const MaxLettersTextarea: FC<
  Omit<Props, 'maxLetters'> & {
    maxLetters: number
  }
> = ({ maxLetters, error, value, defaultValue, onChange, ref, ...rest }) => {
  const maxLettersId = useId()
  const maxLettersNoticeId = `${maxLettersId}-notice`

  const [count, setCount] = useState(() => {
    const currentValue = defaultValue || value
    return currentValue ? getStringLength(currentValue) : 0
  })

  const countError = count > maxLetters
  const resetFrame = useAnimationFrame()

  const latest = useLatest({
    onChange,
    isControlled: value !== undefined,
    defaultValue,
    resetFrame,
  })

  const functions = useMemo(() => {
    const updateCount = (newValue: TextareaValue) => {
      startTransition(() => {
        setCount(getStringLength(newValue))
      })
    }

    return {
      updateCount,
      handleChange: (e: ChangeEvent<HTMLTextAreaElement>) => {
        updateCount(e.target.value)
        latest.onChange?.(e)
      },
      // HINT: 非制御時、form.reset()(React 19のaction成功時の自動resetを含む)で
      // textarea自体の値はネイティブのdefaultValueへの復帰に任せ、countをdefaultValue由来の値へ戻す。
      // resetイベントは、Reactの合成イベント(onReset)によるpreventDefault()の呼び出しより
      // 先に発火するため、次のフレームまで判定を遅延させてe.defaultPreventedを確認する
      resetCallbackRef: (node: HTMLTextAreaElement | null) => {
        const associatedForm = node?.form
        const handleReset = (e: Event) => {
          latest.resetFrame.request(() => {
            if (!e.defaultPrevented && !latest.isControlled) {
              setCount(latest.defaultValue ? getStringLength(latest.defaultValue) : 0)
            }
          })
        }

        // HINT: Activityで非表示の間はrefが外れてresetリスナーも外れるため、その間のform.reset()は拾えない。
        // 非制御時はrefが付き直した時点でtextareaの実際の値から数え直す
        if (node && !latest.isControlled) {
          setCount(getStringLength(node.value))
        }

        associatedForm?.addEventListener('reset', handleReset)

        return () => {
          associatedForm?.removeEventListener('reset', handleReset)
        }
      },
    }
  }, [latest])

  useEffect(() => {
    // HINT: valueの変化に文字数カウンタを追従させるのは制御時のみ。
    // 非制御時(defaultValueのみ渡す場合)はvalueがundefinedのままなので、countはhandleChangeとform.reset()、refの付け直しで更新する。
    // 非制御時にもここでcountを更新すると、StrictModeやActivityの再表示でeffectが再実行された際に
    // 入力済みの文字数が0で上書きされてしまう
    if (value !== undefined) {
      functions.updateCount(value)
    }
  }, [value, functions])

  // HINT: resetCallbackRefのcleanupはuseMergeRefsによるref再接続(外部refのidentity変化)でも
  // 発火するため、そこでresetFrame.cancel()を呼ぶと予約済みのカウンタ更新を誤って取り消してしまう。
  // 真のアンマウント時のみキャンセルされるよう、別のeffectとして切り出す
  useEffect(() => resetFrame.cancel, [resetFrame.cancel])

  const mergedRef = useMergeRefs(functions.resetCallbackRef, ref)

  return (
    <span className="shr-relative">
      <ActualTextarea
        {...rest}
        ref={mergedRef}
        value={value}
        defaultValue={defaultValue}
        error={error || countError}
        aria-describedby={`${maxLettersNoticeId} ${maxLettersId}`}
        onChange={functions.handleChange}
      />
      <VisuallyHiddenText id={maxLettersNoticeId}>
        <Localizer
          id="smarthr-ui/Textarea/screenReaderMaxLettersDescription"
          defaultText="最大{maxLetters}文字入力できます"
          values={{ maxLetters }}
        />
      </VisuallyHiddenText>
      <LiveRegion
        id={maxLettersId}
        announceDelay={1000}
        skipInitialAnnounce={true}
        // HINT: textareaを下端で揃えると、textareaと文字数の表示の間の余白(行の下端との間にできていたもの)も無くなるため、余白を明示する
        className={`smarthr-ui-Textarea-counter shr-mt-0.25 shr-block shr-text-sm shr-text-black ${countError ? 'shr-text-danger' : ''}`}
      >
        {count > maxLetters ? (
          <Localizer
            id="smarthr-ui/Textarea/maxLettersExceeded"
            defaultText="{exceededLetters}文字オーバー"
            values={{ exceededLetters: count - maxLetters }}
          />
        ) : (
          <Localizer
            id="smarthr-ui/Textarea/availableLetters"
            defaultText="あと{availableLetters}文字"
            values={{ availableLetters: maxLetters - count }}
          />
        )}
      </LiveRegion>
    </span>
  )
}

const ActualTextarea: FC<Omit<Props, 'maxLetters'>> = ({
  autoFocus,
  width,
  className,
  autoResize = false,
  maxRows = Infinity,
  rows = 2,
  error,
  onChange,
  ref,
  ...rest
}) => {
  const theme = useTheme()
  const [interimRows, setInterimRows] = useState(rows)

  const actualClassName = useMemo(() => classNameGenerator({ className }), [className])

  const latest = useLatest({
    onChange,
    autoFocus,
    autoResize,
    maxRows,
    theme,
    rows,
  })

  const functions = useMemo(
    () => ({
      baseCallbackRef: (node: HTMLTextAreaElement | null) => {
        if (node) {
          // autoFocus時に、フォーカスを当てる
          if (latest.autoFocus) {
            node.focus()
          }
          // autoResize時に、初期値での高さを指定
          if (latest.autoResize) {
            setInterimRows(calculateIdealRows(node, latest.maxRows, latest.theme.leading.NORMAL))
          }
        }
      },
      handleChange: (e: ChangeEvent<HTMLTextAreaElement>) => {
        // rowsを初期化 TextareaのscrollHeightが文字列削除時に変更されないため
        e.target.rows = latest.rows

        if (latest.autoResize) {
          const currentRows = calculateIdealRows(
            e.target,
            latest.maxRows,
            latest.theme.leading.NORMAL,
          )
          // rowsを直接反映 Textareaのrows propsが状態を変更しても反映されないため
          e.target.rows = currentRows
          setInterimRows(currentRows)
        }

        latest.onChange?.(e)
      },
    }),
    [latest],
  )

  const errorAttr = error || undefined

  const mergedRef = useMergeRefs(useOnce(functions.baseCallbackRef), ref)

  return (
    <textarea
      {...rest}
      ref={mergedRef}
      rows={interimRows}
      className={actualClassName}
      style={{ width: typeof width === 'number' ? `${width}px` : width }}
      aria-invalid={errorAttr}
      data-smarthr-ui-input-error={errorAttr}
      data-smarthr-ui-input="true"
      onChange={functions.handleChange}
    />
  )
}
