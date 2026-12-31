const { INTERACTIVE_COMPONENT_NAMES } = require('../best-practice-for-interactive-element')

const HANDLER_ATTRIBUTE_REGEX = /^(on[A-Z]|handle[A-Z])/
const DETAIL_URL = 'https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-prohibit-interactive-element-in-label'

// 操作可能な要素(ボタン・リンク・入力要素など)、もしくはイベントハンドラを持つ要素
// TODO: Tooltipは、利用箇所が多く、置き換え先が揃っていないため、対象外にしている
// 対象に含めるかは https://github.com/kufu/smarthr-ui/issues/7891 で検討する
// HINT: Tooltipにハンドラ属性を指定している場合は、ハンドラ属性を持つ要素として検知する
// HINT: 名前空間つきのタグ(<UI.Button>など)は、smarthr-uiの他のルールと同じく、判定の対象外にする
const INTERACTIVE_ELEMENT = `JSXOpeningElement[name.type="JSXIdentifier"]:matches([name.name=/${INTERACTIVE_COMPONENT_NAMES}/], :has(> JSXAttribute[name.name=${HANDLER_ATTRIBUTE_REGEX}]))`

// INTERACTIVE_ELEMENTと同じ条件を、祖先の要素に対して判定する
const INTERACTIVE_COMPONENT_NAME_REGEX = new RegExp(INTERACTIVE_COMPONENT_NAMES)
const isInteractiveElement = (openingElement) =>
  openingElement.name.type === 'JSXIdentifier' &&
  (INTERACTIVE_COMPONENT_NAME_REGEX.test(openingElement.name.name) ||
    openingElement.attributes.some((a) => HANDLER_ATTRIBUTE_REGEX.test(a.name?.name)))

// リンクとして扱う要素(a要素、名前の末尾がLink・Anchorのコンポーネント)
// TODO: Checkboxのchildrenにあるリンクは、「<TextLink>利用規約</TextLink>に同意する」のような書き方が
// 一般的で、置き換え先が決まっていないため、対象外にしている
// 対象に含めるかは https://github.com/kufu/smarthr-ui/issues/7901 で検討する
// HINT: RadioButton・Switch・テーブルのセル用のチェックボックス(名前の末尾がTdCheckbox・ThCheckboxのコンポーネント)は、
// リンクを含める書き方が実用上無いため、対象のままにする
const LINK_NAME_REGEX = /(^a|Link(s)?|Anchor)$/
const LINK_ALLOWED_INPUT_NAME_REGEX = /Check(B|b)ox$/
const TABLE_CELL_CHECKBOX_NAME_REGEX = /T[dh]Check(B|b)ox$/
const isLinkElement = (openingElement) => openingElement.name.type === 'JSXIdentifier' && LINK_NAME_REGEX.test(openingElement.name.name)

// childrenとして渡される値(文字列以外)
const CHILDREN = ':matches(JSXElement, JSXExpressionContainer, JSXFragment)'

// childrenが、そのままlabel要素の中に出力されるコンポーネント
// HINT: TdCheckbox、ThCheckbox、TdRadioButtonも、末尾が一致するため対象になる
// HINT: Switchは、入力要素ではないコンポーネント(表示の切り替え用のコンポーネントなど)の名前にも使われるため、完全一致の場合のみ対象にする
const LABELED_INPUT_NAME_REGEX = /((Check(B|b)ox|RadioButton)$|^Switch$)/
// react-router(v5)のSwitchは、ルーティングの定義で、入力要素ではないため対象外にする
const ROUTER_SWITCH_NAME = 'Switch'
const ROUTER_CHILD_NAME_REGEX = /(Route|^Redirect)$/
// HINT: Route・Redirectは、配列のmap・Fragment・条件式の中に記述される場合があるため、Switchの中をすべて探す
const hasRouterChild = (node) => {
  if (!node || typeof node.type !== 'string') {
    return false
  }

  if (node.type === 'JSXElement' && ROUTER_CHILD_NAME_REGEX.test(node.openingElement.name.name)) {
    return true
  }

  for (const key in node) {
    if (key === 'parent') {
      continue
    }

    const value = node[key]

    if (Array.isArray(value) ? value.some(hasRouterChild) : hasRouterChild(value)) {
      return true
    }
  }

  return false
}
const isRouterSwitch = (element) => element.openingElement.name.name === ROUTER_SWITCH_NAME && element.children.some(hasRouterChild)

const FORM_CONTROL_NAME_REGEX = /FormControl$/
const FORM_CONTROL_ATTRIBUTE_REGEX = /^(label|statusLabels)$/
const FIELDSET_NAME_REGEX = /Field(S|s)et$/
const FIELDSET_ATTRIBUTE_REGEX = /^(legend|statusLabels)$/
const PANEL_NAME_REGEX = /(RadioButton|Check(B|b)ox)Panel$/
const PANEL_ATTRIBUTE = 'label'
// checkableFor属性を指定したTdは、childrenをlabel要素で囲んで出力する
const CHECKABLE_TD_NAME_REGEX = /Td$/
const CHECKABLE_TD_ATTRIBUTE = 'checkableFor'
const isCheckableTd = (openingElement) =>
  CHECKABLE_TD_NAME_REGEX.test(openingElement.name.name) && openingElement.attributes.some((a) => a.name?.name === CHECKABLE_TD_ATTRIBUTE)
const TOOLTIP_NAME_REGEX = /Tooltip$/
const PORTAL_NAME_REGEX = /Portal$/
const TOOLTIP_MESSAGE_ATTRIBUTE = 'message'

const SELECTORS = {
  // label属性・statusLabels属性の値は、label要素の中に出力される
  formControl: `JSXOpeningElement[name.name=${FORM_CONTROL_NAME_REGEX}] > JSXAttribute[name.name=${FORM_CONTROL_ATTRIBUTE_REGEX}] ${INTERACTIVE_ELEMENT}`,
  // legend属性・statusLabels属性の値は、legend要素の中に出力される
  fieldset: `JSXOpeningElement[name.name=${FIELDSET_NAME_REGEX}] > JSXAttribute[name.name=${FIELDSET_ATTRIBUTE_REGEX}] ${INTERACTIVE_ELEMENT}`,
  // label属性の値は、label要素の中に出力される
  // TODO: パネルの説明(children)は、label要素の外に出力されるため、対象外にしている
  // ただし、パネルはlabel要素・入力要素以外のクリックを入力要素に転送するため、操作可能な要素を置くと、クリックした際に選択状態も変わる
  // 扱いは https://github.com/kufu/smarthr-ui/issues/7892 で検討する
  panel: `JSXOpeningElement[name.name=${PANEL_NAME_REGEX}] > JSXAttribute[name.name="${PANEL_ATTRIBUTE}"] ${INTERACTIVE_ELEMENT}`,
  // checkableFor属性を指定したTdのchildrenは、label要素の中に出力される
  // HINT: checkableFor属性の有無は、findTargetで判定する
  checkableTd: `JSXElement[openingElement.name.name=${CHECKABLE_TD_NAME_REGEX}] > ${CHILDREN} ${INTERACTIVE_ELEMENT}`,
  // childrenは、label要素の中に出力される
  labeledInput: `JSXElement[openingElement.name.name=${LABELED_INPUT_NAME_REGEX}] > ${CHILDREN} ${INTERACTIVE_ELEMENT}`,
}

const COMMON_REASON = ` - label要素の中には、関連付けた入力要素以外の操作可能な要素を設置できません
   - ボタン・入力要素は、HTMLの仕様上、設置できません
   - リンクは、クリックした際の動作が分かりにくくなる、入力要素の名前にリンクの文言が含まれてしまうなど、アクセシビリティの観点から推奨されません`

const MESSAGES = {
  formControl: (component, attribute, element) => `${component}の${attribute}属性に、操作可能な要素(${element})を配置することはできません。
 - 詳細: ${DETAIL_URL}
 - ${attribute}属性の値は、label要素の中に出力されます
${COMMON_REASON}
 - ボタン・リンクなどの操作可能な要素は、${component}の subActionArea属性に配置してください
 - ラベルの補足となる説明は、${component}の helpMessage属性に配置してください`,
  fieldset: (component, attribute, element) => `${component}の${attribute}属性に、操作可能な要素(${element})を配置することはできません。
 - 詳細: ${DETAIL_URL}
 - ${attribute}属性の値は、legend要素の中に出力されます
   - smarthr-ui/Fieldset は、スクリーンリーダー向けのlegend要素と、画面に表示する要素の2箇所に同じ内容を出力するため、操作可能な要素を配置すると、画面に表示されないフォーカスの移動先が出来てしまいます
 - ボタン・リンクなどの操作可能な要素は、${component}の subActionArea属性に配置してください
 - グループの補足となる説明は、${component}の helpMessage属性に配置してください`,
  panel: (component, attribute, element) => `${component}の${attribute}属性に、操作可能な要素(${element})を配置することはできません。
 - 詳細: ${DETAIL_URL}
 - ${attribute}属性の値は、label要素の中に出力されます
${COMMON_REASON}
 - 操作可能な要素は、${component}の外に配置してください`,
  checkableTd: (component, element) => `${component}のchildrenに、操作可能な要素(${element})を配置することはできません。
 - 詳細: ${DETAIL_URL}
 - checkableFor属性を指定した${component}のchildrenは、label要素の中に出力されます
${COMMON_REASON}
 - 操作可能な要素は、checkableFor属性を指定していない別のセルに配置してください`,
  labeledInput: (component, element, isLinkAllowed) => `${component}のchildrenに、操作可能な要素(${element})を配置することはできません。
 - 詳細: ${DETAIL_URL}
 - ${component}のchildrenは、label要素の中に出力されます
${COMMON_REASON}
 - 操作可能な要素は、${component}の外に配置してください${
    isLinkAllowed
      ? `
 - 文中のリンク(a要素・smarthr-ui/TextLinkなど)は、アクセシビリティの観点から推奨されませんが、現時点ではエラーにしていません
   - smarthr-ui/AnchorButton など、ボタンとして表示するリンクは、エラーにします`
      : ''
  }`,
}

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
    // 操作可能な要素から祖先を辿り、もっとも近い対象(属性、もしくはchildrenを受け取るコンポーネント)を探す
    // HINT: 対象の属性・childrenが入れ子になっている場合、同じ要素が複数のセレクタに一致するため、もっとも近い対象に対して1回だけ報告する
    // HINT: 操作可能な要素が入れ子になっている場合(FormControlの中のInputなど)、1箇所の問題に複数の報告が出ないよう、
    // もっとも外側の要素だけを報告する(対象までの間に、他の操作可能な要素がある場合は報告しない)
    const findTarget = (node) => {
      let prev = node
      let current = node.parent
      // 対象までの間に、他の操作可能な要素があるか
      let isNested = false
      // 対象までの間に、リンク以外の操作可能な要素があるか
      let isNestedInNonLink = false

      while (current) {
        switch (current.type) {
          case 'JSXAttribute': {
            const attribute = current.name.name
            const component = current.parent.name.name

            // HINT: Tooltipのmessage属性の内容は、label要素の外(ツールチップの吹き出し)に出力されるため、対象外
            if (attribute === TOOLTIP_MESSAGE_ATTRIBUTE && TOOLTIP_NAME_REGEX.test(component)) {
              return null
            }

            if (FORM_CONTROL_NAME_REGEX.test(component) && FORM_CONTROL_ATTRIBUTE_REGEX.test(attribute)) {
              return isNested ? null : { type: 'formControl', component, attribute }
            } else if (FIELDSET_NAME_REGEX.test(component) && FIELDSET_ATTRIBUTE_REGEX.test(attribute)) {
              return isNested ? null : { type: 'fieldset', component, attribute }
            } else if (PANEL_NAME_REGEX.test(component) && attribute === PANEL_ATTRIBUTE) {
              return isNested ? null : { type: 'panel', component, attribute }
            }

            break
          }
          case 'JSXElement': {
            const component = current.openingElement.name.name

            // HINT: Portal(名前の末尾がPortalのコンポーネント)の内容は、label要素の外(document.bodyなど)に出力されるため、対象外
            if (PORTAL_NAME_REGEX.test(component)) {
              return null
            }

            // HINT: 操作可能な要素自身と、属性を経由して辿り着いた場合(childrenではない)は対象外
            if (prev !== current.openingElement && prev !== node && LABELED_INPUT_NAME_REGEX.test(component)) {
              // HINT: Checkboxのchildrenにあるリンクは対象外(LINK_NAME_REGEXのTODOを参照)
              const isLinkAllowed = LINK_ALLOWED_INPUT_NAME_REGEX.test(component) && !TABLE_CELL_CHECKBOX_NAME_REGEX.test(component)

              // HINT: リンクを許容する場合、リンクは報告しないため、リンクの中にある操作可能な要素は、入れ子として扱わずに報告する
              if ((isLinkAllowed && isLinkElement(node)) || (isLinkAllowed ? isNestedInNonLink : isNested) || isRouterSwitch(current)) {
                return null
              }

              return { type: 'labeledInput', component, isLinkAllowed }
            }

            // HINT: 操作可能な要素自身と、属性を経由して辿り着いた場合(childrenではない)は対象外
            if (prev !== current.openingElement && prev !== node && isCheckableTd(current.openingElement)) {
              return isNested ? null : { type: 'checkableTd', component }
            }

            // HINT: 操作可能な要素自身は除く
            if (prev !== node && isInteractiveElement(current.openingElement)) {
              isNested = true

              if (!isLinkElement(current.openingElement)) {
                isNestedInNonLink = true
              }
            }

            break
          }
        }

        prev = current
        current = current.parent
      }

      return null
    }

    const reported = new Set()
    const check = (node) => {
      // HINT: Portal自身も、label要素の外に出力されるため、対象外
      if (reported.has(node) || PORTAL_NAME_REGEX.test(node.name.name)) {
        return
      }

      const target = findTarget(node)

      if (target) {
        reported.add(node)
        context.report({
          node,
          message:
            target.type === 'labeledInput'
              ? MESSAGES.labeledInput(target.component, node.name.name, target.isLinkAllowed)
              : target.type === 'checkableTd'
                ? MESSAGES.checkableTd(target.component, node.name.name)
              : MESSAGES[target.type](target.component, target.attribute, node.name.name),
        })
      }
    }

    return {
      [SELECTORS.formControl]: check,
      [SELECTORS.fieldset]: check,
      [SELECTORS.panel]: check,
      [SELECTORS.checkableTd]: check,
      [SELECTORS.labeledInput]: check,
    }
  },
}
module.exports.schema = SCHEMA
