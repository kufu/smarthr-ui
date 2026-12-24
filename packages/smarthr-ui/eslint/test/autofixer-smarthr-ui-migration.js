const rule = require('../rules/autofixer-smarthr-ui-migration')
const RuleTester = require('eslint').RuleTester
const v95ToV96Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v95-to-v96/test')
const v96ToV97Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v96-to-v97/test')
const v97ToV98Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v97-to-v98/test')
const v98ToV99Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v98-to-v99/test')
const v99ToV100Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v99-to-v100/test')
const v100ToV101Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v100-to-v101/test')
const v101ToV102Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v101-to-v102/test')
const v102ToV103Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v102-to-v103/test')
const v103ToV104Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v103-to-v104/test')
const v104ToV105Tests = require('../rules/autofixer-smarthr-ui-migration/versions/v104-to-v105/test')

const INSTALLED_MAJOR_VERSION = parseInt(require('../../package.json').version)
// HINT: 移行ルールを持っているもっとも古い移行元のバージョン（versions/以下のもっとも古いディレクトリ）
const OLDEST_FROM_VERSION = 95

const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
})

ruleTester.run('autofixer-smarthr-ui-migration', rule, {
  valid: [
    ...v95ToV96Tests.valid,
    ...v96ToV97Tests.valid,
    ...v97ToV98Tests.valid,
    ...v98ToV99Tests.valid,
    ...v99ToV100Tests.valid,
    ...v100ToV101Tests.valid,
    ...v101ToV102Tests.valid,
    ...v102ToV103Tests.valid,
    ...v103ToV104Tests.valid,
    ...v104ToV105Tests.valid,
  ],

  invalid: [
    // ============================================================
    // オプションチェック
    // ============================================================
    {
      code: `import { ActionDialog } from 'smarthr-ui'`,
      errors: [{ messageId: 'missingOptions' }],
    },
    // fromとtoの大小が不正
    {
      code: `import { ActionDialog } from 'smarthr-ui'`,
      options: [{ from: '95', to: '95' }],
      errors: [{ messageId: 'unsupportedVersion' }],
    },
    // 移行先が、インストールされているsmarthr-uiより新しい（smarthr-uiを更新する前に実行している）
    {
      code: `import { ActionDialog } from 'smarthr-ui'`,
      options: [{ from: String(INSTALLED_MAJOR_VERSION), to: String(INSTALLED_MAJOR_VERSION + 1) }],
      errors: [
        {
          messageId: 'notInstalledVersion',
          data: { to: String(INSTALLED_MAJOR_VERSION + 1), installed: INSTALLED_MAJOR_VERSION },
        },
      ],
    },
    {
      code: `import { ActionDialog } from 'smarthr-ui'`,
      options: [{ from: '200', to: '201' }],
      errors: [{ messageId: 'notInstalledVersion' }],
    },
    // 移行元が、移行ルールを持っている範囲より古い
    {
      code: `import { ActionDialog } from 'smarthr-ui'`,
      options: [{ from: String(OLDEST_FROM_VERSION - 1), to: String(OLDEST_FROM_VERSION + 1) }],
      errors: [
        {
          messageId: 'removedVersion',
          data: { from: String(OLDEST_FROM_VERSION - 1), oldest: OLDEST_FROM_VERSION },
        },
      ],
    },

    // ============================================================
    // 複数バージョンスキップ
    // ============================================================
    {
      code: `import { Chip } from 'smarthr-ui'`,
      options: [{ from: '95', to: '98' }],
      // v95-v96とv96-v97の両方が含まれるため、競合エラーになる
      errors: [{ messageId: 'conflictingMigration', data: { from: '95', to: '98', middle: '96' } }],
    },

    // v103→v104, v104→v105はチェッカーを持たないが、併せて指定しても前のversionのルールは動作する
    {
      code: `<SingleCombobox items={items} onChange={onChangeInput} />`,
      output: `<SingleCombobox items={items} onChangeInput={onChangeInput} />`,
      options: [{ from: '102', to: '105' }],
      errors: [{ messageId: 'renameAttribute' }],
    },

    // ============================================================
    // v95→v97 競合テスト（v97が検出のみのルールのため禁止）
    // ============================================================
    {
      code: `import { Chip } from 'smarthr-ui'`,
      options: [{ from: '95', to: '97' }],
      errors: [{ messageId: 'conflictingMigration', data: { from: '95', to: '97', middle: '96' } }],
    },

    // ============================================================
    // version固有のテストケース
    // ============================================================
    ...v95ToV96Tests.invalid,
    ...v96ToV97Tests.invalid,
    ...v97ToV98Tests.invalid,
    ...v98ToV99Tests.invalid,
    ...v99ToV100Tests.invalid,
    ...v100ToV101Tests.invalid,
    ...v101ToV102Tests.invalid,
    ...v102ToV103Tests.invalid,
    ...v103ToV104Tests.invalid,
    ...v104ToV105Tests.invalid,
  ],
})
