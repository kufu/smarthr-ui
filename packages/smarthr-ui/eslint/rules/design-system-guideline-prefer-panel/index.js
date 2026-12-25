const SCHEMA = []

// HINT: classのprefix(shr-など)は変わる可能性があるため、特定のprefixに依存せず判定する
// - "xxx-" 形式(tailwindcss v3)のprefixは「英小文字始まりの英小文字・数字からなる語」の繰り返しを許容する
//   - smarthr-uiのrich-text-editorが "shr-rte-" のように複数語のprefixを利用しているため、1語に限定しない
// - "xxx:" 形式(tailwindcss v4)のprefixは、判定の前に取り除く(getV4PrefixLength)
// - importantの指定(v3は先頭、v4は末尾の "!")は許容する
const CLASS_PREFIX = '^!?([a-z][a-z0-9]*-)*'
const REGEX_BG_WHITE_CLASS = new RegExp(`${CLASS_PREFIX}bg-white!?$`)
const REGEX_ROUNDED_CLASS = new RegExp(`${CLASS_PREFIX}rounded-(m|l)!?$`)
const REGEX_SHADOW_LAYER_CLASS = new RegExp(`${CLASS_PREFIX}shadow-layer-([0-4])!?$`)
// HINT: Panelのpadding属性で指定できる値のみ対象にする。それ以外の値(p-5、p-[10px] など)はclassNameに残してもらう
// scroll-p-1 などのscroll-paddingは余白ではないため対象外
const REGEX_PADDING_CLASS = new RegExp(`^(?!.*scroll-)${CLASS_PREFIX.slice(1)}p(x|y)?-(0|0\\.25|0\\.5|0\\.75|1|1\\.25|1\\.5|2|2\\.5|3|3\\.5|4|8)!?$`)
const REGEX_V4_PREFIX = /^[a-z][a-z0-9]*:/
// tailwindcssが標準で提供している修飾子のうち、"xxx:" 形式のprefixと同じ形式になるもの
// HINT: すべてのclassが同じ修飾子から始まる場合(hover:bg-white hover:rounded-m)に、修飾子をprefixと誤認しないために利用する
// group-hover:, focus-visible: などの "-" を含む修飾子、2xl: などの数字から始まる修飾子は、prefixの形式に一致しないため含めない
const REGEX_V4_MODIFIER =
  /^(hover|focus|active|visited|target|first|last|only|odd|even|empty|disabled|enabled|checked|indeterminate|default|required|optional|valid|invalid|autofill|open|inert|starting|dark|print|portrait|landscape|ltr|rtl|before|after|placeholder|file|marker|selection|backdrop|sm|md|lg|xl|noscript):$/
const REGEX_SPACES = /\s+/
const REGEX_START_SPACE = /^\s/
const REGEX_END_SPACE = /\s$/
// HINT: Panelは内部で見出しレベルを管理するため、sectioning contentに置き換える場合は見出しレベルが変わる
const REGEX_SECTIONING_CONTENT = /^(article|aside|nav|section)$/

// HINT: Panelに置き換えられる、領域を表すHTMLの要素のみ対象にする
// 以下の要素はPanelに置き換えられない・置き換えるべきではないため対象外
// - インタラクティブな要素(a, button, label, summary など)・フォーム部品: それぞれ専用のコンポーネントを利用するべき
// - 子要素を持てない要素(img, hr など)・SVGの要素(rect, path など): Panelのas属性に指定できない
// - テーブルの要素(td, th など)・インラインの要素(span など): Panelの用途に合わない
const TARGET_ELEMENT_NAMES = 'div|section|article|aside|nav|main|header|footer|ul|ol|li|dl|dt|dd|p|figure|form'
const SELECTOR_CLASS_NAME = `JSXOpeningElement[name.name=/^(${TARGET_ELEMENT_NAMES})$/] > JSXAttribute[name.name="className"]`

const DETAIL_LINK = `
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/design-system-guideline-prefer-panel`

const pushClasses = (classes, text) => {
  for (const className of text.split(REGEX_SPACES)) {
    if (className) {
      classes.push(className)
    }
  }
}
// 式が取り得る文字列すべてが条件を満たすかを判定する。取り得る文字列を特定できない式はfalse
const everyString = (node, predicate) => {
  switch (node.type) {
    case 'Literal':
      return typeof node.value === 'string' && predicate(node.value)
    case 'ConditionalExpression':
      return everyString(node.consequent, predicate) && everyString(node.alternate, predicate)
    case 'LogicalExpression':
      return everyString(node.left, predicate) && everyString(node.right, predicate)
  }

  return false
}
// テンプレートリテラルの文字列部分から、classとして完結しているもののみ収集する
// HINT: 式(${})に隣接する文字列は、式の値と連結されて別のclassになる場合があるため対象外(`rounded-m${suffix}` など)
// ただし `shadow-layer-1${selected ? ' outline' : ''}` のように、式が取り得る文字列すべてが空白で区切られている場合は対象にする
const pushTemplateClasses = (classes, { quasis, expressions }) => {
  for (let index = 0; index < quasis.length; index++) {
    const tokens = (quasis[index].value.cooked || '').split(REGEX_SPACES)
    let start = 0
    let end = tokens.length

    // 直前の式と隣接している場合
    if (index > 0 && tokens[0]) {
      const prevText = quasis[index - 1].value.cooked || ''
      // HINT: 式が空文字の場合、式の前の文字列と直接連結される
      const prevSeparated = REGEX_END_SPACE.test(prevText) || (prevText === '' && index === 1)

      if (!everyString(expressions[index - 1], (value) => REGEX_END_SPACE.test(value) || (value === '' && prevSeparated))) {
        start = 1
      }
    }
    // 直後の式と隣接している場合
    if (index < expressions.length && tokens[end - 1]) {
      const next = quasis[index + 1]
      const nextText = next.value.cooked || ''
      // HINT: 式が空文字の場合、式の後の文字列と直接連結される
      const nextSeparated = REGEX_START_SPACE.test(nextText) || (nextText === '' && next.tail)

      if (!everyString(expressions[index], (value) => REGEX_START_SPACE.test(value) || (value === '' && nextSeparated))) {
        end--
      }
    }

    for (let i = start; i < end; i++) {
      if (tokens[i]) {
        classes.push(tokens[i])
      }
    }
  }
}
// classNameに指定された式から、常に適用されるclassを収集する
// HINT: テンプレートリテラルの式(${})、三項演算子・論理演算子の中のclassは条件によって適用されない場合があるため対象外
// 同時に適用されない組み合わせを検知したり、条件の片方にしか合わない置き換え先を案内してしまうことを防ぐ
const collectClasses = (node, classes) => {
  switch (node.type) {
    case 'Literal':
      if (typeof node.value === 'string') {
        pushClasses(classes, node.value)
      }

      break
    case 'TemplateLiteral':
      pushTemplateClasses(classes, node)

      break
    case 'JSXExpressionContainer':
      collectClasses(node.expression, classes)

      break
  }

  return classes
}

// "xxx:" 形式(tailwindcss v4)のprefixの長さを返す
// HINT: "shr:bg-white"(prefix)と "hover:bg-white"(修飾子)は形式上区別できないため、
// すべてのclassが同じ "xxx:" から始まり、かつ "xxx:" がtailwindcssの標準の修飾子ではない場合のみprefixとして扱う
const getV4PrefixLength = (classes) => {
  const prefix = classes[0].match(REGEX_V4_PREFIX)?.[0]

  if (!prefix || REGEX_V4_MODIFIER.test(prefix)) {
    return 0
  }

  for (const className of classes) {
    if (!className.startsWith(prefix)) {
      return 0
    }
  }

  return prefix.length
}

// 現在の記述と同等の見た目になるPanelの属性を組み立てる
const generatePanelAttributes = (tagName, radius, layer, padding) => {
  let attributes = ''

  if (tagName !== 'div') {
    attributes += ` as="${tagName}"`
  }
  // HINT: Panelのradiusのデフォルトは "m" (rounded-l)
  if (radius === 'm') {
    attributes += ' radius="s"'
  }
  // HINT: Panelのlayerのデフォルトは 1
  if (layer !== '1') {
    attributes += ` layer={${layer}}`
  }
  // HINT: px-N・py-Nは、同じ方向のp-Nより優先して適用される
  const block = padding.y ?? padding.all
  const inline = padding.x ?? padding.all

  if (block !== undefined && block === inline) {
    attributes += ` padding={${block}}`
  } else if (block !== undefined || inline !== undefined) {
    attributes += ` padding={{ ${[block !== undefined && `block: ${block}`, inline !== undefined && `inline: ${inline}`].filter(Boolean).join(', ')} }}`
  }

  return attributes
}

/**
 * @type {import('@typescript-eslint/utils').TSESLint.RuleModule<''>}
 */
module.exports = {
  meta: {
    type: 'suggestion',
    schema: SCHEMA,
  },
  create(context) {
    return {
      [SELECTOR_CLASS_NAME]: (node) => {
        if (!node.value) {
          return
        }

        const classes = collectClasses(node.value, [])

        if (classes.length === 0) {
          return
        }

        const prefixLength = getV4PrefixLength(classes)
        // [指定されているclass, prefix(v4)を除いたclass]
        const plainClasses = []
        let bgWhiteClass
        let radius

        for (const klass of classes) {
          const name = klass.slice(prefixLength)

          // HINT: hover:, sp: などの修飾子付きのclassは、常に適用されるスタイルではないため対象外
          if (name.includes(':')) {
            continue
          }

          plainClasses.push([klass, name])
          bgWhiteClass = bgWhiteClass || (REGEX_BG_WHITE_CLASS.test(name) ? klass : undefined)
          radius = radius || name.match(REGEX_ROUNDED_CLASS)?.[2]
        }

        if (!bgWhiteClass || !radius) {
          return
        }

        // HINT: 影・余白は置き換え先の案内にのみ利用するため、検知対象の場合のみ判定する
        let roundedClass
        let shadowLayerClass
        let layer = '0'
        // p-N(all)、px-N(x)、py-N(y)
        let padding = {}
        let paddingClasses = {}
        let hasImportantPadding = false

        for (const [klass, name] of plainClasses) {
          if (!roundedClass && REGEX_ROUNDED_CLASS.test(name)) {
            roundedClass = klass

            continue
          }

          const shadowLayer = !shadowLayerClass && name.match(REGEX_SHADOW_LAYER_CLASS)

          if (shadowLayer) {
            shadowLayerClass = klass
            layer = shadowLayer[2]

            continue
          }

          const matchedPadding = name.match(REGEX_PADDING_CLASS)

          if (matchedPadding) {
            hasImportantPadding = hasImportantPadding || name.startsWith('!') || name.endsWith('!')

            const direction = matchedPadding[2] || 'all'

            if (!paddingClasses[direction]) {
              paddingClasses[direction] = klass
              padding[direction] = matchedPadding[3]
            }
          }
        }

        // HINT: importantが指定された余白は、px-N・py-Nがp-Nより優先されるとは限らない。
        // また、padding属性に置き換えるとimportantが外れて見た目が変わる可能性があるため、余白は置き換えずclassNameに残してもらう
        if (hasImportantPadding) {
          padding = {}
          paddingClasses = {}
        }

        const replacedClasses = [bgWhiteClass, roundedClass, shadowLayerClass, paddingClasses.all, paddingClasses.x, paddingClasses.y]
          .filter(Boolean)
          .join('・')

        const tagName = node.parent.name.name

        context.report({
          node: node.parent,
          message: `${tagName}要素にPanelと同等のスタイル(${bgWhiteClass}, ${roundedClass})が指定されています。smarthr-ui/Panelコンポーネントを利用してください${DETAIL_LINK}
 - Panelは強制カラーモード・ハイコントラスト設定の場合に枠線を表示するなど、classの指定だけでは不足しやすい対応を含んでいます
 - 現在の記述の場合、<Panel${generatePanelAttributes(tagName, radius, layer, padding)}> に置き換えたうえで、${replacedClasses}をclassNameから削除してください
   - 枠線を常に表示している場合、枠線のclassはPanelのclassNameにそのまま指定してください${
     REGEX_SECTIONING_CONTENT.test(tagName)
       ? `
   - Panelのas属性に${tagName}を指定すると、内部のHeadingの見出しレベルが1段階深くなります。意図した見出しレベルになっているか確認してください`
       : ''
   }`,
        })
      },
    }
  },
}
module.exports.schema = SCHEMA
