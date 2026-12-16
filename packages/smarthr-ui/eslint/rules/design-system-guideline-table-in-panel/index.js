const TABLE_ELEMENT = 'JSXElement[openingElement.name.name=/Table$/]'
// HINT: TabPanelなどは角丸・影を持つPanelではないため対象外
const PANEL_NAME_REGEX = /((?<!Tab)Panel|Base)$/
// HINT: Panelと子要素の間に存在していても、子要素がPanelの端に接することが変わらない要素
const PASS_THROUGH_NAME_REGEX = /(Stack|Scroller|Provider)$/
const CONDITIONAL_EXPRESSION_REGEX = /^(LogicalExpression|ConditionalExpression)$/
// HINT: classNameで角丸・overflow・paddingが調整されている場合、はみ出すかどうかを判定できない
const EDGE_ADJUSTING_CLASS_NAME_REGEX = /(^|[\s:-])(rounded|overflow|p[xytblrse]?)-/
const PANEL_EDGE_ATTRIBUTE_REGEX = /^(overflow|padding)$/

// 端に接するかどうかの判定結果
const NEVER = 0
const MAYBE = 1
const ALWAYS = 2

const DETAIL_LINK = `
 - 詳細: https://github.com/kufu/tamatebako/tree/master/packages/eslint-plugin-smarthr/rules/design-system-guideline-table-in-panel`

const isMeaningfulChild = (c) =>
  !(
    (c.type === 'JSXText' && !c.value.trim()) ||
    (c.type === 'JSXExpressionContainer' && c.expression.type === 'JSXEmptyExpression')
  )
const isConditionalChild = (c) =>
  c.type === 'JSXExpressionContainer' && CONDITIONAL_EXPRESSION_REGEX.test(c.expression.type)

// 対象の前後に存在する兄弟要素から、端に接するかどうかを判定する
const judgeEdge = (siblings) => {
  if (siblings.length === 0) {
    return ALWAYS
  }

  // HINT: 兄弟要素がすべて条件付きの場合、条件によっては端に接する
  return siblings.every(isConditionalChild) ? MAYBE : NEVER
}

const findAttribute = (element, regex) => element.openingElement.attributes.find((a) => regex.test(a.name?.name))
const hasSpreadAttribute = (element) => element.openingElement.attributes.some((a) => a.type === 'JSXSpreadAttribute')
const hasEdgeAdjustingClassName = (element, unknownResult) => {
  const className = findAttribute(element, /^className$/)

  if (!className) {
    return false
  }

  // HINT: 文字列リテラル以外の場合、内容を判定できない
  if (className.value?.type !== 'Literal' || typeof className.value.value !== 'string') {
    return unknownResult
  }

  return EDGE_ADJUSTING_CLASS_NAME_REGEX.test(className.value.value)
}

const ROUNDED_VALUES = {
  [`${ALWAYS}:${ALWAYS}`]: 'all',
  [`${ALWAYS}:${MAYBE}`]: 'top',
  [`${ALWAYS}:${NEVER}`]: 'top',
  [`${MAYBE}:${ALWAYS}`]: 'bottom',
  [`${NEVER}:${ALWAYS}`]: 'bottom',
}

/**
 * @type {import('@typescript-eslint/utils').TSESLint.RuleModule<''>}
 */
module.exports = {
  meta: {
    type: 'suggestion',
    schema: [],
  },
  create(context) {
    return {
      [TABLE_ELEMENT]: (node) => {
        if (findAttribute(node, /^rounded$/) || hasSpreadAttribute(node)) {
          return
        }

        let top = ALWAYS
        let bottom = ALWAYS
        let child = node
        let current = node.parent
        let panel = null

        while (current) {
          switch (current.type) {
            case 'LogicalExpression':
            case 'ConditionalExpression':
              break
            case 'JSXExpressionContainer':
              child = current
              break
            case 'JSXElement':
            case 'JSXFragment': {
              const children = current.children.filter(isMeaningfulChild)
              const index = children.indexOf(child)

              // HINT: 属性値として渡されている場合など、子要素ではない場合は判定できない
              if (index === -1) {
                return
              }

              top = Math.min(top, judgeEdge(children.slice(0, index)))
              bottom = Math.min(bottom, judgeEdge(children.slice(index + 1)))

              if (top === NEVER && bottom === NEVER) {
                return
              }

              if (current.type === 'JSXElement') {
                const name = current.openingElement.name.name || ''

                if (PANEL_NAME_REGEX.test(name)) {
                  panel = current
                } else if (!PASS_THROUGH_NAME_REGEX.test(name) || hasEdgeAdjustingClassName(current, false)) {
                  return
                }
              }

              child = current

              break
            }
            default:
              return
          }

          if (panel) {
            break
          }

          current = current.parent
        }

        if (
          !panel ||
          findAttribute(panel, PANEL_EDGE_ATTRIBUTE_REGEX) ||
          hasSpreadAttribute(panel) ||
          hasEdgeAdjustingClassName(panel, true)
        ) {
          return
        }

        const tableName = node.openingElement.name.name
        const panelName = panel.openingElement.name.name
        const roundedValue = ROUNDED_VALUES[`${top}:${bottom}`]
        const edges = []

        if (top !== NEVER) {
          edges.push(top === MAYBE ? '上端(条件によって)' : '上端')
        }
        if (bottom !== NEVER) {
          edges.push(bottom === MAYBE ? '下端(条件によって)' : '下端')
        }

        context.report({
          node: node.openingElement,
          message: `${tableName}が${panelName}の${edges.join('・')}に接しているため、${tableName}の角が${panelName}の角丸からはみ出します。${tableName}にrounded属性を指定してください${DETAIL_LINK}${
            roundedValue
              ? `
 - 現在の記述の場合、rounded="${roundedValue}" を指定してください`
              : ''
          }${
            top === MAYBE || bottom === MAYBE
              ? `
 - 前後の要素が条件によって表示されない場合、接する端が変わります。条件に合わせてrounded属性の値を切り替えてください(例: rounded={condition ? 'bottom' : 'all'})`
              : ''
          }
 - ${tableName}がrounded属性を受け取れないコンポーネントの場合、内部のTableにrounded属性を渡せるようにしてください`,
        })
      },
    }
  },
}
module.exports.schema = []
