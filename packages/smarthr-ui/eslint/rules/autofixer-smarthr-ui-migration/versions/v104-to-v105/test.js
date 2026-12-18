/**
 * smarthr-ui v104 → v105 移行ルール テストケース
 */

const v104ToV105Options = [{ from: '104', to: '105' }]

// ============================================================
// validテストケース（エラーにならないコード）
// ============================================================

const valid = [
  // 単独指定で何も報告されない
  {
    code: `import { Button } from 'smarthr-ui'`,
    options: v104ToV105Options,
  },
  // 空のモジュールが連続する指定でもunsupportedVersionにならない
  {
    code: `import { Button } from 'smarthr-ui'`,
    options: [{ from: '103', to: '105' }],
  },
  // 前のversionと併せて指定してもskippedVersionが報告されない
  {
    code: `<SingleCombobox items={items} onChangeInput={onChangeInput} />`,
    options: [{ from: '102', to: '105' }],
  },
]

// ============================================================
// invalidテストケース（エラーになるコード）
// ============================================================

// コードの書き換えが必要な変更が無いため、検出されるケースはありません
const invalid = []

module.exports = { valid, invalid }
