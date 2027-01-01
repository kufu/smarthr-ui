const MULTI_CHILDREN_REGEX = /(Cluster|Stack|Tuck)$/
const REGEX_NLSP = /^\s*\n+\s*$/
const FLEX_END_REGEX = /^(flex-)?end$/
const MAP_METHOD_REGEX = /^(map|flatMap)$/
const TUCK_REGEX = /Tuck$/

const LAYOUT_COMPONENT_REGEX_WITHOUT_STACK = /(Center|Cluster|Container|Reel)$/
const LAYOUT_COMPONENT_REGEX = /(Center|Cluster|Container|Reel|Stack)$/
const LAYOUT_COMPONENT_ELEMENT_WITHOUT_STACK = `JSXOpeningElement[name.name=${LAYOUT_COMPONENT_REGEX_WITHOUT_STACK}]`
const HEADING_ELEMENT = 'JSXElement[openingElement.name.name=/Heading$/]'
const HEADING_NAME_REGEX = /Heading$/
const PAGE_HEADING_NAME_REGEX = /PageHeading$/
const NOT_HAS_AS_SPAN_ATTRIBUTE = ':not(:has(JSXAttribute[name.name=/^(as|forwardedAs)$/][value.value="span"]))'
const STACK_ELEMENT_NOT_SPAN = `JSXOpeningElement[name.name=/Stack$/]${NOT_HAS_AS_SPAN_ATTRIBUTE}`
const LAYOUT_ELEMENT_NOT_SPAN = `JSXOpeningElement[name.name=${LAYOUT_COMPONENT_REGEX}]${NOT_HAS_AS_SPAN_ATTRIBUTE}`
const FORM_CONTROL_LABEL_ATTRIBUTE = 'JSXOpeningElement[name.name=/FormControl$/] JSXAttribute[name.name="label"]'
const FIELDSET_LEGEND_ATTRIBUTE = 'JSXOpeningElement[name.name=/Fieldset$/] JSXAttribute[name.name="legend"]'
const ICON_ELEMENT_WITH_TEXT = `JSXOpeningElement[name.name=/Icon$/]:has(JSXAttribute[name.name="text"])`
const TEXT_ELEMENT_WITH_PREFIX = 'JSXOpeningElement[name.name=/Text$/]:has(JSXAttribute[name.name="icon"])'

const filterFalsyJSXText = (cs) => cs.filter(checkFalsyJSXText)
const checkFalsyJSXText = (c) => (
  !(
    c.type === 'JSXText' && REGEX_NLSP.test(c.value) ||
    c.type === 'JSXEmptyExpression'
  )
)

const findHeadingAncestorName = (node) => {
  let current = node.parent

  while (current) {
    if (current.type === 'JSXElement' && HEADING_NAME_REGEX.test(current.openingElement.name?.name)) {
      return current.openingElement.name.name
    }

    current = current.parent
  }

  return null
}

// Array.from(x, mapFn) は x.map(mapFn) と同じく、複数の子要素を生成する
const isArrayFromWithMapFn = (node) =>
  node.callee.type === 'MemberExpression' &&
  node.callee.object.type === 'Identifier' &&
  node.callee.object.name === 'Array' &&
  node.callee.property?.name === 'from' &&
  node.arguments.length >= 2

const searchChildren = (node) => {
  if (
    node.type === 'JSXFragment' ||
    node.type === 'JSXElement' && node.openingElement.name?.name === 'SectioningFragment'
  ) {
    const children = node.children.filter(checkFalsyJSXText)

    if (children.length > 1) {
      return false
    }
  }

  // Tuckは子要素を複数アイテムとしてまとめて並べるコンポーネントのため、常に許容する
  if (node.type === 'JSXElement' && TUCK_REGEX.test(node.openingElement.name?.name)) {
    return false
  }

  switch(node.type) {
    case 'MemberExpression':
      return searchChildren(node.object)
    // {hoge} や {hoge.fuga} の場合、許容する
    case 'Identifier':
      return false
    case 'JSXExpressionContainer':
    case 'ChainExpression':
      return searchChildren(node.expression)
    case 'CallExpression':
      return !(MAP_METHOD_REGEX.test(node.callee.property?.name) || isArrayFromWithMapFn(node))
    case 'ConditionalExpression':
      return searchChildren(node.consequent) && searchChildren(node.alternate)
    case 'LogicalExpression':
      return searchChildren(node.right)
  }

  return true
}

const DETAIL_LINK_MESSAGE = `
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-layouts`

const SCHEMA = []

/**
 * @type {import('@typescript-eslint/utils').TSESLint.RuleModule<''>}
 */
module.exports = {
  meta: {
    type: 'problem',
    schema: SCHEMA,
  },
  create(context) {
    return {
      [`JSXOpeningElement[selfClosing=false][name.name=${MULTI_CHILDREN_REGEX}]`]: (node) => {
        const nodeName = node.name.name;
        const matcher = nodeName.match(MULTI_CHILDREN_REGEX)
        const layoutType = matcher[1]
        let justifyAttr = null
        let alignAttr = null
        let gapAttr = null
        let growAttr = null
        let inlineAttr = null

        for (const a of node.attributes) {
          switch (a.name?.name) {
            case 'justify':
              justifyAttr = a
              break
            case 'align':
              alignAttr = a
              break
            case 'gap':
              gapAttr = a
              break
            case 'grow':
              growAttr = a
              break
            case 'inline':
              inlineAttr = a
              break
          }
        }

        // 明示的に inline={false} が指定されている場合は対象外とし、それ以外(bare属性・inline={true}・動的な値)はinline指定ありとみなす
        const isInlineTrue = !!inlineAttr && !(
          inlineAttr.value?.type === 'JSXExpressionContainer' &&
          inlineAttr.value.expression.type === 'Literal' &&
          inlineAttr.value.expression.value === false
        )

        if (layoutType === 'Stack') {
          if (alignAttr && FLEX_END_REGEX.test(alignAttr.value.value)) {
            return
          } else if (gapAttr?.value.type === 'JSXExpressionContainer' && gapAttr.value.expression.value === 0) {
            context.report({
              node,
              message: `${nodeName} に "gap={0}" が指定されており、smarthr-ui/${layoutType} の利用方法として誤っている可能性があります。以下の修正方法を検討してください。${DETAIL_LINK_MESSAGE}
 - 方法1: 子要素を一つにまとめられないか検討してください
   - 例: "<Stack gap={0}><p>hoge</p><p>fuga</p></Stack>" を "<p>hoge<br />fuga</p>" にするなど
 - 方法2: 子要素のstyleを確認しgap属性を0以外にできないか検討してください
   - 子要素が個別に持っているmarginなどのstyleを${nodeName}のgap属性で共通化できないか確認してください
 - 方法3: 別要素でマークアップし直すか、${nodeName}を削除してください
   - 親要素に smarthr-ui/Cluster, smarthr-ui/Stack などが存在している場合、div・spanなどで1要素にまとめる必要がある場合があります
   - as, forwardedAsなどでSectioningContent系要素に変更している場合、対応するsmarthr-ui/Section, Aside, Nav, Article のいずれかに差し替えてください`
            })
          }
        }

        const children = node.parent.children.filter(checkFalsyJSXText)

        if (children.length === 1) {
          if (justifyAttr && FLEX_END_REGEX.test(justifyAttr.value.value)) {
            return
          }

          if (searchChildren(children[0])) {
            context.report({
              node,
              message:
                (justifyAttr?.value.value === 'center' || alignAttr?.value.value === 'center')
                  ? `${nodeName} は smarthr-ui/${layoutType} ではなく smarthr-ui/Center でマークアップしてください${DETAIL_LINK_MESSAGE}`
                  : `${nodeName}には子要素が一つしか無いため、${layoutType}でマークアップする意味がありません。${DETAIL_LINK_MESSAGE}
 - styleを確認し、div・spanなど、別要素でマークアップし直すか、${nodeName}を削除してください
 - as, forwardedAsなどでSectioningContent系要素に変更している場合、対応するsmarthr-ui/Section, Aside, Nav, Article のいずれかに差し替えてください`
            })
          }
        } else if (layoutType === 'Cluster' && children.length === 2 && !growAttr && !isInlineTrue) {
          const [first, second] = children
          const firstName = first.type === 'JSXElement' ? first.openingElement.name?.name : null
          const secondName = second.type === 'JSXElement' ? second.openingElement.name?.name : null

          if (firstName && secondName && firstName !== secondName) {
            context.report({
              node,
              message: `${nodeName}の子要素が異なるコンポーネント(${firstName}, ${secondName})で構成されています。${DETAIL_LINK_MESSAGE}
 - テキストなど内容により長さが変わる要素を含む場合、テキスト量や画面幅によって折り返しが発生することがあります
 - 先頭・末尾どちらかの要素を優先して幅を広げたい場合(操作要素の位置を${nodeName}の端に固定したい場合など)は、可変長側の要素に grow="start"(先頭要素の場合)、もしくは grow="end"(末尾要素の場合)を設定してください
 - どちらの要素も優先して幅を広げる必要がない場合(ボタン+リンクのようにどちらも固定サイズの場合や、操作要素がテキストの末尾にそのまま続く形で問題ない場合)は、inline={true} を設定してください`,
            })
          }
        }
      },
      [`${HEADING_ELEMENT} ${LAYOUT_COMPONENT_ELEMENT_WITHOUT_STACK}`]: (node) => {
        const component = node.name.name.match(LAYOUT_COMPONENT_REGEX_WITHOUT_STACK)[1]

        context.report({
          node,
          message: `Headingの子孫に${component}を置くことはできません。Headingの外で${component}を使用するようにマークアップを修正してください。${DETAIL_LINK_MESSAGE}`
        })
      },
      [`${HEADING_ELEMENT} ${STACK_ELEMENT_NOT_SPAN}`]: (node) => {
        context.report({
          node,
          message: `Headingの子孫にStackを置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`${HEADING_ELEMENT} :matches(${ICON_ELEMENT_WITH_TEXT},${TEXT_ELEMENT_WITH_PREFIX})`]: (node) => {
        const headingName = findHeadingAncestorName(node)

        if (headingName && PAGE_HEADING_NAME_REGEX.test(headingName)) {
          context.report({
            node,
            message: `${headingName}にはicon属性がありません。これは意図的な設計です(${headingName}はhtml内に1つのみのため、Iconによる他の見出しとの差別化が不要なため)。${DETAIL_LINK_MESSAGE}
 - ${headingName}の子要素にIconが必要な場合、本来${headingName}を使うべきではない内容(例: ResponseMessageなど別コンポーネントで表現するべき内容)をマークアップしている可能性が高いです
 - 利用箇所のマークアップ、およびUIデザインそのものを見直してください`,
          })
          return
        }

        context.report({
          node,
          message: `HeadingにIconを設定する場合 <Heading icon={<XxxIcon />}></Heading> のようにicon属性を利用してください${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`${FORM_CONTROL_LABEL_ATTRIBUTE} ${LAYOUT_COMPONENT_ELEMENT_WITHOUT_STACK}`]: (node) => {
        context.report({
          node,
          message: `FormControlのlabel属性に${node.name.name.match(LAYOUT_COMPONENT_REGEX_WITHOUT_STACK)[1]}を置くことはできません。ラベル用テキスト以外をstatusLabels、subActionArea、もしくはlabel属性のObjectとして '{ text: テキスト, icon: <XxxIcon /> }'に置き換えてください。${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`${FORM_CONTROL_LABEL_ATTRIBUTE} ${STACK_ELEMENT_NOT_SPAN}`]: (node) => {
        context.report({
          node,
          message: `FormControlのlabel属性にStackを置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`${FORM_CONTROL_LABEL_ATTRIBUTE} :matches(${ICON_ELEMENT_WITH_TEXT},${TEXT_ELEMENT_WITH_PREFIX})`]: (node) => {
        context.report({
          node,
          message: `FormControlのlabel属性にアイコンを設定する場合 <FormControl label={{ text: 'テキスト', icon: <XxxIcon /> }} /> のようにlabel.icon属性を利用してください${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`${FIELDSET_LEGEND_ATTRIBUTE} ${LAYOUT_COMPONENT_ELEMENT_WITHOUT_STACK}`]: (node) => {
        context.report({
          node,
          message: `Fieldsetのlegend属性に${node.name.name.match(LAYOUT_COMPONENT_REGEX_WITHOUT_STACK)[1]}を置くことはできません。ラベル用テキスト以外をstatusLabels、subActionArea、もしくはlabel属性のObjectとして '{ text: テキスト, icon: <XxxIcon /> }'に置き換えてください。${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`${FIELDSET_LEGEND_ATTRIBUTE} ${STACK_ELEMENT_NOT_SPAN}`]: (node) => {
        context.report({
          node,
          message: `Fieldsetのlegend属性にStackを置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`${FIELDSET_LEGEND_ATTRIBUTE} :matches(${ICON_ELEMENT_WITH_TEXT},${TEXT_ELEMENT_WITH_PREFIX})`]: (node) => {
        context.report({
          node,
          message: `Fieldsetのlegend属性にアイコンを設定する場合 <Fieldset legend={{ text: 'テキスト', icon: <XxxIcon /> }} /> のようにlegend.icon属性を利用してください${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`JSXElement[openingElement.name.name=/RadioButton(Panel)?$/] ${LAYOUT_ELEMENT_NOT_SPAN}`]: (node) => {
        const component = node.name.name.match(LAYOUT_COMPONENT_REGEX)[1]

        context.report({
          node,
          message: `RadioButton, RadioButtonPanelの子孫に${component}を置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}`,
        })
      },
      [`JSXElement[openingElement.name.name=/Checkbox?$/] ${LAYOUT_ELEMENT_NOT_SPAN}`]: (node) => {
        const component = node.name.name.match(LAYOUT_COMPONENT_REGEX)[1]

        context.report({
          node,
          message: `Checkboxの子孫に${component}を置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}`,
        })
      },
    }
  },
}
module.exports.schema = SCHEMA
