import { type ComponentPropsWithRef, type FC, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Localizer } from '../../intl'
import { Checkbox } from '../Checkbox'
import { ControlledTooltip } from '../Tooltip'

import { CheckboxTh } from './client'

import type { ExtendElementPropsWithRef } from '../../types'

// HINT: チェックボックスの名前は「すべての項目を選択/解除」で固定のため、childrenは受け取らない
// childrenを渡せると、Checkboxのlabel要素が、ThCheckboxのlabel要素の中に出力されてしまう
type Props = ExtendElementPropsWithRef<
  typeof Checkbox,
  Pick<ComponentPropsWithRef<typeof CheckboxTh>, 'vAlign' | 'fixed' | 'rowSpan' | 'colSpan'>,
  { omit: 'children' }
>

const classNameGenerator = tv({
  slots: {
    inner: [
      'shr-group/label',
      'shr-relative shr-flex shr-justify-center shr-px-1 shr-py-0.75',
      '[&:not(:has([disabled]))]:shr-cursor-pointer',
    ],
    wrapper: 'shr-w-[theme(fontSize.base)] shr-p-0',
    checkbox: ['shr-leading-[0]', '[&>span]:shr-translate-y-[unset]'],
    balloon: [
      // 位置はセルの真ん中(50%)+checkboxの幅の半分(8px)+outlineの幅(4px)+Balloonの矢印の幅(5px), sr-onlyで隠す
      'shr-sr-only shr-absolute shr-left-[calc(50%+(theme(fontSize.base)/2)+9px)]',
      // 縦方向の位置も揃える
      'shr-top-[calc(50%-(theme(fontSize.base)/2)-8px)]',
      // labelの中の要素に hover or focus-visible がある時のスタイル。shr-absoluteはshr-not-sr-onlyのpositionをabsoluteに上書きしている
      'group-has-[:hover,:focus-visible]/label:shr-not-sr-only group-has-[:hover,:focus-visible]/label:shr-absolute group-has-[:hover,:focus-visible]/label:shr-whitespace-nowrap',
    ],
  },
})

export const ThCheckbox: FC<Props> = ({ vAlign, fixed, className, rowSpan, colSpan, ...rest }) => {
  const classNames = useMemo(() => {
    const { wrapper, inner, balloon, checkbox } = classNameGenerator()

    return {
      wrapper: wrapper({ className }),
      inner: inner(),
      balloon: balloon(),
      checkbox: checkbox(),
    }
  }, [className])

  return (
    <CheckboxTh
      vAlign={vAlign}
      fixed={fixed}
      rowSpan={rowSpan}
      colSpan={colSpan}
      className={classNames.wrapper}
    >
      <label className={classNames.inner}>
        <ControlledTooltip
          as="span"
          horizontal="left"
          vertical="middle"
          className={classNames.balloon}
        >
          <span className="shr-inline-block shr-p-0.5">
            <Localizer
              id="smarthr-ui/ThCheckbox/checkAllInvisibleLabel"
              defaultText="すべての項目を選択/解除"
            />
          </span>
        </ControlledTooltip>
        {/* eslint-disable-next-line smarthr-ui/a11y-prohibit-checkbox-or-radio-in-table-cell */}
        <Checkbox {...rest} className={classNames.checkbox} />
      </label>
    </CheckboxTh>
  )
}
