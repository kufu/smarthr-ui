# smarthr-ui/a11y-input-in-form-control

入力要素をsmarthr-ui/FormControl、もしくはsmarthr-ui/Fieldsetで囲むことを促すルールです。

あわせて、label要素・fieldset要素・legend要素を直接利用することを禁止し、FormControl・Fieldsetなど、これらの要素を内包するコンポーネントの利用を促します。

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

## fieldset要素、legend要素を直接利用してはならない理由

入力要素のグループと、その名前は、fieldset要素・legend要素を直接書かず、smarthr-ui/Fieldset で設定します。

- **グループの名前の設定漏れを防ぐ**: fieldset要素を直接書いた場合、legend要素を書き忘れる、fieldset要素の直下以外にlegend要素を置いてしまうなど、グループの名前が正しく設定されないことがあります。Fieldsetは `legend` 属性が必須で、legend要素を適切な位置に出力します
- **画面上にタイトルを表示しない場合も、名前を設定できる**: `legend={{ text: 'タイトル', unrecommendedHide: true }}` を指定すると、タイトルを視覚的に非表示にできます
- **無効化するだけの目的でも、名前を設定する**: `<fieldset disabled>` のように、複数の入力要素をまとめて無効化する目的で利用する場合も、何のグループを無効化しているのかを伝えるため、名前が必要です。Fieldsetの `disabled` 属性を利用し、`legend` 属性を指定してください
- **項目名と値を並べるだけの表示には利用しない**: フォームを構成しない、項目名と値を並べるだけの表示などは、`DefinitionList` など、内容に適したコンポーネントを利用してください
- **意匠が揃う**: タイトル・必須などのステータス・ヘルプメッセージ・エラーメッセージの表示が統一され、入力要素とも適切に紐づきます
- **legend要素は、fieldset要素の中でしか意味を持たない**: fieldset要素を直接利用しない以上、legend要素を直接書く場面はありません。Fieldsetの中にlegend要素を書いた場合は、Fieldsetが出力するlegend要素と重複します。グループの名前は、Fieldsetの `legend` 属性に指定してください
- **タイトルの横に表示する要素は、専用の属性に指定する**: legend要素の中に、必須などの状態・ボタン・リンク・アイコンを設置している場合は、Fieldsetの `statusLabels` 属性、`subActionArea` 属性、`legend` 属性の `{ text: 'タイトル', icon: <XxxIcon /> }` を利用してください

次の指定も、同じように検知します。

- `as` 属性・`forwardedAs` 属性に、文字列でfieldset要素・legend要素を指定した場合（`<Stack as="fieldset">`・`<Text as="legend">` など）
- styled-componentsで、fieldset要素・legend要素を指定した場合（``styled.fieldset`...` ``・``styled('legend')`...` `` など）

変数など、値を判定できない指定（`<Stack as={tag}>`・``styled(tag)`...` `` など）は検知しません。

### Fieldsetに置き換える際の注意

- **`disabled` 属性を指定すると、見た目も変わります**: Fieldsetの `disabled` 属性は、内包する入力要素を無効化するだけでなく、Fieldsetの中の文字色を、無効であることを示す色に変更します。対象は、タイトル、内包するFormControl・Fieldsetのラベル・ヘルプメッセージ・入力例・補足・エラーメッセージ（アイコンを含む）、チェックボックス・ラジオボタンのラベルなどです。`<fieldset disabled>` を置き換える場合は、表示が意図どおりかを確認してください
- **fieldset要素を出力するコンポーネントは、その実装で検知します**: fieldset要素を出力するコンポーネントをプロダクトで実装している場合、その実装（`<fieldset>`・`as="fieldset"`・`styled.fieldset` などを記述した箇所）で検知します。コンポーネントを利用する側では検知しません。Fieldsetと同じ役割のコンポーネントの場合は、smarthr-ui/Fieldset の利用を検討してください
- **内包する要素の並びは、Fieldsetの中で指定します**: Fieldsetは、内包する要素同士の間隔を調整しません（`innerMargin` 属性は、タイトル・ヘルプメッセージなどと、内包する要素の間隔です）。`<Stack as="fieldset" gap={1.5}>` のように、レイアウト用のコンポーネントをfieldset要素にしていた場合は、Fieldsetの中にレイアウト用のコンポーネントを設置してください

```jsx
// Before
<Stack as="fieldset" gap={1.5} disabled={isLoading}>
  <FormControl label="氏名">
    <Input />
  </FormControl>
  <FormControl label="住所">
    <Input />
  </FormControl>
</Stack>

// After
<Fieldset legend={{ text: '連絡先', unrecommendedHide: true }} disabled={isLoading}>
  <Stack gap={1.5}>
    <FormControl label="氏名">
      <Input />
    </FormControl>
    <FormControl label="住所">
      <Input />
    </FormControl>
  </Stack>
</Fieldset>
```

上記の方法で対応できない場合は、smarthr-uiの開発チームに相談してください。

## label要素を直接利用してはならない理由

入力要素のラベルは、label要素を直接書かず、smarthr-ui/FormControl など、label要素を内包するコンポーネントで設定します。

- **ラベルと入力要素の紐づけ漏れを防ぐ**: label要素を直接書いた場合、`htmlFor` と `id` を対応させる、もしくは入力要素を囲む必要があり、紐づいていないlabel要素が残りやすくなります。FormControlは、ラベル・ヘルプメッセージ・エラーメッセージを入力要素と自動で紐づけます
- **画面上にラベルを表示しない場合も、ラベルを設定できる**: `label={{ text: 'ラベル', unrecommendedHide: true }}` を指定すると、ラベルを視覚的に非表示にできます
- **label要素の中には、ボタンや別の入力要素を設置できない**: HTMLの仕様上、label要素の中には、そのlabel要素が指す入力要素以外の入力要素・ボタンを設置できません。FormControl・Fieldsetの `subActionArea` 属性などを利用すると、ラベルの外側に設置されます
- **意匠が揃う**: ラベル・必須などのステータス・エラーメッセージの表示が統一されます

次の指定も、同じように検知します。

- `as` 属性・`forwardedAs` 属性に、文字列でlabel要素を指定した場合（`<Text as="label">` など）
- styled-componentsで、label要素を指定した場合（``styled.label`...` ``・``styled('label')`...` `` など）

変数など、値を判定できない指定（`<Text as={tag}>`・``styled(tag)`...` `` など）は検知しません。

### 置き換え先

| 直接利用している箇所 | 置き換え先 |
| --- | --- |
| 入力要素のラベル | 入力要素を `FormControl` で囲み、`label` 属性に指定する |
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

## 入力要素として扱うコンポーネント

コンポーネント名の末尾が次のいずれかの場合、入力要素として扱います。

- `Input`・`InputFile`・`SearchInput`
- `Textarea`
- `Select`
- `Combobox`
- `Picker`(`WarekiPicker` など)
- `RichTextEditor`(`@smarthr-ui/rich-text-editor` の `RichTextEditor` など)
- `RadioButton`・`RadioButtonPanel`・`Checkbox`(`Fieldset` で囲む対象です)

上記以外の名前のコンポーネントを入力要素として扱いたい場合は、オプションの `additionalInputComponents`・`additionalMultiInputComponents` を指定してください。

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
// fieldset要素・legend要素を直接利用しているためNG
<fieldset>
  <legend>連絡先</legend>
</fieldset>
```

```jsx
// Fieldsetの中でも、legend要素を直接利用しているためNG
<Fieldset legend="連絡先">
  <Text as="legend">連絡先</Text>
</Fieldset>
```

```jsx
// styled-componentsでfieldset要素・legend要素を指定しているためNG
const StyledFieldset = styled.fieldset``
const StyledLegend = styled('legend')``
```

```jsx
// as属性・forwardedAs属性でfieldset要素を指定しているためNG
<Stack as="fieldset" />
```

```jsx
// 無効化するだけの目的でも、fieldset要素を直接利用しているためNG
<fieldset disabled>
  <FormControl label="氏名">
    <Input />
  </FormControl>
</fieldset>
```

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
// as属性・forwardedAs属性でlabel要素を指定しているためNG
<Text as="label">氏名</Text>
```

```jsx
// styled-componentsでlabel要素を指定しているためNG
const StyledLabel = styled.label``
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
// 複数の入力要素をまとめて無効化する場合も、Fieldsetで名前を設定する
<Fieldset legend={{ text: '連絡先', unrecommendedHide: true }} disabled={isLoading}>
  <FormControl label="氏名">
    <Input />
  </FormControl>
</Fieldset>
```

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
