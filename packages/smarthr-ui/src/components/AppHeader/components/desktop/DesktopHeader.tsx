'use client' // eslint-disable-line local-rules/require-client

import { type FC, type PropsWithChildren, memo, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Localizer, localeMap, useIntl } from '../../../../intl'
import { Button } from '../../../Button'
import { Dropdown, DropdownContent, DropdownTrigger } from '../../../Dropdown'
import { Header, HeaderLink, LanguageSwitcher } from '../../../Header'
import {
  FaCircleQuestionIcon,
  FaGraduationCapIcon,
  FaRegCircleQuestionIcon,
  FaToolboxIcon,
} from '../../../Icon'
import { Cluster } from '../../../Layout'

import { AppLauncher } from './AppLauncher'
import { Navigation } from './Navigation'
import { UserInfo } from './UserInfo'

import type { HeaderProps, InternalHeaderProps } from '../../types'

const classNameGenerator = tv({
  slots: {
    wrapper: '',
    appsButton: [
      'shr-border-none shr-bg-transparent shr-px-0.25 shr-font-normal shr-text-white',
      'hover:shr-border-transparent hover:shr-bg-transparent',
      'focus-visible:shr-border-transparent focus-visible:shr-bg-transparent',
      'forced-colors:shr-border-shorthand',
    ],
  },
  variants: {
    responsive: {
      true: {
        wrapper: 'narrow:!shr-hidden',
      },
    },
  },
})

export const DesktopHeader: FC<InternalHeaderProps> = ({
  enableNew,
  responsive,
  className = '',
  appName,
  tenants,
  currentTenantId,
  schoolUrl,
  helpPageUrl,
  children,
  userInfo,
  desktopAdditionalContent,
  navigations,
  desktopNavigationAdditionalContent,
  releaseNote,
  features,
  isAppLauncherAvailable,
  featuresLoading,
  featuresError,
  handleOpenAppLauncher,
  locale: localeProps,
  ...rest
}) => {
  const classNames = useMemo(() => {
    const { wrapper, appsButton } = classNameGenerator()

    return {
      wrapper: wrapper({ responsive, className }),
      appsButton: appsButton(),
    }
  }, [responsive, className])

  const { locale } = useIntl()

  return (
    <>
      <Header
        {...rest}
        currentTenantId={currentTenantId}
        enableNew={enableNew}
        featureName={appName}
        tenants={tenants}
        className={classNames.wrapper}
      >
        <Cluster align="center" className="shr--me-0.25">
          {!enableNew && (
            <>
              {isAppLauncherAvailable && (
                <Dropdown onOpen={handleOpenAppLauncher}>
                  <AppLauncherButton enableNew={enableNew} className={classNames.appsButton}>
                    <Localizer
                      id="smarthr-ui/AppHeader/DesktopHeader/appLauncherLabel"
                      defaultText="アプリ"
                    />
                  </AppLauncherButton>
                  <DropdownContent controllable>
                    <AppLauncher
                      features={features}
                      loading={featuresLoading}
                      error={featuresError}
                    />
                  </DropdownContent>
                </Dropdown>
              )}

              {schoolUrl && (
                <HeaderLink
                  href={schoolUrl}
                  className="shr-flex shr-items-center shr-py-0.75 shr-leading-none"
                  prefix={<FaGraduationCapIcon />}
                >
                  <Localizer id="smarthr-ui/AppHeader/school" defaultText="スクール" />
                </HeaderLink>
              )}
            </>
          )}

          {helpPageUrl && (
            <HeaderLink
              href={helpPageUrl}
              rel="help"
              referrerPolicy="no-referrer-when-downgrade"
              enableNew={enableNew}
              className={
                enableNew ? undefined : 'shr-flex shr-items-center shr-py-0.75 shr-leading-none'
              }
              prefix={enableNew ? <FaRegCircleQuestionIcon /> : <FaCircleQuestionIcon />}
            >
              <Localizer id="smarthr-ui/AppHeader/help" defaultText="ヘルプ" />
            </HeaderLink>
          )}

          {localeProps && (
            <LanguageSwitcher
              localeMap={localeMap}
              locale={locale}
              enableNew={enableNew}
              onLanguageSelect={localeProps.onSelectLocale as (locale: string) => void}
            />
          )}

          {children}

          {userInfo && (
            <UserInfo
              {...userInfo}
              currentTenantId={currentTenantId}
              tenants={tenants}
              desktopAdditionalContent={desktopAdditionalContent}
              enableNew={enableNew}
            />
          )}
        </Cluster>
      </Header>

      {navigations && (
        <Navigation
          appName={appName}
          navigations={navigations}
          additionalContent={desktopNavigationAdditionalContent}
          releaseNote={releaseNote}
          enableNew={enableNew}
          responsive={responsive}
        />
      )}
    </>
  )
}

const AppLauncherButton = memo<
  Pick<HeaderProps, 'enableNew'> & PropsWithChildren<{ className: string }>
>(({ enableNew, children, className }) => (
  <DropdownTrigger>
    <Button className={className} prefix={enableNew ?? <FaToolboxIcon />}>
      {children}
    </Button>
  </DropdownTrigger>
))
