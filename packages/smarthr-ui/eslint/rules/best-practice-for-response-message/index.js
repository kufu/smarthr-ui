const SCHEMA = []

const ERROR_MESSAGE = `ResponseMessageは見出しやラベルでは使用できません。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-response-message
 - ResponseMessageはAPIの実行結果を表示する目的のコンポーネントです
 - 見出しやラベルにアイコンを表示したい場合は、Headingのicon属性、FormControlのlabel.icon属性、Fieldsetのlegend.icon属性、またはsmarthr-ui/Textを使用してください`

// status値とアイコンのマッピング（smarthr-uiの仕様に基づく）
const STATUS_ICON_MAP = {
  info: 'FaCircleInfoIcon',
  success: 'FaCircleCheckIcon',
  warning: 'WarningIcon',
  error: 'FaCircleExclamationIcon',
  sync: 'FaRotateIcon',
}

// 正規表現パターン（速度最適化のため事前に定義）
const HEADING_PATTERN = '((^h[1-6])|Heading)$'
const HEADING_TAG_REGEX = /^h[1-6]$/
const HEADING_COMPONENT_REGEX = /Heading$/
// smarthr-uiをre-exportしているモジュール（例: @/components/parts/smarthr-ui）のパス
const SMARTHR_UI_ALIAS_REGEX = /(^|\/)smarthr-ui$/

// セレクタパターン
const RESPONSE_MESSAGE = 'JSXOpeningElement[name.name=/ResponseMessage$/]'
const LABEL_LEGEND = '/^(label|legend)$/'

const SELECTOR = `:matches(JSXElement[openingElement.name.name=/${HEADING_PATTERN}/] ${RESPONSE_MESSAGE}, JSXOpeningElement[name.name=/^(FormControl|Fieldset)$/] > JSXAttribute[name.name=${LABEL_LEGEND}] JSXExpressionContainer ${RESPONSE_MESSAGE}, JSXElement[openingElement.name.name=${LABEL_LEGEND}] ${RESPONSE_MESSAGE})`

// ============================================================
// ヘルパー関数（速度最適化のためcreate外で定義）
// ============================================================

/**
 * label/legend属性のオブジェクト形式からicon属性を取得
 *
 * SELECTORがJSXExpressionContainerを保証するため、value/expressionは必ず存在
 */
function getLabelIconAttribute(labelAttr) {
  return labelAttr.value.expression.properties?.find((p) => p.key?.name === 'icon') || null
}

/**
 * status属性に静的に指定されている値を取得
 *
 * @returns {string|null} 静的に決まらない場合はnull
 */
function getStaticStatus(attr) {
  switch (attr.value?.type) {
    case 'Literal':
      return attr.value.value
    case 'JSXExpressionContainer':
      return attr.value.expression.type === 'Literal' ? attr.value.expression.value : null
  }

  return null
}

/**
 * JSX要素の子要素をテキストとして取得
 */
function getJSXElementChildren(element, sourceCode) {
  if (!element.children?.length) return ''
  return element.children.reduce((acc, child) => acc + sourceCode.getText(child), '').trim()
}

/**
 * JSX要素の子要素を、オブジェクトのプロパティの値として書ける式に変換する
 *
 * HINT: JSXの子要素のテキストをそのまま出力すると、識別子や不正な構文として解釈されてしまう
 *
 * @returns {string|null} 式として出力できない場合（子要素がない場合）はnull
 */
function getJSXElementChildrenAsExpression(element, sourceCode) {
  const children = element.children.filter(
    (child) => !(child.type === 'JSXText' && child.value.trim() === '') && !(child.type === 'JSXExpressionContainer' && child.expression.type === 'JSXEmptyExpression'),
  )

  if (children.length === 0) {
    return null
  }

  if (children.length === 1) {
    const [child] = children

    switch (child.type) {
      case 'JSXText': {
        const text = child.value.trim()

        // 改行を含むテキストは、JSXと文字列リテラルで空白の扱いが変わるため、Fragmentで囲んで出力する
        if (!/[\r\n]/.test(text)) {
          return JSON.stringify(text)
        }

        break
      }
      case 'JSXExpressionContainer':
        return sourceCode.getText(child.expression)
      case 'JSXElement':
      case 'JSXFragment':
        return sourceCode.getText(child)
    }
  }

  return `<>${getJSXElementChildren(element, sourceCode)}</>`
}

/**
 * Heading要素の子要素を取得し、ResponseMessageをその子要素で置き換え
 */
function getHeadingChildrenWithResponseMessageReplaced(headingElement, responseMessageElement, sourceCode) {
  if (!headingElement.children?.length) return ''
  return headingElement.children.reduce((acc, child) => {
    // ResponseMessage要素の場合は、その子要素のテキストに置き換え
    return child === responseMessageElement
      ? acc + getJSXElementChildren(responseMessageElement, sourceCode)
      : acc + sourceCode.getText(child)
  }, '').trim()
}

const isInRange = (node, container) => container.range[0] <= node.range[0] && node.range[1] <= container.range[1]

/**
 * ResponseMessageの親要素を遡ってHeading/FormControl/Fieldset/label/legendを探す
 *
 * @param {Object} current - 探索中のノード
 * @param {Object} responseMessageElement - ResponseMessageのJSXElement
 */
function findParentComponent(current, responseMessageElement) {
  if (!current) {
    return null
  }

  if (current.type !== 'JSXElement' || current.openingElement.name.type !== 'JSXIdentifier') {
    return findParentComponent(current.parent, responseMessageElement)
  }

  const name = current.openingElement.name.name
  const base = {
    element: current,
    node: current.openingElement,
  }

  // h1-h6要素（Textコンポーネントに置き換える）
  if (HEADING_TAG_REGEX.test(name)) {
    return base
  }

  // Heading/PageHeadingコンポーネント
  if (HEADING_COMPONENT_REGEX.test(name)) {
    return {
      ...base,
      iconAttr: current.openingElement.attributes.find(
        (a) => a.type === 'JSXAttribute' && a.name.name === 'icon'
      ),
    }
  }

  // 完全一致はswitchで最適化
  switch (name) {
    case 'FormControl':
    case 'Fieldset':
      const attrName = name === 'FormControl' ? 'label' : 'legend'
      const attr = current.openingElement.attributes.find(
        (a) => a.type === 'JSXAttribute' && a.name.name === attrName
      )
      // HINT: ResponseMessageがlabel/legend属性の中にある場合のみ、その属性を対象にする
      // （FormControlの子要素にResponseMessageがある場合に、無関係なlabel属性を対象にしないため）
      if (attr && isInRange(responseMessageElement, attr)) {
        return {
          ...base,
          attr,
          iconAttr: getLabelIconAttribute(attr),
        }
      }
      return findParentComponent(current.parent, responseMessageElement)
    case 'label':
    case 'legend':
      return base
  }

  return findParentComponent(current.parent, responseMessageElement)
}

/**
 * 自動修正に必要なコンポーネントのimportを追加するfixを返す
 *
 * @param {string[]} names - 自動修正後のコードが利用するコンポーネント名
 * @returns {Object[]|null} fixの配列。安全にimportを追加できない場合はnull
 */
function fixImports(fixer, sourceCode, responseMessageNode, names) {
  let scope = sourceCode.getScope(responseMessageNode)
  const variables = new Map()

  while (scope) {
    for (const variable of scope.variables) {
      if (!variables.has(variable.name)) {
        variables.set(variable.name, variable)
      }
    }

    scope = scope.upper
  }

  // HINT: smarthr-ui、もしくはResponseMessageをimportしている、パスの末尾がsmarthr-uiのモジュール（smarthr-uiをre-exportしているモジュール）を、
  // smarthr-uiのコンポーネントのimport元として扱う
  // ResponseMessageだけをexportしているモジュールなどにimportを追加すると、存在しないexportを参照してしまうため、パスで限定する
  const responseMessageDefinition = variables.get(responseMessageNode.name.name)?.defs[0]
  const responseMessageImport =
    responseMessageDefinition?.type === 'ImportBinding' && SMARTHR_UI_ALIAS_REGEX.test(responseMessageDefinition.parent.source.value)
      ? responseMessageDefinition.parent
      : null
  const sources = ['smarthr-ui', responseMessageImport?.source.value]
  const missingNames = []

  for (const name of names) {
    const definition = variables.get(name)?.defs[0]

    if (!definition) {
      missingNames.push(name)
    } else if (
      definition.type !== 'ImportBinding' ||
      definition.node.type !== 'ImportSpecifier' ||
      definition.node.imported.name !== name ||
      !sources.includes(definition.parent.source.value)
    ) {
      // 同名の別の束縛が存在する場合、importを追加できない
      return null
    }
  }

  if (missingNames.length === 0) {
    return []
  }

  // smarthr-ui（無ければResponseMessageをimportしている、smarthr-uiをre-exportしているモジュール）のimport文に追加する
  const imports = sourceCode.ast.body.filter(
    (n) => n.type === 'ImportDeclaration' && n.importKind !== 'type' && n.specifiers.some((specifier) => specifier.type === 'ImportSpecifier'),
  )
  const target = imports.find((n) => n.source.value === 'smarthr-ui') || imports.find((n) => n === responseMessageImport)

  if (!target) {
    return null
  }

  const namedSpecifiers = target.specifiers.filter((specifier) => specifier.type === 'ImportSpecifier')

  return [fixer.insertTextAfter(namedSpecifiers[namedSpecifiers.length - 1], `, ${missingNames.join(', ')}`)]
}

/**
 * ResponseMessageを適切な形式に修正
 *
 * @returns {Object[]|null} fixの配列。安全に自動修正できない場合はnull
 */
function fixResponseMessage(fixer, sourceCode, parent, responseMessageNode, iconName) {
  const responseMessageElement = responseMessageNode.parent

  // 既にicon属性がある場合は自動修正しない（早期リターン）
  if (parent.iconAttr) {
    return null
  }

  const iconTemplate = `{ prefix: <${iconName} /> }`

  if (parent.attr) {
    // FormControl/Fieldset の場合
    // HINT: 属性値がResponseMessageそのものの場合のみ自動修正する（兄弟要素や、Object形式の他のプロパティを失わないため）
    if (parent.attr.value.expression !== responseMessageElement) {
      return null
    }

    const text = getJSXElementChildrenAsExpression(responseMessageElement, sourceCode)
    const importFixes = text && fixImports(fixer, sourceCode, responseMessageNode, [iconName])

    return importFixes && [...importFixes, fixer.replaceText(parent.attr.value, `{{ text: ${text}, icon: ${iconTemplate} }}`)]
  }

  if ('iconAttr' in parent) {
    // Heading/PageHeading の場合
    // HINT: ResponseMessageがHeadingの直接の子要素の場合のみ自動修正する
    if (!parent.element.children.includes(responseMessageElement)) {
      return null
    }

    const importFixes = fixImports(fixer, sourceCode, responseMessageNode, [iconName])
    const openingElement = parent.node
    const closingElement = parent.element.closingElement
    const children = getHeadingChildrenWithResponseMessageReplaced(parent.element, responseMessageElement, sourceCode)

    return importFixes && [
      ...importFixes,
      fixer.insertTextAfter(openingElement.name, ` icon={${iconTemplate}}`),
      fixer.replaceTextRange([openingElement.range[1], closingElement.range[0]], children),
    ]
  }

  // h1-h6, label, legend要素の場合はTextコンポーネントに置き換え
  const importFixes = fixImports(fixer, sourceCode, responseMessageNode, [iconName, 'Text'])

  return importFixes && [
    ...importFixes,
    fixer.replaceText(responseMessageElement, `<Text icon={${iconTemplate}}>${getJSXElementChildren(responseMessageElement, sourceCode)}</Text>`),
  ]
}

/**
 * @type {import('@typescript-eslint/utils').TSESLint.RuleModule<''>}
 */
module.exports = {
  meta: {
    type: 'problem',
    fixable: 'code',
    schema: SCHEMA,
  },
  create(context) {
    return {
      [SELECTOR]: (node) => {
        // ResponseMessageの親要素を特定
        const parent = findParentComponent(node.parent, node.parent)

        if (!parent) {
          // 親が特定できない場合はエラーのみ
          context.report({
            node,
            message: ERROR_MESSAGE,
          })
          return
        }

        context.report({
          node,
          message: ERROR_MESSAGE,
          fix(fixer) {
            // HINT: status以外の属性（spread属性を含む）は自動修正で引き継げないため、指定されている場合は自動修正しない
            if (node.attributes.some((attr) => attr.type !== 'JSXAttribute' || attr.name.name !== 'status')) {
              return null
            }

            const statusAttr = node.attributes[0]
            // HINT: statusが静的に決まらない場合（status={kind}など）は、表示するアイコンを決められないため自動修正しない
            const iconName = STATUS_ICON_MAP[statusAttr ? getStaticStatus(statusAttr) : 'info']

            if (!iconName) {
              return null
            }

            // fix実行時のみsourceCodeを取得（速度最適化）
            // HINT: context.getSourceCode() はESLint v10で削除されたため、context.sourceCode を優先する
            const sourceCode = context.sourceCode || context.getSourceCode()

            return fixResponseMessage(fixer, sourceCode, parent, node, iconName)
          },
        })
      },
    }
  },
}
module.exports.schema = SCHEMA
