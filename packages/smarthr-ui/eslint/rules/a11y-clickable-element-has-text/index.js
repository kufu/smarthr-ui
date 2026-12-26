const SCHEMA = [
  {
    type: 'object',
    properties: {
      componentsWithText: { type: 'array', items: { type: 'string' }, default: [] },
    },
    additionalProperties: false,
  }
]

// HINT: type="label" のTooltipは、直接の子の要素にaria-labelledbyを設定し、messageをアクセシブルネームにする
// - Tooltipの直接の子の場合に限って、テキストがあるものとして扱う
// - typeが式で指定されている場合(type={type})は値を判定できないため、対象にしない
const hasLabelTooltipParent = (node) => {
  const parent = node.parent

  return (
    parent.type === 'JSXElement' &&
    /Tooltip$/.test(parent.openingElement.name.name) &&
    parent.openingElement.attributes.some(
      (attr) => attr.type === 'JSXAttribute' && attr.name.name === 'type' && attr.value?.type === 'Literal' && attr.value.value === 'label',
    )
  )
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
    const option = context.options[0] || {}
    const componentsWithText = option.componentsWithText || []
    // HINT: SmartHRLogo コンポーネントは内部でaltを持っているため対象外にする
    const customComponents = componentsWithText.length > 0 ? `|^(${componentsWithText.join('|')})` : ''

    // HINT: 空白・改行のみのJSXTextは、テキストがあるものとして扱わない
    // 開始タグと子要素の間の改行(<button>\n  <Icon />\n</button>)もJSXTextになるため、除外しないとアイコンのみの要素を検知できない
    const text = 'JSXText:not([value=/^\\s*$/])'
    // HINT: 子要素として描画される式({label})のみ、テキストがあるものとして扱う
    // - 属性の式(onClick={save} など)は描画されないため、JSXExpressionContainerの親が要素・フラグメントの場合に限定する
    // - コメントのみの式({/* comment */})は何も描画されないため除外する
    const childExpression = 'JSXExpressionContainer[parent.type=/^JSX(Element|Fragment)$/]:not([expression.type="JSXEmptyExpression"])'

    // HINT: a要素は完全一致で判定する。前方一致(^a)にすると、article, aside, audioなどのクリッカブルではない要素も対象になってしまう
    return {
      [`JSXElement[openingElement.name.name=/((^b|B)utton|Anchor|Link|^a$)/]:has(JSXClosingElement):not(:has(:matches(JSXAttribute[name.name=/^(text|alt|aria-label(ledby)?)$/]:not(:matches([value=null],[value.value=""])),${text},${childExpression},JSXOpeningElement[name.name=/(SmartHRLogo|Text|Message|Localizer${customComponents})$/])))`]: (node) => {
        if (hasLabelTooltipParent(node)) {
          return
        }

        context.report({
          node,
          message: `a, buttonなどのクリッカブルな要素内にはテキストを設定してください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-clickable-element-has-text
 - 要素内にアイコン、画像のみを設置する場合はaltなどの代替テキスト用属性を指定してください
  - SVG component の場合、altを属性として受け取れるようにした上で '<svg role="img" aria-label={alt}>' のように指定してください
 - クリッカブルな要素内に設置しているコンポーネントがテキストを含んでいる場合、"XxxxText" のように末尾に "Text"、"Message"、"Localizer" のいずれかの名称を設定してください`,
        });
      },
    }
  },
}
module.exports.schema = SCHEMA
