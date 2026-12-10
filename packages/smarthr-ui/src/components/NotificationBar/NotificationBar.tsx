import {
  type ComponentPropsWithoutRef,
  type FC,
  Fragment,
  type ReactNode,
  memo,
  useMemo,
} from 'react'
import { tv } from 'tailwind-variants'

import { Localizer } from '../../intl'
import { Button } from '../Button'
import { FaXmarkIcon, StatusIcon } from '../Icon'
import { Cluster } from '../Layout'
import { LiveRegion } from '../LiveRegion'
import { Panel } from '../Panel'
import { Text } from '../Text'

import type { ExtendElementPropsWithoutRef } from '../../types'

type PanelProps = ComponentPropsWithoutRef<typeof Panel<'div'>>
type MessageType = ComponentPropsWithoutRef<typeof StatusIcon>['status']

type Props = ExtendElementPropsWithoutRef<
  'div',
  Pick<PanelProps, 'layer'> & {
    /** コンポーネント右の領域 */
    subActionArea?: ReactNode
    /** 閉じるボタン押下時に発火させる関数 */
    onClose?: () => void
    /** role 属性 */
    role?: 'alert' | 'status'
    /** Panel で囲むかどうか */
    paneled?: boolean
    /** メッセージの種類 */
    type: MessageType
    /** 強調するかどうか */
    bold?: boolean
    /** スライドインするかどうか */
    animate?: boolean
  }
>

const classNameGenerator = tv({
  slots: {
    wrapper:
      'smarthr-ui-NotificationBar shr-flex shr-items-baseline shr-justify-between shr-gap-0.5 shr-p-0.75',
    inner: 'shr-flex-grow',
    messageArea: [
      'smarthr-ui-NotificationBar-messageArea',
      'shr-flex shr-grow',
      '[&_.smarthr-ui-Icon-withText]:shr-leading-tight',
    ],
    icon: '',
    actionArea: 'smarthr-ui-NotificationBar-actionArea -shr-my-0.5 shr-shrink-0',
    closeButton:
      'smarthr-ui-NotificationBar-closeButton -shr-mb-0.5 -shr-mr-0.5 -shr-mt-0.5 shr-flex-shrink-0 shr-text-black',
  },
  variants: {
    paneled: {
      true: {
        wrapper: 'shr-py-1 shr-pe-1 shr-ps-1.5',
      },
    },
    type: {
      info: {
        icon: 'shr-text-grey',
      },
      success: {},
      warning: {
        icon: 'shr-text-black',
      },
      error: {},
      sync: {
        icon: 'shr-text-main',
      },
    } satisfies Record<MessageType, object>,
    bold: {
      true: '',
      false: '',
    },
    animate: {
      true: {
        wrapper: 'shr-animate-[notification-bar-slide-in_0.2s_ease-out]',
      },
    },
  },
  compoundVariants: [
    {
      type: ['info', 'success', 'warning', 'error', 'sync'],
      bold: false,
      className: {
        wrapper: 'shr-bg-white shr-text-black',
      },
    },
    {
      type: 'success',
      bold: false,
      className: {
        icon: 'shr-text-main',
      },
    },
    {
      type: 'error',
      bold: false,
      className: {
        icon: 'shr-text-danger',
      },
    },
    {
      type: ['info', 'sync'],
      bold: true,
      className: {
        wrapper: 'shr-bg-white',
      },
    },
    {
      type: 'success',
      bold: true,
      className: {
        wrapper: 'shr-bg-main shr-text-white',
        icon: 'shr-text-white',
        closeButton:
          'shr-text-white focus-visible:[&]:shr-focus-indicator hover:[&]:shr-bg-main-darken focus-visible:[&]:shr-bg-main-darken',
      },
    },
    {
      type: 'warning',
      bold: true,
      className: {
        wrapper: 'shr-bg-warning-yellow shr-text-black',
        closeButton:
          'shr-text-black hover:[&]:shr-bg-warning-yellow-darken focus-visible:[&]:shr-bg-warning-yellow-darken',
      },
    },
    {
      type: 'error',
      bold: true,
      className: {
        wrapper: 'shr-bg-danger shr-text-white',
        icon: 'shr-text-white',
        closeButton:
          'shr-text-white hover:[&]:shr-bg-danger-darken focus-visible:[&]:shr-bg-danger-darken',
      },
    },
  ],
})

const ROLE_STATUS_TYPE_REGEX = /^(info|sync|success)$/

export const NotificationBar: FC<Props> = ({
  type,
  bold,
  animate,
  subActionArea,
  onClose,
  children,
  role,
  paneled,
  layer,
  className,
  ...rest
}) => {
  let Wrapper: typeof Fragment | typeof Panel = Fragment
  let wrapperProps = {}

  if (paneled) {
    Wrapper = Panel
    wrapperProps = {
      layer,
      overflow: 'clip' as PanelProps['overflow'],
    }
  }
  const classNames = useMemo(() => {
    const { wrapper, inner, messageArea, icon, actionArea, closeButton } = classNameGenerator()
    const boldValue = Boolean(bold)
    const iconCloseButtonVariantProps = { type, bold: boldValue }

    return {
      wrapper: wrapper({ type, bold: boldValue, paneled, animate, className }),
      inner: inner(),
      messageArea: messageArea(),
      icon: icon(iconCloseButtonVariantProps),
      actionArea: actionArea(),
      closeButton: closeButton(iconCloseButtonVariantProps),
    }
  }, [animate, paneled, bold, type, className])

  return (
    <Wrapper {...wrapperProps}>
      <div {...rest} className={classNames.wrapper}>
        <Cluster gap={1} align="center" justify="flex-end" className={classNames.inner}>
          <MessageArea
            role={role || (ROLE_STATUS_TYPE_REGEX.test(type) ? 'status' : 'alert')}
            type={type}
            bold={bold}
            classNames={classNames}
          >
            {children}
          </MessageArea>
          {subActionArea && (
            <Cluster align="center" justify="flex-end" className={classNames.actionArea}>
              {subActionArea}
            </Cluster>
          )}
        </Cluster>
        {onClose && (
          <Button variant="text" size="S" className={classNames.closeButton} onClick={onClose}>
            <FaXmarkIcon
              alt={
                <Localizer
                  id="smarthr-ui/NotificationBar/closeButtonIconAlt"
                  defaultText="閉じる"
                />
              }
            />
          </Button>
        )}
      </div>
    </Wrapper>
  )
}

const MessageArea = memo<
  Pick<Props, 'children' | 'bold' | 'type'> & {
    role: 'status' | 'alert'
    classNames: { messageArea: string; icon: string }
  }
>(({ children, bold, type, role, classNames }) => (
  <LiveRegion role={role} className="shr-contents">
    <Text
      className={classNames.messageArea}
      icon={{
        prefix: <StatusIcon status={type} bold={bold} className={classNames.icon} />,
        gap: 0.5,
      }}
    >
      {children}
    </Text>
  </LiveRegion>
))
