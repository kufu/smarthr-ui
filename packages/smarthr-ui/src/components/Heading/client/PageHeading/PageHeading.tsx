'use client'

import { type ComponentPropsWithRef, type FC, memo, useCallback, useId, useMemo } from 'react'

import { useAnimationFrame } from '../../../../hooks/client/useAnimationFrame'
import { useMergeRefs } from '../../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../../hooks/useLatest'
import { IS_NEXT_JS } from '../../../../libs/nextjs'
import { tv } from '../../../../libs/tv'
import { STYLE_TYPE_MAP, Text } from '../../../Text'
import { VisuallyHiddenText, visuallyHiddenTextClassName } from '../../../VisuallyHiddenText'

import type { ExtendElementPropsWithRef } from '../../../../types'

type TextProps = ComponentPropsWithRef<typeof Text>
type StyleTypeMapProps = typeof STYLE_TYPE_MAP
// HINT: PageHeading(h1)はページ内に1つしか存在しない前提のコンポーネントのため、
//  他の見出しと視覚的に見分けるためのicon等を設定する必要がなく、意図的にpropsを用意していない。
//  完了/未完了などページの状態を示したい場合も、PageHeadingではなく本文側のコンポーネント
//  (ResponseMessageなど)で表現すること。検討の経緯: https://github.com/kufu/smarthr-ui/pull/7530
type Props = ExtendElementPropsWithRef<
  'h1',
  {
    /**
     * テキストのサイズ
     *
     * @default 'XL'
     */
    size?: Extract<TextProps['size'], 'XXL' | 'XL' | 'L'>
    /** 視覚的に非表示にするフラグ */
    visuallyHidden?: boolean
    /**
     * title要素の自動生成フラグ
     *
     * Next.js 環境ではこの値にかかわらずtitleは自動生成されません。metadataなどの方法を利用してください。
     */
    autoPageTitle?: boolean
    /** title要素のprefix */
    pageTitle?: string
    /** title要素のsuffix */
    pageTitleSuffix?: string
  },
  {
    omit: Exclude<keyof StyleTypeMapProps[keyof StyleTypeMapProps], 'size'> | 'role' | 'aria-level'
  }
>

const classNameGenerator = tv({
  base: 'smarthr-ui-Heading smarthr-ui-PageHeading',
  variants: {
    visuallyHidden: {
      false: 'shr-m-[unset]',
    },
  },
  defaultVariants: {
    visuallyHidden: false,
  },
})

export const PageHeading = memo(
  ({ autoPageTitle = true, pageTitleSuffix, pageTitle, size = 'XL', children, ...rest }: Props) =>
    !IS_NEXT_JS && autoPageTitle ? (
      <AutoPageTitleHeading
        {...rest}
        pageTitleSuffix={pageTitleSuffix}
        pageTitle={pageTitle}
        size={size}
      >
        {children}
      </AutoPageTitleHeading>
    ) : (
      <ActualHeading {...rest} size={size}>
        {children}
      </ActualHeading>
    ),
)

const AutoPageTitleHeading: FC<
  Omit<Props, 'size' | 'autoPageTitle'> & {
    size: TextProps['size']
  }
> = ({ pageTitleSuffix = 'SmartHR（スマートHR）', pageTitle, ref, children, ...rest }) => {
  const pseudoTitleId = useId()
  const titleFrame = useAnimationFrame()
  const latest = useLatest({ pageTitle, pageTitleSuffix, pseudoTitleId, titleFrame })

  const callbackRef = useCallback(
    (node: HTMLHeadingElement | null) => {
      if (!node) {
        return
      }

      const updateTitle = () => {
        const title = latest.pageTitle || node.textContent || ''
        document.title = latest.pageTitleSuffix ? `${title}｜${latest.pageTitleSuffix}` : title

        // HINT: SPAで遷移する場合などの対策としてbody直下にaria-liveを仕込む
        // head内はスクリーンリーダーの変更検知のチェック対象外のため、title要素にaria-liveは設定しない
        const pseudoTitle: HTMLElement =
          document.getElementById(latest.pseudoTitleId) || document.createElement('div')

        pseudoTitle.setAttribute('id', latest.pseudoTitleId)
        pseudoTitle.setAttribute('class', visuallyHiddenTextClassName)
        pseudoTitle.setAttribute('aria-live', 'polite')
        document.body.prepend(pseudoTitle)

        latest.titleFrame.request(() => {
          pseudoTitle.textContent = document.title
        })
      }

      updateTitle()

      const observer = new MutationObserver(updateTitle)
      observer.observe(node, {
        characterData: true,
        childList: true,
        subtree: true,
      })

      return () => {
        observer.disconnect()
        latest.titleFrame.cancel()

        const pseudoTitle = document.getElementById(latest.pseudoTitleId)

        pseudoTitle?.remove()
      }
    },
    [latest],
  )

  const mergedRef = useMergeRefs(callbackRef, ref)

  return (
    <ActualHeading {...rest} ref={mergedRef}>
      {children}
    </ActualHeading>
  )
}

type ActualHeadingProps = Omit<
  Props,
  'autoPageTitle' | 'pageTitle' | 'pageTitleSuffix' | 'size'
> & {
  size: TextProps['size']
}

const ActualHeading: FC<ActualHeadingProps> = ({
  visuallyHidden,
  size,
  className,
  children,
  ...rest
}) => {
  const actualClassName = useMemo(
    () => classNameGenerator({ visuallyHidden, className }),
    [className, visuallyHidden],
  )
  const Component = visuallyHidden ? VisuallyHiddenText : Text

  return (
    <Component
      {...rest}
      {...STYLE_TYPE_MAP.screenTitle}
      as="h1"
      size={size || STYLE_TYPE_MAP.screenTitle.size}
      className={actualClassName}
    >
      {children}
    </Component>
  )
}
