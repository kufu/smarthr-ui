import { type ComponentPropsWithRef, type FC, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { Localizer } from '../../../intl'
import { FaMagnifyingGlassIcon } from '../../Icon'
import { InputWithTooltip } from '../InputWithTooltip'

import { AiMagnifyingGlassIcon } from './AiMagnifyingGlassIcon'

type Props = Omit<ComponentPropsWithRef<typeof InputWithTooltip>, 'prefix'> & {
  /**
   * `'ai'` のとき、検索アイコンをAIサービスのブランドカラー(グラデーション)で表示する
   */
  variant?: 'ai'
}

const classNameGenerator = tv({
  slots: {
    wrapper: 'shr-inline-block',
    input: '',
  },
  variants: {
    existsWidth: {
      true: {
        // Tooltip > Input の構成になっているため、内部の幅を広げる
        input: 'shr-w-full [&_.smarthr-ui-Input]:shr-w-full',
      },
    },
  },
})

export const SearchInput: FC<Props> = ({ width, className, variant, ...rest }) => {
  const wrapperStyle = {
    width: typeof width === 'number' ? `${width}px` : width,
  }
  const existsWidth = Boolean(wrapperStyle.width)

  const classNames = useMemo(() => {
    const { wrapper, input } = classNameGenerator()

    return {
      wrapper: wrapper({ className }),
      input: input({ existsWidth }),
    }
  }, [existsWidth, className])

  return (
    // HINT: 入力要素のアクセシブルネームは、Inputがprefix(検索アイコンの代替テキスト)をaria-labelledbyで紐づけて設定する
    // クリックでのフォーカス移動も、Inputが行う
    // label要素で囲むと、subActionAreaなどの操作可能な要素がlabel要素の中に入ってしまうため、span要素にしている
    <span className={classNames.wrapper} style={wrapperStyle}>
      <InputWithTooltip
        {...rest}
        className={classNames.input}
        prefix={
          variant === 'ai' ? (
            <AiMagnifyingGlassIcon
              alt={<Localizer id="smarthr-ui/SearchInput/iconAlt" defaultText="検索" />}
            />
          ) : (
            <FaMagnifyingGlassIcon
              alt={<Localizer id="smarthr-ui/SearchInput/iconAlt" defaultText="検索" />}
            />
          )
        }
      />
    </span>
  )
}
