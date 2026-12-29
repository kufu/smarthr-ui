import { type ComponentPropsWithRef, type FC, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { RadioButton } from '../RadioButton'
import { VisuallyHiddenText } from '../VisuallyHiddenText'

import { Td } from './Td'

import type { ExtendElementPropsWithRef } from '../../types'

type Props = ExtendElementPropsWithRef<
  typeof RadioButton,
  Pick<ComponentPropsWithRef<typeof Td>, 'vAlign'> & {
    /** RadioButtonのaccessible nameとして設定するテキストを参照するためのid属性値。同じ親Tr配下のTdかTh、もしくはその子孫要素のidを指定する。複数要素のテキストを指定する場合は空白区切りでidをつなぐ */
    'aria-labelledby': string
  }
>

const classNameGenerator = tv({
  slots: {
    inner: [
      'shr-relative',
      'shr-flex shr-justify-center shr-px-1 shr-py-0.75',
      '[&:not(:has([disabled]))]:shr-cursor-pointer',
    ],
    wrapper: 'shr-w-min shr-p-0',
    radio: ['shr-leading-[0]', '[&>span]:shr-translate-y-[unset]'],
  },
})

export const TdRadioButton: FC<Props> = ({ vAlign, children, className, ...rest }) => {
  const classNames = useMemo(() => {
    const { wrapper, inner, radio } = classNameGenerator()

    return {
      wrapper: wrapper({ className }),
      inner: inner(),
      radio: radio(),
    }
  }, [className])

  return (
    // Td に必要な属性やイベントは不要
    <Td vAlign={vAlign} className={classNames.wrapper}>
      {/* eslint-disable-next-line smarthr-ui/a11y-input-in-form-control -- セル全体をクリックできるようにするため、label要素を直接利用する */}
      <label className={classNames.inner}>
        {/* eslint-disable-next-line smarthr-ui/a11y-prohibit-checkbox-or-radio-in-table-cell */}
        <RadioButton {...rest} className={classNames.radio} />
        {children && <VisuallyHiddenText>{children}</VisuallyHiddenText>}
      </label>
    </Td>
  )
}
