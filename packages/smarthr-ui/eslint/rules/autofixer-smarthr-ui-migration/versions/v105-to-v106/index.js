/**
 * smarthr-ui v105 → v106 移行ルール
 *
 * v106での破壊的変更に対応します。
 *
 * 対応する破壊的変更:
 * 1. 代替のあるアイコンの削除: 代替のアイコンに置き換えます（ICON_REPLACEMENTS を参照）
 * 2. FaFloppyDiskIcon の削除: 代替が無いため検出のみ
 * 3. AccordionPanel系コンポーネントのリネーム: 新しい名前に置き換えます（COMPONENT_RENAMES を参照）
 * 4. Base・BaseColumn の削除: Panel・Groupbox に置き換えます（COMPONENT_RENAMES を参照）
 * 5. 上記に伴うescape hatch用classNameの変更: 文字列内のclassNameを置き換えます（CLASS_NAME_RENAMES を参照）
 * 6. TextLink系コンポーネントのhrefに指定した空文字列の扱いの変更: 空文字列のhrefを取り除きます（EMPTY_HREF_COMPONENTS を参照）
 *
 * 参考: https://github.com/kufu/smarthr-ui/releases/tag/smarthr-ui-v106.0.0
 */

const { setupSmarthrUiAliasOptions } = require('../../helpers')

// ============================================================
// 定数定義
// ============================================================

// v106を示す定数（メッセージで使用）
const TARGET_VERSION = 'v106'

// README.mdへのGitHubリンク（エラーメッセージで使用）
const README_URL =
  'https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/eslint/rules/autofixer-smarthr-ui-migration/versions/v105-to-v106/README.md'

// 削除されたアイコンと、代替のアイコン
const ICON_REPLACEMENTS = new Map([
  ['FaChevronDownIcon', 'FaAngleDownIcon'],
  ['FaChevronLeftIcon', 'FaAngleLeftIcon'],
  ['FaChevronRightIcon', 'FaAngleRightIcon'],
  ['FaPenIcon', 'FaPencilIcon'],
  ['FaPenToSquareIcon', 'FaPencilIcon'],
  ['FaUserLargeIcon', 'FaUserIcon'],
])

// 削除されたアイコンのうち、代替が無いもの
const REMOVED_ICONS = new Set(['FaFloppyDiskIcon'])

// リネームされたコンポーネント
// HINT: Base・BaseColumn は Panel・Groupbox の別名だったため、リネームと同じ扱いで置き換える
const COMPONENT_RENAMES = new Map([
  ['Base', 'Panel'],
  ['BaseColumn', 'Groupbox'],
  ['AccordionPanel', 'Accordion'],
  ['AccordionPanelItem', 'AccordionItem'],
  ['AccordionPanelTrigger', 'AccordionTrigger'],
  ['AccordionPanelContent', 'AccordionContent'],
])

// hrefに指定した空文字列を、href属性として出力するようになったコンポーネント
// HINT: AnchorButtonは、以前から空文字列をhref属性として出力しているため対象外
const EMPTY_HREF_COMPONENTS = new Set(['TextLink', 'HelpLink', 'UpwardLink'])

// 別の名前に置き換えるexport（削除されたアイコン・リネームされたコンポーネント）
const getReplacement = (name) => ICON_REPLACEMENTS.get(name) ?? COMPONENT_RENAMES.get(name)

// リネームされたescape hatch用className
// HINT: `smarthr-ui-AccordionPanel-item` などの派生も対象にし、`smarthr-ui-AccordionPanelFoo` や
// `custom-smarthr-ui-AccordionPanel` のような別の名前は対象にしない
const CLASS_NAME_RENAMES = [
  ['smarthr-ui-AccordionPanel', 'smarthr-ui-Accordion'],
  ['smarthr-ui-Base', 'smarthr-ui-Panel'],
].map(([oldName, newName]) => ({ oldName, newName, regex: new RegExp(`(?<![A-Za-z0-9_-])${oldName}(?![A-Za-z0-9])`, 'g') }))

// ============================================================
// ヘルパー関数
// ============================================================

/**
 * ノードの位置から参照できる変数を、スコープを遡って探す
 */
function findVariable(sourceCode, node, name) {
  let scope = sourceCode.getScope(node)

  while (scope) {
    const variable = scope.set.get(name)

    if (variable) {
      return variable
    }

    scope = scope.upper
  }

  return null
}

/**
 * import・exportされている名前を取得する
 */
const getName = (node) => node.name ?? node.value

/**
 * JSXの属性の値が、空文字列のリテラルかどうかを返す
 * 例: `href=""`、`href={''}`、`href={\`\`}`
 * HINT: 変数や式（`href={url || ''}` など）は、空文字列になるかを静的に判定できないため対象にしない
 */
function isEmptyStringLiteral(value) {
  if (!value) {
    return false
  }

  const node = value.type === 'JSXExpressionContainer' ? value.expression : value

  switch (node.type) {
    case 'Literal':
      return node.value === ''
    case 'TemplateLiteral':
      return node.expressions.length === 0 && node.quasis[0].value.cooked === ''
    default:
      return false
  }
}

const isTypeImport = (specifier) => specifier.importKind === 'type' || specifier.parent.importKind === 'type'

/**
 * import文・export文から、指定されたspecifierを取り除くfixを生成する
 */
function removeSpecifier(fixer, sourceCode, specifier) {
  const declaration = specifier.parent

  if (declaration.specifiers.length === 1) {
    return fixer.remove(declaration)
  }

  const before = sourceCode.getTokenBefore(specifier)

  if (before.value === ',') {
    return fixer.removeRange([before.range[0], specifier.range[1]])
  }

  const after = sourceCode.getTokenAfter(specifier)

  if (after.value === ',') {
    return fixer.removeRange([specifier.range[0], sourceCode.getTokenAfter(after).range[0]])
  }

  return fixer.remove(specifier)
}

/**
 * アイコンを参照している箇所を置き換えるfixを生成する
 *
 * @param {'rename' | 'remove' | undefined} exportAction - 公開している名前も変える場合の処理（aliasファイルのみ）
 */
function replaceReference(fixer, sourceCode, node, oldName, newName, exportAction) {
  const { parent } = node

  // `{ FaPenIcon }` はプロパティ名を変えないよう、`{ FaPenIcon: FaPencilIcon }` にする
  if (parent.type === 'Property' && parent.shorthand) {
    return fixer.replaceText(parent, `${oldName}: ${newName}`)
  }

  if (parent.type === 'ExportSpecifier' && getName(parent.exported) === oldName) {
    // aliasファイルでは、利用側のimportも置き換えられるため、公開している名前も変える
    if (exportAction === 'remove') {
      return removeSpecifier(fixer, sourceCode, parent)
    }

    if (exportAction === 'rename') {
      return fixer.replaceText(parent, `${parent.exportKind === 'type' ? 'type ' : ''}${newName}`)
    }

    // `export { FaPenIcon }` は公開している名前を変えないよう、`export { FaPencilIcon as FaPenIcon }` にする
    // HINT: `export { type FaPenIcon }` の場合、typeが消えると値のexportになってしまうため維持する
    const typeModifier = parent.exportKind === 'type' ? 'type ' : ''

    return fixer.replaceText(parent, `${typeModifier}${newName} as ${oldName}`)
  }

  return fixer.replaceText(node, newName)
}

// ============================================================
// モジュールエクスポート
// ============================================================

module.exports = {
  messages: {
    replaceRemovedIcon:
      'smarthr-ui {{to}} では {{oldName}} が削除されました。{{newName}} を使用してください。詳細: {{readmeUrl}}',
    renamedComponent:
      'smarthr-ui {{to}} では {{oldName}} が {{newName}} にリネームされました。{{newName}} を使用してください。詳細: {{readmeUrl}}',
    renamedClassName:
      'smarthr-ui {{to}} では className "{{oldName}}" が "{{newName}}" に変更されました。詳細: {{readmeUrl}}',
    removedIcon:
      'smarthr-ui {{to}} では {{oldName}} が削除されました。代替のアイコンは無いため、別のアイコンを使用するか、アイコンを使わない表現に変更してください。詳細: {{readmeUrl}}',
    emptyHref:
      'smarthr-ui {{to}} では {{name}} のhrefに指定した空文字列が、href属性として出力されるようになりました（有効なリンクとして扱われます）。これまでと同じく無効なリンクとして扱う場合は、hrefを指定しないでください。詳細: {{readmeUrl}}',
  },

  createCheckers(context, sourceCode, options) {
    // HINT: smarthrUiAliasを指定すると、aliasからのimportも置き換える。
    // aliasファイル自身が古い名前のまま公開していると、利用側のimportが解決できなくなるため、
    // aliasファイルでは公開している名前も置き換える
    const { validSources, isAliasFile } = setupSmarthrUiAliasOptions(context, options)
    const importSpecifiers = []
    const reExportSpecifiers = []
    const jsxNames = []
    // このファイルが公開している名前と、それを公開しているノード（ExportSpecifier。宣言の場合はnull）
    const exportedNodes = new Map()
    const addExportedNode = (name, node) => {
      exportedNodes.set(name, [...(exportedNodes.get(name) ?? []), node])
    }
    // 今回の実行で、新しくimportに追加する代替のアイコン
    const introducedNames = new Set()
    // 今回の実行で、新しく公開する代替のアイコン
    const introducedExports = new Set()

    /**
     * 公開しているものが、smarthr-uiの同じ名前のexport（値）かどうかを返す
     */
    const isSmarthrUiExport = (specifier, name) => {
      if (!specifier || specifier.exportKind === 'type' || specifier.parent.exportKind === 'type') {
        return false
      }

      // `export { FaPencilIcon } from 'smarthr-ui'`
      if (specifier.parent.source) {
        return validSources.includes(specifier.parent.source.value) && getName(specifier.local) === name
      }

      // `import { FaPencilIcon } from 'smarthr-ui'; export { FaPencilIcon }`
      const [definition] = findVariable(sourceCode, specifier, getName(specifier.local))?.defs ?? []

      return (
        !!definition &&
        importSpecifiers.includes(definition.node) &&
        getName(definition.node.imported) === name &&
        !isTypeImport(definition.node)
      )
    }

    /**
     * aliasファイルで、公開している名前を代替のアイコンに変える方法を返す。
     * 既に公開されている場合は取り除き（'remove'）、されていない場合は名前を変える（'rename'）。
     * 自動修正できない場合はnullを返す（検出のみになる）
     */
    const getExportAction = (newName) => {
      const nodes = exportedNodes.get(newName)

      if (nodes) {
        // HINT: 同じ名前で公開されているものが、smarthr-uiの代替のアイコンとは限らない（独自のコンポーネントなど）。
        // 取り除くと、利用側が別のものを参照するようになるため、同じものと確認できた場合だけ取り除く
        return nodes.every((node) => isSmarthrUiExport(node, newName)) ? 'remove' : null
      }

      // HINT: 代替が同じアイコンを同時に修正すると、同じ名前のexportが重複して構文エラーになる。
      // 2件目以降は、1件目の修正後の再実行時に「既に公開されている場合」として修正する

      if (introducedExports.has(newName)) {
        return null
      }

      introducedExports.add(newName)

      return 'rename'
    }

    const report = (node, oldName, fix) => {
      const newName = getReplacement(oldName)

      if (newName) {
        context.report({
          node,
          messageId: COMPONENT_RENAMES.has(oldName) ? 'renamedComponent' : 'replaceRemovedIcon',
          data: { oldName, newName, to: TARGET_VERSION, readmeUrl: README_URL },
          fix,
        })
      } else if (REMOVED_ICONS.has(oldName)) {
        context.report({
          node,
          messageId: 'removedIcon',
          data: { oldName, to: TARGET_VERSION, readmeUrl: README_URL },
        })
      }
    }

    // import・exportの読み込み先、import()・require()の引数（モジュール指定子）かどうか
    // HINT: `import './smarthr-ui-Base.css'` のようなファイルのパスを置き換えると、importが解決できなくなるため、classNameの置き換えの対象外にする
    const isModuleSpecifier = (node) => {
      const parent = node.parent

      switch (parent?.type) {
        case 'ImportDeclaration':
        case 'ExportNamedDeclaration':
        case 'ExportAllDeclaration':
        case 'ImportExpression':
          return parent.source === node
        case 'TSExternalModuleReference':
          return parent.expression === node
        case 'CallExpression':
          return parent.callee.type === 'Identifier' && parent.callee.name === 'require' && parent.arguments[0] === node
        default:
          return false
      }
    }

    // 文字列内の、リネームされたclassNameを置き換える
    const checkClassName = (node, text) => {
      if (typeof text !== 'string' || !text.includes('smarthr-ui-')) {
        return
      }

      const source = sourceCode.getText(node)
      const renames = CLASS_NAME_RENAMES.filter(({ regex }) => source.search(regex) !== -1)

      if (renames.length === 0) {
        return
      }

      // HINT: 同じ文字列に複数の対象が含まれる場合、fixの範囲が重ならないよう、1つのfixでまとめて置き換える
      const replaced = renames.reduce((result, { regex, newName }) => result.replace(regex, newName), source)

      renames.forEach(({ oldName, newName }) => {
        context.report({
          node,
          messageId: 'renamedClassName',
          data: { oldName, newName, to: TARGET_VERSION, readmeUrl: README_URL },
          fix: (fixer) => fixer.replaceText(node, replaced),
        })
      })
    }

    const collectJSXName = (node) => {
      if (node.name.type === 'JSXIdentifier') {
        jsxNames.push(node.name)
      }
    }

    /**
     * TextLink系コンポーネントの、空文字列のリテラルを指定したhrefを取り除く
     */
    const checkEmptyHref = (specifier) => {
      const [variable] = sourceCode.getDeclaredVariables(specifier)
      const localName = specifier.local.name

      jsxNames.forEach((jsxName) => {
        const element = jsxName.parent

        if (
          element.type !== 'JSXOpeningElement' ||
          jsxName.name !== localName ||
          findVariable(sourceCode, jsxName, localName) !== variable
        ) {
          return
        }

        element.attributes.forEach((attribute, index) => {
          if (
            attribute.type !== 'JSXAttribute' ||
            attribute.name.name !== 'href' ||
            !isEmptyStringLiteral(attribute.value)
          ) {
            return
          }

          // HINT: hrefより前にスプレッドがある場合、hrefを取り除くとスプレッド内のhrefが有効になってしまう。
          // 空文字列で上書きしていた（無効なリンクにしていた）状態を保つため、undefinedを指定する
          const hasPrecedingSpread = element.attributes
            .slice(0, index)
            .some(({ type }) => type === 'JSXSpreadAttribute')

          context.report({
            node: attribute,
            messageId: 'emptyHref',
            data: { name: getName(specifier.imported), to: TARGET_VERSION, readmeUrl: README_URL },
            fix: (fixer) =>
              hasPrecedingSpread
                ? fixer.replaceText(attribute.value, '{undefined}')
                : // 属性の手前の空白ごと取り除く
                  fixer.removeRange([sourceCode.getTokenBefore(attribute).range[1], attribute.range[1]]),
          })
        })
      })
    }

    /**
     * importと、そのアイコンを参照している箇所をまとめて置き換えるfixを返す。
     * 安全に置き換えられない場合はnullを返す（検出のみになる）
     */
    const createFix = (specifier) => {
      const oldName = getName(specifier.imported)
      const newName = getReplacement(oldName)

      if (!newName) {
        return null
      }

      // `import { FaPenIcon as EditIcon }` は、importする名前だけを置き換えればよい
      // HINT: `FaPenIcon as FaPenIcon` のように同じ名前の場合もあるため、名前ではなく位置で判定する
      if (specifier.local.range[0] !== specifier.imported.range[0]) {
        // aliasファイルが、別名でimportしたものを元の名前で公開している場合は、公開している名前も置き換える
        // 例: `import { FaPenIcon as EditIcon } from 'smarthr-ui'; export { EditIcon as FaPenIcon }`
        const exportSpecifiers = isAliasFile
          ? sourceCode
              .getDeclaredVariables(specifier)[0]
              .references.map(({ identifier }) => identifier.parent)
              .filter((parent) => parent.type === 'ExportSpecifier' && getName(parent.exported) === oldName)
          : []

        if (exportSpecifiers.length === 0) {
          return (fixer) => fixer.replaceText(specifier.imported, newName)
        }

        const exportAction = getExportAction(newName)

        if (!exportAction) {
          return null
        }

        return (fixer) => [
          fixer.replaceText(specifier.imported, newName),
          ...exportSpecifiers.map((exportSpecifier) => {
            if (exportAction === 'remove') {
              return removeSpecifier(fixer, sourceCode, exportSpecifier)
            }

            // `export { FaPenIcon }`（`FaPenIcon as FaPenIcon` でimportしている場合）は、ローカルの名前を保つ
            return exportSpecifier.local.range[0] === exportSpecifier.exported.range[0]
              ? fixer.insertTextAfter(exportSpecifier, ` as ${newName}`)
              : fixer.replaceText(exportSpecifier.exported, newName)
          }),
        ]
      }

      const [variable] = sourceCode.getDeclaredVariables(specifier)
      // HINT: JSXの要素名を参照として扱うかはESLintのバージョンやパーサーによって異なるため、
      // 自前で集めたものと合わせ、Setで重複を取り除く
      const references = [
        ...new Set([
          ...variable.references.map(({ identifier }) => identifier),
          ...jsxNames.filter((node) => node.name === oldName && findVariable(sourceCode, node, oldName) === variable),
        ]),
      ]

      // 代替のアイコンが、既にsmarthr-uiからimportされている場合はそれを使う
      const existing = importSpecifiers.find(
        (item) =>
          getName(item.imported) === newName &&
          item.local.name === newName &&
          (!isTypeImport(item) || isTypeImport(specifier)),
      )
      const existingVariable = existing ? sourceCode.getDeclaredVariables(existing)[0] : null

      // 代替のアイコンと同名の、別の変数がある場合は、名前が衝突するため自動修正しない
      if ([specifier, ...references].some((node) => findVariable(sourceCode, node, newName) !== existingVariable)) {
        return null
      }

      if (!existing && introducedNames.has(newName)) {
        // HINT: 代替が同じアイコンを同時に修正すると、同じ名前のimportが重複して構文エラーになる。
        // 2件目以降は、1件目の修正後の再実行時に「既にimportされている場合」として修正する
        return null
      }

      let exportAction

      if (
        isAliasFile &&
        references.some(({ parent }) => parent.type === 'ExportSpecifier' && getName(parent.exported) === oldName)
      ) {
        exportAction = getExportAction(newName)

        if (!exportAction) {
          return null
        }
      }

      if (!existing) {
        introducedNames.add(newName)
      }

      return (fixer) => [
        existing ? removeSpecifier(fixer, sourceCode, specifier) : fixer.replaceText(specifier.imported, newName),
        ...references.map((node) => replaceReference(fixer, sourceCode, node, oldName, newName, exportAction)),
      ]
    }

    /**
     * `export { FaPenIcon } from 'smarthr-ui'` を置き換えるfixを返す。
     * aliasファイル以外では、公開している名前を変えるべきか判断できないためnullを返す（検出のみになる）
     */
    const createReExportFix = (specifier) => {
      const oldName = getName(specifier.local)
      const newName = getReplacement(oldName)

      if (!isAliasFile || !newName) {
        return null
      }

      // `export { FaPenIcon as EditIcon } from 'smarthr-ui'` は、公開している名前が変わらない
      if (getName(specifier.exported) !== oldName) {
        return (fixer) => fixer.replaceText(specifier.local, newName)
      }

      const exportAction = getExportAction(newName)

      if (!exportAction) {
        return null
      }

      return (fixer) =>
        exportAction === 'remove'
          ? removeSpecifier(fixer, sourceCode, specifier)
          : fixer.replaceText(specifier, `${specifier.exportKind === 'type' ? 'type ' : ''}${newName}`)
    }

    return {
      ImportDeclaration(node) {
        if (validSources.includes(node.source.value)) {
          importSpecifiers.push(...node.specifiers.filter(({ type }) => type === 'ImportSpecifier'))
        }
      },

      // `.smarthr-ui-AccordionPanel-item` などのescape hatch用className
      Literal(node) {
        if (!isModuleSpecifier(node)) {
          checkClassName(node, node.value)
        }
      },
      TemplateElement(node) {
        if (!isModuleSpecifier(node.parent)) {
          checkClassName(node, node.value.raw)
        }
      },

      JSXOpeningElement: collectJSXName,
      JSXClosingElement: collectJSXName,

      ExportNamedDeclaration(node) {
        node.specifiers.forEach((specifier) => addExportedNode(getName(specifier.exported), specifier))
        sourceCode.getDeclaredVariables(node.declaration ?? node).forEach(({ name }) => addExportedNode(name, null))

        // `export { FaPenIcon } from 'smarthr-ui'`
        if (node.source && validSources.includes(node.source.value)) {
          reExportSpecifiers.push(...node.specifiers)
        }
      },

      'Program:exit'() {
        reExportSpecifiers.forEach((specifier) => {
          report(specifier, getName(specifier.local), createReExportFix(specifier))
        })

        importSpecifiers.forEach((specifier) => {
          const oldName = getName(specifier.imported)

          if (getReplacement(oldName) || REMOVED_ICONS.has(oldName)) {
            report(specifier, oldName, createFix(specifier))
          }

          if (EMPTY_HREF_COMPONENTS.has(oldName) && !isTypeImport(specifier)) {
            checkEmptyHref(specifier)
          }
        })
      },
    }
  },
}
