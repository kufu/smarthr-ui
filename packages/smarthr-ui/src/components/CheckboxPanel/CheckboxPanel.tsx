import { type ElementType, type FC, type ReactNode, useId, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Checkbox } from '../Checkbox'
import { ClickablePanel } from '../Panel'

import type { ExtendElementPropsWithRef } from '../../types'

type Props = ExtendElementPropsWithRef<
  typeof Checkbox,
  {
    label: ReactNode
  },
  { as: ElementType }
>

const classNameGenerator = tv({
  slots: {
    base: [
      'smarthr-ui-CheckboxPanel',
      'shr-border-shorthand shr-cursor-pointer shr-list-none shr-shadow-none',
      'has-[:disabled]:shr-cursor-default',
      // FIX: なぜか storybook 上で :has が動作しないので重ねて書いている
      'has-[:focus-visible]:shr-focus-indicator [&:has(:focus-visible)]:shr-focus-indicator',
      '[&:has(:disabled)]:shr-text-disabled has-[:disabled]:[&_.smarthr-ui-CheckboxPanel-description]:shr-text-disabled',
    ],
    checkbox: [
      '[&_.smarthr-ui-Checkbox-checkbox:focus-visible_+_span]:shr-focus-indicator-none',
      '[&_.smarthr-ui-Checkbox-label]:shr-ms-0.75',
    ],
    // CheckboxPanel で指定している shr-ms-0.75 + Checkbox のチェックボックスの幅を足して shr-ms-[1.75em] にしている
    description: ['smarthr-ui-CheckboxPanel-description', 'shr-ms-[1.75em] shr-mt-0.5'],
  },
  variants: {
    hasDescription: {
      true: {
        base: 'shr-flex shr-flex-col',
        checkbox: 'shr-font-bold',
      },
    },
  },
})

export const CheckboxPanel: FC<Props> = ({ children, className, ...rest }) => {
  const hasDescription = Boolean(children)

  const classNames = useMemo(() => {
    const { base, description, checkbox } = classNameGenerator()

    return {
      base: base({ className, hasDescription }),
      description: description(),
      checkbox: checkbox({ hasDescription }),
    }
  }, [hasDescription, className])

  return hasDescription ? (
    <DescriptionCheckboxPanel {...rest} classNames={classNames}>
      {children}
    </DescriptionCheckboxPanel>
  ) : (
    <ActualCheckboxPanel {...rest} classNames={classNames} />
  )
}

type LowerProps = Omit<Props, 'className'> & {
  classNames: {
    base: string
    description: string
    checkbox: string
  }
}

const DescriptionCheckboxPanel: FC<LowerProps> = ({
  'aria-describedby': ariaDescribedby,
  classNames,
  children,
  ...rest
}) => {
  const descriptionId = useId()

  return (
    <ActualCheckboxPanel
      {...rest}
      classNames={classNames}
      aria-describedby={`${descriptionId}${ariaDescribedby ? ` ${ariaDescribedby}` : ''}`}
    >
      <div id={descriptionId} className={classNames.description}>
        {children}
      </div>
    </ActualCheckboxPanel>
  )
}

const ActualCheckboxPanel: FC<LowerProps> = ({ as, classNames, children, label, ...rest }) => (
  <ClickablePanel as={as} className={classNames.base}>
    <Checkbox {...rest} className={classNames.checkbox}>
      {label}
    </Checkbox>
    {children}
  </ClickablePanel>
)
