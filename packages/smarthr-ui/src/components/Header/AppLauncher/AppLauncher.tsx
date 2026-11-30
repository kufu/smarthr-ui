import { type FC, type ReactNode, memo, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Localizer } from '../../../intl'
import { Button } from '../../Button'
import { Dropdown, DropdownContent, DropdownTrigger } from '../../Dropdown'
import { Heading } from '../../Heading'
import { FaCaretDownIcon, FaToolboxIcon } from '../../Icon'
import { Cluster, Stack } from '../../Layout'
import { TextLink } from '../../TextLink'

import { WrapperNav } from './client'

import type { ExtendElementPropsWithoutRef } from '../../../types'

type AppItem = {
  label: ReactNode
  url: string
  target?: string
}

type Props = ExtendElementPropsWithoutRef<
  typeof Dropdown,
  {
    apps: Array<{
      type?: string
      heading: ReactNode
      items: AppItem[]
    }>
    urlToShowAll?: string | null
    /** トリガーボタンのラベル。指定しない場合はIntlProviderから取得 */
    triggerLabel?: ReactNode
    enableNew?: boolean
  }
>

const classNameGenerator = tv({
  slots: {
    appsButton: [
      'shr-border-none shr-bg-transparent shr-px-0.25 shr-font-normal shr-text-white',
      'hover:shr-border-transparent hover:shr-bg-transparent',
      'focus-visible:shr-border-transparent focus-visible:shr-bg-transparent',
      'forced-colors:shr-border-shorthand',
    ],
    wrapperNav: ['smarthr-ui-AppLauncher', 'shr-p-1.5 shr-leading-normal'],
    category: 'smarthr-ui-AppLauncher-category',
    appList: 'shr-list-none',
    link: 'smarthr-ui-AppLauncher-link',
    footer: [
      'smarthr-ui-AppLauncher-footer',
      'shr-border-t-shorthand -shr-mx-0.75 -shr-mb-0.25 shr-px-0.75 shr-pt-1',
    ],
  },
  variants: {
    enableNew: {
      true: {
        appsButton: [
          'shr-px-0.5 shr-font-bold shr-text-black',
          '[&_.smarthr-ui-Icon]:aria-expanded:shr-rotate-180',
          'hover:shr-bg-white-darken',
          'focus-visible:shr-bg-white-darken',
        ],
      },
    },
  },
})

export const AppLauncher: FC<Props> = ({
  apps,
  urlToShowAll,
  triggerLabel,
  enableNew,
  ...rest
}) => {
  const calculatedApps = useMemo(() => {
    const result: {
      base: Props['apps'][number] | undefined
      others: Props['apps']
    } = { base: undefined, others: [] }

    apps.forEach((app) => {
      if (app.type === 'base') {
        result.base = app
      } else {
        result.others.push(app)
      }
    })

    return result
  }, [apps])

  const classNames = useMemo(() => {
    const { appsButton, wrapperNav, category, appList, link, footer } = classNameGenerator()

    return {
      appsButton: appsButton({
        enableNew,
      }),
      wrapperNav: wrapperNav(),
      category: category(),
      appList: appList(),
      link: link(),
      footer: footer(),
    }
  }, [enableNew])

  return (
    <Dropdown {...rest}>
      <MemoizedDropdownTrigger
        enableNew={enableNew}
        triggerLabel={triggerLabel}
        className={classNames.appsButton}
      />
      <DropdownContent controllable>
        {/* eslint-disable-next-line smarthr/a11y-heading-in-sectioning-content -- TODO: navにa11y nameを設定 */}
        <WrapperNav className={classNames.wrapperNav}>
          <Stack gap={1.5}>
            {calculatedApps.base && (
              <Stack as="section" gap={0.5} className={classNames.category}>
                <Heading type="subSubBlockTitle">{calculatedApps.base.heading}</Heading>
                <Cluster as="ul" gap={1} className={classNames.appList}>
                  {calculatedApps.base.items.map((item, index) => (
                    <LinkListItem
                      key={index}
                      href={item.url}
                      target={item.target}
                      className={classNames.link}
                    >
                      {item.label}
                    </LinkListItem>
                  ))}
                </Cluster>
              </Stack>
            )}
            <Cluster gap={1.5}>
              {calculatedApps.others.map(({ heading, items }, i) => (
                <Stack key={i} as="section" gap={0.5} className={classNames.category}>
                  <Heading type="subSubBlockTitle">{heading}</Heading>
                  <Stack as="ul" gap={0.5} className={classNames.appList}>
                    {items.map((item, index) => (
                      <LinkListItem
                        key={index}
                        href={item.url}
                        target={item.target}
                        className={classNames.link}
                      >
                        {item.label}
                      </LinkListItem>
                    ))}
                  </Stack>
                </Stack>
              ))}
            </Cluster>
          </Stack>
          <TextLinkToShowAll href={urlToShowAll} className={classNames.footer} />
        </WrapperNav>
      </DropdownContent>
    </Dropdown>
  )
}

const MemoizedDropdownTrigger = memo<
  Pick<Props, 'enableNew' | 'triggerLabel'> & { className: string }
>(({ enableNew, triggerLabel, className }) => (
  <DropdownTrigger>
    <Button
      className={className}
      prefix={enableNew ?? <FaToolboxIcon />}
      suffix={enableNew ? <FaCaretDownIcon /> : undefined}
    >
      {triggerLabel ?? <Localizer id="smarthr-ui/AppLauncher/triggerLabel" defaultText="アプリ" />}
    </Button>
  </DropdownTrigger>
))

const TextLinkToShowAll = memo<{ href: Props['urlToShowAll']; className: string }>(
  ({ href, className }) => {
    if (!href) return null

    return (
      <div className={className}>
        <TextLink href={href} style={{ width: 'fit-content' }}>
          <Localizer id="smarthr-ui/AppLauncher/showAllText" defaultText="すべて見る" />
        </TextLink>
      </div>
    )
  },
)

const LinkListItem = memo<{
  href: AppItem['url']
  target: AppItem['target']
  children: AppItem['label']
  className: string
}>(({ href, target, children, className }) => (
  <li>
    <TextLink href={href} target={target} className={className}>
      {children}
    </TextLink>
  </li>
))
