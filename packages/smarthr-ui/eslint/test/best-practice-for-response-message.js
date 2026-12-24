const rule = require('../rules/best-practice-for-response-message')
const RuleTester = require('eslint').RuleTester

const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
})

const ERROR_MESSAGE = `ResponseMessageは見出しやラベルでは使用できません。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-response-message
 - ResponseMessageはAPIの実行結果を表示する目的のコンポーネントです
 - 見出しやラベルにアイコンを表示したい場合は、Headingのicon属性、FormControlのlabel.icon属性、Fieldsetのlegend.icon属性、またはsmarthr-ui/Textを使用してください`

const IMPORT_NAMES = 'CustomResponseMessage, FormControl, Fieldset, Heading, PageHeading, ResponseMessage'
const IMPORT = `import { ${IMPORT_NAMES} } from 'smarthr-ui'`
const importWith = (added) => `import { ${IMPORT_NAMES}, ${added} } from 'smarthr-ui'`

ruleTester.run('best-practice-for-response-message', rule, {
  valid: [
    // ResponseMessageを通常の場所で使用
    { code: `<div><ResponseMessage status="success">保存しました</ResponseMessage></div>` },
    { code: `<section><ResponseMessage status="error">エラーが発生しました</ResponseMessage></section>` },

    // 拡張ResponseMessageを通常の場所で使用
    { code: `<div><CustomResponseMessage status="success">保存しました</CustomResponseMessage></div>` },

    // Heading系にテキストのみ
    { code: `<Heading>Xxxx</Heading>` },
    { code: `<h1>Hoge</h1>` },
    { code: `<PageHeading>Fuga</PageHeading>` },

    // Heading系にicon属性を使用（ResponseMessageではない）
    { code: `<Heading icon={<FaCircleCheckIcon />}>Xxxx</Heading>` },
    { code: `<PageHeading icon={<FaCircleInfoIcon />}>Hoge</PageHeading>` },

    // 生のheading要素にTextを使用（ResponseMessageではない）
    { code: `<h1><Text icon={<FaCircleInfoIcon />}>Hoge</Text></h1>` },
    { code: `<h2><Text icon={<WarningIcon />}>Fuga</Text></h2>` },

    // FormControlのlabelにテキストのみ
    { code: `<FormControl label="Foo" />` },
    { code: `<FormControl label={labelText} />` },

    // FormControlのlabel.icon属性を使用（ResponseMessageではない）
    { code: `<FormControl label={{ text: 'Foo', icon: <FaCircleCheckIcon /> }} />` },

    // Fieldsetのlegendにテキストのみ
    { code: `<Fieldset legend="Bar" />` },
    { code: `<Fieldset legend={legendText} />` },

    // Fieldsetのlegend.icon属性を使用（ResponseMessageではない）
    { code: `<Fieldset legend={{ text: 'Bar', icon: <WarningIcon /> }} />` },

    // 生のlabel要素にTextを使用（ResponseMessageではない）
    { code: `<label>Foo</label>` },
    { code: `<label><Text icon={<FaCircleInfoIcon />}>Foo</Text></label>` },

    // 生のlegend要素にTextを使用（ResponseMessageではない）
    { code: `<legend>Bar</legend>` },
    { code: `<legend><Text icon={<FaCircleExclamationIcon />}>Bar</Text></legend>` },
  ],
  invalid: [
    // ============================================================
    // Heading系のchildren内にResponseMessage
    // ============================================================
    ...[
      ['<Heading><ResponseMessage status="success">Xxxx</ResponseMessage></Heading>', '<Heading icon={{ prefix: <FaCircleCheckIcon /> }}>Xxxx</Heading>', 'FaCircleCheckIcon'],
      ['<PageHeading><ResponseMessage status="success">Hoge</ResponseMessage></PageHeading>', '<PageHeading icon={{ prefix: <FaCircleCheckIcon /> }}>Hoge</PageHeading>', 'FaCircleCheckIcon'],
      // statusを指定しない場合はinfo
      ['<Heading><ResponseMessage>Xxxx</ResponseMessage></Heading>', '<Heading icon={{ prefix: <FaCircleInfoIcon /> }}>Xxxx</Heading>', 'FaCircleInfoIcon'],
      ['<Heading><ResponseMessage status={"sync"}>Xxxx</ResponseMessage></Heading>', '<Heading icon={{ prefix: <FaRotateIcon /> }}>Xxxx</Heading>', 'FaRotateIcon'],
      // ResponseMessageで終わる名前のコンポーネント
      ['<Heading><CustomResponseMessage status="success">Xxxx</CustomResponseMessage></Heading>', '<Heading icon={{ prefix: <FaCircleCheckIcon /> }}>Xxxx</Heading>', 'FaCircleCheckIcon'],
      // ResponseMessageの前後のテキストは保持する
      ['<Heading>Xxxx<ResponseMessage status="info">Hoge</ResponseMessage></Heading>', '<Heading icon={{ prefix: <FaCircleInfoIcon /> }}>XxxxHoge</Heading>', 'FaCircleInfoIcon'],

      // h1〜h6、label、legend要素の場合はTextに置き換える
      ['<h1><ResponseMessage status="info">Hoge</ResponseMessage></h1>', '<h1><Text icon={{ prefix: <FaCircleInfoIcon /> }}>Hoge</Text></h1>', 'FaCircleInfoIcon, Text'],
      ['<h2><ResponseMessage status="error">Fuga</ResponseMessage></h2>', '<h2><Text icon={{ prefix: <FaCircleExclamationIcon /> }}>Fuga</Text></h2>', 'FaCircleExclamationIcon, Text'],
      ['<h3><ResponseMessage status="warning">Piyo</ResponseMessage></h3>', '<h3><Text icon={{ prefix: <WarningIcon /> }}>Piyo</Text></h3>', 'WarningIcon, Text'],
      ['<label><ResponseMessage status="success">Foo</ResponseMessage></label>', '<label><Text icon={{ prefix: <FaCircleCheckIcon /> }}>Foo</Text></label>', 'FaCircleCheckIcon, Text'],
      ['<label>Xxxx<ResponseMessage status="info">Foo</ResponseMessage></label>', '<label>Xxxx<Text icon={{ prefix: <FaCircleInfoIcon /> }}>Foo</Text></label>', 'FaCircleInfoIcon, Text'],
      ['<legend><ResponseMessage status="error">Bar</ResponseMessage>Hoge</legend>', '<legend><Text icon={{ prefix: <FaCircleExclamationIcon /> }}>Bar</Text>Hoge</legend>', 'FaCircleExclamationIcon, Text'],

      // FormControlのlabel属性、Fieldsetのlegend属性
      // テキストは文字列リテラルとして出力する
      ['<FormControl label={<ResponseMessage status="success">Foo</ResponseMessage>} />', '<FormControl label={{ text: "Foo", icon: { prefix: <FaCircleCheckIcon /> } }} />', 'FaCircleCheckIcon'],
      ['<FormControl label={<ResponseMessage status="success">Hello world</ResponseMessage>} />', '<FormControl label={{ text: "Hello world", icon: { prefix: <FaCircleCheckIcon /> } }} />', 'FaCircleCheckIcon'],
      ['<Fieldset legend={<ResponseMessage status="warning">Bar</ResponseMessage>} />', '<Fieldset legend={{ text: "Bar", icon: { prefix: <WarningIcon /> } }} />', 'WarningIcon'],
      // 式はそのまま出力する
      ['<FormControl label={<ResponseMessage>{label}</ResponseMessage>} />', '<FormControl label={{ text: label, icon: { prefix: <FaCircleInfoIcon /> } }} />', 'FaCircleInfoIcon'],
      // JSX要素はそのまま出力する
      ['<FormControl label={<ResponseMessage><span>Foo</span></ResponseMessage>} />', '<FormControl label={{ text: <span>Foo</span>, icon: { prefix: <FaCircleInfoIcon /> } }} />', 'FaCircleInfoIcon'],
      // 複数の子要素はFragmentで囲む
      ['<FormControl label={<ResponseMessage>Foo<span>Bar</span></ResponseMessage>} />', '<FormControl label={{ text: <>Foo<span>Bar</span></>, icon: { prefix: <FaCircleInfoIcon /> } }} />', 'FaCircleInfoIcon'],
    ].map(([code, output, added]) => ({
      code: `${IMPORT}\nconst a = ${code}`,
      output: `${importWith(added)}\nconst a = ${output}`,
      errors: [{ message: ERROR_MESSAGE }],
    })),

    // 既にimportされているコンポーネントは追加しない
    {
      code: `import { FaCircleCheckIcon, Heading, ResponseMessage } from 'smarthr-ui'\nconst a = <Heading><ResponseMessage status="success">Xxxx</ResponseMessage></Heading>`,
      output: `import { FaCircleCheckIcon, Heading, ResponseMessage } from 'smarthr-ui'\nconst a = <Heading icon={{ prefix: <FaCircleCheckIcon /> }}>Xxxx</Heading>`,
      errors: [{ message: ERROR_MESSAGE }],
    },
    // ResponseMessageと同じモジュールからimportされているコンポーネントは、そのまま利用する
    {
      code: `import { FaCircleCheckIcon, Heading, ResponseMessage } from '@/components/smarthr-ui'\nconst a = <Heading><ResponseMessage status="success">Xxxx</ResponseMessage></Heading>`,
      output: `import { FaCircleCheckIcon, Heading, ResponseMessage } from '@/components/smarthr-ui'\nconst a = <Heading icon={{ prefix: <FaCircleCheckIcon /> }}>Xxxx</Heading>`,
      errors: [{ message: ERROR_MESSAGE }],
    },
    // smarthr-uiをimportしていない場合、ResponseMessageをimportしているモジュールのimportに追加する
    {
      code: `import { ResponseMessage } from '../smarthr-ui'\nconst a = <h1><ResponseMessage>Account</ResponseMessage></h1>`,
      output: `import { ResponseMessage, FaCircleInfoIcon, Text } from '../smarthr-ui'\nconst a = <h1><Text icon={{ prefix: <FaCircleInfoIcon /> }}>Account</Text></h1>`,
      errors: [{ message: ERROR_MESSAGE }],
    },
    {
      code: `import { Heading, ResponseMessage } from '@/components/smarthr-ui'\nconst a = <Heading><ResponseMessage status="success">Xxxx</ResponseMessage></Heading>`,
      output: `import { Heading, ResponseMessage, FaCircleCheckIcon } from '@/components/smarthr-ui'\nconst a = <Heading icon={{ prefix: <FaCircleCheckIcon /> }}>Xxxx</Heading>`,
      errors: [{ message: ERROR_MESSAGE }],
    },

    // ============================================================
    // 自動修正しないケース
    // ============================================================
    ...[
      // 既にicon属性がある
      '<Heading icon={<FaUserIcon />}><ResponseMessage status="success">Xxxx</ResponseMessage></Heading>',
      '<FormControl label={{ text: <ResponseMessage status="info">Foo</ResponseMessage>, icon: <FaCircleInfoIcon /> }} />',
      // label/legend属性にResponseMessage以外の内容がある（兄弟要素や他のプロパティが失われるため）
      '<FormControl label={<><ResponseMessage status="info">Foo</ResponseMessage>Xxxx</>} />',
      '<Fieldset legend={<><ResponseMessage status="warning">Bar</ResponseMessage>Hoge</>} />',
      '<FormControl label={{ text: <ResponseMessage status="info">Foo</ResponseMessage>, styleType: "blockTitle" }} />',
      // ResponseMessageがHeadingの直接の子要素ではない
      '<Heading><span><ResponseMessage status="info">Hoge</ResponseMessage></span></Heading>',
      // statusが静的に決まらない
      '<Heading><ResponseMessage status={kind}>Xxxx</ResponseMessage></Heading>',
      '<Heading><ResponseMessage status="unknown">Xxxx</ResponseMessage></Heading>',
      // status以外の属性がある
      '<Heading><ResponseMessage status="info" className="foo">Xxxx</ResponseMessage></Heading>',
      '<Heading><ResponseMessage {...props}>Xxxx</ResponseMessage></Heading>',
      // 子要素がない
      '<FormControl label={<ResponseMessage status="info" />} />',
    ].map((code) => ({
      code: `${IMPORT}\nconst a = ${code}`,
      output: null,
      errors: [{ message: ERROR_MESSAGE }],
    })),

    // 追加するコンポーネントをimportできない場合
    ...[
      // importが無い
      'const a = <Heading><ResponseMessage status="success">Xxxx</ResponseMessage></Heading>',
      // ResponseMessageだけをexportしているモジュールからimportしている（追加するコンポーネントをexportしているとは限らない）
      `import { ResponseMessage } from './ResponseMessage'\nconst a = <h1><ResponseMessage>Account</ResponseMessage></h1>`,
      `import { Heading } from 'another-ui'\nimport { CustomResponseMessage } from '@/components/CustomResponseMessage'\nconst a = <Heading><CustomResponseMessage status="success">Xxxx</CustomResponseMessage></Heading>`,
      // パスの末尾がsmarthr-uiではないモジュールからimportしたコンポーネントは流用しない
      `import { ResponseMessage, Text, FaCircleInfoIcon } from './ResponseMessage'\nconst a = <h1><ResponseMessage>Account</ResponseMessage></h1>`,
      // 同名の別の束縛がある
      `import { Heading, ResponseMessage } from 'smarthr-ui'\nconst FaCircleCheckIcon = () => null\nconst a = <Heading><ResponseMessage status="success">Xxxx</ResponseMessage></Heading>`,
      `import { ResponseMessage } from 'smarthr-ui'\nimport { Text } from 'another-ui'\nconst a = <h1><ResponseMessage status="success">Xxxx</ResponseMessage></h1>`,
    ].map((code) => ({
      code,
      output: null,
      errors: [{ message: ERROR_MESSAGE }],
    })),

    // FormControlの子要素にあるResponseMessageは、無関係なlabel属性を対象にしない
    {
      code: `${IMPORT}\nconst a = <h2><FormControl label="名前"><ResponseMessage>結果</ResponseMessage></FormControl></h2>`,
      output: `${importWith('FaCircleInfoIcon, Text')}\nconst a = <h2><FormControl label="名前"><Text icon={{ prefix: <FaCircleInfoIcon /> }}>結果</Text></FormControl></h2>`,
      errors: [{ message: ERROR_MESSAGE }],
    },
  ]
})
