# smarthr-ui/a11y-prohibit-interactive-element-in-label

smarthr-uiのコンポーネントで、label要素・legend要素の中に出力される属性・childrenに、操作可能な要素（ボタン・リンク・入力要素など）を配置することを禁止するルールです。

## なぜ禁止するのか

label要素の中には、関連付けた入力要素以外の操作可能な要素を設置できません。

- **ボタン・入力要素**: HTMLの仕様上、label要素の中に設置できません
- **リンク**: HTMLの仕様上は設置できますが、アクセシビリティの観点から推奨されません
  - label要素のクリックは入力要素の操作になるため、リンクの部分だけ動作が変わり、分かりにくくなります
  - 入力要素の名前（スクリーンリーダーが読み上げる内容）に、リンクの文言が含まれてしまいます

legend要素についても、smarthr-ui/Fieldset は、スクリーンリーダー向けのlegend要素と、画面に表示する要素の2箇所に同じ内容を出力します。操作可能な要素を配置すると、画面に表示されないフォーカスの移動先と、スクリーンリーダーに伝わらないフォーカスの移動先が出来てしまいます。

## 対象

| コンポーネント（名前の末尾） | 対象の属性 | 出力される要素 |
| --- | --- | --- |
| `FormControl` | `label`・`statusLabels` | label要素 |
| `Fieldset` | `legend`・`statusLabels` | legend要素 |
| `Checkbox`・`RadioButton`（`TdCheckbox`・`ThCheckbox`・`TdRadioButton` を含む）、`Switch`（名前が完全に一致する場合のみ） | children | label要素 |
| `RadioButtonPanel`・`CheckboxPanel` | `label` | label要素 |
| `Td`（`checkableFor` 属性を指定している場合） | children | label要素 |

上記の属性・childrenの中に、次のいずれかがある場合にエラーにします。

- 操作可能なコンポーネント・要素（`Button`・`TextLink`・`a`・`Input`・`Select`・`Checkbox`・`XxxDialog` など。[smarthr-ui/best-practice-for-interactive-element](../best-practice-for-interactive-element) と同じ一覧で判定します）
- `onXxxx`・`handleXxxx` といったハンドラ属性を持つ要素

操作可能な要素が入れ子になっている場合（`FormControl` の中の `Input` など）は、もっとも外側の要素だけをエラーにします。

### 対象外

- **変数や、別のコンポーネントの中にある要素**: 属性・childrenに直接記述した要素だけを判定します（`label={label}`、`label={<LabelWithButton />}` などは判定できません）
- **名前空間つきのタグ**: `<UI.FormControl>`・`<UI.Button>` のように、名前空間つきで記述したタグは判定しません。ハンドラ属性を指定している場合も判定しません（smarthr-uiの他のルールと同じ判定方法に揃えています）
- **`Switch` という名前の、入力要素ではないコンポーネント**: 名前の末尾が `Switch` の独自のコンポーネント（`XxxSwitch`）と、react-router の `Switch`（中に `Route`・`Redirect` を持つもの）は判定しません
- **`Checkbox` のchildrenにあるリンク**: a要素と、名前の末尾が `Link`・`Anchor` のコンポーネント（`TextLink` など）は、「〇〇に同意する」のような書き方が一般的で、置き換え先が決まっていないため、対象外にしています。対象に含めるかは [#7901](https://github.com/kufu/smarthr-ui/issues/7901) で検討します
  - `RadioButton`・`Switch`・`TdCheckbox`・`ThCheckbox`（名前の末尾が一致するコンポーネントを含みます）のchildren、`FormControl` の `label`、`Fieldset` の `legend`、`RadioButtonPanel`・`CheckboxPanel` の `label` などにあるリンクは、エラーにします
  - `AnchorButton` など、ボタンとして表示するリンク（名前の末尾が `Button` のコンポーネント）は、`Checkbox` のchildrenにある場合もエラーにします
- **`Portal` の中にある要素**: 名前の末尾が `Portal` のコンポーネントの内容は、label要素の外（`document.body` など）に出力されるため、判定しません
- **`Tooltip`**: 利用箇所が多く、置き換え先が揃っていないため、対象外にしています。対象に含めるかは [#7891](https://github.com/kufu/smarthr-ui/issues/7891) で検討します
  - `Tooltip` に `onXxxx`・`handleXxxx` といったハンドラ属性を指定している場合は、ハンドラ属性を持つ要素として検知します
  - `Tooltip` の `message` 属性の内容は、label要素の外（ツールチップの吹き出し）に出力されるため、判定しません。`Tooltip` のchildrenは判定します
- **`RadioButtonPanel`・`CheckboxPanel` の説明（children）**: label要素の外に出力されるため、対象外にしています。扱いは [#7892](https://github.com/kufu/smarthr-ui/issues/7892) で検討します

## 置き換え先

| 配置している箇所 | 置き換え先 |
| --- | --- |
| `FormControl` の `label`、`Fieldset` の `legend` の中のボタン・リンクなど | `subActionArea` 属性に配置する |
| `FormControl` の `label`、`Fieldset` の `legend` の中の補足の説明 | `helpMessage` 属性に配置する |
| `statusLabels` の中の操作可能な要素 | `statusLabels` 属性には `StatusLabel` だけを指定し、操作可能な要素は `subActionArea` 属性に配置する |
| `Checkbox`・`RadioButton`・`Switch` の children、`RadioButtonPanel`・`CheckboxPanel` の `label` の中の操作可能な要素 | コンポーネントの外に配置する |
| `checkableFor` 属性を指定した `Td` の children の中の操作可能な要素 | `checkableFor` 属性を指定していない別のセルに配置する |

## rules

```js
{
  rules: {
    'smarthr-ui/a11y-prohibit-interactive-element-in-label': 'error', // 'warn', 'off'
  },
}
```

## ❌ Incorrect

```jsx
// label属性の中にボタンがあるためNG
<FormControl
  label={
    <Cluster align="center">
      氏名
      <Button size="S">履歴を見る</Button>
    </Cluster>
  }
>
  <Input name="name" />
</FormControl>
```

```jsx
// legend属性の中に入力要素があるためNG
<Fieldset
  legend={
    <>
      支給方法
      <Checkbox name="manual">直接入力にする</Checkbox>
    </>
  }
>
  {/* ... */}
</Fieldset>
```

```jsx
// label属性の中にリンクがあるためNG
<FormControl
  label={
    <>
      氏名（<TextLink href="/help">入力方法</TextLink>）
    </>
  }
>
  <Input name="name" />
</FormControl>
```

```jsx
// childrenの中にボタンがあるためNG
<Checkbox name="agree">
  同意する
  <Button size="S">詳細</Button>
</Checkbox>
```

```jsx
// ハンドラ属性を持つ要素があるためNG
<RadioButton name="type">
  正社員
  <span onClick={handleClick}>詳細</span>
</RadioButton>
```

```jsx
// label属性の中に入力要素があるためNG
<RadioButtonPanel name="timing" label={<Input name="time" type="time" />} />
```

## ✅ Correct

```jsx
// ボタン・リンクなどは、subActionArea属性に配置する
<FormControl label="氏名" subActionArea={<Button size="S">履歴を見る</Button>}>
  <Input name="name" />
</FormControl>
```

```jsx
// 入力要素は、Fieldsetのchildrenに配置する
<Fieldset legend="支給方法">
  <Checkbox name="manual">直接入力にする</Checkbox>
  {/* ... */}
</Fieldset>
```

```jsx
// Checkboxのchildrenにあるリンクは、現時点ではエラーにしない
<Checkbox name="agree">
  <TextLink href="/terms">利用規約</TextLink>に同意する
</Checkbox>
```

```jsx
// リンクを含む文をCheckboxの外に配置する書き方も可能
<Stack gap={0.5}>
  <p>
    <TextLink href="/terms">利用規約</TextLink>を確認してください。
  </p>
  <Checkbox name="agree">利用規約に同意する</Checkbox>
</Stack>
```

```jsx
// アイコン・StatusLabelなど、操作できない要素は配置できる
<FormControl
  label={{ text: '氏名', icon: <FaAddressBookIcon /> }}
  statusLabels={<StatusLabel type="red">必須</StatusLabel>}
>
  <Input name="name" />
</FormControl>
```
