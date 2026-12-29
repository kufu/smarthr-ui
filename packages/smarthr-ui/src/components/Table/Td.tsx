import { type FC, memo, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { reelShadowClassNameGenerator } from './reelShadowStyle'

import type { ExtendElementPropsWithRef } from '../../types'

type CellContentWidth = number | string

type Props = ExtendElementPropsWithRef<
  'td',
  {
    /** テキストの水平方向の配置 */
    align?: 'left' | 'right'
    /** テキストの垂直方向の配置 */
    vAlign?: 'middle' | 'baseline'
    /** 値が空の場合にハイフンを表示するかどうか */
    nullable?: boolean
    /** 横スクロール時、カラムを左右いずれかに固定 */
    fixed?: 'left' | 'right'
    contentWidth?:
      CellContentWidth | { base?: CellContentWidth; min?: CellContentWidth; max?: CellContentWidth }
    /**
     * セルをクリックしたときに選択を切り替える、同じ行のチェックボックス・ラジオボタン(`TdCheckbox`・`TdRadioButton`)の `id` 属性の値。
     * 指定するとセル全体が対象の入力要素のラベルになり、セルのどこをクリックしても選択を切り替えられる。
     *
     * セルの内容にボタンやリンク、ほかの入力要素を含めないこと(label要素の中には設置できないため)
     */
    checkableFor?: string
  }
>

export const Td: FC<Props> = memo(
  ({
    align,
    vAlign,
    nullable,
    fixed,
    contentWidth,
    checkableFor,
    className,
    style,
    children,
    ...rest
  }) => {
    const checkable = Boolean(checkableFor)
    const actualClassName = useMemo(() => {
      // eslint-disable-next-line smarthr/best-practice-for-tailwind-variants
      const base = classNameGenerator({
        align,
        vAlign,
        // HINT: checkableForを指定した場合、セルの内容はlabel要素になるため、空かどうかの判定はlabel要素側で行う
        nullable: checkable ? false : nullable,
        checkable,
        className,
      })

      return fixed ? `${base} ${reelShadowClassNameGenerator({ direction: fixed })}` : base
    }, [align, checkable, className, fixed, nullable, vAlign])
    const labelClassName = useMemo(
      () => (checkable ? labelClassNameGenerator({ nullable }) : undefined),
      [checkable, nullable],
    )
    const actualStyle =
      typeof contentWidth === 'object'
        ? {
            ...style,
            width: convertContentWidth(contentWidth.base),
            minWidth: convertContentWidth(contentWidth.min),
            maxWidth: convertContentWidth(contentWidth.max),
          }
        : {
            ...style,
            width: convertContentWidth(contentWidth),
          }

    return (
      <td {...rest} className={actualClassName} style={actualStyle} data-fixed={fixed}>
        {checkable ? (
          // HINT: 同じ行の別のセルにある入力要素(TdCheckbox・TdRadioButton)を、htmlForで指定する
          <label htmlFor={checkableFor} className={labelClassName}>
            {children}
          </label>
        ) : (
          children
        )}
      </td>
    )
  },
)

const classNameGenerator = tv({
  base: [
    'smarthr-ui-Td',
    'shr-h-[calc(1em_*_theme(lineHeight.normal))] shr-border-0 shr-px-1 shr-py-0.5 shr-align-middle shr-text-base shr-leading-normal shr-text-black',
    '[&.fixed]:shr-bg-white',
  ],
  variants: {
    align: {
      left: '',
      right: 'shr-text-right',
    } satisfies Record<NonNullable<Props['align']>, string>,
    vAlign: {
      middle: '',
      baseline: 'shr-align-baseline',
    } satisfies Record<NonNullable<Props['vAlign']>, string>,
    nullable: {
      true: "empty:after:shr-content-['-----']",
    },
    // HINT: セル全体をクリックできるようにするため、セルの余白をlabel要素に持たせる
    checkable: {
      true: 'shr-relative shr-p-0',
    },
  },
  defaultVariants: {
    align: 'left',
    vAlign: 'middle',
    nullable: false,
    checkable: false,
  },
})

const labelClassNameGenerator = tv({
  base: [
    'smarthr-ui-Td-checkableLabel',
    'shr-block shr-cursor-pointer shr-px-1 shr-py-0.5',
    // HINT: 行の高さがほかのセルによって決まる場合も、セル全体をクリックできるようにする
    'before:shr-absolute before:shr-inset-0 before:shr-content-[""]',
    // HINT: 同じ行のチェックボックス・ラジオボタンがdisabledの場合は、クリックできないことを示す
    '[tr:has(:is([type=checkbox],[type=radio]):disabled)_&]:shr-cursor-not-allowed',
  ],
  variants: {
    nullable: {
      true: "empty:after:shr-content-['-----']",
    },
  },
  defaultVariants: {
    nullable: false,
  },
})

const convertContentWidth = (contentWidth?: CellContentWidth) => {
  if (typeof contentWidth === 'number') {
    return `${contentWidth}em`
  }

  return contentWidth
}
