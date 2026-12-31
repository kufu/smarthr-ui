'use client'

import { type FC, type MouseEvent, type ReactNode, memo, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { useLatest } from '../../../hooks/useLatest'
import { useObjectAttributes } from '../../../hooks/useObjectAttributes'
import { UnstyledButton } from '../../Button'
import { FaCircleInfoIcon } from '../../Icon'
import { Tooltip } from '../../Tooltip'

import type { ExtendElementPropsWithRef } from '../../../types'

const classNameGenerator = tv({
  slots: {
    wrapper: [
      'smarthr-ui-TabItem',
      'shr-group/tabitem',
      'shr-relative shr-inline-flex shr-grow shr-items-center shr-justify-center shr-gap-0.5 shr-px-1 shr-py-0.75',
      'hover:shr-bg-white-darken',
      'focus-visible:shr-focus-indicator focus-visible:shr-z-1',
      'aria-disabled:shr-cursor-not-allowed aria-disabled:shr-bg-transparent',
      'aria-selected:before:shr-absolute aria-selected:before:shr-inset-x-0 aria-selected:before:shr-bottom-0 aria-selected:before:shr-z-1 aria-selected:before:shr-block aria-selected:before:shr-h-0.25 aria-selected:before:shr-bg-main aria-selected:before:shr-content-[""]',
      'forced-colors:aria-selected:before:shr-bg-[Highlight]',
      // HINT: 選択中かつ無効な場合は、無効のスタイルを優先し、選択中の下線を表示しない
      'aria-selected:aria-disabled:before:shr-hidden',
    ],
    label: [
      'shr-text-center shr-font-bold shr-leading-tight shr-text-grey',
      // HINT: leading-tight で増えた上下のハーフレディングを打ち消し、単一行のタブの高さを leading-none 相当に保つ
      'shr-my-[calc((theme(lineHeight.none)-theme(lineHeight.tight))*0.5em)]',
      'group-hover/tabitem:shr-text-black',
      'group-aria-disabled/tabitem:shr-text-grey/50 group-aria-disabled/tabitem:forced-colors:shr-text-[GrayText]',
      'group-aria-selected/tabitem:shr-text-black',
      // HINT: 選択中かつ無効な場合は、無効のスタイルを優先し、選択中の文字色にしない
      'group-aria-selected/tabitem:group-aria-disabled/tabitem:shr-text-grey/50 group-aria-selected/tabitem:group-aria-disabled/tabitem:forced-colors:shr-text-[GrayText]',
    ],
    suffixWrapper: [
      // Badge など内包要素に依って高さが変わらないようにするため、ネガティブマージンを指定
      '-shr-my-0.25',
      // 内包アイコンの leading を詰める
      '[&_.smarthr-ui-Icon]:shr-block',
    ],
  },
})

type ObjectDisabledReasonType = {
  icon?: ReactNode
  text: ReactNode
}
type Props = ExtendElementPropsWithRef<
  typeof UnstyledButton,
  {
    /** タブの ID */
    id: string
    /** ボタン内の末尾に表示する内容 */
    suffix?: ReactNode
    /** `true` のとき、タブが選択状態のスタイルになる */
    selected?: boolean
    /** `true` のとき、タブを無効状態にしてクリック不能にする */
    disabled?: boolean
    /**
     * 無効な理由
     */
    disabledReason?: ReactNode | ObjectDisabledReasonType
    /** タブをクリックした時に発火するコールバック関数 */
    onClick: (e: MouseEvent<HTMLButtonElement>) => void
  },
  { omit: 'aria-selected' | 'type' | 'role' | 'value' }
>

const disabledReasonObjectConverter = (text: ReactNode): ObjectDisabledReasonType => ({
  text,
})

export const TabItem: FC<Props> = ({
  selected = false,
  disabled,
  disabledReason: orgDisabledReason,
  onClick,
  children,
  ...rest
}) => {
  const disabledReason = useObjectAttributes<
    ReactNode | ObjectDisabledReasonType,
    ObjectDisabledReasonType
  >(orgDisabledReason, disabledReasonObjectConverter)

  const latest = useLatest({ onClick })

  const functions = useMemo(
    () => ({
      handleClick: (e: MouseEvent<HTMLButtonElement>) => {
        latest.onClick(e)
      },
    }),
    [latest],
  )

  const tabAttrs = {
    role: 'tab',
    'aria-selected': selected,
  }
  const buttonAttrs = {
    handleClick: functions.handleClick,
    disabled,
  }

  if (disabled && disabledReason.text) {
    return (
      // HINT: tabのroleと状態は、Tooltipではなくボタンに設定する
      // Tooltipは渡されたroleを出力しないため、Tooltipに設定するとtabとして扱われない
      <Tooltip
        // HINT: TabBar の grow 指定時にボタンが Tooltip の幅・高さいっぱいに広がるよう flex にする
        className="shr-inline-flex focus-visible:shr-focus-indicator"
        message={disabledReason.text}
      >
        <TabButton
          {...rest}
          {...tabAttrs}
          {...buttonAttrs}
          suffix={disabledReason.icon || <FaCircleInfoIcon color="TEXT_GREY" />}
        >
          {children}
        </TabButton>
      </Tooltip>
    )
  }

  return (
    <TabButton {...rest} {...tabAttrs} {...buttonAttrs}>
      {children}
    </TabButton>
  )
}

const TabButton = memo<
  Omit<Props, 'onClick'> & {
    handleClick: Props['onClick']
  }
>(({ id, children, suffix, handleClick, className, ...rest }) => {
  const classNames = useMemo(() => {
    const { wrapper, label, suffixWrapper } = classNameGenerator()

    return {
      wrapper: wrapper({ className }),
      label: label(),
      suffixWrapper: suffixWrapper(),
    }
  }, [className])

  return (
    <UnstyledButton
      {...rest}
      type="button"
      id={id}
      value={id}
      className={classNames.wrapper}
      onClick={handleClick}
    >
      <span className={classNames.label}>{children}</span>
      {suffix && <span className={classNames.suffixWrapper}>{suffix}</span>}
    </UnstyledButton>
  )
})
