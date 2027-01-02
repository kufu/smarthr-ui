'use client'

import { type FC, type ReactNode, memo, useId, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { useObjectAttributes } from '../../../hooks/useObjectAttributes'
import { Cluster } from '../../Layout'
import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import { FormGroup, LabelBody, LabelCluster } from './FormGroup'
import { CHILDREN_WRAPPER_INPUT_SELECTOR, LABEL_TEXT_SELECTOR } from './constants'
import { classNameGenerator } from './style'

import type { CommonProps, LabelComponentProps, ObjectLabelType } from './type'

const legendObjectConverter = (legend: ReactNode) => ({ text: legend })

const fieldsetClassNameGenerator = tv({
  extend: classNameGenerator,
  variants: {
    // TODO: innerMarginが未指定、初期値の場合、childrenの上部の余白を広げることで
    // FormControlとの差をわかりやすくしている
    // 微妙な方法ではあるので、必要に応じてinnerMarginではない属性を用意する
    // https://kufuinc.slack.com/archives/CGC58MW01/p1737944965871159?thread_ts=1737541173.404369&cid=CGC58MW01
    withDefaultMargin: {
      true: {
        // HINT: 画面上に表示される要素(タイトル・ヘルプメッセージなど)がchildrenより前にある場合のみ、余白を広げる
        // legend要素は常に視覚的に隠して出力しているため、条件から除外する
        // 除外しない場合、legendを非表示(unrecommendedHide)にした際も、childrenの上部に余白が出来てしまう
        childrenWrapper: '[:not(legend)_~_&&&]:shr-mt-0.5',
      },
    },
  },
})

// HINT: Fieldset内の可視ラベルが無いinputに、legend文言をアクセシブルネームに追加する
// https://waic.jp/translations/WCAG21/Understanding/label-in-name.html
const callbackRef = (node: HTMLElement | null) => {
  if (!node) return

  const labelTextEl = node.querySelector(LABEL_TEXT_SELECTOR)

  if (!labelTextEl) return

  // HINT: legend変更のたびにaria-labelへ古いlegend文言が蓄積しないよう、
  // 初回に確定したアクセシブルネームをinput要素ごとに保持しておく
  const baseAccessibleNames = new WeakMap<HTMLInputElement, string>()

  const updateAriaLabels = () => {
    const labelText = labelTextEl.textContent || ''
    if (!labelText) return

    const inputs = node.querySelectorAll<HTMLInputElement>(CHILDREN_WRAPPER_INPUT_SELECTOR)
    if (!inputs?.length) return

    inputs.forEach((input: HTMLInputElement) => {
      let accessibleName = baseAccessibleNames.get(input)

      if (accessibleName === undefined) {
        accessibleName =
          input.getAttribute('aria-label') ||
          (input.labels?.[0]?.classList.contains('smarthr-ui-VisuallyHiddenText')
            ? input.labels[0].textContent || ''
            : '')
        baseAccessibleNames.set(input, accessibleName)
      }

      if (
        accessibleName &&
        !accessibleName.includes(labelText) &&
        !labelText.includes(accessibleName)
      ) {
        input.setAttribute('aria-label', `${accessibleName} ${labelText}`)
      }
    })
  }

  // 初回実行
  updateAriaLabels()

  // label要素の変更を監視
  const observer = new MutationObserver(updateAriaLabels)
  observer.observe(labelTextEl, {
    childList: true,
    subtree: true,
    characterData: true,
  })

  return () => observer.disconnect()
}

type Props = CommonProps & {
  legend: ReactNode | Omit<ObjectLabelType, 'htmlFor'>
  /** `true` のとき、文字色を `TEXT_DISABLED` にする */
  disabled?: boolean
  /**
   * 子孫の `FormControl` / `Fieldset` のエラーメッセージを、このFieldsetのタイトルの下に表示するための名前。
   * 子孫の `errorMessages` に `{ text, group }` 形式で同じ値を指定したメッセージを受け取る
   */
  errorMessagesGroup?: string
}

export const Fieldset: FC<Props> = ({ legend: orgLegend, innerMargin, className, ...rest }) => {
  const baseId = useId()

  const classNames = useMemo(() => {
    const { wrapper, childrenWrapper } = fieldsetClassNameGenerator()

    return {
      wrapper: wrapper({ className }),
      childrenWrapper: childrenWrapper({ withDefaultMargin: innerMargin === undefined }),
    }
  }, [innerMargin, className])

  const baseLegend = useObjectAttributes<ReactNode | ObjectLabelType, ObjectLabelType>(
    orgLegend,
    legendObjectConverter,
  )

  return (
    // eslint-disable-next-line smarthr-ui/a11y-input-in-form-control -- fieldset要素を内包するコンポーネントの実装のため、fieldset要素を直接利用する
    <FormGroup
      {...rest}
      as="fieldset"
      ref={callbackRef}
      LabelComponent={LabelComponent}
      innerMargin={innerMargin}
      classNames={classNames}
      label={{
        ...baseLegend,
        // HINT: Fieldsetなので本質的にhtmlForは不要なのだがhtmlForを使って
        // 最初のinputと各種ヒントをaria-describedbyでつなげているため必要
        htmlFor: `${baseId}-htmlFor`,
        id: baseLegend.id || `${baseId}-legend`,
      }}
    />
  )
}

const LabelComponent = memo<LabelComponentProps>(
  ({
    unrecommendedHideLabel,
    labelType = 'blockTitle',
    label,
    labelIcon,
    subActionArea,
    statusLabels,
  }) => {
    const body = (
      <LabelBody statusLabels={statusLabels} styleType={labelType} icon={labelIcon}>
        {label}
      </LabelBody>
    )
    // HINT: legendはfieldsetのchildrenの先頭に設置することがmarkupとして求められる
    // そのためUIの調整を可能にするため、常にvisuallyHiddenでfieldsetのchildrenの先頭に埋め込む
    // eslint-disable-next-line smarthr-ui/a11y-input-in-form-control -- legend要素を内包するコンポーネントの実装のため、legend要素を直接利用する
    const legend = <VisuallyHiddenText as="legend">{body}</VisuallyHiddenText>

    if (unrecommendedHideLabel) {
      return legend
    }

    return (
      <>
        {legend}
        {/* HINT: subActionAreaの有無でLabelClusterの親を変えると、Stack直下に来た場合に
            align-items:stretchで全幅に広がってしまうため、無い場合も横方向のClusterで包む */}
        <Cluster justify="space-between">
          {/* HINT: 先述のfieldsetのmarkupの制約のため、UI上に表示されるlegendのdummyにはaria-hiddenを設定し
              UI・スクリーンリーダーともに１つだけ設定されているかのように見せかける */}
          <LabelCluster aria-hidden="true">{body}</LabelCluster>
          {subActionArea && <div className="shr-grow">{subActionArea}</div>}
        </Cluster>
      </>
    )
  },
)
