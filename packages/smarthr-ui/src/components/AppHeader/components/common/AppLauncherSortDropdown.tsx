'use client' // eslint-disable-line local-rules/require-client

import {
  type FC,
  type JSX,
  type MouseEvent,
  type PropsWithChildren,
  type RefObject,
  memo,
  useCallback,
  useMemo,
  useRef,
} from 'react'
import { tv } from 'tailwind-variants'

import { useTheme } from '../../../../hooks/client/useTheme'
import { Localizer } from '../../../../intl'
import { Button } from '../../../Button'
import { Dropdown, DropdownContent, DropdownTrigger } from '../../../Dropdown'
import { FaCaretDownIcon, FaCheckIcon } from '../../../Icon'

import type { Launcher } from '../../types'

const classNameGenerator = tv({
  slots: {
    trigger: [
      'smarthr-ui-AppLauncher-SortDropdown-trigger',
      'shr-gap-0.25 shr-text-grey',
      '[&[aria-expanded="true"]_.smarthr-ui-Icon]:shr-rotate-180',
    ],
    contentBody: ['shr-px-0.25 shr-py-0.5', 'shr-flex shr-flex-col shr-items-stretch'],
    contentButton: [
      'shr-justify-start shr-border-none shr-py-0.75 shr-pl-2.5 shr-font-normal',
      'aria-selected:shr-pl-1',
    ],
  },
})

const CLASS_NAMES = (() => {
  const { trigger, contentBody, contentButton } = classNameGenerator()

  return {
    trigger: trigger(),
    contentBody: contentBody(),
    contentButton: contentButton(),
  }
})()

type Props = {
  sortType: Launcher['sortType']
  handleSelectSortType: (sortType: Launcher['sortType']) => void
}

export const AppLauncherSortDropdown: FC<Props> = ({ sortType, handleSelectSortType }) => {
  const triggerRef = useRef<HTMLButtonElement>(null)

  const options = useMemo<Array<[Launcher['sortType'], JSX.Element]>>(
    () => [
      [
        'default',
        <Localizer
          key="default"
          id="smarthr-ui/AppHeader/Launcher/sortDropdownOrderDefault"
          defaultText="デフォルト"
        />,
      ],
      [
        'name/asc',
        <Localizer
          key="name/asc"
          id="smarthr-ui/AppHeader/Launcher/sortDropdownOrderNameAsc"
          defaultText="アプリ名の昇順"
        />,
      ],
      [
        'name/desc',
        <Localizer
          key="name/desc"
          id="smarthr-ui/AppHeader/Launcher/sortDropdownOrderNameDesc"
          defaultText="アプリ名の降順"
        />,
      ],
    ],
    [],
  )

  const onClickOption = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      handleSelectSortType(e.currentTarget.value as Launcher['sortType'])

      // Dropdown がネストしており、この Dropdown のみ閉じて親の Dropdown は開いたままというのができない
      // そのため、無理矢理クリックイベントを発生させて実現している
      setTimeout(() => {
        if (triggerRef.current) {
          triggerRef.current.click()
          triggerRef.current.focus()
        }
      }, 0)
    },
    [handleSelectSortType],
  )

  return (
    <Dropdown>
      <TriggerButton triggerRef={triggerRef} className={CLASS_NAMES.trigger}>
        <Localizer id="smarthr-ui/AppHeader/Launcher/sortDropdownLabel" defaultText="表示順" />
      </TriggerButton>
      <DropdownContent controllable>
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 選択肢をボタンなどで表示し、見た目とキーボード操作を独自に実装しているリストのため、select・option要素では実現できない */}
        <div role="listbox" className={CLASS_NAMES.contentBody}>
          {options.map(([value, children], i) => (
            <OptionButton
              key={i}
              value={value}
              selected={value === sortType}
              className={CLASS_NAMES.contentButton}
              onClick={onClickOption}
            >
              {children}
            </OptionButton>
          ))}
        </div>
      </DropdownContent>
    </Dropdown>
  )
}

const TriggerButton = memo<
  PropsWithChildren<{ triggerRef: RefObject<HTMLButtonElement | null>; className: string }>
>(({ triggerRef, children, className }) => (
  <DropdownTrigger>
    <Button
      ref={triggerRef}
      variant="text"
      size="S"
      className={className}
      suffix={<FaCaretDownIcon />}
    >
      {children}
    </Button>
  </DropdownTrigger>
))

const OptionButton = memo<
  PropsWithChildren<{
    value: string
    selected: boolean
    onClick: (e: MouseEvent<HTMLButtonElement>) => void
    className: string
  }>
>(({ value, selected, onClick, children, className }) => {
  const theme = useTheme()
  return (
    <Button
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 選択肢をボタンなどで表示し、見た目とキーボード操作を独自に実装しているリストのため、select・option要素では実現できない
      role="option"
      value={value}
      className={className}
      aria-selected={selected}
      onClick={onClick}
      prefix={
        selected && (
          <FaCheckIcon
            alt={
              <Localizer
                id="smarthr-ui/AppHeader/Launcher/sortDropdownSelected"
                defaultText="選択中"
              />
            }
            color={theme.textColor.main}
          />
        )
      }
    >
      {children}
    </Button>
  )
})
