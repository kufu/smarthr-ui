'use client' // oxlint-disable-line local-rules/require-client

import { type FC, type MouseEvent, memo, useContext, useMemo } from 'react'

import { useLatest } from '../../../../hooks/useLatest'
import { isChildNavigation } from '../../utils'
import { CommonButton, commonButtonClassNameGenerator } from '../common/CommonButton'

import { MenuButton } from './MenuButton'
import { NavigationContext } from './NavigationContext'

import type {
  Navigation,
  NavigationButton,
  NavigationCustomTag,
  NavigationGroup,
  NavigationLink,
} from '../../types'

type Props = { navigation: Navigation; handleClickNavigation: () => void }

export const NavigationItem: FC<Props> = ({ navigation, handleClickNavigation }) => {
  const className = '[&&]:shr-px-0.5'

  if ('elementAs' in navigation) {
    return (
      <NavigationCustomTag
        {...navigation}
        className={`${className} ${navigation.className}`}
        handleClickNavigation={handleClickNavigation}
      />
    )
  }

  if ('href' in navigation) {
    return <NavigationLink {...navigation} className={className} />
  }

  if ('onClick' in navigation) {
    return (
      <NavigationButton
        navigation={navigation}
        className={className}
        handleClickNavigation={handleClickNavigation}
      />
    )
  }

  return <NavigationGroupMenuButton navigation={navigation} />
}

const NavigationCustomTag = memo<
  NavigationCustomTag & Pick<Props, 'handleClickNavigation'> & { className: string }
>(
  ({
    children,
    elementAs: Tag,
    current,
    className,
    handleClickNavigation: handleDelegateClick,
    ...rest
  }) => {
    const actualClassName = useMemo(
      () =>
        commonButtonClassNameGenerator({
          current,
          boldWhenCurrent: true,
          className,
        }),
      [current, className],
    )

    return (
      <Tag {...rest} className={actualClassName} onClick={handleDelegateClick}>
        <span>{children}</span>
      </Tag>
    )
  },
)

const NavigationLink = memo<NavigationLink & { className: string }>(
  ({ href, current, children, className }) => (
    <CommonButton elementAs="a" href={href} current={current} boldWhenCurrent className={className}>
      {children}
    </CommonButton>
  ),
)

const NavigationButton: FC<
  Pick<Props, 'handleClickNavigation'> & { navigation: NavigationButton; className: string }
> = ({ navigation, handleClickNavigation, className }) => {
  const latest = useLatest({ navigation, handleClickNavigation })

  const functions = useMemo(
    () => ({
      handleClick: (e: MouseEvent<HTMLButtonElement>) => {
        latest.navigation.onClick(e)
        latest.handleClickNavigation()
      },
    }),
    [latest],
  )

  return (
    <CommonButton
      elementAs="button"
      type="button"
      current={navigation.current}
      boldWhenCurrent
      className={className}
      handleClick={functions.handleClick}
    >
      {navigation.children}
    </CommonButton>
  )
}

const NavigationGroupMenuButton: FC<{ navigation: NavigationGroup }> = ({ navigation }) => {
  const { setSelectedNavigationGroup } = useContext(NavigationContext)

  const latest = useLatest({ navigation, setSelectedNavigationGroup })

  const functions = useMemo(
    () => ({
      handleClick: () => latest.setSelectedNavigationGroup(latest.navigation),
    }),
    [latest],
  )

  // 子要素に current を持っているものがあるかどうか
  const isCurrent = useMemo(
    () =>
      navigation.current ||
      navigation.childNavigations.some((child) => {
        if (isChildNavigation(child)) {
          return child.current
        }

        return child.childNavigations.some((c) => c.current)
      }),
    // oxlint-disable-next-line react/preserve-manual-memoization -- React Compilerがこのメモ化を同じ形で保てない、という検知。React Compilerは利用しておらず、手書きのメモ化は意図どおり動作している
    [navigation],
  )

  return (
    <MenuButton isCurrent={isCurrent} handleClick={functions.handleClick}>
      {navigation.children}
    </MenuButton>
  )
}
