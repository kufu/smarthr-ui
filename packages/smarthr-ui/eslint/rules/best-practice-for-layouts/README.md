# smarthr-ui/best-practice-for-layouts

smarthr-ui/Layoutsに属するコンポーネント(Center,Cluster,Container,Reel,Stack)、およびTuckの利用方法をチェックするルールです。

## チェックする内容

### Cluster, Stack, Tuckの子要素が単一の場合エラー

Cluster, Stack, Tuckは子要素が単一の場合エラーになります。<br />
Cluster, Stackは複数要素の間隔を調整するため、Tuckは複数アイテムをまとめて並べるためのコンポーネントのため、子要素が単一である場合は利用する必要がありません。<br />
そのためこのチェックは**ループ処理などで結果単一になる場合**ではなく、**コードとして子要素が単一になる場合**が対象です。

```jsx
// aryのアイテムが一つだけの場合でもOK
<Stack>{ary.map((i) => i)}</Stack>

// 仮にMultipleItemsコンポーネントが複数要素を帰す場合でもNG
<Stack><MultipleItems /></Stack>

// Tuckも同様。ary.map(...)の結果が一つだけの場合でもOK
<Tuck tucked={tucked}>{ary.map((i) => <Chip key={i}>{i}</Chip>)}</Tuck>

// 子要素が静的に一つだけの場合はNG
<Tuck tucked={tucked}><Chip>hoge</Chip></Tuck>
```

上記例のMultipleItemsコンポーネントが複数要素を帰す場合、StackコンポーネントはMultipleItems内で設置するようにしてください。

なお、Cluster・Stackの唯一の子要素がTuckである場合は、Tuck自体が複数アイテムをまとめて並べるコンポーネントのため、このチェックの対象外です（Tuck自身に対するチェックは上記の通り別途行われます）。

```jsx
// TuckがCluster/Stackの唯一の子要素でもOK（Tuck自体のチェックは別途行われる）
<Cluster><Tuck tucked={tucked}>{ary.map((i) => <Chip key={i}>{i}</Chip>)}</Tuck></Cluster>
```

例外として下記の条件に合致する場合、UIの変更が起きるためエラーにはなりません

- Stackに `align="end"` もしくは `align="flex-end"` が指定されている場合
- Clusterに `justify="end"` もしくは `justify="flex-end"` が指定されている場合

### Cluster, Stackの子要素が単一であり、かつalign属性・もしくはjustify属性に `center` が指定されている場合エラー

Cluster・Stackのalign・justify属性に`end` `flex-end` を指定した場合、子要素が単一でも許容されますが、`center` の場合は許容されません。<br />
この場合は同じLayoutsに属するコンポーネントのCenterを利用してください。

```jsx
// NG
<Cluster justify="center"><Any /></Cluster>

// OK
<Center><Any /></Center>
```

### Clusterの子要素が異なるコンポーネントで構成される2要素であり、grow属性・inline属性が未設定の場合エラー

Clusterの子要素がちょうど2つであり、かつそれぞれが異なるコンポーネントで構成されている場合、`grow`属性または`inline`属性の設定を検討するようエラーになります。<br />
折り返し時に意図しない幅のレイアウトになることを防ぐため、どちらの要素を優先して幅を広げるか、もしくは内容に合わせた幅にするかを明示的に指定することを推奨しています。

このチェックは子要素が静的に2つと判断できる場合のみ対象です。子要素が1つ・3つ以上の場合や、三項演算子・`.map()`など動的な内容を含む場合は対象外です。<br />
また、子要素が同じコンポーネントの場合、`grow`属性が既に設定されている場合、および`inline`属性が既に設定されている場合(明示的な`inline={false}`を除く)も対象外です。

```jsx
// Avatar, FormControlという異なるコンポーネントで構成されているのでNG
<Cluster><Avatar /><FormControl /></Cluster>
```

```jsx
// grow属性を設定していればOK
<Cluster grow="start"><Avatar /><FormControl /></Cluster>

// inline属性を設定していればOK(幅を親要素に合わせて引き延ばす必要がない場合)
<Cluster inline><Text /><Button /></Cluster>

// 同じコンポーネント同士の場合は対象外
<Cluster><Button /><Button /></Cluster>
```

どちらの属性を設定するべきかは子要素の見た目・意図によって異なるため、ルール側では判断していません。利用者がどちらを選択するべきか判断してください。<br />
判断基準の一例として、テキストなど内容により長さが変わる要素を含む場合、テキスト量や画面幅によって折り返しが発生することがあります。

- 先頭・末尾どちらかの要素を優先して幅を広げたい場合(操作要素の位置をClusterの端に固定したい場合など)は、可変長側の要素に`grow="start"`(先頭要素の場合)、もしくは`grow="end"`(末尾要素の場合)を設定してください
- どちらの要素も優先して幅を広げる必要がない場合(ボタン+リンクのようにどちらも固定サイズの場合や、操作要素がテキストの末尾にそのまま続く形で問題ない場合)は、`inline={true}`を設定してください

### Stackに `gap={0}` を指定している場合エラー

Stackに`gap={0}`を指定するとエラーになります。<br />
多くの場合**`gap={0}`を指定したStackはdivに置換可能なため置き換えてください**。<br />
それ以外のパターンとして**Stackが内部的に設定している `display: flex;` を利用したいために使われている場合**が多くありますが、これは**smarthr-uiの内部実装に依存したコードになってしまうため、Stackを利用しない方法に修正することを強く推奨**します。<br />

このチェックも**結果としてgapが0になる**場合ではなく、**gapが0に固定されている**場合が対象です。

```jsx
// gap変数が仮に0にしかならない場合でもOK
<Stack gap={gap}>{any}</Stack>

// gap属性に0が直接指定されているためNG
<Stack gap={0}>{any}</Stack>
```

### Headingの子要素、FormControlのlabel属性、Fieldsetのlegend属性にLayoutsに属するコンポーネントを設置するとエラー

Headingの子要素、FormControlのlabel属性、Fieldsetのlegend属性にLayoutsに属するコンポーネントを設置するとエラーになります。<br />
Heading, FormControl, Fieldsetには要素を配置するための属性が用意されています。<br />
チェックに引っかかるパターンとして多くあるのは `見出しの左右にアイコンを設置する` 目的のためClusterを利用する、というものですがこれらはicon属性を利用することで実装可能です。<br />

例外として**見出しの上下にサブ見出しを設置したい**という要求に対応できるようStackは設置することが可能です。<br />
その場合、Stackのas・もしくはforwardedAs属性に `span` を指定してください。<br />
`span` を指定する理由はLayoutsに属するコンポーネントは基本的にdiv要素で出力されるため、デフォルトのままではinvalidなhtmlになってしまうためです。

#### PageHeadingの場合はicon属性の案内をしない

`PageHeading`はhtml内に1つのみ設置される想定のコンポーネントのため、意図的に`icon`属性を公開していません。他の見出しとIconで差別化する必要性がないためです。<br />
そのため`PageHeading`の子要素にIcon・icon属性付きのTextが見つかった場合は、「icon属性を使ってください」という案内ではなく、**本来`PageHeading`を使うべきではない内容(別コンポーネントで表現するべき内容)をマークアップしている可能性が高い**という指摘になります。

```jsx
// PageHeadingにIconが必要な時点で、markupやUIデザインを見直すべき
<PageHeading><AnyIcon text="hoge" /></PageHeading>
```

### Checkbox, RadioButtonの子要素にLayoutsに属するコンポーネントを設置する場合エラー 

Checkbox, RadioButtonの子要素にLayoutsに属するコンポーネントを設置する場合エラーになります。<br />
設定したい場合、as・もしくはforwardedAs属性に `span` を指定してください。<br />
`span` を指定する理由はLayoutsに属するコンポーネントは基本的にdiv要素で出力されるため、デフォルトのままではinvalidなhtmlになってしまうためです。


## rules

```js
{
  rules: {
    'smarthr-ui/best-practice-for-layouts': 'error', // 'warn', 'off',
  },
}
```

## ❌ Incorrect

```jsx
// Cluster, Stackは子要素が複数存在する場合に利用するべきもののため
// 要素が単一の場合エラーになる
<Cluster>
  <div>
    hoge
  </div>
</Cluster>
<StyledStack>
  <Any />
</StyledStack>
```

```jsx
// centerをしたい場合、Centerコンポーネントを利用するべきなのでNG
<Cluster justify="center"><Any /></Cluster>
```

```jsx
// 異なるコンポーネント2つで構成されており、grow属性・inline属性がともに未設定のためNG
<Cluster><Avatar /><FormControl /></Cluster>
<Cluster><Text /><Button /></Cluster>
```

```jsx
// divに置き換え可能 or Stackの内部的なstyleを期待した実装になってしまうためNG
<Stack gap={0}>
  <Any />
  <Any />
</Stack>
```

```jsx
// Heading, FormControlのlabel, Fieldsetのlegendにsmarthr-ui/Layoutsに属するコンポーネントを設置するとエラー
<Heading><Cluster><AnyIcon /><Text /></Cluster></Heading>
<FormControl label={{
  text: <Text icon={<AnyIcon />}>hoge</Text>
}} />
<Fieldset legend={
  <Stack>
    <Text />
    <SubText />
  </Stack>
} />
```

```jsx
// PageHeadingにIconが必要な時点でmarkup・UIデザインを見直すべき(icon属性の案内はされない)
<PageHeading><AnyIcon text="hoge" /></PageHeading>
```

```jsx
// Checkbox, RadioButtonのchildrenにLayout系コンポーネントを設置する場合、as・forwardedAs属性にspanを指定していないければエラー
<AnyRadioButton><Cluster><A /><B /></Cluster></AnyRadioButton>
<RadioButtonPanel><AnyStack><A /><B /></AnyStack></RadioButtonPanel>
<CheckboxPanel><AnyStack><A /><B /></AnyStack></CheckboxPanel>
```

## ✅ Correct

```jsx
// 子が複数あるのでOK
<Cluster>
  <Any />
  <Any />
</Cluster>

<StyledStack>
  {flg ? 'a' : (
    <>
      <Any />
      <Any />
    </>
  )}
</StyledStack>
```

```jsx
// Cluster、かつ右寄せをしている場合は子一つでもOK
<Cluster justify="end">
  <Any />
</Cluster>
<Cluster justify="flex-end">
  <Any />
  <Any />
</Cluster>
```

```jsx
// grow属性を設定していればOK
<Cluster grow="start"><Avatar /><FormControl /></Cluster>

// inline属性を設定していればOK
<Cluster inline><Text /><Button /></Cluster>

// 同じコンポーネント同士の場合は対象外
<Cluster><Button /><Button /></Cluster>
```

```jsx
// Heading, FormControlのlabel, FieldsetのlegendにIconを設定したい場合はicon属性を利用する
<Heading icon={<AnyIcon />}><Text /></Heading>
<FormControl label={{
  text: <Text />,
  icon: <AnyIcon />,
}} />
```

```jsx
// Stackはas="span"、もしくはforwardedAs="span"を指定すれば利用できる
<Fieldset legend={
  <Stack as="span">
    <Text />
    <SubText />
  </Stack>
} />
<FormControl label={{
  text: (
   <AnyStack forwardedAs="span">
     <Text />
     <SubText />
   </AnyStack>
  ),
}} />
```

```jsx
// FormControl、Fieldsetで見出しの右側の領域に要素を設置する場合、statusLabels, subActionAreaを利用する
<FormControl
  label={<Text />}
  statusLabels={<RequiredLabel />}
  subActionArea={<HelpLink />}
/>
```

```jsx
// Checkbox, RadioButtonのchildrenにLayout系コンポーネントを設置する場合、as・forwardedAs属性にspanを指定する
<AnyRadioButton><Cluster as="span"><A /><B /></Cluster></AnyRadioButton>
<RadioButtonPanel><AnyStack forwardedAs="span"><A /><B /></AnyStack></RadioButtonPanel>
<CheckboxPanel><AnyStack forwardedAs="span"><A /><B /></AnyStack></CheckboxPanel>
```
