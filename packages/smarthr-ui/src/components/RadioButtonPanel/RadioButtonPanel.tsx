import { type ElementType, type FC, type ReactNode, useId, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { ClickablePanel } from '../Panel'
import { RadioButton } from '../RadioButton'

import type { ExtendElementPropsWithRef } from '../../types'

type Props = ExtendElementPropsWithRef<
  typeof RadioButton,
  {
    label: ReactNode
    /**
     * `false` のとき、枠線と角丸を表示しない。
     * 一覧の行として並べる場合など、区切りの線を並べる側で表示するときに指定する
     *
     * @default true
     */
    bordered?: boolean
  },
  { as: ElementType }
>

const classNameGenerator = tv({
  slots: {
    base: [
      'smarthr-ui-RadioButtonPanel',
      'shr-cursor-pointer shr-list-none shr-shadow-none',
      'has-[:disabled]:shr-cursor-default',
      // FIX: なぜか storybook 上で :has が動作しないので重ねて書いている
      'has-[:focus-visible]:shr-focus-indicator [&:has(:focus-visible)]:shr-focus-indicator',
      '[&:has(:disabled)]:shr-text-disabled has-[:disabled]:[&_.smarthr-ui-RadioButtonPanel-description]:shr-text-disabled',
    ],
    radio: [
      '[&_.smarthr-ui-RadioButton-radioButton:focus-visible_+_span]:shr-focus-indicator-none',
      '[&_.smarthr-ui-RadioButton-label]:shr-ms-0.75',
    ],
    // RadioButtonPanel で指定している shr-ms-0.75 + RadioButton のボタンの shr-w-em を足して shr-ms-[1.75em] にしている
    description: ['smarthr-ui-RadioButtonPanel-description', 'shr-ms-[1.75em] shr-mt-0.5'],
  },
  variants: {
    bordered: {
      true: {
        base: 'shr-border-shorthand',
      },
      // HINT: Panelが設定する角丸と、強制カラーモードで表示する枠線を打ち消す
      false: {
        base: 'shr-rounded-none forced-colors:shr-border-none',
      },
    },
    hasDescription: {
      true: {
        base: 'shr-flex shr-flex-col',
        radio: 'shr-font-bold',
      },
    },
  },
})

export const RadioButtonPanel: FC<Props> = ({ bordered = true, children, className, ...rest }) => {
  const hasDescription = Boolean(children)

  const classNames = useMemo(() => {
    const { base, description, radio } = classNameGenerator()

    return {
      base: base({ className, bordered, hasDescription }),
      description: description(),
      radio: radio({ hasDescription }),
    }
  }, [bordered, hasDescription, className])

  return hasDescription ? (
    <DescriptionRadioButtonPanel {...rest} classNames={classNames}>
      {children}
    </DescriptionRadioButtonPanel>
  ) : (
    <ActualRadioButtonPanel {...rest} classNames={classNames} />
  )
}

type LowerProps = Omit<Props, 'className'> & {
  classNames: {
    base: string
    description: string
    radio: string
  }
}

const DescriptionRadioButtonPanel: FC<LowerProps> = ({
  'aria-describedby': ariaDescribedby,
  classNames,
  children,
  ...rest
}) => {
  const descriptionId = useId()

  return (
    <ActualRadioButtonPanel
      {...rest}
      classNames={classNames}
      aria-describedby={`${descriptionId}${ariaDescribedby ? ` ${ariaDescribedby}` : ''}`}
    >
      <div id={descriptionId} className={classNames.description}>
        {children}
      </div>
    </ActualRadioButtonPanel>
  )
}

const ActualRadioButtonPanel: FC<LowerProps> = ({ as, classNames, children, label, ...rest }) => (
  <ClickablePanel as={as} className={classNames.base}>
    <RadioButton {...rest} className={classNames.radio}>
      {label}
    </RadioButton>
    {children}
  </ClickablePanel>
)
