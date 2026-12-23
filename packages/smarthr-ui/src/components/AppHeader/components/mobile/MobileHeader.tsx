'use client' // eslint-disable-line local-rules/require-client

import { type FC, useState } from 'react'

import { Header } from '../../../Header'

import { AppLauncherContext } from './AppLauncherContext'
import { Help } from './Help'
import { Menu } from './Menu'
import { NavigationContext } from './NavigationContext'
import { ReleaseNoteContext } from './ReleaseNoteContext'
import { TenantSelector } from './TenantSelector'
import { UserInfo } from './UserInfo'

import type { InternalHeaderProps, NavigationGroup } from '../../types'

export const MobileHeader: FC<InternalHeaderProps> = ({
  navigations,
  features,
  isAppLauncherAvailable,
  featuresLoading,
  featuresError,
  handleOpenAppLauncher,
  releaseNote,
  className = '',
  tenants,
  children,
  helpPageUrl,
  schoolUrl,
  userInfo,
  appName,
  currentTenantId,
  onTenantSelect,
  mobileAdditionalContent,
  locale,
  responsive,
  ...rest
}) => {
  const [isAppLauncherSelected, setIsAppLauncherSelected] = useState(false)
  const [isReleaseNoteSelected, setIsReleaseNoteSelected] = useState(false)
  const [selectedNavigationGroup, setSelectedNavigationGroup] = useState<NavigationGroup | null>(
    null,
  )

  // navigations の設定をメニューの解放条件とする
  const isMenuAvailable = navigations && navigations.length > 0

  return (
    <AppLauncherContext.Provider
      value={{
        features,
        isAppLauncherAvailable,
        featuresLoading,
        featuresError,
        handleOpenAppLauncher,
        isAppLauncherSelected,
        setIsAppLauncherSelected,
      }}
    >
      <NavigationContext.Provider
        value={{
          navigations: navigations ?? [],
          selectedNavigationGroup,
          setSelectedNavigationGroup,
        }}
      >
        <ReleaseNoteContext.Provider
          value={{
            releaseNote,
            isReleaseNoteSelected,
            setIsReleaseNoteSelected,
          }}
        >
          {/* HINT: Headerのdisplayに依存せず出し分けるため、レイアウトに影響しないcontentsの要素で囲む */}
          <div className={responsive ? 'shr-hidden narrow:shr-contents' : 'shr-contents'}>
            <Header
              {...rest}
              currentTenantId={isMenuAvailable ? undefined : currentTenantId}
              tenants={isMenuAvailable ? undefined : tenants}
              className={className}
              onTenantSelect={isMenuAvailable ? undefined : onTenantSelect}
            >
              {children}

              <Help helpPageUrl={helpPageUrl} schoolUrl={schoolUrl} />

              <UserInfo {...userInfo} locale={locale} />

              {isMenuAvailable && (
                <Menu
                  appName={appName}
                  tenantSelector={
                    <TenantSelector
                      currentTenantId={currentTenantId}
                      tenants={tenants}
                      onTenantSelect={onTenantSelect}
                    />
                  }
                  additionalContent={mobileAdditionalContent}
                />
              )}
            </Header>
          </div>
        </ReleaseNoteContext.Provider>
      </NavigationContext.Provider>
    </AppLauncherContext.Provider>
  )
}
