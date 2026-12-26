# smarthr-ui/a11y-scroller-has-tabindex

scroll可能な要素にtabindex属性を設定することを推奨し、インタラクティブでない要素に不要なtabindex属性が設定されていないかをチェックするルールです。

## チェック内容

このルールは以下の4つのチェックを行います：

1. scroll可能な要素（overflow-auto、overflow-scrollなどのクラスを持つ要素）にtabIndex={0}が設定されているか
   - 条件式や `tabIndex` という名前の変数などで、tabindexが0になりうる場合（`tabIndex={isScrollable ? 0 : undefined}`、`tabIndex={tabIndex}`）は、設定されているものとして扱います
2. tabindex属性に0, -1以外の値（1以上の値や、変数などの0, -1になることが確定していない値）が設定されていないか
   - `tabIndex` という名前の変数・プロパティは設定できます。代わりに、`tabIndex` という名前の変数に設定する値をチェックします
   - 関数の引数（`items.map((item, tabIndex) => ...)`）、オブジェクトのプロパティ（`{ tabIndex: 5 }`）、分割代入（`const { tabIndex } = props`）などで設定される値はチェックしません
   - `tabIndex` という名前は、tabindex属性に指定する値にのみ利用してください。タブの並び順などのtabindex属性と関係のない値には、`tabOrder` などの別の名前を利用してください
3. インタラクティブでない要素に不要なtabindex属性が設定されていないか
   - tabindex属性が設定されていること自体をエラーにします。値がリテラル以外の場合（`tabIndex={isActive ? 0 : -1}`、`tabIndex={tabIndex}`）もエラーになります
4. tailwind-variantsの`tv`内でscroll可能にするクラス（overflow-auto、overflow-scrollなど）が指定されていないか

## なぜscroll可能な要素にtabindex属性を設定するべきなのか

ポインティングデバイス(マウスやタッチパッドなど)以外を利用しているユーザーの利便性が向上します。<br />
tabindex属性を設定することでキーボードのtabキーで移動する際、scroll可能な要素にfocusされるようになり、キーボード操作が容易になります。<br />

Chromeなど、一部のモダンブラウザではscroll可能な要素内にfocus可能な要素(入力要素など)がある場合、自動的にscroll可能な要素にもfocusする場合があります。<br />
しかしこの挙動はブラウザによって異なりますし、scroll可能な要素内にfocus可能な要素がない場合はfocusしない挙動をするブラウザが多いため、tabindex属性を設定することが推奨されます。

### tabindex属性に1以上の値をつけることの問題について

このルールではtabindex属性に-1, 0以外の値を設定する場合もエラーにします。<br />
tabindex属性に1以上の値を設定すると**tab移動可能な要素の中で優先的に移動してしまう**ためです。<br />
デフォルトでfocus可能な要素やtabindex="0"が設定されている要素を飛ばしてfocusされるようになるためページを理解するうえで重要な内容が把握されづらくなる可能性があります。<br />
HTMLはその構造上、基本的に記述順が早いほど重要な情報である可能性が高く、不必要にtabindex属性に1以上の値を設定すると問題になる場合があります。<br />
基本的に0(デフォルトでtab移動可能な要素と同じ設定)、-1(tab移動できなくする)以外の値は設定しないでください。

### インタラクティブでない要素にtabindex属性を設定することの問題について

tabindex属性は本来、インタラクティブな要素（ボタン、入力フィールドなど）やscroll可能な要素に設定するべきものです。<br />
通常のdivやspanなどの非インタラクティブな要素にtabindex属性を設定すると、キーボードナビゲーションの際に不要な要素にフォーカスが当たってしまい、ユーザー体験が低下する可能性があります。<br />
このルールは、インタラクティブでない要素（button、input、a要素などではない要素）に不要なtabindex属性が設定されていないかをチェックします。<br />
ただし、以下の要素は例外的に許可されます。

- overflow系のclassName（overflow-auto、overflow-scrollなど）を持つ要素（scroll可能な要素として許可）
- `role="application"` を持つ要素（キーボード操作可能にする意図的なtabIndexとして許可）
- 複合ウィジェットの項目を表すroleを持つ要素（選択中の項目のみ `tabIndex={0}`、それ以外を `tabIndex={-1}` にする実装が必要なため許可）
  - `option`、`tab`、`menuitem`、`menuitemcheckbox`、`menuitemradio`、`treeitem`、`gridcell`、`row`、`columnheader`、`rowheader`
  - roleは文字列で直接指定している場合のみ判定します（`role={role}` のような指定は判定できません）

### tv内でscroll可能にするクラスを指定することの問題について

tailwind-variantsの`tv`で定義したクラスは、定義した場所と適用先の要素が離れているため(別ファイルでの定義、slots、variantsなど)、適用先の要素にtabindex属性が設定されているかをチェックできません。<br />
そのため、このルールでは`tv`内でscroll可能にするクラスを指定すること自体をエラーにします。<br />
smarthr-ui/Scrollerコンポーネントを利用するか、対象要素のclassName属性に直接指定したうえでtabIndex={0}を設定してください。

状態によってscroll可能かどうかが変わる場合も、常にScrollerコンポーネントを利用して問題ありません。<br />
内容がはみ出さない限りscrollは発生しません。

## smarthr-ui/Scrollerコンポーネントの推奨

scroll可能な要素を実装する場合、smarthr-ui/Scrollerコンポーネントの利用を推奨します。<br />
Scrollerコンポーネントはtabindex属性を自動的に設定するため、手動でtabIndexを設定する必要がなく、アクセシビリティ対応が容易になります。

## rules

```js
{
  rules: {
    'smarthr-ui/a11y-scroller-has-tabindex': [
      'error', // 'warn', 'off'
    ]
  },
}
```

## ❌ Incorrect

```jsx
// scroll可能な要素にはtabindex={0}を指定する必要がある
<Any className="overflow-y-auto">
  <Table />
</Any>
```

```jsx
// 条件式でscroll可能にするクラスを指定している場合もtabindex={0}を指定する必要がある
<Any className={isLoaded ? 'overflow-y-auto' : ''}>
  <Table />
</Any>
```

```jsx
// tv内でscroll可能にするクラスを指定すると、適用先の要素のtabindexをチェックできない
const classNameGenerator = tv({
  base: 'shr-min-h-0 shr-flex-1',
  variants: {
    status: {
      loading: 'shr-flex shr-items-center shr-justify-center',
      loaded: 'shr-overflow-y-auto',
    },
  },
})

<div className={classNameGenerator({ status })}>
  {children}
</div>
```

```jsx
// tabindexが0以外の場合はエラー
<Any className="overflow-x-scroll" tabIndex={1}>
  <Table />
</Any>
```

```jsx
// scroll可能な要素ではない場合でもtabindexが0,-1以外の場合はエラー
<Any tabIndex={1} />
```

```jsx
// 条件式の場合、結果になりうる値に0,-1以外が含まれているとエラー
<button tabIndex={isActive ? 0 : 2} />
```

```jsx
// 変数や関数の結果など、0,-1になることが確定していない値はエラー
<button tabIndex={hoge} />
<button tabIndex={getTabIndex()} />
<button tabIndex={index + 1} />
// 論理式は、左辺の値がそのままtabindexの値になりうるためエラー
<button tabIndex={hoge ?? -1} />
<button tabIndex={hoge || 0} />
```

```jsx
// tabIndexという名前の変数に、0,-1になることが確定していない値を設定するとエラー
const tabIndex = index + 1
const tabIndex = hoge ?? 0
let tabIndex = 0
tabIndex++
const Component = ({ tabIndex = 1 }) => <button tabIndex={tabIndex} />
// tabindex属性と関係のない値の場合は、tabOrderなどの別の名前に変更する
const tabIndex = tabs.indexOf(current)
```

```jsx
// インタラクティブでない要素にtabindex属性が設定されている場合、値に関わらずエラー
<div tabIndex={isActive ? 0 : -1} />
<div tabIndex={tabIndex} />
```

```jsx
// scroll可能な要素のtabindexが0になりえない場合はエラー
<div className="overflow-auto" tabIndex={isActive ? -1 : undefined} />
```

```jsx
// インタラクティブでない要素に不要なtabindex属性が設定されている
<div tabIndex={0}>
  <p>テキスト</p>
</div>
```

```jsx
// インタラクティブでない要素に不要なtabindex属性が設定されている
<Stack tabIndex={0}>
  <Text>コンテンツ</Text>
</Stack>
```

## ✅ Correct

```jsx
// 条件式は、結果になりうる値がすべて0,-1であれば問題ない
<button tabIndex={isActive ? 0 : -1} />
// 条件式の条件部分にある値は、tabindexの値ではないためチェックしない
<button tabIndex={activeIndex === 2 ? 0 : -1} />
// undefinedは属性を設定しない場合と同じ結果になるため問題ない
<button tabIndex={isActive ? 0 : undefined} />
```

```jsx
// tabIndexという名前の変数・プロパティは設定できる
// 変数に設定する値、コンポーネントのtabIndex属性に指定する値を別途チェックしているため
const tabIndex = isActive ? 0 : -1
<button tabIndex={tabIndex} />

const Component = ({ tabIndex = -1 }) => <button tabIndex={tabIndex} />
const Component = (props) => <button tabIndex={props.tabIndex} />
```

```jsx
// scroll可能な要素のtabindexが0になりうる
<div className="overflow-auto" tabIndex={isScrollable ? 0 : undefined} />
<div className="overflow-auto" tabIndex={tabIndex} />
```

```jsx
// scroll可能な要素にtabIndex={0}が設定されている
<Any className="overflow-y-auto" tabIndex={0}>
  <Table />
</Any>
```

```jsx
// 有効な値（-1）が設定されている
<button tabIndex={-1}>クリック</button>
```

```jsx
// インタラクティブな要素（button）にはtabIndexを設定してもOK
<button tabIndex={0}>クリック</button>
```

```jsx
// インタラクティブな要素（input）にはtabIndexを設定してもOK
<input tabIndex={-1} />
```

```jsx
// scroll可能な要素にtabIndexが設定されている
<div className="overflow-auto" tabIndex={0}>
  <Table />
</div>
```

```jsx
// role="application"を持つ要素はキーボード操作可能にする意図的なtabIndexとして許可される
<div role="application" tabIndex={0}>
  <CustomWidget />
</div>
```

```jsx
// 複合ウィジェットの項目を表すroleを持つ要素は、選択中の項目のみtabIndex={0}にする実装が必要なため許可される
<ul role="listbox">
  <li role="option" tabIndex={isSelected ? 0 : -1}>項目</li>
</ul>
```

```jsx
// tv内ではscroll可能にするクラスを指定せず、Scrollerコンポーネントを利用する
const classNameGenerator = tv({
  base: 'shr-min-h-0 shr-flex-1',
  variants: {
    status: {
      loading: 'shr-flex shr-items-center shr-justify-center',
    },
  },
})

<Scroller direction="vertical" className={classNameGenerator({ status })}>
  {children}
</Scroller>
```

```jsx
// smarthr-ui/Scrollerコンポーネントを利用（推奨）
// tabIndexは自動的に設定されるため手動設定不要
<Scroller>
  <Table />
</Scroller>
```
