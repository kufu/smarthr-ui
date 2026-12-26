/**
 * smarthr-ui v105 → v106 移行ルール テストケース
 */

const { parser: tsParser } = require('typescript-eslint')

const options = [{ from: '105', to: '106' }]
const aliasOptions = [{ from: '105', to: '106', smarthrUiAlias: '@/components/parts/smarthr-ui' }]

const README_URL =
  'https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/eslint/rules/autofixer-smarthr-ui-migration/versions/v105-to-v106/README.md'

const replaceError = (oldName, newName) => ({
  messageId: 'replaceRemovedIcon',
  data: { oldName, newName, to: 'v106', readmeUrl: README_URL },
})

// smarthrUiAliasに一致するファイル（aliasファイル）
const aliasFilename = '/project/src/components/parts/smarthr-ui/index.ts'

const REPLACEMENTS = [
  ['FaChevronDownIcon', 'FaAngleDownIcon'],
  ['FaChevronLeftIcon', 'FaAngleLeftIcon'],
  ['FaChevronRightIcon', 'FaAngleRightIcon'],
  ['FaPenIcon', 'FaPencilIcon'],
  ['FaPenToSquareIcon', 'FaPencilIcon'],
  ['FaUserLargeIcon', 'FaUserIcon'],
]

// ============================================================
// validテストケース（エラーにならないコード）
// ============================================================

const valid = [
  // 移行後の書き方
  ...[...new Set(REPLACEMENTS.map(([, newName]) => newName))].map((newName) => ({
    code: `import { ${newName} } from 'smarthr-ui'; const a = <${newName} />`,
    options,
  })),
  // smarthr-ui以外からimportしているものは対象外
  { code: `import { FaPenIcon } from './icons'; const a = <FaPenIcon />`, options },
  { code: `export { FaPenIcon } from './icons'`, options },
  // smarthrUiAliasを指定していない場合、aliasからのimportは対象外
  { code: `import { FaPenIcon } from '@/components/parts/smarthr-ui'`, options },
]

// ============================================================
// invalidテストケース（エラーになるコード）
// ============================================================

const invalid = [
  // 代替のあるアイコン
  ...REPLACEMENTS.map(([oldName, newName]) => ({
    code: `import { Button, ${oldName} } from 'smarthr-ui'; const a = <Button prefix={<${oldName} alt="a" />} />`,
    output: `import { Button, ${newName} } from 'smarthr-ui'; const a = <Button prefix={<${newName} alt="a" />} />`,
    options,
    errors: [replaceError(oldName, newName)],
  })),
  // 閉じタグ・変数としての参照・プロパティの省略記法
  {
    code: `import { FaPenIcon } from 'smarthr-ui'; const a = <FaPenIcon></FaPenIcon>; const b = { Icon: FaPenIcon }; const c = { FaPenIcon }`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; const a = <FaPencilIcon></FaPencilIcon>; const b = { Icon: FaPencilIcon }; const c = { FaPenIcon: FaPencilIcon }`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // importしたものをexportしている場合、公開している名前は変えない
  {
    code: `import { FaPenIcon } from 'smarthr-ui'; export { FaPenIcon }`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; export { FaPencilIcon as FaPenIcon }`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 別名でimportしている
  {
    code: `import { FaPenIcon as EditIcon } from 'smarthr-ui'; const a = <EditIcon />`,
    output: `import { FaPencilIcon as EditIcon } from 'smarthr-ui'; const a = <EditIcon />`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 代替のアイコンが既にimportされている
  {
    code: `import { FaPenIcon, FaPencilIcon } from 'smarthr-ui'; const a = [<FaPenIcon />, <FaPencilIcon />]`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; const a = [<FaPencilIcon />, <FaPencilIcon />]`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  {
    code: `import {
  FaPencilIcon,
  FaPenIcon,
} from 'smarthr-ui'
const a = <FaPenIcon />`,
    output: `import {
  FaPencilIcon,
} from 'smarthr-ui'
const a = <FaPencilIcon />`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 代替が同じアイコンを両方importしている（2回に分けて修正される）
  {
    code: `import { FaPenIcon, FaPenToSquareIcon } from 'smarthr-ui'; const a = [<FaPenIcon />, <FaPenToSquareIcon />]`,
    output: `import { FaPencilIcon, FaPenToSquareIcon } from 'smarthr-ui'; const a = [<FaPencilIcon />, <FaPenToSquareIcon />]`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon'), replaceError('FaPenToSquareIcon', 'FaPencilIcon')],
  },
  {
    code: `import { FaPencilIcon, FaPenToSquareIcon } from 'smarthr-ui'; const a = [<FaPencilIcon />, <FaPenToSquareIcon />]`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; const a = [<FaPencilIcon />, <FaPencilIcon />]`,
    options,
    errors: [replaceError('FaPenToSquareIcon', 'FaPencilIcon')],
  },
  // 参照の有無に関わらず、同じ名前のimportを重複させない
  {
    code: `import { FaPenIcon, FaPenToSquareIcon } from 'smarthr-ui'`,
    output: `import { FaPencilIcon, FaPenToSquareIcon } from 'smarthr-ui'`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon'), replaceError('FaPenToSquareIcon', 'FaPencilIcon')],
  },
  {
    code: `import { FaPenIcon, FaPenToSquareIcon } from 'smarthr-ui'; const Icon = FaPenToSquareIcon`,
    output: `import { FaPencilIcon, FaPenToSquareIcon } from 'smarthr-ui'; const Icon = FaPenToSquareIcon`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon'), replaceError('FaPenToSquareIcon', 'FaPencilIcon')],
  },
  // 元と同じ名前を明示的に指定してimportしている場合、参照は変えない
  {
    code: `import { FaPenIcon as FaPenIcon } from 'smarthr-ui'; const Icon = FaPenIcon`,
    output: `import { FaPencilIcon as FaPenIcon } from 'smarthr-ui'; const Icon = FaPenIcon`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 型専用のexportのtype修飾子を維持する
  {
    code: `import type { FaPenIcon } from 'smarthr-ui'; export { type FaPenIcon }`,
    output: `import type { FaPencilIcon } from 'smarthr-ui'; export { type FaPencilIcon as FaPenIcon }`,
    options,
    languageOptions: { parser: tsParser },
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 同名の別の変数によって隠されている箇所は置き換えない
  {
    code: `import { FaPenIcon } from 'smarthr-ui'; const a = <FaPenIcon />; const f = (FaPenIcon) => <FaPenIcon />`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; const a = <FaPencilIcon />; const f = (FaPenIcon) => <FaPenIcon />`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 代替のアイコンと同名の別の変数がある場合は、検出のみ
  {
    code: `import { FaPenIcon } from 'smarthr-ui'; import { FaPencilIcon } from './icons'; const a = <FaPenIcon />`,
    output: null,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // re-exportは検出のみ
  {
    code: `export { FaPenIcon } from 'smarthr-ui'`,
    output: null,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 代替の無いアイコンは検出のみ
  {
    code: `import { FaFloppyDiskIcon } from 'smarthr-ui'; const a = <FaFloppyDiskIcon />`,
    output: null,
    options,
    errors: [{ messageId: 'removedIcon', data: { oldName: 'FaFloppyDiskIcon', to: 'v106', readmeUrl: README_URL } }],
  },
  // smarthrUiAlias: aliasファイルでは、利用側のimportも置き換えられるため、公開している名前も置き換える
  {
    code: `import { FaPenIcon } from 'smarthr-ui'; export { FaPenIcon }`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; export { FaPencilIcon }`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 別名で公開している場合は、公開している名前を変えない
  {
    code: `import { FaPenIcon } from 'smarthr-ui'; export { FaPenIcon as EditIcon }`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; export { FaPencilIcon as EditIcon }`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 別名でimportしたものを元の名前で公開している場合は、ローカルの名前を保ち、公開している名前を置き換える
  {
    code: `import { FaPenIcon as EditIcon } from 'smarthr-ui'; export { EditIcon as FaPenIcon }; const a = <EditIcon />`,
    output: `import { FaPencilIcon as EditIcon } from 'smarthr-ui'; export { EditIcon as FaPencilIcon }; const a = <EditIcon />`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  {
    code: `import { FaPenIcon as FaPenIcon } from 'smarthr-ui'; export { FaPenIcon }`,
    output: `import { FaPencilIcon as FaPenIcon } from 'smarthr-ui'; export { FaPenIcon as FaPencilIcon }`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  {
    code: `import { FaPenIcon as EditIcon, FaPencilIcon } from 'smarthr-ui'; export { EditIcon as FaPenIcon, FaPencilIcon }`,
    output: `import { FaPencilIcon as EditIcon, FaPencilIcon } from 'smarthr-ui'; export { FaPencilIcon }`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  {
    code: `import { FaPenIcon as EditIcon } from 'smarthr-ui'; export { EditIcon as FaPenIcon }; export { FaPencilIcon } from './custom'`,
    output: null,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // aliasファイル以外では、別名でimportしたものを元の名前で公開していても、公開している名前を変えない
  {
    code: `import { FaPenIcon as EditIcon } from 'smarthr-ui'; export { EditIcon as FaPenIcon }`,
    output: `import { FaPencilIcon as EditIcon } from 'smarthr-ui'; export { EditIcon as FaPenIcon }`,
    options,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 代替のアイコンを既に公開している場合は、exportを取り除く
  {
    code: `import { FaPenIcon, FaPencilIcon } from 'smarthr-ui'; export { FaPenIcon, FaPencilIcon }`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; export { FaPencilIcon }`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 代替が同じアイコンを両方公開している（2回に分けて修正される）
  {
    code: `import { FaPenIcon, FaPenToSquareIcon } from 'smarthr-ui'; export { FaPenIcon, FaPenToSquareIcon }`,
    output: `import { FaPencilIcon, FaPenToSquareIcon } from 'smarthr-ui'; export { FaPencilIcon, FaPenToSquareIcon }`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon'), replaceError('FaPenToSquareIcon', 'FaPencilIcon')],
  },
  {
    code: `import { FaPencilIcon, FaPenToSquareIcon } from 'smarthr-ui'; export { FaPencilIcon, FaPenToSquareIcon }`,
    output: `import { FaPencilIcon } from 'smarthr-ui'; export { FaPencilIcon }`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenToSquareIcon', 'FaPencilIcon')],
  },
  // aliasファイルのre-export
  {
    code: `export { Button, FaPenIcon, FaUserLargeIcon as UserIcon } from 'smarthr-ui'`,
    output: `export { Button, FaPencilIcon, FaUserIcon as UserIcon } from 'smarthr-ui'`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon'), replaceError('FaUserLargeIcon', 'FaUserIcon')],
  },
  {
    code: `export { FaPenIcon, FaPenToSquareIcon } from 'smarthr-ui'`,
    output: `export { FaPencilIcon, FaPenToSquareIcon } from 'smarthr-ui'`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon'), replaceError('FaPenToSquareIcon', 'FaPencilIcon')],
  },
  {
    code: `export { FaPencilIcon, FaPenToSquareIcon } from 'smarthr-ui'`,
    output: `export { FaPencilIcon } from 'smarthr-ui'`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenToSquareIcon', 'FaPencilIcon')],
  },
  // 代替のアイコンと同じ名前で、smarthr-ui以外のものを公開している場合は、検出のみ
  // HINT: exportを取り除くと、利用側が別のものを参照するようになる
  {
    code: `export { FaPenIcon } from 'smarthr-ui'; export { FaPencilIcon } from './custom'`,
    output: null,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  {
    code: `import { FaPenIcon } from 'smarthr-ui'; export { FaPenIcon }; export { FaPencilIcon } from './custom'`,
    output: null,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  {
    code: `export { FaPenIcon } from 'smarthr-ui'; export { FaUserIcon as FaPencilIcon } from 'smarthr-ui'`,
    output: null,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // 代替のアイコンを型としてだけ公開している場合は、検出のみ
  {
    code: `export { FaPenIcon } from 'smarthr-ui'; export type { FaPencilIcon } from 'smarthr-ui'`,
    output: null,
    options: aliasOptions,
    filename: aliasFilename,
    languageOptions: { parser: tsParser },
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // aliasファイル以外では、smarthrUiAliasを指定していても、公開している名前を変えない
  {
    code: `import { FaPenIcon } from '@/components/parts/smarthr-ui'; export { FaPenIcon }`,
    output: `import { FaPencilIcon } from '@/components/parts/smarthr-ui'; export { FaPencilIcon as FaPenIcon }`,
    options: aliasOptions,
    filename: '/project/src/features/foo/icons.ts',
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  {
    code: `export { FaPenIcon } from '@/components/parts/smarthr-ui'`,
    output: null,
    options: aliasOptions,
    filename: '/project/src/features/foo/icons.ts',
    errors: [replaceError('FaPenIcon', 'FaPencilIcon')],
  },
  // smarthrUiAlias
  {
    code: `import { FaUserLargeIcon } from '@/components/parts/smarthr-ui'; const a = <FaUserLargeIcon />`,
    output: `import { FaUserIcon } from '@/components/parts/smarthr-ui'; const a = <FaUserIcon />`,
    options: aliasOptions,
    errors: [replaceError('FaUserLargeIcon', 'FaUserIcon')],
  },
]

module.exports = { valid, invalid }
