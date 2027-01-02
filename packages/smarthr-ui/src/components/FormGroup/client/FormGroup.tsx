'use client'

import { type FC, type ReactNode, type Ref, useCallback, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { useLayoutEffectRef } from '../../../hooks/client/useLayoutEffectRef'
import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { FaCircleExclamationIcon } from '../../Icon'
import { Cluster, Stack } from '../../Layout'
import { LiveRegion } from '../../LiveRegion'
import { Text } from '../../Text'

import {
  CHILDREN_WRAPPER_SELECTOR,
  ERROR_MESSAGES_GROUP_ATTRIBUTE,
  ERROR_MESSAGES_RECEIVER_ATTRIBUTE,
} from './constants'

import type {
  CommonProps,
  ErrorMessageType,
  LabelComponentProps,
  ObjectErrorMessageType,
  ObjectLabelType,
} from './type'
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
    /** 子孫のエラーメッセージを受け取るための名前(Fieldsetのみ) */
    errorMessagesGroup?: string
    classNames: {
      wrapper: string
      childrenWrapper: string
    }
  },
  { as: 'div' | 'fieldset'; omit: 'className' }
>

// HINT: errorMessagesの利用方法とReactNodeのためuseMemoでは適切にmemo化しにくい
// undefined、もしくは空配列の場合は定数のEMPTY_ERROR_MESSAGESと差し替えることで安定化する
const EMPTY_ERROR_MESSAGES: ErrorMessageType[] = []

// HINT: Object形式かどうかはtextの有無で判定する。
// 配列やSetなど、textを持たないobjectはReactNodeとしてそのまま表示する
const isObjectErrorMessage = (message: ErrorMessageType): message is ObjectErrorMessageType =>
  message !== null && typeof message === 'object' && 'text' in message

// HINT: groupの名前ごとの、メッセージの表示先(祖先のFieldsetが持つ受け皿)。
// キーが無い場合はまだ探していない、nullの場合は一致するFieldsetが祖先に存在しないことを表す
type ErrorMessagesReceivers = Record<string, HTMLElement | null>

const EMPTY_ERROR_MESSAGES_RECEIVERS: ErrorMessagesReceivers = {}
// HINT: 受け皿は子孫のFieldsetの受け皿よりも前にあるため、最初に一致するものが自身の受け皿になる
const ERROR_MESSAGES_RECEIVER_SELECTOR = `[${ERROR_MESSAGES_RECEIVER_ATTRIBUTE}]`
const ERROR_MESSAGES_RECEIVER_PROPS = { [ERROR_MESSAGES_RECEIVER_ATTRIBUTE]: '' }

// HINT: 祖先のFieldsetのうち、名前が一致する最も近いものの受け皿を探す。
// closestは自分自身も対象にするため、親から探すことで自分自身を対象から外す
const findErrorMessagesReceiver = (root: HTMLElement | null, group: string) =>
  root?.parentElement
    ?.closest(`[${ERROR_MESSAGES_GROUP_ATTRIBUTE}="${CSS.escape(group)}"]`)
    ?.querySelector<HTMLElement>(ERROR_MESSAGES_RECEIVER_SELECTOR) ?? null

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
  errorMessagesGroup,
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
  const [receivers, setReceivers] = useState(EMPTY_ERROR_MESSAGES_RECEIVERS)

  // HINT: 自身に表示するメッセージと、祖先のFieldsetに表示するメッセージ(groupの名前ごと)に分ける。
  // 一致するFieldsetが祖先に存在しないメッセージは、失われないように自身に表示する
  const ownErrorMessages: ReactNode[] = []
  const groupedErrorMessages: Array<{ group: string; messages: ReactNode[] }> = []

  errorMessages.forEach((message) => {
    if (!isObjectErrorMessage(message)) {
      ownErrorMessages.push(message)

      return
    }

    const { text, group } = message

    if (!group) {
      ownErrorMessages.push(text)

      return
    }

    let grouped = groupedErrorMessages.find((item) => item.group === group)

    if (!grouped) {
      grouped = { group, messages: [] }
      groupedErrorMessages.push(grouped)
    }

    if (receivers[group] === null) {
      ownErrorMessages.push(text)
    } else {
      grouped.messages.push(text)
    }
  })

  const errorMessagesBaseId = `${label.htmlFor}_errorMessages`
  const visibleErrorMessages = errorMessages.length > 0
  const errorMessagesId = ownErrorMessages.length > 0 ? errorMessagesBaseId : undefined
  // HINT: 祖先のFieldsetに表示しているメッセージのid。入力要素と関連付けるために使う
  const groupedErrorMessagesIds = groupedErrorMessages
    .map(({ group }, index) => (receivers[group] ? `${errorMessagesBaseId}_${index}` : ''))
    .join(' ')
    .trim()
  const errorMessagesGroups = JSON.stringify(groupedErrorMessages.map(({ group }) => group))
  const errorMessagesReceiverId = errorMessagesGroup
    ? `${label.htmlFor}_errorMessagesReceiver`
    : undefined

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
    if (groupedErrorMessagesIds) {
      temp.push(groupedErrorMessagesIds)
    }

    return temp.join(' ')
  }, [
    helpMessageId,
    exampleMessageId,
    supplementaryMessageId,
    errorMessagesId,
    groupedErrorMessagesIds,
  ])

  const managedDescribedbyIdsRef = useRef<string[]>([])

  const innerCallbackRef = useCallback((node: HTMLElement | null) => {
    if (!node) {
      return
    }

    const action = () => {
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

    const observer = new MutationObserver(action)
    observer.observe(node, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-auto-bind-error-input', 'data-auto-bind-aria-describedby-for-input'],
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  // HINT: groupが指定されたメッセージの表示先を、マウント時とgroupの名前が変わった時に探す。
  // 表示先はDOMができてからでないと分からないため、描画前(layout effect)にstateへ反映する
  const receiversRef = useLayoutEffectRef(
    (node: HTMLElement | null) => {
      if (!node) {
        return
      }

      const next: ErrorMessagesReceivers = {}

      ;(JSON.parse(errorMessagesGroups) as string[]).forEach((group) => {
        // HINT: nodeはchildrenWrapperのため、親がFormControl/Fieldset自身の要素になる
        next[group] = findErrorMessagesReceiver(node.parentElement, group)
      })

      setReceivers((current) => {
        const keys = Object.keys(next)

        return keys.length === Object.keys(current).length &&
          keys.every((key) => current[key] === next[key])
          ? current
          : next
      })
    },
    [errorMessagesGroups],
  )
  const childrenWrapperRef = useMergeRefs(innerCallbackRef, receiversRef)

  const ownErrorMessagesNode = errorMessagesId && (
    <ErrorMessages id={errorMessagesId} messages={ownErrorMessages} />
  )

  return (
    <Stack
      {...rest}
      {...{ [ERROR_MESSAGES_GROUP_ATTRIBUTE]: errorMessagesGroup }}
      as={as}
      gap={innerMargin ?? 0.5}
      className={classNames.wrapper}
      aria-describedby={
        as === 'fieldset'
          ? [describedbyIds, errorMessagesReceiverId].filter(Boolean).join(' ') || undefined
          : undefined
      }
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
      {errorMessagesReceiverId ? (
        // HINT: 自身のメッセージと、子孫から受け取ったメッセージを、同じ間隔で並べるためにまとめる。
        // どちらも無い間は、Stackの余白が生じないように非表示にする
        <div className="[&:not(:has(.smarthr-ui-FormControl-errorMessage))]:shr-hidden">
          {ownErrorMessagesNode}
          {/* HINT: 子孫のFormControl/Fieldsetが、groupを指定したメッセージをcreatePortalで表示する受け皿 */}
          <div {...ERROR_MESSAGES_RECEIVER_PROPS} id={errorMessagesReceiverId} />
        </div>
      ) : (
        ownErrorMessagesNode
      )}
      {groupedErrorMessages.map(({ group, messages }, index) => {
        const receiver = receivers[group]

        return (
          receiver &&
          createPortal(
            <ErrorMessages id={`${errorMessagesBaseId}_${index}`} messages={messages} />,
            receiver,
            group,
          )
        )
      })}
      <div
        ref={childrenWrapperRef}
        className={classNames.childrenWrapper}
        data-auto-bind-error-input={
          autoBindErrorInput ? visibleErrorMessages.toString() : undefined
        }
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

const ERROR_MESSAGE_ICON = (
  <FaCircleExclamationIcon className="smarthr-ui-FormControl-errorMessage-Icon shr-text-danger" />
)

const ErrorMessages: FC<{ id: string; messages: ReactNode[] }> = ({ id, messages }) => (
  <div id={id}>
    {messages.map((message, index) => (
      <Text
        key={index}
        as="p"
        className="smarthr-ui-FormControl-errorMessage"
        icon={ERROR_MESSAGE_ICON}
      >
        <LiveRegion role="alert">{message}</LiveRegion>
      </Text>
    ))}
  </div>
)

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
