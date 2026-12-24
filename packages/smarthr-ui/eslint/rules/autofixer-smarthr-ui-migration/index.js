/**
 * smarthr-ui のバージョン間移行を支援する自動修正ルール
 *
 * このルールは一時的に使用するもので、移行完了後は無効化してください。
 *
 * 使用例:
 * {
 *   "rules": {
 *     "smarthr/autofixer-smarthr-ui-migration": ["error", { "from": "90", "to": "91" }]
 *   }
 * }
 *
 * 複数バージョンをまたぐ移行も可能です（例: 90→93）。
 * この場合、存在する移行ルール（v90→v91など）を自動的に適用し、
 * 実装されていないバージョンについては警告を表示します。
 */

const v90ToV91 = require('./versions/v90-to-v91/index')
const v91ToV92 = require('./versions/v91-to-v92/index')
const v92ToV93 = require('./versions/v92-to-v93/index')
const v93ToV94 = require('./versions/v93-to-v94/index')
const v94ToV95 = require('./versions/v94-to-v95/index')
const v95ToV96 = require('./versions/v95-to-v96/index')
const v96ToV97 = require('./versions/v96-to-v97/index')
const v97ToV98 = require('./versions/v97-to-v98/index')
const v98ToV99 = require('./versions/v98-to-v99/index')
const v99ToV100 = require('./versions/v99-to-v100/index')
const v100ToV101 = require('./versions/v100-to-v101/index')
const v101ToV102 = require('./versions/v101-to-v102/index')
const v102ToV103 = require('./versions/v102-to-v103/index')
const v103ToV104 = require('./versions/v103-to-v104/index')
const v104ToV105 = require('./versions/v104-to-v105/index')

// サポートしているバージョン間の移行モジュール
const VERSION_MODULES = {
  'v90-v91': v90ToV91,
  'v91-v92': v91ToV92,
  'v92-v93': v92ToV93,
  'v93-v94': v93ToV94,
  'v94-v95': v94ToV95,
  'v95-v96': v95ToV96,
  'v96-v97': v96ToV97,
  'v97-v98': v97ToV98,
  'v98-v99': v98ToV99,
  'v99-v100': v99ToV100,
  'v100-v101': v100ToV101,
  'v101-v102': v101ToV102,
  'v102-v103': v102ToV103,
  'v103-v104': v103ToV104,
  'v104-v105': v104ToV105,
}

// 移行ルールを持っているバージョンの範囲（キーは 'vXX-vYY' 形式）
const MODULE_VERSIONS = Object.keys(VERSION_MODULES).map((key) => key.split('-').map((v) => parseInt(v.slice(1))))
// 移行ルールを持っているもっとも古い移行元のバージョン
const OLDEST_FROM_VERSION = Math.min(...MODULE_VERSIONS.map(([from]) => from))
// HINT: インストールされているsmarthr-uiのメジャーバージョン。このルールはsmarthr-uiに含まれるため、自身のpackage.jsonから取得できる
const INSTALLED_MAJOR_VERSION = parseInt(require('../../../package.json').version)
// 移行先として指定できるもっとも新しいバージョン
// HINT: 新しいバージョンの移行ルールは、package.jsonのversionが上がる前（破壊的変更のPR）に追加される。
// その時点でも追加した移行ルールを実行できるよう、移行ルールを持っているもっとも新しい移行先も含めて判定する
const NEWEST_TO_VERSION = Math.max(INSTALLED_MAJOR_VERSION, ...MODULE_VERSIONS.map(([, to]) => to))

const README_URL =
  'https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/autofixer-smarthr-ui-migration'

module.exports = {
  meta: {
    type: 'problem',
    fixable: 'code',
    schema: [
      {
        type: 'object',
        properties: {
          from: {
            type: 'string',
            pattern: '^[0-9]+$',
          },
          to: {
            type: 'string',
            pattern: '^[0-9]+$',
          },
          smarthrUiAlias: {
            type: 'string',
          },
        },
        required: ['from', 'to'],
        additionalProperties: false,
      },
    ],
    messages: {
      missingOptions: 'オプションで from と to を指定してください。例: { "from": "90", "to": "91" }',
      unsupportedVersion: 'サポートされていないバージョンです: {{from}} to {{to}}',
      notInstalledVersion: `インストールされているsmarthr-uiは v{{installed}} で、v{{to}} への移行ルールを持っていません。先にsmarthr-uiを v{{to}} に更新してから実行してください。詳細: ${README_URL}`,
      removedVersion: `このバージョンのsmarthr-uiは、v{{from}} からの移行ルールを持っていません（持っているのは v{{oldest}} 以降からの移行ルールです）。途中のバージョンのsmarthr-uiを経由して、段階的に移行してください。詳細: ${README_URL}`,
      conflictingMigration: 'v{{from}}→v{{to}}の一気実行はコンポーネント名の衝突により正しく動作しません。段階的に実行してください: 1. { "from": "{{from}}", "to": "{{middle}}" } を実行 2. { "from": "{{middle}}", "to": "{{to}}" } を実行',
      skippedVersion: 'v{{version}} の自動修正ルールが実装されていません。変更内容は https://github.com/kufu/smarthr-ui/releases から対応するversionの情報を確認してください',
      ...v90ToV91.messages,
      ...v91ToV92.messages,
      ...v92ToV93.messages,
      ...v93ToV94.messages,
      ...v94ToV95.messages,
      ...v95ToV96.messages,
      ...v96ToV97.messages,
      ...v97ToV98.messages,
      ...v98ToV99.messages,
      ...v99ToV100.messages,
      ...v100ToV101.messages,
      ...v101ToV102.messages,
      ...v102ToV103.messages,
      ...v103ToV104.messages,
      ...v104ToV105.messages,
    },
  },
  create(context) {
    const options = context.options[0]

    // オプション必須チェック
    if (!options || !options.from || !options.to) {
      return {
        Program(node) {
          context.report({
            node,
            messageId: 'missingOptions',
          })
        },
      }
    }

    const { from, to } = options
    const sourceCode = context.getSourceCode()

    const outOfRange = getOutOfRangeReport(from, to)

    if (outOfRange) {
      return {
        Program(node) {
          context.report({ node, ...outOfRange })
        },
      }
    }

    // バージョン間の移行パスを生成
    const migrationResult = getMigrationPath(from, to)

    if (!migrationResult) {
      // サポートされていないバージョン
      return {
        Program(node) {
          context.report({
            node,
            messageId: 'unsupportedVersion',
            data: { from, to },
          })
        },
      }
    }

    // コンポーネント名衝突の検出
    if (migrationResult.conflict) {
      return {
        Program(node) {
          context.report({
            node,
            messageId: 'conflictingMigration',
            data: migrationResult.conflictData,
          })
        },
      }
    }

    const { path, skipped } = migrationResult

    // 各ステップのチェッカーを収集してマージ
    // 例: v90→v92 なら [v90→v91のチェッカー] を収集
    const checkersList = path.map((stepKey) => {
      const module = VERSION_MODULES[stepKey]
      return module.createCheckers(context, sourceCode, options)
    })

    const mergedCheckers = mergeCheckers(checkersList)

    // スキップされたバージョンがある場合は警告を追加
    // 例: v90→v93 で v92 の移行ルールがない場合、v92 について警告
    if (skipped.length > 0) {
      addSkippedVersionWarnings(mergedCheckers, context, skipped)
    }

    return mergedCheckers
  },
}

/**
 * このバージョンのsmarthr-uiが移行ルールを持っていない範囲を指定された場合の、報告内容を返す
 *
 * @param {string} from - 移行元バージョン
 * @param {string} to - 移行先バージョン
 * @returns {{ messageId: string, data: object } | null} 範囲内の場合はnull
 */
function getOutOfRangeReport(from, to) {
  const fromNum = parseInt(from)
  const toNum = parseInt(to)

  // HINT: fromとtoの大小が不正な場合は、従来通りunsupportedVersionとして報告する
  if (fromNum >= toNum) {
    return null
  }

  // 移行先が、インストールされているsmarthr-uiより新しい（smarthr-uiを更新する前に実行している）
  if (toNum > NEWEST_TO_VERSION) {
    return { messageId: 'notInstalledVersion', data: { to, installed: INSTALLED_MAJOR_VERSION } }
  }

  // 移行元が、移行ルールを持っている範囲より古い
  if (fromNum < OLDEST_FROM_VERSION) {
    return { messageId: 'removedVersion', data: { from, oldest: OLDEST_FROM_VERSION } }
  }

  return null
}

/**
 * バージョン間の移行パスを生成する
 *
 * @param {string} from - 移行元バージョン（例: "90"）
 * @param {string} to - 移行先バージョン（例: "91"）
 * @returns {{ path: string[], skipped: number[], conflict?: boolean, conflictData?: object } | null} 移行パス情報、または無効な場合はnull
 *
 * @example
 * getMigrationPath('90', '91')
 * // => { path: ['v90-v91'], skipped: [] }
 *
 * @example
 * getMigrationPath('90', '93')
 * // 92のモジュールがない場合
 * // => { path: ['v90-v91'], skipped: [92, 93] }
 *
 * @example
 * getMigrationPath('90', '92')
 * // v90-v91とv91-v92の組み合わせは衝突
 * // => { path: ['v90-v91', 'v91-v92'], skipped: [], conflict: true, conflictData: {...} }
 */
function getMigrationPath(from, to) {
  const fromNum = parseInt(from)
  const toNum = parseInt(to)

  if (fromNum >= toNum || isNaN(fromNum) || isNaN(toNum)) {
    return null
  }

  const path = []
  const skipped = []

  // fromからtoまでの各ステップについて、移行モジュールが存在するかチェック
  // 内部的にはvプレフィックス付きのキーで管理（ファイル名と統一）
  for (let i = fromNum; i < toNum; i++) {
    const stepKey = `v${i}-v${i + 1}`
    if (VERSION_MODULES[stepKey]) {
      path.push(stepKey)
    } else {
      // モジュールが存在しない = 自動修正ルールが未実装
      // major versionなので必ず破壊的変更があるはずだが、ルールは未実装
      skipped.push(i + 1)
    }
  }

  // 適用可能なステップが1つもない場合は、完全にサポート外
  if (path.length === 0) {
    return null
  }

  // コンポーネント名衝突の検出
  // v90→v91とv91→v92の両方が含まれる場合、ActionDialogの名前が衝突する
  // (v90のActionDialog→ControlledActionDialog、v90のRemoteTriggerActionDialog→ActionDialog)
  if (path.includes('v90-v91') && path.includes('v91-v92')) {
    return {
      path,
      skipped,
      conflict: true,
      conflictData: {
        from,
        to,
        middle: '91',
      },
    }
  }

  // v96→v97は検出のみのルール（手動対応必須）のため、他のバージョンとの一気実行を禁止
  // v95→v96（自動修正）とv96→v97（検出のみ）を混在させると、エラーが消えず混乱する
  if (path.includes('v95-v96') && path.includes('v96-v97')) {
    return {
      path,
      skipped,
      conflict: true,
      conflictData: {
        from,
        to,
        middle: '96',
      },
    }
  }

  return { path, skipped }
}

/**
 * 複数のチェッカーオブジェクトを1つにマージする
 *
 * 同じセレクターに対する複数のハンドラーがある場合、両方を実行するようにラップする。
 *
 * @param {Array<Object>} checkersList - チェッカーオブジェクトの配列
 * @returns {Object} マージされたチェッカーオブジェクト
 */
function mergeCheckers(checkersList) {
  const merged = {}

  checkersList.forEach((checkers) => {
    Object.keys(checkers).forEach((selector) => {
      if (!merged[selector]) {
        // 初めて見るセレクターはそのまま追加
        merged[selector] = checkers[selector]
      } else {
        // 既に存在するセレクターの場合、両方のハンドラーを順次実行するようラップ
        // 例: v90→v91とv91→v92で同じImportDeclarationを処理する場合
        const existing = merged[selector]
        const additional = checkers[selector]
        merged[selector] = function (node) {
          existing.call(this, node)
          additional.call(this, node)
        }
      }
    })
  })

  return merged
}

/**
 * スキップされたバージョンについての警告を追加する
 *
 * Programノードのハンドラーをラップして、スキップされた各バージョンについて
 * 警告メッセージを表示する。
 *
 * @param {Object} checkers - チェッカーオブジェクト（この関数内で直接変更される）
 * @param {Object} context - ESLintのcontext
 * @param {number[]} skippedVersions - スキップされたバージョン番号の配列（例: [92, 93]）
 */
function addSkippedVersionWarnings(checkers, context, skippedVersions) {
  const existingProgramHandler = checkers.Program

  checkers.Program = function (node) {
    // 既存のProgramハンドラーがあれば先に実行
    if (existingProgramHandler) {
      existingProgramHandler.call(this, node)
    }

    // スキップされた各バージョンについて警告を表示
    skippedVersions.forEach((versionNumber) => {
      context.report({
        node,
        messageId: 'skippedVersion',
        data: { version: `v${versionNumber}` },
      })
    })
  }
}

module.exports.OLDEST_FROM_VERSION = OLDEST_FROM_VERSION
module.exports.NEWEST_TO_VERSION = NEWEST_TO_VERSION
