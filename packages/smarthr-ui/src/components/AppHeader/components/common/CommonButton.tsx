import {
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
  memo,
  useMemo,
} from 'react'

import { tv } from '../../../../libs/tv'

export const commonButtonClassNameGenerator = tv({
  base: [
    '[&&]:shr-box-border [&&]:shr-flex [&&]:shr-w-full [&&]:shr-cursor-pointer [&&]:shr-items-center [&&]:shr-border-none [&&]:shr-bg-transparent [&&]:shr-px-1 [&&]:shr-py-0.5 [&&]:shr-text-base [&&]:shr-leading-normal [&&]:shr-text-black [&&]:shr-no-underline',
    '[&&]:hover:shr-bg-white-darken',
    '[&&]:focus-visible:shr-focus-indicator [&&]:focus-visible:shr-bg-white-darken',
  ],
  variants: {
    prefix: {
      true: ['[&&]:shr-gap-0.5'],
    },
    current: {
      true: ['[&&]:shr-bg-white-darken'],
    },
    boldWhenCurrent: {
      true: null,
      false: ['[&&]:shr-font-normal'],
    },
    rounded: {
      true: ['[&&]:shr-rounded-m'],
      false: ['[&&]:shr-rounded-none'],
    },
  },
  compoundVariants: [
    {
      boldWhenCurrent: true,
      current: true,
      className: ['[&&]:shr-font-bold'],
    },
  ],
  defaultVariants: {
    rounded: true,
  },
})

type AnchorProps = Omit<ComponentPropsWithoutRef<'a'>, 'prefix' | 'onClick'> & {
  handleClick?: (e: MouseEvent<HTMLAnchorElement>) => void
}
type ButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'prefix' | 'onClick'> & {
  handleClick?: (e: MouseEvent<HTMLButtonElement>) => void
}

type Props = (({ elementAs: 'a' } & AnchorProps) | ({ elementAs: 'button' } & ButtonProps)) & {
  prefix?: ReactNode
  current?: boolean
  boldWhenCurrent?: boolean
}

export const CommonButton = memo<Props>(
  ({ elementAs, prefix, current, boldWhenCurrent, className, children, handleClick, ...rest }) => {
    const hasPrefix = Boolean(prefix)

    const actualClassName = useMemo(
      () =>
        commonButtonClassNameGenerator({
          prefix: hasPrefix,
          current,
          boldWhenCurrent,
          className,
        }),
      [current, hasPrefix, boldWhenCurrent, className],
    )

    switch (elementAs) {
      case 'a':
        return (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
          <a
            {...(rest as AnchorProps)}
            className={actualClassName}
            onClick={handleClick as AnchorProps['handleClick']}
          >
            {prefix}
            <span>{children}</span>
          </a>
        )
      case 'button':
        return (
          // eslint-disable-next-line smarthr-ui/best-practice-for-button-element
          <button
            {...(rest as ButtonProps)}
            className={actualClassName}
            onClick={handleClick as ButtonProps['handleClick']}
          >
            {prefix}
            <span>{children}</span>
          </button>
        )
    }

    throw new Error(elementAs satisfies never)
  },
)
