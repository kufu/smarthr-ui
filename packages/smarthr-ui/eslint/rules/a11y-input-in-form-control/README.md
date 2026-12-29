# smarthr-ui/a11y-input-in-form-control

入力要素をsmarthr-ui/FormControl、もしくはsmarthr-ui/Fieldsetで囲むことを促すルールです。

あわせて、label要素・legend要素を直接利用することを禁止し、FormControl・Fieldsetなど、これらの要素を内包するコンポーネントの利用を促します。

## なぜFormControl、Fieldsetで囲まなければならないのか

FormControl、Fieldsetはそれぞれlabel要素、fieldset要素とlegend要素を含み、それらは適切に入力要素と関連付けされます。<br />
例えばFormControlでInputをラップした場合、FormControlが出力するlabel要素は適切にInputと紐づくので、label要素をクリックすることで入力要素にfocusされます。<br />
この動作はブラウザがデフォルトで持つ機能であり、当たり前に期待される動作のため必ず設定する必要性があります。<br />

また入力要素は必ずラベルとなるテキストを何らかの形でもつ必要があります。<br />
紐づくラベルを持たない入力要素はスクリーンリーダーなど一部のブラウザに置いて **その入力要素がなんであるか？という情報が欠落した状態** になり、ユーザー操作に影響します。<br />

同様にFieldsetは複数の入力要素やFormControlを一つのグループとして扱うことを表します。<br />
適切に設定することでformの内容をわかりやすく示すことができます。

### SectioningContent ではなく Fieldset の利用を推奨する理由

このルールではform要素以下でSectioninContent(Section,Article,Aside,Nav)を発見した場合、Fieldsetに変更することを促します。<br />
SectioninContentでもmarkupの観点としては問題ありませんが、一部スクリーンリーダーなどに搭載されている **特定の要素に対するジャンプ機能** などを利用する際にデメリットが生じます。<br />

form要素以下で見出しとして利用される事が多いlabel要素、legend要素以外に**Headingが混ざった場合、ジャンプ機能によって意図せずスキップされてしまう可能性**が高まります。

fielset要素はmarkupとしては必須でinputを持つ必要性はないこと、form内に存在する見出しはformの別の入力要素に対する説明である場合がほとんどであることなどからこのルールではform要素以下では全ての見出しをlabel, legendに統一するためこのチェックを行っています。

## label要素、legend要素を直接利用してはならない理由

入力要素のラベルは、label要素を直接書かず、smarthr-ui/FormControl など、label要素を内包するコンポーネントで設定します。同様に、入力要素のグループの名前は、legend要素を直接書かず、smarthr-ui/Fieldset で設定します。

- **ラベルと入力要素の紐づけ漏れを防ぐ**: label要素を直接書いた場合、`htmlFor` と `id` を対応させる、もしくは入力要素を囲む必要があり、紐づいていないlabel要素が残りやすくなります。FormControlは、ラベル・ヘルプメッセージ・エラーメッセージを入力要素と自動で紐づけます
- **画面上にラベルを表示しない場合も、ラベルを設定できる**: `label={{ text: 'ラベル', unrecommendedHide: true }}` を指定すると、ラベルを視覚的に非表示にできます
- **label要素の中には、ボタンや別の入力要素を設置できない**: HTMLの仕様上、label要素の中には、そのlabel要素が指す入力要素以外の入力要素・ボタンを設置できません。FormControl・Fieldsetの `subActionArea` 属性などを利用すると、ラベルの外側に設置されます
- **意匠が揃う**: ラベル・必須などのステータス・エラーメッセージの表示が統一されます

`as` 属性・`forwardedAs` 属性でlabel要素・legend要素を指定した場合（`<Text as="label">` など）も、同じように検知します。

### 置き換え先

| 直接利用している箇所 | 置き換え先 |
| --- | --- |
| 入力要素のラベル | 入力要素を `FormControl` で囲み、`label` 属性に指定する |
| 入力要素のグループの名前（legend要素） | `Fieldset` の `legend` 属性に指定する |
| 入力要素の左に、1行で表示するラベル | `FormControl` の `label` 属性に `{ text: 'ラベル', position: 'left' }` を指定する |
| チェックボックス・ラジオボタンのラベル | `Checkbox`・`RadioButton` の children に指定する |
| 枠線で囲んだ領域全体をクリックして選択する | `CheckboxPanel`・`RadioButtonPanel` を利用する |
| テーブルの別のセルをクリックして選択する | `Td` の `checkableFor` 属性に、入力要素の `id` 属性と同じ文字列を指定する |
| smarthr-ui以外の入力要素のラベル | `FormControl` の `label` 属性に `{ text: 'ラベル', htmlFor: 'id' }` を指定し、入力要素の `id` 属性に同じ文字列を指定する |

上記の方法で対応できない場合は、smarthr-uiの開発チームに相談してください。

### FormControlのラベルが自動で紐づく入力要素

FormControlがラベル・ヘルプメッセージ・エラーメッセージを自動で紐づけるのは、smarthr-uiの入力要素（`Input`・`Select`・`Textarea` など）だけです。素のinput要素・select要素・textarea要素をFormControlで囲んでも、ラベルは紐づきません。

そのため、FormControlの中に素の入力要素がある場合、次のいずれにも当てはまらなければエラーにします。

- FormControlの `label` 属性で、`htmlFor` を指定している（`label` 属性に変数を指定しているなど、内容を判定できない場合も含みます）
- 入力要素に `aria-label` 属性、もしくは `aria-labelledby` 属性を指定している

### ラベルを入力要素の左に表示する場合

FormControlの `label` 属性に `{ text: 'ラベル', position: 'left' }` を指定すると、ラベルを入力要素の左に、1行で表示できます。

このレイアウトは、ラベルと入力要素だけを並べる用途を想定しており、ヘルプメッセージ・エラーメッセージなどの表示位置は調整されません。そのため、`position: 'left'` と、次の属性を同時に指定した場合はエラーにします。

- `helpMessage`
- `exampleMessage`
- `errorMessages`
- `supplementaryMessage`

ラベルを入力要素の左に表示したまま、これらを表示する必要がある場合は、smarthr-uiの開発チームに相談してください。

`label` 属性に変数を指定しているなど、`position` の値を判定できない場合は対象外です。

### id属性による判定について

以前は、入力要素に `id` 属性が指定されている場合、別途label要素と紐づけているものとみなして、エラーにしていませんでした。label要素の直接利用を禁止したため、現在は `id` 属性が指定されているだけでは、ラベルが設定されているとは判断しません。

## rules

```js
{
  rules: {
    'smarthr-ui/a11y-input-in-form-control': [
      'error', // 'warn', 'off',
      // {
      //   additionalInputComponents: ['^HogeSelector$'], // 単一の入力要素として扱いたいコンポーネント名を正規表現で入力する
      //   additionalMultiInputComponents: ['Inputs$'], // 複数の入力要素として扱いたいコンポーネント名を正規表現で入力する
      // }
    ]
  },
}
```

## ❌ Incorrect

```jsx
// FormControlで囲まれていないためNG
<Input />
```

```jsx
// label要素を直接利用しているためNG
<label htmlFor="name">氏名</label>
<Input id="name" />
```

```jsx
// as属性・forwardedAs属性でlabel要素・legend要素を指定しているためNG
<Text as="label">氏名</Text>
```

```jsx
// legend要素を直接利用しているためNG
<fieldset>
  <legend>連絡先</legend>
</fieldset>
```

```jsx
// id属性が指定されているだけでは、ラベルが設定されているとは判断しないためNG
<Input id="name" />
```

```jsx
// FormControlのラベルは、素の入力要素と自動では紐づかないためNG
<FormControl label="氏名">
  <input />
</FormControl>
```

```jsx
// ラベルを入力要素の左に表示する場合、ヘルプメッセージ・エラーメッセージなどは指定できないためNG
<FormControl label={{ text: '表示件数', position: 'left' }} helpMessage="1ページに表示する件数">
  <Select />
</FormControl>
```

```jsx
// FormControl・FieldsetではなくSectionでマークアップされているためNG
<Section>
  <Heading />
  <Select />
</Section>
```

```jsx
// RadioButton, Checkboxは内部にlabel要素を持つためFormControlで囲むことは不適切
// 見出しを設定したい場合、Fieldsetでグルーピングする
<FormControl title="any heading">
  <RadioButton>{a.label}</RadioButton>
</FormControl>
```

```jsx
// FormControlが複数の入力要素を持ってしまっているのでNG
<FormControl title="any heading">
  <Input />
  <Combobox />
</FormControl>
```

```jsx
// 独立した条件式の入力要素は、同時に描画されうるためNG
<FormControl title="any heading">
  {a ? <Input /> : null}
  {b ? <DatePicker /> : null}
</FormControl>
```

```jsx
// FormControlがネストしてしまっているのでNG
<FormControl>
  <SubFormControl>
    <Checkbox />
  </SubFormControl>
</FormControl>
```

```jsx
// Fieldsetには role="group" がデフォルトで設定されているのでNG
<Fieldset  role="group" />
```

## ✅ Correct

```jsx
<FormControl title="any heading">
  <Input />
</FormControl>
```

```jsx
// 画面上にラベルを表示しない場合も、FormControlでラベルを設定する
<FormControl label={{ text: '氏名', unrecommendedHide: true }}>
  <Input />
</FormControl>
```

```jsx
// ラベルを入力要素の左に、1行で表示する
<FormControl label={{ text: '表示件数', position: 'left' }}>
  <Select />
</FormControl>
```

```jsx
// smarthr-ui以外の入力要素は、label属性のhtmlForと、入力要素のidを対応させる
<FormControl label={{ text: '本文', htmlFor: 'body' }}>
  <textarea id="body" />
</FormControl>
```

```jsx
// aria-label属性・aria-labelledby属性でラベルを設定している場合はOK
<Input aria-label="氏名" />
```

```jsx
// 同じ条件式（三項演算子）の異なる分岐にある入力要素は、同時に描画されないためOK
<FormControl title="any heading">
  {isDate ? <DatePicker /> : <Input />}
</FormControl>
```

```jsx
// smarthr-ui/Checkbox はlabelを含むため、なんの入力要素かが単独で伝えられるので
// FormControl・Fieldsetで囲む必要はない (Fieldsetで囲んでも問題はない)
<Checkbox />
```

```jsx
<Fieldset title="any heading">
  {radios.map((a) => (
    <RadioButton>{a.label}</RadioButton>
  ))}
</Fieldset>
```

```jsx
<Fieldset title="date range">
  <FormControl label={{ text: "start", unrecommendedHide: true }}>
    <WarekiPicker />
  </FormControl>
  ~
  <FormControl label={{ text: "end", unrecommendedHide: true }}>
    <WarekiPicker />
  </FormControl>
</Fieldset>
```

```jsx
// childrenを持たないFieldset、FormControlは入力要素として扱うためOK
<Fieldset title="any heading">
  <HogeFieldset />
  <FugaFormControl />
</Fieldset>
```

```jsx
// コンポーネント名の末尾がPickerの場合、内部で入力要素を実装しているとみなされるため、
// 内部のinputがFormControl等で囲まれていなくてもOK
const DatetimeLocalPicker = () => <input type="datetime-local" />
```
