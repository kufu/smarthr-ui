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

// 別の名前に置き換えるexport（削除されたアイコン・リネームされたコンポーネント）
const getReplacement = (name) => ICON_REPLACEMENTS.get(name) ?? COMPONENT_RENAMES.get(name)

// リネームされたescape hatch用className
// HINT: `smarthr-ui-AccordionPanel-item` などの派生も対象にし、`smarthr-ui-AccordionPanelFoo` のような別の名前は対象にしない
const CLASS_NAME_RENAMES = [
  ['smarthr-ui-AccordionPanel', 'smarthr-ui-Accordion'],
  ['smarthr-ui-Base', 'smarthr-ui-Panel'],
].map(([oldName, newName]) => ({ oldName, newName, regex: new RegExp(`${oldName}(?![A-Za-z0-9])`, 'g') }))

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

const isTypeImport = (specifier) => specifier.importKind === 'type' || specifier.parent.importKind === 'type'

/**
 * import文から、指定されたImportSpecifierを取り除くfixを生成する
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
 */
function replaceReference(fixer, node, oldName, newName) {
  const { parent } = node

  // `{ FaPenIcon }` はプロパティ名を変えないよう、`{ FaPenIcon: FaPencilIcon }` にする
  if (parent.type === 'Property' && parent.shorthand) {
    return fixer.replaceText(parent, `${oldName}: ${newName}`)
  }

  // `export { FaPenIcon }` は公開している名前を変えないよう、`export { FaPencilIcon as FaPenIcon }` にする
  if (parent.type === 'ExportSpecifier' && getName(parent.exported) === oldName) {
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
  },

  createCheckers(context, sourceCode, options) {
    const { validSources } = setupSmarthrUiAliasOptions(context, options)
    const importSpecifiers = []
    const jsxNames = []
    // 今回の実行で、新しくimportに追加する代替のアイコン
    const introducedNames = new Set()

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
        return (fixer) => fixer.replaceText(specifier.imported, newName)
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

      if (!existing) {
        // HINT: 代替が同じアイコンを同時に修正すると、同じ名前のimportが重複して構文エラーになる。
        // 2件目以降は、1件目の修正後の再実行時に「既にimportされている場合」として修正する
        if (introducedNames.has(newName)) {
          return null
        }

        introducedNames.add(newName)
      }

      return (fixer) => [
        existing ? removeSpecifier(fixer, sourceCode, specifier) : fixer.replaceText(specifier.imported, newName),
        ...references.map((node) => replaceReference(fixer, node, oldName, newName)),
      ]
    }

    return {
      ImportDeclaration(node) {
        if (validSources.includes(node.source.value)) {
          importSpecifiers.push(...node.specifiers.filter(({ type }) => type === 'ImportSpecifier'))
        }
      },

      // `.smarthr-ui-AccordionPanel-item` などのescape hatch用className
      Literal(node) {
        checkClassName(node, node.value)
      },
      TemplateElement(node) {
        checkClassName(node, node.value.raw)
      },

      JSXOpeningElement: collectJSXName,
      JSXClosingElement: collectJSXName,

      // `export { FaPenIcon } from 'smarthr-ui'`
      // HINT: 公開している名前を変えるべきか判断できないため、検出のみ
      ExportNamedDeclaration(node) {
        if (node.source && validSources.includes(node.source.value)) {
          node.specifiers.forEach((specifier) => report(specifier, getName(specifier.local)))
        }
      },

      'Program:exit'() {
        importSpecifiers.forEach((specifier) => {
          const oldName = getName(specifier.imported)

          if (getReplacement(oldName) || REMOVED_ICONS.has(oldName)) {
            report(specifier, oldName, createFix(specifier))
          }
        })
      },
    }
  },
}
