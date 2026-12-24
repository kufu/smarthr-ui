const { INTERACTIVE_COMPONENT_NAMES, AS_FORM_PART_ATTRIBUTE } = require('../best-practice-for-interactive-element')

const SCHEMA = []

const REGEX_OVERFLOW_CLASSNAME = /(^| |\-)overflow\-((x|y)\-)?(auto|scroll)($| )/

const REGEX_SPACES = /\s+/

const TABINDEX = 'JSXAttribute[name.name="tabIndex"]'
const CLASS_NAME = 'JSXAttribute[name.name="className"]'
const ROLE_APPLICATION_ATTRIBUTE = 'JSXAttribute[name.name="role"][value.value="application"]'
// HINT: 属性値にネストした別要素の属性を拾わないよう、:has内は直下の属性(>)のみを対象にする
const NOT_TABSTOP = `JSXOpeningElement:not(:has(> ${TABINDEX}:matches([value.value="0"],[value.expression.value=0])))`
const OVERFLOW_CLASSNAME_LITERAL = `${CLASS_NAME}[value.value=${REGEX_OVERFLOW_CLASSNAME}]`
const OVERFLOW_CLASSNAME_EXPRESSION = `${CLASS_NAME}[value.type="JSXExpressionContainer"]`

const INTERACTIVE_COMPONENT_PATTERN = `/(${INTERACTIVE_COMPONENT_NAMES})/`
const TABINDEX_ELEMENT = `JSXOpeningElement:not([name.name=${INTERACTIVE_COMPONENT_PATTERN}]):not(:has(> ${AS_FORM_PART_ATTRIBUTE})):not(:has(> ${ROLE_APPLICATION_ATTRIBUTE})):has(> ${TABINDEX}:matches([value.value=/^(0|-1)$/],[value.expression.value=0],[value.expression.operator="-"][value.expression.argument.value=1]))`

const SELECTOR_OVERFLOW_CLASS_LITERAL = `${NOT_TABSTOP}:has(> ${OVERFLOW_CLASSNAME_LITERAL})`
const SELECTOR_OVERFLOW_CLASS_EXPRESSION = `${NOT_TABSTOP} > ${OVERFLOW_CLASSNAME_EXPRESSION}`
const SELECTOR_TABINDEX_ERROR = `${TABINDEX_ELEMENT}:not(:has(> ${OVERFLOW_CLASSNAME_LITERAL})):not(:has(> ${OVERFLOW_CLASSNAME_EXPRESSION}))`
const SELECTOR_TABINDEX_EXPRESSION = `${TABINDEX_ELEMENT} > ${OVERFLOW_CLASSNAME_EXPRESSION}`

const TV_CALL = 'CallExpression[callee.name="tv"]'
const SELECTOR_TV_OVERFLOW_CLASS = `${TV_CALL} :matches(Literal, TemplateElement)`

const REGEX_VALID_TABINDEX = /^(0|-1)$/

// tabIndexの値になりうる式の中から、0, -1になることが確定していないものを探し、最初に見つけたものを返す
// HINT: tabIndexには0, -1のみを許容するため、変数や関数の結果などの静的に値が決まらない式もエラーにする
// - 条件式(a ? 0 : -1)は、結果になりうる値(consequent, alternate)のみチェックする。条件部分はtabIndexの値にならないため対象にしない
// - 論理式(a || 0, a ?? -1)は、左辺の値がそのままtabIndexの値になりうるため、両辺をチェックする
// - 1つの属性に対して複数のエラーを報告しないよう、該当する式が複数あっても最初の1つのみを返す
const findInvalidTabIndexValue = (node) => {
  switch (node.type) {
    case 'Literal':
      return REGEX_VALID_TABINDEX.test(node.value) ? null : node
    case 'Identifier':
      // HINT: undefinedは属性を設定しない場合と同じ結果になるため許容する
      return node.name === 'undefined' ? null : node
    case 'UnaryExpression':
      if (node.argument.type !== 'Literal') {
        return node
      }

      return node.operator === '-' && node.argument.value === 1 ? null : findInvalidTabIndexValue(node.argument)
    case 'ConditionalExpression':
      return findInvalidTabIndexValue(node.consequent) || findInvalidTabIndexValue(node.alternate)
    case 'LogicalExpression':
      return findInvalidTabIndexValue(node.left) || findInvalidTabIndexValue(node.right)
  }

  return node
}

const findScrollerClass = (className) => REGEX_OVERFLOW_CLASSNAME.test(className)
const hasScrollerClassInQuasi = (quasi) => REGEX_OVERFLOW_CLASSNAME.test(quasi.value.cooked)
// classNameに指定された式の中に、scroll可能にするclassを含む文字列が存在するかを判定する
const hasScrollerClass = (node) => {
  switch (node.type) {
    case 'Literal':
      return REGEX_OVERFLOW_CLASSNAME.test(node.value)
    case 'TemplateLiteral':
      return node.quasis.some(hasScrollerClassInQuasi) || node.expressions.some(hasScrollerClass)
    case 'ConditionalExpression':
      return hasScrollerClass(node.consequent) || hasScrollerClass(node.alternate)
    case 'LogicalExpression':
      return hasScrollerClass(node.left) || hasScrollerClass(node.right)
  }

  return false
}

/**
 * @type {import('@typescript-eslint/utils').TSESLint.RuleModule<''>}
 */
module.exports = {
  meta: {
    type: 'problem',
    schema: SCHEMA,
  },
  create(context) {
    const reportScrollerError = (node) =>
      context.report({
        node,
        message: `scroll可能な要素にはtabIndex={0}を設定してください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - tabIndex={0}を設定することでキーボード操作でアクセスしやすくなります
 - 推奨: smarthr-ui/Scrollerコンポーネントを利用すると、tabIndexが自動的に設定されます`,
      })

    const reportTabIndexError = (node) =>
      context.report({
        node,
        message: `${node.name.name}にtabIndex属性は設定しないでください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - tabIndex属性はインタラクティブな要素、もしくはscroll可能な要素にのみ設定してください
 - 対応方法1: 対象の要素がインタラクティブなコンポーネントの場合、名称を調整してください
   - "${INTERACTIVE_COMPONENT_PATTERN}" の正規表現にmatchするコンポーネントに変更、もしくは名称を調整してください
 - 対応方法2: 対象の要素がscroll可能な要素の場合、smarthr-ui/Scrollerコンポーネントの利用を検討してください
 - 対応方法3: 対象の要素がインタラクティブな要素でない場合、tabIndex属性を削除してください`,
      })

    return {
      // tabIndex値のチェック
      [TABINDEX]: (node) => {
        // HINT: 値のない属性（<div tabIndex />）は対象外
        if (!node.value) {
          return
        }

        const invalidValue = findInvalidTabIndexValue(node.value.type === 'JSXExpressionContainer' ? node.value.expression : node.value)

        if (invalidValue) {
          context.report({
            node: invalidValue,
            message: `tabIndex属性には0, -1以外の値を設定しないでください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - focus可能な要素の順序が意図しづらい状態になってしまうため0、もしくは-1に変更してください
 - 変数や関数の結果など、0, -1になることが確定していない値も設定できません。値を切り替える場合は条件式を利用してください (例: tabIndex={isActive ? 0 : -1})`,
          })
        }
      },
      // overflowクラス（文字列リテラル）+ tabIndex={0}なし
      [SELECTOR_OVERFLOW_CLASS_LITERAL]: reportScrollerError,
      // overflowクラス（TemplateLiteral、条件式など）+ tabIndex={0}なし
      [SELECTOR_OVERFLOW_CLASS_EXPRESSION]: (node) => {
        if (hasScrollerClass(node.value.expression)) {
          reportScrollerError(node.parent)
        }
      },
      // tabIndex on non-interactive elements (Literal)
      [SELECTOR_TABINDEX_ERROR]: reportTabIndexError,
      // tabIndex on non-interactive elements (TemplateLiteral、条件式など)
      [SELECTOR_TABINDEX_EXPRESSION]: (node) => {
        if (!hasScrollerClass(node.value.expression)) {
          reportTabIndexError(node.parent)
        }
      },
      // tv内のoverflowクラス
      [SELECTOR_TV_OVERFLOW_CLASS]: (node) => {
        // HINT: variantsなどのkeyはclassNameではないため対象外
        if (node.parent.type === 'Property' && node.parent.key === node && !node.parent.computed) {
          return
        }

        const scrollerClass = (node.type === 'Literal' ? String(node.value) : node.value.cooked).split(REGEX_SPACES).find(findScrollerClass)

        if (scrollerClass) {
          context.report({
            node,
            message: `tv内でscroll可能にするclass(${scrollerClass})を指定しないでください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - tv内で指定した場合、適用先の要素にtabIndex={0}が設定されているかをチェックできません
 - 推奨: smarthr-ui/Scrollerコンポーネントを利用してください。tabIndexが自動的に設定されます
   - 状態によってscroll可能かどうかが変わる場合も、常にScrollerを利用して問題ありません。内容がはみ出さない限りscrollは発生しません
 - Scrollerを利用できない場合、対象要素のclassName属性に直接指定したうえでtabIndex={0}を設定してください`,
          })
        }
      },
    }
  },
}
module.exports.schema = SCHEMA
