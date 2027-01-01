# smarthr-ui/a11y-input-in-form-control

入力要素をsmarthr-ui/FormControl、もしくはsmarthr-ui/Fieldsetで囲むことを促すルールです

あわせて、fieldset要素・legend要素を直接利用することを禁止し、smarthr-ui/Fieldsetの利用を促します。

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
