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

const renameError = (oldName, newName) => ({
  messageId: 'renamedComponent',
  data: { oldName, newName, to: 'v106', readmeUrl: README_URL },
})

const classNameError = (oldName = 'smarthr-ui-AccordionPanel', newName = 'smarthr-ui-Accordion') => ({
  messageId: 'renamedClassName',
  data: { oldName, newName, to: 'v106', readmeUrl: README_URL },
})

const emptyHrefError = (name = 'TextLink') => ({
  messageId: 'emptyHref',
  data: { name, to: 'v106', readmeUrl: README_URL },
})

const COMPONENT_RENAMES = [
  ['Base', 'Panel'],
  ['BaseColumn', 'Groupbox'],
  ['AccordionPanel', 'Accordion'],
  ['AccordionPanelItem', 'AccordionItem'],
  ['AccordionPanelTrigger', 'AccordionTrigger'],
  ['AccordionPanelContent', 'AccordionContent'],
]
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
  // hrefの空文字列: 空文字列以外・未指定は対象外
  { code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href="/path">a</TextLink>`, options },
  { code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink>a</TextLink>`, options },
  { code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={undefined}>a</TextLink>`, options },
  // hrefの空文字列: 空文字列になるかを静的に判定できない値は対象外
  { code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={url || ''}>a</TextLink>`, options },
  { code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={url}>a</TextLink>`, options },
  { code: 'import { TextLink } from "smarthr-ui"; const a = <TextLink href={`${url}`}>a</TextLink>', options },
  // hrefの空文字列: AnchorButtonは以前から空文字列をhref属性として出力しているため対象外
  { code: `import { AnchorButton } from 'smarthr-ui'; const a = <AnchorButton href="">a</AnchorButton>`, options },
  // hrefの空文字列: smarthr-ui以外からimportしているもの・同名の別の変数は対象外
  { code: `import { TextLink } from './TextLink'; const a = <TextLink href="">a</TextLink>`, options },
  {
    code: `import { TextLink } from 'smarthr-ui'; const f = (TextLink) => <TextLink href="">a</TextLink>`,
    options,
  },
  // hrefの空文字列: 名前空間でimportしている場合は対象外
  { code: `import * as UI from 'smarthr-ui'; const a = <UI.TextLink href="">a</UI.TextLink>`, options },
  // hrefの空文字列: href以外の属性は対象外
  { code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink className="">a</TextLink>`, options },
  // 移行後の書き方
  ...[...new Set(REPLACEMENTS.map(([, newName]) => newName))].map((newName) => ({
    code: `import { ${newName} } from 'smarthr-ui'; const a = <${newName} />`,
    options,
  })),
  // smarthr-ui以外からimportしているものは対象外
  { code: `import { FaPenIcon } from './icons'; const a = <FaPenIcon />`, options },
  { code: `export { FaPenIcon } from './icons'`, options },
  // リネーム後のコンポーネント・className
  {
    code: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from 'smarthr-ui'; const a = <Accordion><AccordionItem name="a"><AccordionTrigger>a</AccordionTrigger><AccordionContent>b</AccordionContent></AccordionItem></Accordion>`,
    options,
  },
  { code: `const a = '.smarthr-ui-Accordion-item'; const b = \`.smarthr-ui-Accordion > .smarthr-ui-Accordion-trigger\``, options },
  // smarthr-ui以外からimportしている同名のコンポーネントは対象外
  { code: `import { AccordionPanel } from './components'; const a = <AccordionPanel />`, options },
  // 別のclassNameは対象外
  { code: `const a = '.smarthr-ui-AccordionPanelFoo'`, options },
  { code: `const a = <div className="custom-smarthr-ui-AccordionPanel my_smarthr-ui-AccordionPanel-item" />`, options },
  { code: `const a = <div className="custom-smarthr-ui-Base my_smarthr-ui-Base" />`, options },
  { code: `const a = '.smarthr-ui-BaseColumn, .smarthr-ui-Panel, .smarthr-ui-Groupbox'`, options },
  // モジュール指定子（ファイルのパス）は、classNameの置き換えの対象外
  { code: `import './smarthr-ui-Base.css'`, options },
  { code: `import styles from './smarthr-ui-AccordionPanel.module.css'`, options },
  { code: `export * from './smarthr-ui-Base'`, options },
  { code: `export { a } from './smarthr-ui-Base'`, options },
  { code: `const a = import('./smarthr-ui-Base.css')`, options },
  { code: 'const a = import(`./smarthr-ui-Base.css`)', options },
  { code: `const a = require('./smarthr-ui-Base.css')`, options },
  { code: `import a = require('./smarthr-ui-Base')`, options, languageOptions: { parser: tsParser } },
  // smarthr-ui以外からimportしているBaseは対象外
  { code: `import { Base } from './components'; const a = <Base />`, options },
  // smarthrUiAliasを指定していない場合、aliasからのimportは対象外
  { code: `import { FaPenIcon } from '@/components/parts/smarthr-ui'`, options },
]

// ============================================================
// invalidテストケース（エラーになるコード）
// ============================================================

const invalid = [
  // hrefの空文字列: undefinedに置き換える
  ...['TextLink', 'HelpLink', 'UpwardLink'].map((name) => ({
    code: `import { ${name} } from 'smarthr-ui'; const a = <${name} href="">a</${name}>`,
    output: `import { ${name} } from 'smarthr-ui'; const a = <${name} href={undefined}>a</${name}>`,
    options,
    errors: [emptyHrefError(name)],
  })),
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={''}>a</TextLink>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={undefined}>a</TextLink>`,
    options,
    errors: [emptyHrefError()],
  },
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={""}>a</TextLink>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={undefined}>a</TextLink>`,
    options,
    errors: [emptyHrefError()],
  },
  {
    code: 'import { TextLink } from "smarthr-ui"; const a = <TextLink href={``}>a</TextLink>',
    output: 'import { TextLink } from "smarthr-ui"; const a = <TextLink href={undefined}>a</TextLink>',
    options,
    errors: [emptyHrefError()],
  },
  // hrefの空文字列: 他の属性・onClickは変更しない
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink size="S" href="" onClick={handleClick}>a</TextLink>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink size="S" href={undefined} onClick={handleClick}>a</TextLink>`,
    options,
    errors: [emptyHrefError()],
  },
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href="" />`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={undefined} />`,
    options,
    errors: [emptyHrefError()],
  },
  // hrefの空文字列: 複数行の属性
  {
    code: `import { TextLink } from 'smarthr-ui'
const a = (
  <TextLink
    size="S"
    href=""
  >
    a
  </TextLink>
)`,
    output: `import { TextLink } from 'smarthr-ui'
const a = (
  <TextLink
    size="S"
    href={undefined}
  >
    a
  </TextLink>
)`,
    options,
    errors: [emptyHrefError()],
  },
  // hrefの空文字列: 属性の間に空白が無い場合も、構文を壊さない
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={''}onClick={handleClick}>a</TextLink>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={undefined}onClick={handleClick}>a</TextLink>`,
    options,
    errors: [emptyHrefError()],
  },
  // hrefの空文字列: 手前のコメントは残す
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink /* 無効にする */ href="" size="S">a</TextLink>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink /* 無効にする */ href={undefined} size="S">a</TextLink>`,
    options,
    errors: [emptyHrefError()],
  },
  // hrefの空文字列: スプレッドが前後にあっても、hrefの位置は変えない（スプレッドとの優先順位を保つ）
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href="" {...props}>a</TextLink>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href={undefined} {...props}>a</TextLink>`,
    options,
    errors: [emptyHrefError()],
  },
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink {...props} href="">a</TextLink>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink {...props} href={undefined}>a</TextLink>`,
    options,
    errors: [emptyHrefError()],
  },
  // hrefの空文字列: hrefが重複している場合も、後ろの指定が優先される状態を保つ
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href="/a" href="">a</TextLink>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <TextLink href="/a" href={undefined}>a</TextLink>`,
    options,
    errors: [emptyHrefError()],
  },
  // hrefの空文字列: 別名でimportしている場合
  {
    code: `import { TextLink as Link } from 'smarthr-ui'; const a = <Link href="">a</Link>`,
    output: `import { TextLink as Link } from 'smarthr-ui'; const a = <Link href={undefined}>a</Link>`,
    options,
    errors: [emptyHrefError()],
  },
  // hrefの空文字列: 同じファイルの複数箇所
  {
    code: `import { TextLink } from 'smarthr-ui'; const a = <><TextLink href="">a</TextLink><TextLink href="/b">b</TextLink><TextLink href="">c</TextLink></>`,
    output: `import { TextLink } from 'smarthr-ui'; const a = <><TextLink href={undefined}>a</TextLink><TextLink href="/b">b</TextLink><TextLink href={undefined}>c</TextLink></>`,
    options,
    errors: [emptyHrefError(), emptyHrefError()],
  },
  // hrefの空文字列: smarthrUiAlias
  {
    code: `import { TextLink } from '@/components/parts/smarthr-ui'; const a = <TextLink href="">a</TextLink>`,
    output: `import { TextLink } from '@/components/parts/smarthr-ui'; const a = <TextLink href={undefined}>a</TextLink>`,
    options: aliasOptions,
    errors: [emptyHrefError()],
  },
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
  // AccordionPanel系コンポーネントのリネーム
  ...[...COMPONENT_RENAMES].map(([oldName, newName]) => ({
    code: `import { ${oldName} } from 'smarthr-ui'; const a = <${oldName} className="a">b</${oldName}>`,
    output: `import { ${newName} } from 'smarthr-ui'; const a = <${newName} className="a">b</${newName}>`,
    options,
    errors: [renameError(oldName, newName)],
  })),
  // 組み合わせて使用している場合
  // HINT: importから参照箇所までを1つのfixにしているため、範囲が重なるfixは1回の実行で1件ずつ適用される。
  // ESLintは修正が無くなるまで繰り返し実行するため、最終的にすべて置き換わる
  {
    code: `import { AccordionPanel, AccordionPanelItem } from 'smarthr-ui'; const a = <AccordionPanel><AccordionPanelItem name="a" /></AccordionPanel>`,
    output: `import { Accordion, AccordionPanelItem } from 'smarthr-ui'; const a = <Accordion><AccordionPanelItem name="a" /></Accordion>`,
    options,
    errors: [renameError('AccordionPanel', 'Accordion'), renameError('AccordionPanelItem', 'AccordionItem')],
  },
  {
    code: `import { Accordion, AccordionPanelItem } from 'smarthr-ui'; const a = <Accordion><AccordionPanelItem name="a" /></Accordion>`,
    output: `import { Accordion, AccordionItem } from 'smarthr-ui'; const a = <Accordion><AccordionItem name="a" /></Accordion>`,
    options,
    errors: [renameError('AccordionPanelItem', 'AccordionItem')],
  },
  // 型としての参照
  {
    code: `import { AccordionPanel } from 'smarthr-ui'; type Props = React.ComponentProps<typeof AccordionPanel>`,
    output: `import { Accordion } from 'smarthr-ui'; type Props = React.ComponentProps<typeof Accordion>`,
    options,
    languageOptions: { parser: tsParser },
    errors: [renameError('AccordionPanel', 'Accordion')],
  },
  // リネーム後と同名の別のコンポーネントがある場合は、検出のみ
  {
    code: `import { AccordionPanel } from 'smarthr-ui'; import { Accordion } from './components'; const a = [<AccordionPanel />, <Accordion />]`,
    output: null,
    options,
    errors: [renameError('AccordionPanel', 'Accordion')],
  },
  // re-exportは検出のみ
  {
    code: `export { AccordionPanel } from 'smarthr-ui'`,
    output: null,
    options,
    errors: [renameError('AccordionPanel', 'Accordion')],
  },
  // escape hatch用className
  {
    code: `const a = '.smarthr-ui-AccordionPanel-item'`,
    output: `const a = '.smarthr-ui-Accordion-item'`,
    options,
    errors: [classNameError()],
  },
  {
    code: `const a = styled.div\`.smarthr-ui-AccordionPanel > .smarthr-ui-AccordionPanel-trigger { color: \${color}; } .smarthr-ui-AccordionPanel-content { margin: 0; }\``,
    output: `const a = styled.div\`.smarthr-ui-Accordion > .smarthr-ui-Accordion-trigger { color: \${color}; } .smarthr-ui-Accordion-content { margin: 0; }\``,
    options,
    errors: [classNameError(), classNameError()],
  },
  {
    code: `const a = <div className="[&_.smarthr-ui-AccordionPanel-trigger]:shr-p-1" />`,
    output: `const a = <div className="[&_.smarthr-ui-Accordion-trigger]:shr-p-1" />`,
    options,
    errors: [classNameError()],
  },
  // Baseの置き換え先のPanelが、既にimportされている
  {
    code: `import { Base, Panel } from 'smarthr-ui'; const a = <Panel><Base /></Panel>`,
    output: `import { Panel } from 'smarthr-ui'; const a = <Panel><Panel /></Panel>`,
    options,
    errors: [renameError('Base', 'Panel')],
  },
  // 削除されたclassName
  {
    code: `import './smarthr-ui-Base.css'; const a = require.resolve('.smarthr-ui-Base')`,
    output: `import './smarthr-ui-Base.css'; const a = require.resolve('.smarthr-ui-Panel')`,
    options,
    errors: [classNameError('smarthr-ui-Base', 'smarthr-ui-Panel')],
  },
  {
    code: `const a = '.smarthr-ui-Base > .smarthr-ui-AccordionPanel'`,
    output: `const a = '.smarthr-ui-Panel > .smarthr-ui-Accordion'`,
    options,
    errors: [classNameError(), classNameError('smarthr-ui-Base', 'smarthr-ui-Panel')],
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
  // aliasファイルが公開しているコンポーネントのリネーム
  {
    code: `import { AccordionPanel } from 'smarthr-ui'; export { AccordionPanel }`,
    output: `import { Accordion } from 'smarthr-ui'; export { Accordion }`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [renameError('AccordionPanel', 'Accordion')],
  },
  {
    code: `export { AccordionPanel, AccordionPanelItem } from 'smarthr-ui'`,
    output: `export { Accordion, AccordionItem } from 'smarthr-ui'`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [renameError('AccordionPanel', 'Accordion'), renameError('AccordionPanelItem', 'AccordionItem')],
  },
  // aliasファイルが、BaseとPanelの両方を公開している場合は、Baseのexportを取り除く
  {
    code: `export { Base, Panel } from 'smarthr-ui'`,
    output: `export { Panel } from 'smarthr-ui'`,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [renameError('Base', 'Panel')],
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
  // aliasファイルが、リネーム後と同じ名前の独自のコンポーネントを公開している場合は、検出のみ
  {
    code: `export { AccordionPanel } from 'smarthr-ui'; export { Accordion } from './custom'`,
    output: null,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [renameError('AccordionPanel', 'Accordion')],
  },
  // aliasファイルが、Panelという名前の独自のコンポーネントを公開している場合は、検出のみ
  {
    code: `export { Base } from 'smarthr-ui'; export { Panel } from './custom'`,
    output: null,
    options: aliasOptions,
    filename: aliasFilename,
    errors: [renameError('Base', 'Panel')],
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
