'use client'

import { type FC, type ReactNode, type Ref, useCallback, useMemo, useRef, useState } from 'react'

import {
  INPUT_ERROR_MESSAGES_EVENT,
  type InputErrorMessagesEventDetail,
} from '../../../libs/inputErrorMessages'
import { FaCircleExclamationIcon } from '../../Icon'
import { Cluster, Stack } from '../../Layout'
import { LiveRegion } from '../../LiveRegion'
import { Text } from '../../Text'

import { CHILDREN_WRAPPER_SELECTOR } from './constants'

import type { CommonProps, LabelComponentProps, ObjectLabelType } from './type'
import type { ExtendElementPropsWithRef, ExtendProps } from '../../../types'

type Props = ExtendProps<
  CommonProps,
  {
    ref: Ref<HTMLDivElement>
    /** グループのラベル名 */
    label: Omit<ObjectLabelType, 'id' | 'htmlFor'> &
      Required<Pick<ObjectLabelType, 'id' | 'htmlFor'>>
    /** `true` のとき、文字色を `TEXT_DISABLED` にする */
    disabled?: boolean
    LabelComponent: FC<LabelComponentProps>
    classNames: {
      wrapper: string
      childrenWrapper: string
    }
  },
  { as: 'div' | 'fieldset'; omit: 'className' }
>

// HINT: errorMessagesの利用方法とReactNodeのためuseMemoでは適切にmemo化しにくい
// undefined、もしくは空配列の場合は定数のEMPTY_ERROR_MESSAGESと差し替えることで安定化する
const EMPTY_ERROR_MESSAGES: ReactNode[] = []

type InputErrorMessages = { input: EventTarget | null; messages: ReactNode[] }

export const FormGroup: FC<Props> = ({
  label,
  subActionArea,
  innerMargin,
  statusLabels,
  helpMessage,
  exampleMessage,
  errorMessages: orgErrorMessages,
  supplementaryMessage,
  as = 'div',
  children,
  classNames,
  LabelComponent,
  autoBindErrorInput = true,
  ...rest
}) => {
  // HINT: statusLabelsは設定されない場合が大半、かつ設定されてもRequiredLabelでmemo化されているため
  // memo化がかなりの確率で有用
  const actualStatusLabels = useMemo(
    () => (statusLabels ? (Array.isArray(statusLabels) ? statusLabels : [statusLabels]) : []),
    [statusLabels],
  )

  // HINT: errorMessagesの利用方法とReactNodeのためuseMemoでは適切にmemo化しにくい
  // undefined、もしくは空配列の場合は定数のEMPTY_ERROR_MESSAGESと差し替えることで安定化する
  const errorMessages = orgErrorMessages
    ? Array.isArray(orgErrorMessages)
      ? orgErrorMessages.length === 0
        ? EMPTY_ERROR_MESSAGES
        : orgErrorMessages
      : [orgErrorMessages]
    : EMPTY_ERROR_MESSAGES

  const helpMessageId = helpMessage ? `${label.htmlFor}_helpMessage` : undefined
  const exampleMessageId = exampleMessage ? `${label.htmlFor}_exampleMessage` : undefined
  const supplementaryMessageId = supplementaryMessage
    ? `${label.htmlFor}_supplementaryMessage`
    : undefined
  // HINT: 子の入力要素が自身で検知したエラー(acceptに一致しないファイルの除外など)。
  // 複数の入力要素を持つ場合に互いのメッセージを上書きしないよう、入力要素ごとに保持する
  const [inputErrorMessages, setInputErrorMessages] = useState<InputErrorMessages[]>([])

  const hasErrorMessages = errorMessages.length > 0
  const visibleErrorMessages = hasErrorMessages || inputErrorMessages.length > 0
  const errorMessagesId = visibleErrorMessages ? `${label.htmlFor}_errorMessages` : undefined

  const describedbyIds = useMemo(() => {
    const temp: string[] = []

    if (helpMessageId) {
      temp.push(helpMessageId)
    }
    if (exampleMessageId) {
      temp.push(exampleMessageId)
    }
    if (supplementaryMessageId) {
      temp.push(supplementaryMessageId)
    }
    if (errorMessagesId) {
      temp.push(errorMessagesId)
    }

    return temp.join(' ')
  }, [helpMessageId, exampleMessageId, supplementaryMessageId, errorMessagesId])

  const managedDescribedbyIdsRef = useRef<string[]>([])

  const innerCallbackRef = useCallback((node: HTMLElement | null) => {
    if (!node) {
      return
    }

    const handleInputErrorMessages = (e: Event) => {
      // HINT: Fieldset > FormControlのようにネストしている場合に、親方向でも重複して表示されないようにする
      e.stopPropagation()

      const { target } = e
      const { messages } = (e as CustomEvent<InputErrorMessagesEventDetail>).detail

      setInputErrorMessages((current) => {
        const others = current.filter(({ input }) => input !== target)

        if (messages.length > 0) {
          return [...others, { input: target, messages }]
        }

        return others.length === current.length ? current : others
      })
    }

    const action = () => {
      // HINT: メッセージを出した入力要素が取り除かれた場合、そのメッセージも消す
      setInputErrorMessages((current) =>
        current.every(({ input }) => input instanceof Node && node.contains(input))
          ? current
          : current.filter(({ input }) => input instanceof Node && node.contains(input)),
      )

      const input = node.querySelector<HTMLInputElement>('[data-smarthr-ui-input="true"]')

      if (!input) {
        return
      }

      const errorAttr = node.getAttribute('data-auto-bind-error-input')

      // HINT: そもそも対象の属性の値が存在しない場合、入力要素にaria-invalid属性を自動的にon/offする処理をしない
      if (errorAttr) {
        if (errorAttr === 'true') {
          input.setAttribute('aria-invalid', 'true')
        } else if (
          // HINT: 入力要素自体にerror属性が設定されている場合、そちらを優先する
          input.getAttribute('data-smarthr-ui-input-error') !== 'true' &&
          // HINT: Fieldset > FormControlのようにネストしている場合を考慮して
          // autoBindErrorしているForｍGroupが親方向に存在する場合、子の入力要素からaria-invalidを外さないようにする
          !input.closest(`${CHILDREN_WRAPPER_SELECTOR}[data-auto-bind-error-input='true']`)
        ) {
          input.removeAttribute('aria-invalid')
        }
      }

      const nextDescribedBy = node.getAttribute('data-auto-bind-aria-describedby-for-input')
      const ariaDescribedBy = input.getAttribute('aria-describedby') || ''
      const currentTokens = ariaDescribedBy ? ariaDescribedBy.split(' ') : []
      // HINT: 自分が過去に付与したid以外（=外部由来のid）だけを残す
      const externalTokens = currentTokens.filter(
        (token) => !managedDescribedbyIdsRef.current.includes(token),
      )
      const describedbyIdTokens = nextDescribedBy ? nextDescribedBy.split(' ') : []
      const nextValue = [...externalTokens, ...describedbyIdTokens].join(' ')

      if (nextValue !== ariaDescribedBy) {
        if (nextValue) {
          input.setAttribute('aria-describedby', nextValue)
        } else {
          input.removeAttribute('aria-describedby')
        }
      }

      managedDescribedbyIdsRef.current = describedbyIdTokens
    }

    action()

    node.addEventListener(INPUT_ERROR_MESSAGES_EVENT, handleInputErrorMessages)

    const observer = new MutationObserver(action)
    observer.observe(node, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-auto-bind-error-input', 'data-auto-bind-aria-describedby-for-input'],
    })

    return () => {
      node.removeEventListener(INPUT_ERROR_MESSAGES_EVENT, handleInputErrorMessages)
      observer.disconnect()
    }
  }, [])

  return (
    <Stack
      {...rest}
      as={as}
      gap={innerMargin ?? 0.5}
      className={classNames.wrapper}
      aria-describedby={as === 'fieldset' ? describedbyIds || undefined : undefined}
    >
      <LabelComponent
        managedLabelId={label.id}
        managedHtmlFor={label.htmlFor}
        unrecommendedHideLabel={label.unrecommendedHide}
        labelType={label.styleType}
        labelIcon={label.icon}
        statusLabels={actualStatusLabels}
        label={label.text}
        subActionArea={subActionArea}
      />
      {helpMessage && (
        <p id={helpMessageId} className="smarthr-ui-FormControl-helpMessage">
          {helpMessage}
        </p>
      )}
      {exampleMessage && (
        <Text
          as="p"
          id={exampleMessageId}
          color="TEXT_GREY"
          className="smarthr-ui-FormControl-exampleMessage"
        >
          <i className="shr-not-italic">{exampleMessage}</i>
        </Text>
      )}
      {visibleErrorMessages && (
        <div id={errorMessagesId}>
          {[...errorMessages, ...inputErrorMessages.flatMap(({ messages }) => messages)].map(
            (message, index) => (
              <Text
                key={index}
                as="p"
                className="smarthr-ui-FormControl-errorMessage"
                icon={
                  <FaCircleExclamationIcon className="smarthr-ui-FormControl-errorMessage-Icon shr-text-danger" />
                }
              >
                <LiveRegion role="alert">{message}</LiveRegion>
              </Text>
            ),
          )}
        </div>
      )}
      <div
        ref={innerCallbackRef}
        className={classNames.childrenWrapper}
        // HINT: 子の入力要素が出したエラーは、除外などの処理後の値自体は正常なため、aria-invalidの対象にしない
        data-auto-bind-error-input={autoBindErrorInput ? hasErrorMessages.toString() : undefined}
        data-auto-bind-aria-describedby-for-input={describedbyIds}
      >
        {children}
      </div>
      {supplementaryMessage && (
        <Text
          as="p"
          id={supplementaryMessageId}
          size="S"
          color="TEXT_GREY"
          className="smarthr-ui-FormControl-supplementaryMessage"
        >
          {supplementaryMessage}
        </Text>
      )}
    </Stack>
  )
}

export const LabelBody: FC<
  ExtendElementPropsWithRef<typeof Text, Pick<LabelComponentProps, 'statusLabels'>>
> = ({ statusLabels, children, ...rest }) => (
  <>
    <Text {...rest}>
      <span className="smarthr-ui-FormControl-labelText">{children}</span>
    </Text>
    {statusLabels.length > 0 && (
      <Cluster as="span" gap={0.25}>
        {statusLabels}
      </Cluster>
    )}
  </>
)

export const LabelCluster: FC<
  ExtendElementPropsWithRef<typeof Cluster, { as?: 'label' }, { omit: 'align' | 'className' }>
> = ({ children, ...rest }) => (
  <Cluster {...rest} align="center" className="smarthr-ui-FormControl-label">
    {children}
  </Cluster>
)
