/**
 * smarthr-ui v103 → v104 移行ルール テストケース
 */

const v103ToV104Options = [{ from: '103', to: '104' }]

// ============================================================
// validテストケース（エラーにならないコード）
// ============================================================

const valid = [
  // 単独指定で何も報告されない
  {
    code: `import { Button } from 'smarthr-ui'`,
    options: v103ToV104Options,
  },
  // チャートを使用していても何も報告されない（propsの変更は無く、表示確認のみ必要なため）
  {
    code: `import { Chart } from '@smarthr/smarthr-ui-charts'`,
    options: v103ToV104Options,
  },
  // チャートのコード
  {
    code: `<Chart type="bar" title="タイトル" data={data} />`,
    options: v103ToV104Options,
  },
  // 前のversionと併せて指定してもskippedVersionが報告されない
  {
    code: `<SingleCombobox items={items} onChangeInput={onChangeInput} />`,
    options: [{ from: '102', to: '104' }],
  },
]

// ============================================================
// invalidテストケース（エラーになるコード）
// ============================================================

// コードの書き換えが必要な変更が無いため、検出されるケースはありません
const invalid = []

module.exports = { valid, invalid }
