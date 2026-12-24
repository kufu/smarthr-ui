const { INTERACTIVE_COMPONENT_NAMES, AS_FORM_PART_ATTRIBUTE } = require('../best-practice-for-interactive-element')

const SCHEMA = []

const REGEX_OVERFLOW_CLASSNAME = /(^| |\-)overflow\-((x|y)\-)?(auto|scroll)($| )/

const REGEX_SPACES = /\s+/

const TABINDEX = 'JSXAttribute[name.name="tabIndex"]'
const CLASS_NAME = 'JSXAttribute[name.name="className"]'
const ROLE_APPLICATION_ATTRIBUTE = 'JSXAttribute[name.name="role"][value.value="application"]'
const OVERFLOW_CLASSNAME_LITERAL = `${CLASS_NAME}[value.value=${REGEX_OVERFLOW_CLASSNAME}]`
const OVERFLOW_CLASSNAME_EXPRESSION = `${CLASS_NAME}[value.type="JSXExpressionContainer"]`

const INTERACTIVE_COMPONENT_PATTERN = `/(${INTERACTIVE_COMPONENT_NAMES})/`
// HINT: 属性値にネストした別要素の属性を拾わないよう、:has内は直下の属性(>)のみを対象にする
// tabIndex属性の値がtabIndexを設定しうるか・tabIndex={0}になりうるかは、セレクタでは判定できないためhandler内で判定する(getTabIndexState)
const NON_INTERACTIVE_ELEMENT = `JSXOpeningElement:not([name.name=${INTERACTIVE_COMPONENT_PATTERN}]):not(:has(> ${AS_FORM_PART_ATTRIBUTE})):not(:has(> ${ROLE_APPLICATION_ATTRIBUTE}))`

const SELECTOR_OVERFLOW_CLASS_LITERAL = `JSXOpeningElement:has(> ${OVERFLOW_CLASSNAME_LITERAL})`
const SELECTOR_OVERFLOW_CLASS_EXPRESSION = `JSXOpeningElement > ${OVERFLOW_CLASSNAME_EXPRESSION}`
const SELECTOR_TABINDEX_ERROR = `${NON_INTERACTIVE_ELEMENT}:not(:has(> ${OVERFLOW_CLASSNAME_LITERAL})):not(:has(> ${OVERFLOW_CLASSNAME_EXPRESSION})):has(> ${TABINDEX})`
const SELECTOR_TABINDEX_EXPRESSION = `${NON_INTERACTIVE_ELEMENT}:has(> ${TABINDEX}) > ${OVERFLOW_CLASSNAME_EXPRESSION}`

const TV_CALL = 'CallExpression[callee.name="tv"]'
const SELECTOR_TV_OVERFLOW_CLASS = `${TV_CALL} :matches(Literal, TemplateElement)`

const REGEX_VALID_TABINDEX = /^(0|-1)$/

const DETAIL_LINK = `
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex`
const TABINDEX_VARIABLE_NAME = 'tabIndex'
// HINT: tabIndexという名前の変数は、tabIndex属性に指定する値として扱い、代入する値をチェックする
// - const tabIndex = xxx, let tabIndex = xxx
const SELECTOR_TABINDEX_VARIABLE = `VariableDeclarator[id.name="${TABINDEX_VARIABLE_NAME}"][init]`
// - ({ tabIndex = xxx }) => {} などのデフォルト値
const SELECTOR_TABINDEX_DEFAULT_VALUE = `AssignmentPattern[left.name="${TABINDEX_VARIABLE_NAME}"]`
// - tabIndex = xxx
const SELECTOR_TABINDEX_ASSIGNMENT = `AssignmentExpression[left.name="${TABINDEX_VARIABLE_NAME}"]`
// - tabIndex++, tabIndex--
const SELECTOR_TABINDEX_UPDATE = `UpdateExpression[argument.name="${TABINDEX_VARIABLE_NAME}"]`

const TABINDEX_VARIABLE_ERROR = `${TABINDEX_VARIABLE_NAME}という名前の変数には0, -1以外の値を設定しないでください${DETAIL_LINK}
 - ${TABINDEX_VARIABLE_NAME}という名前の変数はtabIndex属性に指定する値として扱うため、0, -1になることが確定している値のみ設定できます (例: const ${TABINDEX_VARIABLE_NAME} = isActive ? 0 : -1)
 - tabIndex属性と関係のない値(タブの並び順など)の場合は、tabOrderなどの別の名前に変更してください`

// tabIndexの値になりうる式の中から、0, -1になることが確定していないものを探し、最初に見つけたものを返す
// HINT: tabIndexには0, -1のみを許容するため、変数や関数の結果などの静的に値が決まらない式もエラーにする
// - 条件式(a ? 0 : -1)は、結果になりうる値(consequent, alternate)のみチェックする。条件部分はtabIndexの値にならないため対象にしない
// - 論理式(a || 0, a ?? -1)は、左辺の値がそのままtabIndexの値になりうるため、両辺をチェックする
// - tabIndexという名前の変数・プロパティ(tabIndex, props.tabIndex)は許容する
//   - 変数に代入する値、コンポーネントのtabIndex属性に指定する値を別途チェックしているため
// - 1つの属性に対して複数のエラーを報告しないよう、該当する式が複数あっても最初の1つのみを返す
const findInvalidTabIndexValue = (node) => {
  switch (node.type) {
    case 'Literal':
      return REGEX_VALID_TABINDEX.test(node.value) ? null : node
    case 'Identifier':
      // HINT: undefinedは属性を設定しない場合と同じ結果になるため許容する
      return node.name === TABINDEX_VARIABLE_NAME || node.name === 'undefined' ? null : node
    case 'MemberExpression':
      return !node.computed && node.property.name === TABINDEX_VARIABLE_NAME ? null : node
    case 'ChainExpression':
      // props?.tabIndex
      return findInvalidTabIndexValue(node.expression) && node
    case 'UnaryExpression':
      // HINT: 単項演算子は -1 のみ許容する。!0(true)、-"-1"(1) などは0, -1にならない
      return node.operator === '-' && node.argument.type === 'Literal' && node.argument.value === 1 ? null : node
    case 'TSAsExpression':
    case 'TSSatisfiesExpression':
    case 'TSNonNullExpression':
      // HINT: 型アサーションなどは値を変えないため、内側の式をチェックする ((a ? 0 : -1) as 0 | -1, props.tabIndex!)
      return findInvalidTabIndexValue(node.expression)
    case 'ConditionalExpression':
      return findInvalidTabIndexValue(node.consequent) || findInvalidTabIndexValue(node.alternate)
    case 'LogicalExpression':
      return findInvalidTabIndexValue(node.left) || findInvalidTabIndexValue(node.right)
  }

  return node
}

// tabIndex属性に指定された式が取りうる値から、以下を判定する
// - tabStop: 0になりうる(tabキーでfocusできる状態になりうる)
// - specified: 0, -1になりうる(tabIndexが設定されうる)
// HINT: 判定の基準はfindInvalidTabIndexValueと揃える
// - tabIndexという名前の変数・プロパティは値を特定できないが、0, -1のいずれかとして扱う
// - 0, -1になることが確定していない式(findInvalidTabIndexValueがエラーにする式)は、tabIndexを設定していないものとして扱う
const mergeTabIndexState = (a, b) => ({ tabStop: a.tabStop || b.tabStop, specified: a.specified || b.specified })
const TABINDEX_STATE_NONE = { tabStop: false, specified: false }
const TABINDEX_STATE_NOT_TABSTOP = { tabStop: false, specified: true }
const TABINDEX_STATE_TABSTOP = { tabStop: true, specified: true }
const getTabIndexStateFromExpression = (node) => {
  switch (node.type) {
    case 'Literal':
      if (!REGEX_VALID_TABINDEX.test(node.value)) {
        return TABINDEX_STATE_NONE
      }

      return Number(node.value) === 0 ? TABINDEX_STATE_TABSTOP : TABINDEX_STATE_NOT_TABSTOP
    case 'Identifier':
      // HINT: undefinedは属性を設定しない場合と同じ
      return node.name === TABINDEX_VARIABLE_NAME ? TABINDEX_STATE_TABSTOP : TABINDEX_STATE_NONE
    case 'MemberExpression':
      return findInvalidTabIndexValue(node) ? TABINDEX_STATE_NONE : TABINDEX_STATE_TABSTOP
    case 'UnaryExpression':
      // -1
      return findInvalidTabIndexValue(node) ? TABINDEX_STATE_NONE : TABINDEX_STATE_NOT_TABSTOP
    case 'ChainExpression':
    case 'TSAsExpression':
    case 'TSSatisfiesExpression':
    case 'TSNonNullExpression':
      return getTabIndexStateFromExpression(node.expression)
    case 'ConditionalExpression':
      return mergeTabIndexState(getTabIndexStateFromExpression(node.consequent), getTabIndexStateFromExpression(node.alternate))
    case 'LogicalExpression':
      return mergeTabIndexState(getTabIndexStateFromExpression(node.left), getTabIndexStateFromExpression(node.right))
  }

  return TABINDEX_STATE_NONE
}
// 要素(JSXOpeningElement)のtabIndex属性の状態を返す
const getTabIndexState = (openingElement) => {
  const attribute = openingElement.attributes.find((attr) => attr.type === 'JSXAttribute' && attr.name.name === 'tabIndex')

  // HINT: 値のない属性（<div tabIndex />）は、tabIndexを設定していないものとして扱う
  if (!attribute?.value) {
    return TABINDEX_STATE_NONE
  }

  return getTabIndexStateFromExpression(attribute.value.type === 'JSXExpressionContainer' ? attribute.value.expression : attribute.value)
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

    const reportInvalidTabIndexVariable = (valueNode) => {
      const invalidValue = findInvalidTabIndexValue(valueNode)

      if (invalidValue) {
        context.report({ node: invalidValue, message: TABINDEX_VARIABLE_ERROR })
      }
    }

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
            message: `tabIndex属性には0, -1以外の値を設定しないでください${DETAIL_LINK}
 - focus可能な要素の順序が意図しづらい状態になってしまうため0、もしくは-1に変更してください
 - 変数や関数の結果など、0, -1になることが確定していない値も設定できません。値を切り替える場合は条件式を利用してください (例: tabIndex={isActive ? 0 : -1})
 - ${TABINDEX_VARIABLE_NAME}という名前の変数・プロパティは設定できます (例: tabIndex={${TABINDEX_VARIABLE_NAME}}, tabIndex={props.${TABINDEX_VARIABLE_NAME}})`,
          })
        }
      },
      // tabIndexという名前の変数に代入する値のチェック
      [SELECTOR_TABINDEX_VARIABLE]: (node) => reportInvalidTabIndexVariable(node.init),
      [SELECTOR_TABINDEX_DEFAULT_VALUE]: (node) => reportInvalidTabIndexVariable(node.right),
      // HINT: tabIndex++ などは、0, -1になることが確定しないためエラー
      [SELECTOR_TABINDEX_UPDATE]: (node) => context.report({ node, message: TABINDEX_VARIABLE_ERROR }),
      [SELECTOR_TABINDEX_ASSIGNMENT]: (node) => {
        // HINT: tabIndex += 1 などの複合代入は、0, -1になることが確定しないためエラー
        if (node.operator === '=') {
          reportInvalidTabIndexVariable(node.right)
        } else {
          context.report({ node, message: TABINDEX_VARIABLE_ERROR })
        }
      },
      // overflowクラス（文字列リテラル）+ tabIndex={0}なし
      [SELECTOR_OVERFLOW_CLASS_LITERAL]: (node) => {
        if (!getTabIndexState(node).tabStop) {
          reportScrollerError(node)
        }
      },
      // overflowクラス（TemplateLiteral、条件式など）+ tabIndex={0}なし
      [SELECTOR_OVERFLOW_CLASS_EXPRESSION]: (node) => {
        if (hasScrollerClass(node.value.expression) && !getTabIndexState(node.parent).tabStop) {
          reportScrollerError(node.parent)
        }
      },
      // tabIndex on non-interactive elements (Literal)
      [SELECTOR_TABINDEX_ERROR]: (node) => {
        if (getTabIndexState(node).specified) {
          reportTabIndexError(node)
        }
      },
      // tabIndex on non-interactive elements (TemplateLiteral、条件式など)
      [SELECTOR_TABINDEX_EXPRESSION]: (node) => {
        if (!hasScrollerClass(node.value.expression) && getTabIndexState(node.parent).specified) {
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
