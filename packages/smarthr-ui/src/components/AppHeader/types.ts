import type { Locale } from '../../intl'
import type { Header } from '../Header'
import type {
  ComponentPropsWithRef,
  ComponentType,
  MouseEvent,
  ReactElement,
  ReactNode,
} from 'react'

export type LocaleProps = {
  onSelectLocale: (locale: Locale) => void
}

export type UserInfoProps = {
  email?: string | null
  empCode?: string | null
  firstName?: string | null
  lastName?: string | null
  accountUrl?: string | null
  accountImageUrl?: string
  enableNew?: boolean
}

export type HeaderProps = ComponentPropsWithRef<typeof Header> & {
  locale?: LocaleProps | null
  enableNew?: boolean
  appName?: ReactNode
  schoolUrl?: string | null
  helpPageUrl?: string | null
  userInfo?: UserInfoProps | null
  desktopAdditionalContent?: ReactNode
  navigations?: Navigation[] | null
  desktopNavigationAdditionalContent?: ReactNode
  releaseNote?: ReleaseNoteProps | null
  features?: Array<Launcher['feature']>
  /**
   * 指定するとアプリランチャーを開いたタイミングでアプリ一覧を取得します（遅延ロード）。
   * 指定した場合、features は無視されます。
   */
  fetchFeatures?: () => Promise<Array<Launcher['feature']>>
  mobileAdditionalContent?: ReactNode
}

/** AppHeader が内部の DesktopHeader・MobileHeader へ渡す props */
export type InternalHeaderProps = Omit<HeaderProps, 'features' | 'fetchFeatures'> & {
  features: Array<Launcher['feature']>
  isAppLauncherAvailable: boolean
  featuresLoading: boolean
  featuresError: boolean
  handleOpenAppLauncher: () => void
  /** 画面幅に応じて表示を切り替えるか。EnvironmentProvider で mobile が明示されている場合は false になる */
  responsive: boolean
}

export type Navigation = NavigationLink | NavigationCustomTag | NavigationButton | NavigationGroup

export type NavigationLink = {
  children: ReactElement | string
  href: string
  current?: boolean
}

export type NavigationCustomTag = {
  children: ReactElement | string
  elementAs: ComponentType<any>
  current?: boolean
} & { [key: string]: any }

export type NavigationButton = {
  children: ReactElement | string
  onClick: (e: MouseEvent<HTMLButtonElement>) => void
  current?: boolean
}

export type NavigationGroup = {
  children: ReactElement | string
  childNavigations: Array<ChildNavigation | ChildNavigationGroup>
  current?: boolean
}

export type ChildNavigationGroup = {
  title: ReactElement | string
  childNavigations: ChildNavigation[]
}

export type ChildNavigation = NavigationLink | NavigationCustomTag | NavigationButton

export type ReleaseNoteProps = {
  indexUrl: string
  links: Array<{
    title: string
    url: string
  }>
  loading?: boolean | null
  error?: boolean | null
}

export type Launcher = {
  feature: {
    id: string
    name: string
    url: string
    favorite: boolean
    position?: number | null
  }
  page: 'favorite' | 'all'
  mode: 'default' | 'search'
  sortType: 'default' | 'name/asc' | 'name/desc'
}
