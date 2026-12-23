import { type FC, type ReactNode, memo, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import {
  AppNavi,
  AppNaviAnchor,
  AppNaviButton,
  AppNaviCustomTag,
  AppNaviDropdownMenuButton,
} from '../../../AppNavi'
import { AnchorButton, Button } from '../../../Button'
import { DropdownMenuGroup } from '../../../Dropdown'
import { Cluster } from '../../../Layout'
import { commonButtonClassNameGenerator } from '../common/CommonButton'

import { ReleaseNotesDropdown } from './ReleaseNotesDropdown'

import type {
  ChildNavigation,
  ChildNavigationGroup,
  NavigationButton,
  NavigationCustomTag,
  NavigationLink,
  Navigation as NavigationType,
  ReleaseNoteProps,
} from '../../types'

const classNameGenerator = tv({
  // HINT: AppNavi(Scroller)はmin-w-maxを持つため、横スクロール時にNav自身が画面幅に収まるよう打ち消す
  base: ['shr-min-w-[auto]', 'data-[with-releasenote="true"]:shr-pe-0'],
  variants: {
    responsive: {
      true: 'narrow:!shr-hidden',
    },
  },
})

type Props = {
  appName: ReactNode
  navigations: NavigationType[]
  additionalContent: ReactNode
  releaseNote?: ReleaseNoteProps | null
  enableNew?: boolean
  responsive: boolean
}

export const Navigation: FC<Props> = ({
  appName,
  navigations,
  additionalContent,
  releaseNote,
  enableNew,
  responsive,
}) => {
  const className = useMemo(() => classNameGenerator({ responsive }), [responsive])
  const actualNavigations = useMemo(() => buildNavigations(navigations), [navigations])

  return (
    <AppNavi
      displayDropdownCaret
      additionalArea={
        <Cluster align="center" className="shr-flex-nowrap shr-ps-1">
          {additionalContent}
          {releaseNote && <ReleaseNotesDropdown {...releaseNote} />}
        </Cluster>
      }
      className={className}
      data-with-releasenote={Boolean(releaseNote)}
      label={enableNew ? undefined : appName}
    >
      {actualNavigations}
    </AppNavi>
  )
}

const buildNavigations = (navigations: NavigationType[]) =>
  navigations.map((navigation, index) => {
    if ('elementAs' in navigation) {
      const { elementAs, ...rest } = navigation

      return <AppNaviCustomTag {...rest} key={index} tag={elementAs} />
    }
    if ('href' in navigation) {
      return <AppNaviAnchor {...navigation} key={index} />
    }
    if ('childNavigations' in navigation) {
      return (
        <AppNaviDropdownMenuButton key={index} label={navigation.children}>
          {buildDropdownMenu(navigation.childNavigations)}
        </AppNaviDropdownMenuButton>
      )
    }

    return <AppNaviButton {...navigation} key={index} />
  })

const buildDropdownMenu = (navigations: Array<ChildNavigation | ChildNavigationGroup>) =>
  navigations.map((navigation, index) => {
    if ('elementAs' in navigation) {
      return <DropdownCustomTag {...navigation} key={index} />
    }
    if ('href' in navigation) {
      return <DropdownMenuAnchorButton {...navigation} key={index} />
    }
    if ('title' in navigation) {
      return (
        <DropdownMenuGroup key={index} name={navigation.title}>
          {buildDropdownMenu(navigation.childNavigations)}
        </DropdownMenuGroup>
      )
    }

    return <DropdownNavigationButton {...navigation} key={index} />
  })

const DropdownCustomTag = memo<NavigationCustomTag>(
  ({ elementAs: Component, current, className, ...rest }) => {
    const actualClassName = useMemo(
      () =>
        commonButtonClassNameGenerator({
          current,
          className,
          rounded: false,
        }),
      [current, className],
    )

    return <Component {...rest} className={actualClassName} aria-current={current || undefined} />
  },
)
const DropdownMenuAnchorButton = memo<NavigationLink>(({ current, ...rest }) => (
  <AnchorButton {...rest} aria-current={current ? 'page' : undefined} />
))
const DropdownNavigationButton = memo<NavigationButton>(({ current, ...rest }) => (
  <Button {...rest} aria-current={current ? 'page' : undefined} />
))
