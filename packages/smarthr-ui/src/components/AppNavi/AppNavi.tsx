import {
  Children,
  type FC,
  Fragment,
  type ReactNode,
  isValidElement,
  memo,
  useId,
  useMemo,
} from 'react'
import { tv } from 'tailwind-variants'

import { Scroller } from '../Scroller'
import { StatusLabel } from '../StatusLabel'

import { AppNaviAnchor, type AppNaviAnchorProps } from './AppNaviAnchor'
import { AppNaviButton, type AppNaviButtonProps } from './AppNaviButton'
import { AppNaviCustomTag, type AppNaviCustomTagProps } from './AppNaviCustomTag'
import { AppNaviDropdown, type AppNaviDropdownProps } from './AppNaviDropdown'

import type { ExtendElementPropsWithoutRef } from '../../types'

type Props = ExtendElementPropsWithoutRef<
  'div',
  {
    /** ラベルのテキスト */
    label?: ReactNode
    /** 表示するボタンの Props の配列
     * @deprecated AppNaviButton などのコンポーネントを組み合わせて組み上げてください
     */
    buttons?: Array<
      AppNaviButtonProps | AppNaviAnchorProps | AppNaviDropdownProps | AppNaviCustomTagProps
    >
    /** ドロップダウンにキャレットを表示するかどうか
     * @deprecated キャレットの省略は非推奨です
     */
    displayDropdownCaret?: boolean
    /** 追加の領域 */
    additionalArea?: ReactNode
  },
  { omit: 'aria-labelledby' }
>

const classNameGenerator = tv({
  slots: {
    wrapper: [
      'smarthr-ui-AppNavi',
      'shr-flex shr-min-w-max shr-items-center shr-bg-white shr-px-1.5 shr-shadow-layer-1',
      // HINT: 強制カラーモードでは box-shadow が除去され境界が消えるため、下線の border で代替する。
      // border 分の高さ増加は負の margin-bottom で相殺し、周囲のレイアウトに影響させない
      'forced-colors:shr-border-b-shorthand forced-colors:shr-relative forced-colors:-shr-mb-px',
    ],
    statusLabel: ['smarthr-ui-AppNavi-label', 'shr-me-1 shr-shrink-0'],
    buttonsEl: [
      'smarthr-ui-AppNavi-buttons',
      'shr-flex shr-items-stretch shr-gap-1 shr-self-stretch',
    ],
    listItem: ['smarthr-ui-AppNavi-listItem', 'shr-list-none'],
    additionalAreaEl: 'shr-ms-auto',
  },
})

const { wrapper, statusLabel, buttonsEl, listItem, additionalAreaEl } = classNameGenerator()
const classNames = {
  statusLabel: statusLabel(),
  buttonsEl: buttonsEl(),
  listItem: listItem(),
  additionalAreaEl: additionalAreaEl(),
}

export const AppNavi: FC<Props> = ({
  label,
  buttons,
  className,
  children,
  displayDropdownCaret,
  additionalArea,
  ...rest
}) => {
  const labelId = useId()
  const wrapperClassName = useMemo(() => wrapper({ className }), [className])

  return (
    <Scroller
      {...rest}
      as="nav"
      direction="horizontal"
      className={wrapperClassName}
      aria-labelledby={labelId}
    >
      <MemoizedStatusLabel id={labelId}>{label}</MemoizedStatusLabel>
      <ul className={classNames.buttonsEl}>
        {buttons &&
          buttons.map((button, i) => (
            <li key={i} className={classNames.listItem}>
              {'tag' in button ? (
                <AppNaviCustomTag {...button} />
              ) : 'href' in button ? (
                <AppNaviAnchor {...button} />
              ) : 'dropdownContent' in button ? (
                <AppNaviDropdown {...button} displayCaret={displayDropdownCaret} />
              ) : (
                <AppNaviButton {...button} />
              )}
            </li>
          ))}
        {renderButtons(children)}
      </ul>

      {additionalArea && <div className={classNames.additionalAreaEl}>{additionalArea}</div>}
    </Scroller>
  )
}

const MemoizedStatusLabel = memo<{ id: string; children: Props['label'] }>(
  ({ id, children }) =>
    children && (
      <StatusLabel id={id} className={classNames.statusLabel} aria-hidden={true}>
        {children}
      </StatusLabel>
    ),
)

const renderButtons = (children: ReactNode) =>
  Children.map(children, (child): ReactNode => {
    if (!child || !isValidElement<{ children?: ReactNode }>(child)) {
      return null
    }

    if (child.type === Fragment) {
      return renderButtons(child.props.children)
    }

    return <li className={classNames.listItem}>{child}</li>
  })
