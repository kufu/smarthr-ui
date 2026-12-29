const rule = require('../rules/best-practice-for-interactive-element')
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

const INTERACTIVE_COMPONENT_NAMES = `(${[
  'RemoteDialogTrigger(s)?',
  '(B|b)utton(s)?',
  '(Check|Combo)(B|b)ox(es|s)?',
  'CheckboxPanel(s)?',
  '(Date(timeLocal)?|Time|Month|Wareki)Picker(s)?',
  '(F|f)orm(Control|Dialog)?(s)?',
  '(I|i)nput(File)?(s)?',
  '(L|l)egend(s)$',
  '(S|s)elect(s)?',
  '(T|t)extarea(s)?',
  'Accordion(s)?',
  'Anchor',
  '(.+)Dialog(s)?',
  'DisclosureTrigger?',
  'DropZone(s)?',
  'Field(S|s)et(s)?',
  'FilterDropdown(s)?',
  'Link(s)?',
  'Pagination(s)?',
  'RadioButton(Panel)?(s)?',
  'SegmentedControl(s)?',
  'SideNav(s)?',
  'Switch(s)?',
  'TabItem(s)?',
  '^a',
  '^details',
  '^dialog',
  '^option',
  '^summary',
].join('|')})$`
const INTERACTIVE_ON_REGEX = /^on(Change|Input|Focus|Blur|(Double)?Click|Key(Down|Up|Press)|Mouse(Enter|Over|Down|Up|Leave)|Select|Submit)$/

const interactiveError = (name) => `${name}にrole属性は指定しないでください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-interactive-element`
const uninteractiveError = (name) => `${name}にデフォルトで用意されているonXxx形式の属性は設定しないでください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-interactive-element
 - 対応方法1: 対象の属性がコンポーネント内の特定のインタラクティブな要素に設定される場合、名称を具体的なものに変更してください
   - 属性名を"${INTERACTIVE_ON_REGEX}"に一致しないものに変更してください
   - 例: 対象コンポーネント内に '追加ボタン' が存在する場合、'onClick' という属性名を 'onClickAddButton' に変更する
 - 対応方法2: 子要素で発生したイベントを受け取ること(delegate)が目的でonXxx属性を設定している場合、イベントハンドラがdelegateを目的としている事がわかるように修正してください
   - 修正例1: "onClick={onClick}" を設定している場合、 "onClick={onDelegateClick}" のようにDelegate, もしくはdelegateを含む名称に変更する
   - 修正例2: "onClick={(e) => { ... }}" を設定している場合、 "onClick={(delegateEvent) => { ... }}" のように引数をdelegate, もしくはDelegateを含む名称に変更する
 - 対応方法3: 対象の属性が設定されているコンポーネントがインタラクティブなコンポーネントの場合、名称を調整してください
   - "${new RegExp(`(${INTERACTIVE_COMPONENT_NAMES})`)}" の正規表現にmatchするコンポーネントに変更、もしくは名称を調整してください
 - 対応方法4: インタラクティブな親要素、もしくは子要素が存在する場合、onXxx属性を移動して設定することを検討してください`

ruleTester.run('best-practice-for-interactive-element', rule, {
  valid: [
    { code: `<button>...</button>` },
    { code: `<InteractiveComponent>...</InteractiveComponent>`, options: [{ additionalInteractiveComponentRegex: ['^InteractiveComponent%'] }] },
    { code: `<CrewDetail onChangeName={onChange} />` },
    { code: `<Stack as="form" onSubmit={onSubmit} />` },
    { code: `<Stack any={<Button onClick={onClick} />} />` },
    { code: `<Stack onSubmit={onDelegateSubmit} />` },
    { code: `<Stack onSubmit={hoge.fuga.delegateAny.piyo} />` },
    { code: `<Stack onSubmit={(a, delegateEvent, b) => {}} />` },
    { code: `<HogeCheckbox role="switch" />` },
    { code: `<HogeInput role="switch" />` },
    { code: `<input role="combobox" />` },
    { code: `<FugaButton role="option" />` },
    { code: `<FugaButton role="menuitem" />` },
    { code: `<FugaButton role="radio" />` },
    { code: `<ActionDialog onClick={onClick} />` },
    { code: `<HogeDialogs onClick={onClick} />` },
  ],
  invalid: [
    { code: `<ActionDialog role="alertdialog" />`, errors: [ { message: interactiveError('ActionDialog') } ] },
    { code: `<Dialog onClick={onClick} />`, errors: [ { message: uninteractiveError('Dialog') } ] },
    // イベント属性に値がない、もしくは文字列の場合も、例外にならない
    { code: `<Stack onClick />`, errors: [ { message: uninteractiveError('Stack') } ] },
    { code: `<Stack onClick="handler" />`, errors: [ { message: uninteractiveError('Stack') } ] },
    { code: `<button role="presentation">...</button>`, errors: [{ message: interactiveError('button') }] },
    { code: `<Hoge as="form" role="menu" />`, errors: [{ message: `<Hoge as="form">にrole属性は指定しないでください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-interactive-element` }] },
    { code: `<FormControl role="menu" />`, errors: [{ message: interactiveError('FormControl') }] },
    { code: `<InteractiveComponent role="group">...</InteractiveComponent>`, options: [{ additionalInteractiveComponentRegex: ['^Interactive'] }], errors: [{ message: interactiveError('InteractiveComponent') }] },
    { code: `<CrewDetail onChange={onChange} />`, errors: [{ message: uninteractiveError('CrewDetail') }] },
    { code: `<Stack onSubmit={onSubmit} />`, errors: [{ message: uninteractiveError('Stack') }] },
    { code: `<HogeCheckbox role="any" />`, errors: [{ message: interactiveError('HogeCheckbox') }] },
    { code: `<HogeInput role="any" />`, errors: [{ message: interactiveError('HogeInput') }] },
    { code: `<input role="any" />`, errors: [{ message: interactiveError('input') }] },
    { code: `<FugaButton role="any" />`, errors: [{ message: interactiveError('FugaButton') }] },
  ]
})

