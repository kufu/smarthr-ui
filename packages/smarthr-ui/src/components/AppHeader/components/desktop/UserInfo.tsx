import { type FC, type PropsWithChildren, type ReactNode, memo, useId, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Localizer } from '../../../../intl'
import { AnchorButton, Button } from '../../../Button'
import {
  Dropdown,
  DropdownContent,
  DropdownMenuButton,
  DropdownMenuGroup,
  DropdownTrigger,
} from '../../../Dropdown'
import { FaCaretDownIcon, FaGearIcon, FaUserIcon } from '../../../Icon'
import { Cluster, Stack } from '../../../Layout'
import { Text } from '../../../Text'
import { buildDisplayName } from '../../utils'
import { CommonButton } from '../common/CommonButton'

import type { HeaderProps, UserInfoProps } from '../../types'

// HeaderDropdownMenuButton と同じスタイルを適用
const classNameGenerator = tv({
  slots: {
    // HINT: 下のpaddingは、直後のDropdownMenuGroupが持つ区切り線の上の余白と合わせて1になるようにしている
    userSummary: '-shr-mx-0.25 -shr-mt-0.5 shr-px-1 shr-pb-0.5 shr-pt-1',
    dropdownMenuButton: [
      '[&_.smarthr-ui-DropdownMenuButton-trigger]:shr-border-transparent [&_.smarthr-ui-DropdownMenuButton-trigger]:shr-px-0.5 [&_.smarthr-ui-DropdownMenuButton-trigger]:shr-font-normal',
    ],
    dropdownContentButton: [
      '[&&.smarthr-ui-AnchorButton]:shr-p-0.75 [&&.smarthr-ui-AnchorButton]:shr-py-0.75',
      '[&&.smarthr-ui-Button]:shr-p-0.75 [&&.smarthr-ui-Button]:shr-py-0.75',
    ],
    button: [
      '[&&]:shr-border-transparent [&&]:shr-font-normal [&&]:last-of-type:-shr-me-0.25',
      '[&&]:focus-visible:shr-bg-transparent',
      "[&[aria-expanded='true']_.smarthr-ui-Icon:last-child]:shr-rotate-180",
    ],
    dropdownContent: '[&&]:shr-whitespace-pre [&&]:shr-p-0.5',
    accountImage: '',
    placeholderImage: 'shr-p-0.5',
  },
  variants: {
    enableNew: {
      true: {
        button: '[&&]:shr-px-0.5',
      },
      false: {
        button:
          '[&&]:shr-bg-transparent [&&]:shr-px-0.25 [&&]:shr-text-white [&&]:hover:shr-bg-transparent',
      },
    },
  },
  compoundSlots: [
    {
      slots: ['accountImage', 'placeholderImage'],
      className:
        'shr-border-shorthand -shr-my-1 shr-box-border shr-flex shr-size-2 shr-items-center shr-justify-center shr-rounded-full shr-bg-white',
    },
  ],
})

type Props = UserInfoProps &
  Pick<HeaderProps, 'desktopAdditionalContent' | 'tenants' | 'currentTenantId'>

export const UserInfo: FC<Props> = ({
  email,
  empCode,
  firstName,
  lastName,
  accountUrl,
  desktopAdditionalContent,
  ...rest
}) => {
  const displayName = useMemo(
    () =>
      buildDisplayName({
        email,
        empCode,
        firstName,
        lastName,
      }),
    [email, empCode, firstName, lastName],
  )

  if (!displayName) {
    return null
  }

  if (!accountUrl && !desktopAdditionalContent) {
    return <span className="shr-text-white">{displayName}</span>
  }

  return (
    <ActualUserInfo
      {...rest}
      email={email}
      empCode={empCode}
      firstName={firstName}
      lastName={lastName}
      accountUrl={accountUrl}
      desktopAdditionalContent={desktopAdditionalContent}
      displayName={displayName}
    />
  )
}

const ActualUserInfo: FC<Props & { displayName: string }> = ({
  email,
  empCode,
  firstName,
  lastName,
  tenants,
  currentTenantId,
  accountUrl,
  accountImageUrl,
  desktopAdditionalContent,
  enableNew,
  displayName,
}) => {
  const classNames = useMemo(() => {
    const {
      userSummary,
      dropdownMenuButton,
      dropdownContentButton,
      button,
      dropdownContent,
      accountImage,
      placeholderImage,
    } = classNameGenerator()

    return {
      userSummary: userSummary(),
      dropdownMenuButton: dropdownMenuButton(),
      dropdownContentButton: dropdownContentButton(),
      button: button({ enableNew }),
      dropdownContent: dropdownContent(),
      accountImage: accountImage(),
      placeholderImage: placeholderImage(),
    }
  }, [enableNew])

  const currentTenantName = useMemo(
    () => tenants?.find((tenant) => tenant.id === currentTenantId)?.name,
    [tenants, currentTenantId],
  )

  if (enableNew) {
    return (
      <DropdownMenuButton
        className={classNames.dropdownMenuButton}
        trigger={
          <DropdownMenuLabel
            firstName={firstName}
            lastName={lastName}
            email={email}
            accountImageUrl={accountImageUrl}
            currentTenantName={currentTenantName}
            accountImageClassName={classNames.accountImage}
            placeHolderImageClassName={classNames.placeholderImage}
          />
        }
      >
        <UserSummaryStack
          currentTenantName={currentTenantName}
          empCode={empCode}
          firstName={firstName}
          lastName={lastName}
          email={email}
          className={classNames.userSummary}
        />
        {accountUrl && (
          // HINT: ユーザー情報の下に区切り線を出すため、個人設定と追加内容をそれぞれDropdownMenuGroupで包む。
          // 表示するものが無い場合は空のグループを出さないよう、条件付きで描画する
          <DropdownMenuGroup>
            <DropdownContentButton href={accountUrl} className={classNames.dropdownContentButton}>
              <Localizer id="smarthr-ui/AppHeader/userSettings" defaultText="個人設定" />
            </DropdownContentButton>
          </DropdownMenuGroup>
        )}
        {desktopAdditionalContent && (
          <DropdownMenuGroup>{desktopAdditionalContent}</DropdownMenuGroup>
        )}
      </DropdownMenuButton>
    )
  }

  return (
    <Dropdown>
      <DisplayNameDropdownTrigger className={classNames.button}>
        {displayName}
      </DisplayNameDropdownTrigger>
      <DropdownContent className={classNames.dropdownContent}>
        <AccountLink href={accountUrl}>
          <Localizer id="smarthr-ui/AppHeader/userSettings" defaultText="個人設定" />
        </AccountLink>
        {desktopAdditionalContent}
      </DropdownContent>
    </Dropdown>
  )
}

const DropdownMenuLabel = memo<
  Pick<Props, 'firstName' | 'lastName' | 'email'> & {
    accountImageUrl?: string
    currentTenantName: ReactNode
    accountImageClassName: string
    placeHolderImageClassName: string
  }
>(
  ({
    firstName,
    lastName,
    email,
    accountImageUrl,
    currentTenantName,
    accountImageClassName,
    placeHolderImageClassName,
  }) => {
    const textId = useId()
    const body: ReactNode[] = []

    if (currentTenantName) {
      body.push(currentTenantName)
    }

    if (firstName && lastName) {
      body.push(`${firstName} ${lastName}`)
    } else if (email) {
      body.push(email)
    }

    if (body.length === 2) {
      // oxlint-disable-next-line typescript/no-floating-promises -- spliceの戻り値(取り除いた要素の配列)は使わない。要素の型(ReactNode)がPromiseを含むため、Promiseの配列を放置していると判定される
      body.splice(1, 0, <br />)
    }

    return (
      <Cluster as="span" align="flex-start">
        {accountImageUrl ? (
          // HINT: アクセシブルネームはaria-labelledbyで隣接するTextに紐づけている
          <img src={accountImageUrl} className={accountImageClassName} aria-labelledby={textId} />
        ) : (
          <span className={placeHolderImageClassName}>
            <FaUserIcon color="TEXT_GREY" aria-labelledby={textId} />
          </span>
        )}

        <Text id={textId} size="XS" leading="NORMAL" className="-shr-my-1 shr-text-left">
          {body}
        </Text>
      </Cluster>
    )
  },
)

const UserSummaryStack = memo<
  Pick<Props, 'empCode' | 'firstName' | 'lastName' | 'email'> & {
    currentTenantName: ReactNode
    className: string
  }
>(({ currentTenantName, empCode, firstName, lastName, email, className }) => (
  <Stack gap={0.5} className={className}>
    <Text size="S" color="TEXT_GREY" weight="bold" leading="TIGHT">
      {currentTenantName}
    </Text>

    {empCode || (firstName && lastName) ? (
      <Cluster align="center">
        {empCode && (
          <Text size="S" color="TEXT_GREY" leading="TIGHT">
            {empCode}
          </Text>
        )}
        {firstName && lastName && <Text leading="TIGHT">{`${lastName} ${firstName}`}</Text>}
      </Cluster>
    ) : (
      <Text leading="TIGHT">{email}</Text>
    )}
  </Stack>
))

const DropdownContentButton = memo<PropsWithChildren<{ href: string; className: string }>>(
  ({ href, children, className }) => (
    <AnchorButton
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      prefix={<FaGearIcon />}
    >
      {children}
    </AnchorButton>
  ),
)

const DisplayNameDropdownTrigger = memo<PropsWithChildren<{ className: string }>>(
  ({ children, className }) => (
    <DropdownTrigger>
      <Button variant="text" className={className} suffix={<FaCaretDownIcon />}>
        {children}
      </Button>
    </DropdownTrigger>
  ),
)

const AccountLink = memo<PropsWithChildren<{ href?: string | null }>>(
  ({ href, children }) =>
    href && (
      <CommonButton
        elementAs="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        prefix={<FaGearIcon />}
      >
        {children}
      </CommonButton>
    ),
)
