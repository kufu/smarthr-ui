const rule = require('../rules/a11y-scroller-has-tabindex')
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

const { INTERACTIVE_COMPONENT_NAMES } = require('../rules/best-practice-for-interactive-element')

const TABINDEX_VALUE_ERROR = `tabIndex属性には0, -1以外の値を設定しないでください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - focus可能な要素の順序が意図しづらい状態になってしまうため0、もしくは-1に変更してください
 - 変数や関数の結果など、0, -1になることが確定していない値も設定できません。値を切り替える場合は条件式を利用してください (例: tabIndex={isActive ? 0 : -1})
 - tabIndexという名前の変数・プロパティは設定できます (例: tabIndex={tabIndex}, tabIndex={props.tabIndex})`
const TABINDEX_VARIABLE_ERROR = `tabIndexという名前の変数には0, -1以外の値を設定しないでください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - tabIndexという名前の変数はtabIndex属性に指定する値として扱うため、0, -1になることが確定している値のみ設定できます (例: const tabIndex = isActive ? 0 : -1)
 - tabIndex属性と関係のない値(タブの並び順など)の場合は、tabOrderなどの別の名前に変更してください`
const SCROLLER_HAS_TABINDEX_ERROR = `scroll可能な要素にはtabIndex={0}を設定してください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - tabIndex={0}を設定することでキーボード操作でアクセスしやすくなります
 - 推奨: smarthr-ui/Scrollerコンポーネントを利用すると、tabIndexが自動的に設定されます`
const NON_INTERACTIVE_TABINDEX_ERROR = (name) => `${name}にtabIndex属性は設定しないでください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - tabIndex属性はインタラクティブな要素、もしくはscroll可能な要素にのみ設定してください
 - 対応方法1: 対象の要素がインタラクティブなコンポーネントの場合、名称を調整してください
   - "${new RegExp(`(${INTERACTIVE_COMPONENT_NAMES})`)}" の正規表現にmatchするコンポーネントに変更、もしくは名称を調整してください
 - 対応方法2: 対象の要素がscroll可能な要素の場合、smarthr-ui/Scrollerコンポーネントの利用を検討してください
 - 対応方法3: 対象の要素がインタラクティブな要素でない場合、tabIndex属性を削除してください`
const TV_OVERFLOW_CLASS_ERROR = (className) => `tv内でscroll可能にするclass(${className})を指定しないでください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-scroller-has-tabindex
 - tv内で指定した場合、適用先の要素にtabIndex={0}が設定されているかをチェックできません
 - 推奨: smarthr-ui/Scrollerコンポーネントを利用してください。tabIndexが自動的に設定されます
   - 状態によってscroll可能かどうかが変わる場合も、常にScrollerを利用して問題ありません。内容がはみ出さない限りscrollは発生しません
 - Scrollerを利用できない場合、対象要素のclassName属性に直接指定したうえでtabIndex={0}を設定してください`

ruleTester.run('a11y-scroller-has-tabindex', rule, {
  valid: [
    // tabIndex属性なし
    { code: `<Any />` },
    // overflowクラス + tabIndex={0} (文字列リテラル)
    { code: `<Any className="overflow-auto" tabIndex={0} />` },
    { code: `<Any className="overflow-scroll" tabIndex="0" />` },
    { code: `<Any className="shr-overflow-x-auto" tabIndex={0} />` },
    { code: `<Any className="overflow-y-scroll" tabIndex="0" />` },
    // 複数のクラス名
    { code: `<Any className="foo overflow-auto bar" tabIndex={0} />` },
    // テンプレートリテラルで変数結合
    { code: `<Any className={\`\${hoge} overflow-auto\`} tabIndex={0} />` },
    { code: `<Any className={\`overflow-scroll \${fuga}\`} tabIndex="0" />` },
    { code: `<Any className={\`\${hoge} overflow-x-auto \${fuga}\`} tabIndex={0} />` },
    { code: `<Any className={\`foo \${bar} overflow-y-scroll \${baz} qux\`} tabIndex="0" />` },
    // overflowクラスがない場合
    { code: `<Any className="foo bar" />` },
    { code: `<Any className="overflow-hidden" />` },
    { code: `<Any className="overflow-visible" />` },
    { code: `<Any className={\`\${hoge} foo bar \${fuga}\`} />` },
    // インタラクティブな要素のtabIndex
    { code: `<button tabIndex={0}>...</button>` },
    { code: `<input tabIndex={-1} />` },
    { code: `<Anchor tabIndex={0} />` },
    { code: `<Button tabIndex={-1} />` },
    // 条件式は、結果になりうる値がすべて0, -1であれば許容する
    { code: `<button tabIndex={isActive ? 0 : -1} />` },
    { code: `<button tabIndex={isActive ? "0" : "-1"} />` },
    { code: `<button tabIndex={isActive ? 0 : isNext ? 0 : -1} />` },
    // 条件式の条件部分にある値は、tabIndexの値ではないためチェックしない
    { code: `<button tabIndex={activeIndex === 2 ? 0 : -1} />` },
    { code: `<button tabIndex={type === 'tab' ? 0 : -1} />` },
    { code: `<button tabIndex={items.length > 1 && isActive ? 0 : -1} />` },
    { code: `<button tabIndex={getIndex(2) > index ? 0 : -1} />` },
    // tabIndexという名前の変数・プロパティは許容する
    { code: `<button tabIndex={tabIndex} />` },
    { code: `<button tabIndex={props.tabIndex} />` },
    { code: `<button tabIndex={props?.tabIndex} />` },
    { code: `<button tabIndex={isActive ? 0 : tabIndex} />` },
    { code: `<button tabIndex={tabIndex ?? -1} />` },
    { code: `<button tabIndex={tabIndex || 0} />` },
    // tabIndexという名前の変数に、0, -1になることが確定している値を設定している
    { code: `const tabIndex = isActive ? 0 : -1` },
    { code: `const tabIndex = selected || (!value && index === 0) ? 0 : -1` },
    { code: `const tabIndex = props.tabIndex ?? -1` },
    { code: `let tabIndex; tabIndex = isActive ? 0 : undefined` },
    { code: `const Component = ({ tabIndex = -1 }) => <button tabIndex={tabIndex} />` },
    // 分割代入・useStateなどは、代入する値を特定できないためチェックしない
    { code: `const { tabIndex } = props` },
    { code: `const [tabIndex, setTabIndex] = useState(1)` },
    // 以下の経路で設定される値は、チェックしない
    { code: `items.map((item, tabIndex) => <button tabIndex={tabIndex} />)` },
    { code: `const attrs = { tabIndex: 5 }` },
    { code: `<button tabIndex={item.tabIndex} />` },
    { code: `element.tabIndex = 3` },
    // tabIndex以外の名前の変数はチェックしない
    { code: `const tabOrder = tabs.indexOf(current)` },
    { code: `const activeTabIndex = 2` },
    // undefinedは属性を設定しない場合と同じ結果になるため許容する
    { code: `<button tabIndex={undefined} />` },
    { code: `<button tabIndex={isActive ? 0 : undefined} />` },
    // overflowクラスを持つ要素のtabIndex
    // scroll可能な要素: tabIndexが0になりうる場合は問題ない
    { code: `<div className="overflow-auto" tabIndex={isScrollable ? 0 : undefined} />` },
    { code: `<div className="overflow-auto" tabIndex={isActive ? 0 : -1} />` },
    { code: `<div className="overflow-auto" tabIndex={tabIndex} />` },
    { code: `<div className="overflow-auto" tabIndex={props.tabIndex} />` },
    { code: `<div className="overflow-auto" tabIndex={tabIndex ?? 0} />` },
    { code: `<div className={isLoaded && 'overflow-x-scroll'} tabIndex={isLoaded ? 0 : undefined} />` },
    { code: `<div className="overflow-auto" tabIndex={0} />` },
    { code: `<div className="overflow-x-auto" tabIndex={0} />` },
    { code: `<div className="overflow-y-scroll" tabIndex={0} />` },
    { code: `<div className={\`\${hoge} overflow-auto\`} tabIndex={0} />` },
    // role="application"を持つ要素のtabIndex（キーボード操作可能にする意図的な設定）
    { code: `<div role="application" tabIndex={0} />` },
    { code: `<div role="application" tabIndex={-1} />` },
    { code: `<Any role="application" tabIndex={0} />` },
    // 複合ウィジェットの項目を表すroleを持つ要素のtabIndex（選択中の項目のみtabIndex={0}にする実装が必要なため許可）
    { code: `<li role="option" tabIndex={isActive ? 0 : -1} />` },
    { code: `<li role="option" tabIndex={-1} />` },
    { code: `<div role="tab" tabIndex={tabIndex} />` },
    { code: `<li role="menuitem" tabIndex={isActive ? 0 : -1} />` },
    { code: `<li role="menuitemcheckbox" tabIndex={0} />` },
    { code: `<li role="menuitemradio" tabIndex={0} />` },
    { code: `<li role="treeitem" tabIndex={isActive ? 0 : -1} />` },
    { code: `<td role="gridcell" tabIndex={isActive ? 0 : -1} />` },
    { code: `<tr role="row" tabIndex={tabIndex} />` },
    { code: `<th role="columnheader" tabIndex={tabIndex} />` },
    { code: `<th role="rowheader" tabIndex={tabIndex} />` },
    { code: `<ListItem role="option" tabIndex={props.tabIndex} />` },
    { code: `<li role="option" className={className} tabIndex={isActive ? 0 : -1} />` },
    // スプレッド属性のみの場合は、tabIndexが設定されているかを判定できないためチェックしない
    { code: `<div {...props} />` },
    // 条件式でoverflowクラスを指定 + tabIndex={0}
    { code: `<Any className={isLoaded ? 'overflow-y-auto' : 'foo'} tabIndex={0} />` },
    { code: `<Any className={isLoaded ? 'foo' : 'shr-overflow-auto'} tabIndex={0} />` },
    { code: `<Any className={isLoaded && 'overflow-x-scroll'} tabIndex={0} />` },
    { code: `<Any className={\`foo \${isLoaded ? 'overflow-auto' : ''}\`} tabIndex={0} />` },
    { code: `<Any className={'overflow-auto'} tabIndex={0} />` },
    // 条件式でoverflowクラス以外を指定
    { code: `<Any className={isLoaded ? 'foo' : 'bar'} />` },
    { code: `<Any className={isLoaded && 'overflow-hidden'} />` },
    { code: `<Any className={className} />` },
    // 属性値にネストした別要素は、それぞれ独立してチェックする
    { code: `<div className="overflow-auto" tabIndex={0} icon={<Icon className={cls} />} />` },
    { code: `<Any heading={<Heading className="overflow-auto" tabIndex={0} />} />` },
    // tv内にoverflowクラスがない場合
    { code: `const classNameGenerator = tv({ base: 'shr-min-h-0 shr-overflow-hidden', variants: { status: { loaded: 'shr-flex' } } })` },
    { code: `const classNameGenerator = tv({ slots: { wrapper: ['shr-overflow-clip', 'shr-p-1'] } })` },
    // tv内のkeyはclassNameではないため対象外
    { code: `const classNameGenerator = tv({ variants: { overflow: { 'overflow-auto': 'shr-flex' } } })` },
    // tv以外の関数は対象外
    { code: `const selector = any('.shr-overflow-auto')` },
    { code: `const className = 'shr-overflow-y-auto'` },
  ],
  invalid: [
    // tabIndex値のチェック: 無効な値
    { code: `<button tabIndex={-2} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex="1" />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex="2" />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={1} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={10} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    // 条件式・論理式の結果になりうる値はチェックする
    { code: `<button tabIndex={isActive ? 0 : 2} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    // 該当する値が複数ある場合も、1つの属性に対して報告するエラーは1つ（最初に見つけた値）
    { code: `<button tabIndex={isActive ? 1 : -2} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 30, endColumn: 31 }] },
    { code: `<button tabIndex={a ?? b ?? 0} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 19, endColumn: 20 }] },
    { code: `<button tabIndex={isActive ? 0 : isNext ? -1 : 3} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={activeIndex === 2 ? 3 : -1} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    // 変数や関数の結果などの、0, -1になることが確定していない値はエラー
    { code: `<button tabIndex={hoge} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 19, endColumn: 23 }] },
    { code: `<button tabIndex={actualTabIndex} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={props.hoge} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={props['tabIndex']} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={props.tabIndex.value} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={isActive ? 0 : hoge} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 34, endColumn: 38 }] },
    { code: `<button tabIndex={getTabIndex(2)} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={index + 1} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={index - 1} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={\`0\`} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={-(isActive ? 2 : 0)} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    // 論理式は、左辺の値がそのままtabIndexの値になりうるためエラー
    { code: `<button tabIndex={hoge ?? -1} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 19, endColumn: 23 }] },
    { code: `<button tabIndex={hoge || 0} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={tabIndex ?? hoge} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 31, endColumn: 35 }] },
    { code: `<button tabIndex={isActive && 0} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    // tabIndexという名前の変数には、0, -1になることが確定している値のみ設定できる
    { code: `const tabIndex = 1`, errors: [{ message: TABINDEX_VARIABLE_ERROR, column: 18, endColumn: 19 }] },
    { code: `const tabIndex = isActive ? 0 : 2`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `const tabIndex = tabs.indexOf(current)`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `const tabIndex = hoge ?? 0`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `let tabIndex = index + 1`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `const Component = ({ tabIndex = 1 }) => <button tabIndex={tabIndex} />`, errors: [{ message: TABINDEX_VARIABLE_ERROR, column: 33, endColumn: 34 }] },
    { code: `const { tabIndex = hoge } = props`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `let tabIndex; tabIndex = 2`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `let tabIndex = 0; tabIndex += 1`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `let tabIndex = 0; tabIndex++`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `for (let tabIndex = 0; tabIndex < 3; tabIndex++) {}`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `function move(tabIndex = 1) {}`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    // 単項演算子は -1 のみ許容する
    { code: `<button tabIndex={!0} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 19, endColumn: 21 }] },
    { code: `<button tabIndex={-"-1"} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={+1} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `const tabIndex = !0`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
    { code: `<button tabIndex={index || 1} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 19, endColumn: 24 }] },
    // overflowクラスあり + tabIndexなし (文字列リテラル)
    { code: `<Any className="overflow-auto" />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className="overflow-scroll" />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className="shr-overflow-x-auto" />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className="overflow-y-scroll" />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    // overflowクラスあり + tabIndex={-1} (文字列リテラル)
    { code: `<Any className="overflow-auto" tabIndex={-1} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className="shr-overflow-x-scroll" tabIndex="-1" />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className="overflow-y-auto" tabIndex={-1} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    // 複数のクラス名
    { code: `<Any className="foo overflow-auto bar" />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    // テンプレートリテラルで変数結合
    { code: `<Any className={\`\${hoge} overflow-auto\`} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    {
      code: `<Any className={\`overflow-scroll \${fuga}\`} tabIndex={-1} />`,
      errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }],
    },
    { code: `<Any className={\`\${hoge} overflow-x-auto \${fuga}\`} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    {
      code: `<Any className={\`foo \${bar} overflow-y-scroll \${baz} qux\`} tabIndex="-1" />`,
      errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }],
    },
    // インタラクティブでない要素のtabIndex
    { code: `<div tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<Stack tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('Stack') }] },
    { code: `<span tabIndex={-1} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('span') }] },
    // 許可していないroleを持つ要素は引き続きエラー
    { code: `<div role="button" tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div role="tabpanel" tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<ul role="listbox" tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('ul') }] },
    { code: `<div role="options" tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    // 入れ子になった要素のroleは、外側の要素の判定に使わない
    { code: `<div tabIndex={0} icon={<span role="option" />} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    // roleの値が静的に決まらない場合はエラー
    { code: `<li role={role} tabIndex={isActive ? 0 : -1} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('li') }] },
    // <Foo.Bar> などの形式の要素名
    { code: `<Foo.Bar tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('Foo.Bar') }] },
    { code: `<Foo.Bar tabIndex={tabIndex} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('Foo.Bar') }] },
    { code: `<Foo.Bar.Baz className={className} tabIndex={tabIndex} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('Foo.Bar.Baz') }] },
    { code: `<ui:div tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('ui:div') }] },
    // スプレッド属性と併用している場合
    { code: `<div tabIndex={tabIndex} {...props} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div {...props} tabIndex={isActive ? 0 : -1} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    // インタラクティブでない要素: 条件式・tabIndexという名前の変数でtabIndexが設定されうる場合もエラー
    { code: `<div tabIndex={isActive ? 0 : -1} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div tabIndex={isActive ? 0 : undefined} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div tabIndex={tabIndex} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<Stack tabIndex={props.tabIndex} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('Stack') }] },
    { code: `<div className={className} tabIndex={tabIndex ?? -1} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    // インタラクティブでない要素: tabIndex属性が設定されていること自体が問題のため、値に関わらずエラー
    { code: `<div tabIndex={undefined} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div tabIndex />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div tabIndex={hoge} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }, { message: TABINDEX_VALUE_ERROR }] },
    { code: `<Any tabIndex={1} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('Any') }, { message: TABINDEX_VALUE_ERROR }] },
    { code: `<div className={className} tabIndex={hoge} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }, { message: TABINDEX_VALUE_ERROR }] },
    // scroll可能な要素: tabIndexが0になりえない場合はエラー
    { code: `<div className="overflow-auto" tabIndex={isActive ? -1 : undefined} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<div className="overflow-auto" tabIndex={undefined} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<div className="overflow-auto" tabIndex />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<div className="overflow-auto" tabIndex={hoge} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }, { message: TABINDEX_VALUE_ERROR }] },
    // 条件式でoverflowクラスを指定 + tabIndexなし
    { code: `<Any className={isLoaded ? 'overflow-y-auto' : 'foo'} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className={isLoaded ? 'foo' : 'shr-overflow-auto'} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className={isLoaded && 'overflow-x-scroll'} tabIndex={-1} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className={a ? 'foo' : b ? 'overflow-scroll' : 'bar'} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className={\`foo \${isLoaded ? 'overflow-auto' : ''}\`} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    { code: `<Any className={'overflow-auto'} />`, errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }] },
    // 条件式でoverflowクラス以外を指定している要素のtabIndex
    { code: `<div className={isLoaded ? 'foo' : 'bar'} tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div className={className} tabIndex={0} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    // 属性値にネストした別要素のclassNameは、外側の要素のtabIndexのチェックに影響しない
    { code: `<div tabIndex={0} heading={<Heading className={classNames.heading} />} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div className="foo" tabIndex={0} icon={<Icon className={cls} />} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `<div tabIndex={0} heading={<Heading className={\`a \${b}\`} />} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    {
      code: `<div tabIndex={0} heading={<Heading className="overflow-auto" tabIndex={0} />} />`,
      errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }],
    },
    // 属性値にネストした別要素のtabIndexは、外側の要素のtabIndexのチェックに影響しない
    {
      code: `<Any className="overflow-auto" action={<Button tabIndex={0} />} />`,
      errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }],
    },
    {
      code: `<Any className={isLoaded ? 'overflow-auto' : ''} action={<Button tabIndex={0} />} />`,
      errors: [{ message: SCROLLER_HAS_TABINDEX_ERROR }],
    },
    {
      code: `<Any action={<div tabIndex={0} />} />`,
      errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }],
    },
    // tv内のoverflowクラス
    {
      code: `const classNameGenerator = tv({ base: 'shr-min-h-0 shr-overflow-y-auto shr-p-1.5' })`,
      errors: [{ message: TV_OVERFLOW_CLASS_ERROR('shr-overflow-y-auto') }],
    },
    {
      code: `const classNameGenerator = tv({
        base: 'shr-min-h-0 shr-flex-1 shr-p-1.5',
        variants: {
          status: {
            loading: 'shr-flex shr-items-center shr-justify-center',
            loaded: 'shr-overflow-y-auto',
          },
        },
      })`,
      errors: [{ message: TV_OVERFLOW_CLASS_ERROR('shr-overflow-y-auto') }],
    },
    {
      code: `const classNameGenerator = tv({ slots: { wrapper: ['shr-p-1', 'overflow-auto'], inner: 'overflow-x-scroll' } })`,
      errors: [{ message: TV_OVERFLOW_CLASS_ERROR('overflow-auto') }, { message: TV_OVERFLOW_CLASS_ERROR('overflow-x-scroll') }],
    },
    {
      code: `const classNameGenerator = tv({ compoundVariants: [{ direction: 'vertical', className: 'shr-overflow-y-scroll shr-overflow-x-hidden' }] })`,
      errors: [{ message: TV_OVERFLOW_CLASS_ERROR('shr-overflow-y-scroll') }],
    },
    {
      code: `const classNameGenerator = tv({ base: \`\${baseClassName} overflow-scroll\` })`,
      errors: [{ message: TV_OVERFLOW_CLASS_ERROR('overflow-scroll') }],
    },
  ],
})

// TypeScriptの構文
const tsRuleTester = new RuleTester({
  languageOptions: {
    parser: require('typescript-eslint').parser,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
})

tsRuleTester.run('a11y-scroller-has-tabindex (TypeScript)', rule, {
  valid: [
    // 型アサーションなどは値を変えないため、内側の式で判定する
    { code: `<button tabIndex={(isActive ? 0 : -1) as 0 | -1} />` },
    { code: `<button tabIndex={isActive ? 0 : (-1 as const)} />` },
    { code: `<button tabIndex={(isActive ? 0 : -1) satisfies number} />` },
    { code: `<button tabIndex={props.tabIndex!} />` },
    { code: `<div className="overflow-auto" tabIndex={(isScrollable ? 0 : undefined) as 0 | undefined} />` },
    { code: `const tabIndex = (isActive ? 0 : -1) as 0 | -1` },
    { code: `const tabIndex: 0 | -1 = isActive ? 0 : -1` },
    { code: `type Props = { tabIndex: number }` },
  ],
  invalid: [
    { code: `<button tabIndex={2 as const} />`, errors: [{ message: TABINDEX_VALUE_ERROR, column: 19, endColumn: 20 }] },
    { code: `<button tabIndex={(isActive ? 0 : 2) as number} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={hoge as number} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<button tabIndex={props.hoge!} />`, errors: [{ message: TABINDEX_VALUE_ERROR }] },
    { code: `<div tabIndex={(isActive ? 0 : -1) as 0 | -1} />`, errors: [{ message: NON_INTERACTIVE_TABINDEX_ERROR('div') }] },
    { code: `const tabIndex = (index + 1) as number`, errors: [{ message: TABINDEX_VARIABLE_ERROR }] },
  ],
})
