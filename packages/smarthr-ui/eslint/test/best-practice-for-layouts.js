const rule = require('../rules/best-practice-for-layouts')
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

const DETAIL_LINK_MESSAGE = `
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-layouts`
const errorMessage = (type, name) => `${name}には子要素が一つしか無いため、${type}でマークアップする意味がありません。${DETAIL_LINK_MESSAGE}
 - styleを確認し、div・spanなど、別要素でマークアップし直すか、${name}を削除してください
 - as, forwardedAsなどでSectioningContent系要素に変更している場合、対応するsmarthr-ui/Section, Aside, Nav, Article のいずれかに差し替えてください`
const clusterInlineMessage = (name, first, second) => `${name}の子要素が異なるコンポーネント(${first}, ${second})で構成されています。${DETAIL_LINK_MESSAGE}
 - テキストなど内容により長さが変わる要素を含む場合、テキスト量や画面幅によって折り返しが発生することがあります
 - 先頭・末尾どちらかの要素を優先して幅を広げたい場合(操作要素の位置を${name}の端に固定したい場合など)は、可変長側の要素に grow="start"(先頭要素の場合)、もしくは grow="end"(末尾要素の場合)を設定してください
 - どちらの要素も優先して幅を広げる必要がない場合(ボタン+リンクのようにどちらも固定サイズの場合や、操作要素がテキストの末尾にそのまま続く形で問題ない場合)は、inline={true} を設定してください`
const pageHeadingIconMessage = (name) => `${name}にはicon属性がありません。これは意図的な設計です(${name}はhtml内に1つのみのため、Iconによる他の見出しとの差別化が不要なため)。${DETAIL_LINK_MESSAGE}
 - ${name}の子要素にIconが必要な場合、本来${name}を使うべきではない内容(例: ResponseMessageなど別コンポーネントで表現するべき内容)をマークアップしている可能性が高いです
 - 利用箇所のマークアップ、およびUIデザインそのものを見直してください`

ruleTester.run('best-practice-for-layouts', rule, {
  valid: [
    { code: `<Center />` },
    { code: `<Cluster />` },
    { code: `<Stack />` },
    { code: `<HogeCenter />` },
    { code: `<HogeCluster />` },
    { code: `<HogeStack />` },
    { code: `<Center><Hoge /></Center>` },
    { code: `<Center><Hoge /><Hoge /></Center>` },
    { code: `<Stack><Hoge /><Hoge /></Stack>` },
    { code: `<Stack>{a}<Hoge /></Stack>` },
    { code: `<AnyStack>{a.map(action)}</AnyStack>` },
    { code: `<AnyStack>{a && <><Hoge /><Hoge /></>}</AnyStack>` },
    { code: `<AnyStack>{a && a.map(action)}</AnyStack>` },
    { code: `<AnyStack>{a || <><Hoge /><Hoge /></>}</AnyStack>` },
    { code: `<AnyStack>{a || a.map(action)}</AnyStack>` },
    { code: `<AnyStack>{a ? a.b.map(action) : <Hoge />}</AnyStack>` },
    { code: `<AnyStack>{Array.from(a, action)}</AnyStack>` },
    { code: `<AnyStack>{Array.from({ length: 3 }, (_, i) => <Hoge key={i} />)}</AnyStack>` },
    { code: `<AnyCluster>{a && Array.from(a, action)}</AnyCluster>` },
    { code: `<AnyCluster><Tuck>{a.map(action)}</Tuck></AnyCluster>` },
    { code: `<AnyStack><Tuck>{a.map(action)}</Tuck></AnyStack>` },
    { code: `<Tuck>{a.map(action)}</Tuck>` },
    { code: `<Tuck><Hoge /><Hoge /></Tuck>` },
    { code: `<Stack align="flex-end">{a}</Stack>` },
    { code: `<HogeStack align="end">{a}</HogeStack>` },
    { code: `<Heading><Stack as="span"><Hoge /><Fuga /></Stack></Heading>` },
    { code: `<AnyHeading icon={<AnyIcon />}>hoge</AnyHeading>` },
    { code: `<FormControl label={<AnyStack as="span"><span>a</span><span>b</span></AnyStack>} />` },
    { code: `<AnyFormControl label={{ text: 'hoge', icon: <AnyIcon /> }} />` },
    { code: `<AnyFieldset legend={{ text: <AnyStack as="span"><span>a</span><span>b</span></AnyStack> }} />` },
    { code: `<Fieldset legend={{ text: 'hoge', icon: <AnyIcon /> }} />` },
    { code: `<AnyRadioButton><Cluster as="span" grow="start"><A /><B /></Cluster></AnyRadioButton>` },
    { code: `<Cluster grow="start"><Text /><Button /></Cluster>` },
    { code: `<Cluster grow="end"><Text /><Button /></Cluster>` },
    { code: `<Cluster><Button /><Button /></Cluster>` },
    { code: `<Cluster>{cond ? <A /> : <B />}<C /></Cluster>` },
    // inline属性が設定済みの場合は対象外
    { code: `<Cluster inline><Text /><Button /></Cluster>` },
    { code: `<Cluster inline={true}><Text /><Button /></Cluster>` },
    { code: `<Cluster inline={someCondition}><Text /><Button /></Cluster>` },
    { code: `<RadioButtonPanel><AnyStack forwardedAs="span"><A /><B /></AnyStack></RadioButtonPanel>` },
  ],
  invalid: [
    { code: `<Stack><Hoge /></Stack>`, errors: [ { message: errorMessage('Stack', 'Stack') } ] },
    { code: `<AnyStack>{a.hoge(action)}</AnyStack>`, errors: [ { message: errorMessage('Stack', 'AnyStack') } ] },
    { code: `<AnyStack>{hoge.from(a, action)}</AnyStack>`, errors: [ { message: errorMessage('Stack', 'AnyStack') } ] },
    // 第2引数(map関数)の無い Array.from は、map・flatMap 以外の呼び出しと同じく検知する
    { code: `<AnyStack>{Array.from(a)}</AnyStack>`, errors: [ { message: errorMessage('Stack', 'AnyStack') } ] },
    { code: `<AnyStack>{a && <><Hoge /></>}</AnyStack>`, errors: [ { message: errorMessage('Stack', 'AnyStack') } ] },
    { code: `<AnyStack>{a && a.hoge(action)}</AnyStack>`, errors: [ { message: errorMessage('Stack', 'AnyStack') } ] },
    { code: `<AnyStack>{a || <><Hoge /></>}</AnyStack>`, errors: [ { message: errorMessage('Stack', 'AnyStack') } ] },
    { code: `<AnyStack>{a || a.hoge(action)}</AnyStack>`, errors: [ { message: errorMessage('Stack', 'AnyStack') } ] },
    { code: `<AnyStack>{a ? a.b.hoge(action) : <Hoge />}</AnyStack>`, errors: [ { message: errorMessage('Stack', 'AnyStack') } ] },
    { code: `<Tuck><Hoge /></Tuck>`, errors: [ { message: errorMessage('Tuck', 'Tuck') } ] },
    { code: `<AnyCluster><Tuck><Hoge /></Tuck></AnyCluster>`, errors: [ { message: errorMessage('Tuck', 'Tuck') } ] },
    { code: `<HogeStack gap={0}>{a}{b}</HogeStack>`, errors: [ { message: `HogeStack に "gap={0}" が指定されており、smarthr-ui/Stack の利用方法として誤っている可能性があります。以下の修正方法を検討してください。${DETAIL_LINK_MESSAGE}
 - 方法1: 子要素を一つにまとめられないか検討してください
   - 例: "<Stack gap={0}><p>hoge</p><p>fuga</p></Stack>" を "<p>hoge<br />fuga</p>" にするなど
 - 方法2: 子要素のstyleを確認しgap属性を0以外にできないか検討してください
   - 子要素が個別に持っているmarginなどのstyleをHogeStackのgap属性で共通化できないか確認してください
 - 方法3: 別要素でマークアップし直すか、HogeStackを削除してください
   - 親要素に smarthr-ui/Cluster, smarthr-ui/Stack などが存在している場合、div・spanなどで1要素にまとめる必要がある場合があります
   - as, forwardedAsなどでSectioningContent系要素に変更している場合、対応するsmarthr-ui/Section, Aside, Nav, Article のいずれかに差し替えてください` } ] },
    { code: `<AnyHeading><AnyStack><Hoge /><Fuga /></AnyStack></AnyHeading>`, errors: [ { message: `Headingの子孫にStackを置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<Heading><AnyIcon text="hoge" /></Heading>`, errors: [ { message: `HeadingにIconを設定する場合 <Heading icon={<XxxIcon />}></Heading> のようにicon属性を利用してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<AnyHeading><Text icon={{ prefix: <SomeIcon /> }}>hoge</Text></AnyHeading>`, errors: [ { message: `HeadingにIconを設定する場合 <Heading icon={<XxxIcon />}></Heading> のようにicon属性を利用してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<FormControl label={<AnyStack><Hoge /><Fuga /></AnyStack>} />`, errors: [ { message: `FormControlのlabel属性にStackを置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<AnyFormControl label={{ text: <AnyIcon text="hoge" /> }} />`, errors: [ { message: `FormControlのlabel属性にアイコンを設定する場合 <FormControl label={{ text: 'テキスト', icon: <XxxIcon /> }} /> のようにlabel.icon属性を利用してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<FormControl label={{ text: <Text icon={<SomeIcon />}>hoge</Text>}} />`, errors: [ { message: `FormControlのlabel属性にアイコンを設定する場合 <FormControl label={{ text: 'テキスト', icon: <XxxIcon /> }} /> のようにlabel.icon属性を利用してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<AnyFieldset legend={{ text: <AnyStack><Hoge /><Fuga /></AnyStack> }} />`, errors: [ { message: `Fieldsetのlegend属性にStackを置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<Fieldset legend={<AnyIcon text="hoge" />} />`, errors: [ { message: `Fieldsetのlegend属性にアイコンを設定する場合 <Fieldset legend={{ text: 'テキスト', icon: <XxxIcon /> }} /> のようにlegend.icon属性を利用してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<AnyFieldset legend={{ text: <Text icon={{ prefix: <SomeIcon /> }}>hoge</Text>}} />`, errors: [ { message: `Fieldsetのlegend属性にアイコンを設定する場合 <Fieldset legend={{ text: 'テキスト', icon: <XxxIcon /> }} /> のようにlegend.icon属性を利用してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<RadioButtonPanel><AnyStack><A /><B /></AnyStack></RadioButtonPanel>`, errors: [ { message: `RadioButton, RadioButtonPanelの子孫にStackを置く場合、as属性、もしくはforwardedAs属性に \`span\` を指定してください${DETAIL_LINK_MESSAGE}` } ] },
    { code: `<Cluster><Text /><Button /></Cluster>`, errors: [ { message: clusterInlineMessage('Cluster', 'Text', 'Button') } ] },
    { code: `<AnyCluster><Text /><Button /></AnyCluster>`, errors: [ { message: clusterInlineMessage('AnyCluster', 'Text', 'Button') } ] },
    { code: `<Cluster><p>hoge</p><Button /></Cluster>`, errors: [ { message: clusterInlineMessage('Cluster', 'p', 'Button') } ] },
    { code: `<Cluster><Icon /><span>hoge</span></Cluster>`, errors: [ { message: clusterInlineMessage('Cluster', 'Icon', 'span') } ] },
    { code: `<Cluster><AnyLabel /><span>hoge</span></Cluster>`, errors: [ { message: clusterInlineMessage('Cluster', 'AnyLabel', 'span') } ] },
    // inline={false}は明示的にfalseを指定しているだけでinline指定ありとはみなさないため、引き続き対象
    { code: `<Cluster inline={false}><Text /><Button /></Cluster>`, errors: [ { message: clusterInlineMessage('Cluster', 'Text', 'Button') } ] },
    { code: `<Cluster><Avatar /><FormControl /></Cluster>`, errors: [ { message: clusterInlineMessage('Cluster', 'Avatar', 'FormControl') } ] },
    { code: `<PageHeading><AnyIcon text="hoge" /></PageHeading>`, errors: [ { message: pageHeadingIconMessage('PageHeading') } ] },
    { code: `<AnyPageHeading><Text icon={{ prefix: <SomeIcon /> }}>hoge</Text></AnyPageHeading>`, errors: [ { message: pageHeadingIconMessage('AnyPageHeading') } ] },
  ]
})

