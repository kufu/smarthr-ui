# smarthr-ui/best-practice-for-default-props

smarthr-uiコンポーネントで、デフォルト値と同じ値が指定されているpropsを削除するよう促します。

## なぜこのルールが必要なのか

コンポーネントのpropsにデフォルト値と同じ値を明示的に指定することは冗長であり、以下の問題があります：

1. **コードの可読性低下**: 不要なpropsが増えると、本当に重要な設定が埋もれてしまう
2. **メンテナンス性の低下**: デフォルト値が変更された場合、明示的に指定されている箇所を全て確認・修正する必要がある
3. **コードの冗長性**: 省略できる記述を書くことで、コード量が増える

このルールにより、デフォルト値と同じpropsを自動的に検出・削除できます。

## 対象コンポーネント

### Layout

**Center**
- `as="div"`

**Cluster**
- `as="div"`
- `inline={false}`
- `gap={0.5}`

**Container**
- `size="DEFAULT"`

**Reel**
- `as="div"`
- `gap={0.5}`
- `padding={0}`

**Stack**
- `as="div"`
- `inline={false}`
- `gap={1}`

### その他

**Accordion**
- `iconPosition="left"`
- `expandableMultiply={true}`

**AnchorButton**
- `size="M"`
- `wide={false}`
- `variant="secondary"`

**Balloon**
- `as="div"`

**Button**
- `type="button"`
- `size="M"`
- `wide={false}`
- `variant="secondary"`
- `loading={false}`

**DropdownCloser**
- `as="div"`

**DropZone**
- `multiple={true}`（内部実装の`ActualDropZone`側のデフォルト値だが、`DropZone`からそのまま伝播するため対象に含める）

**Heading**
- `type="sectionTitle"`

**InformationPanel**
- `type="info"`

**LiveRegion**
- `announceDelay={100}`
- `role="status"`

**Loader**
- `size="M"`
- `type="primary"`

**DraggableArea / ModelessDialog**
- `resizable={false}`

**MultiCombobox**
- `disableFiltering={false}`

**PageHeading**
- `autoPageTitle={true}`
- `size="XL"`

**ResponseMessage**
- `status="info"`

**Scroller**
- `direction="vertical"`
- `styleType="auto"`

**SegmentedControl**
- `size="M"`

**SideMenu**
- `elementAs="ul"`

**SideNav**
- `size="M"`

**SingleCombobox**
- `disableFiltering={false}`

**SmartHRAILogo**
- `compact={true}`

**StatusLabel**
- `type="grey"`
- `bold={false}`

**TabItem**
- `selected={false}`

**Table**
- `reel={true}`

**Textarea**
- `autoResize={false}`
- `rows={2}`

**Tooltip**
- `type="description"`
- `ariaDescribedbyTarget="wrapper"`

**VisuallyHiddenText**
- `as="span"`

### as属性について

`as` 属性で既定の要素と同じ要素を指定しても、出力されるマークアップは変わりません。<br />
不要な指定は「既定とは別の要素にしている」という誤解を生むため、省略してください。

- 既定が `div` のコンポーネント: `Balloon` / `Center` / `Cluster` / `DropdownCloser` / `Panel` / `Reel` / `Scroller` / `Stack`
- 既定が `span` のコンポーネント: `VisuallyHiddenText`

以下のコンポーネントは対象外です。

- `Text`: 既定の要素が `emphasis` 属性の有無によって `em` / `span` に変わるため、`as="span"` が意味を持つ場合があります
- `Section` / `Article` / `Aside` / `Nav`: 出力する要素ごとに別のコンポーネントになっており、`as` 属性を受け取りません

`as={Component}` のように値が静的に決まらない場合はチェックしません。

## options

### defaultProps

独自のコンポーネントやsmarthr-uiの他のコンポーネントのデフォルト値を追加・上書きできます。

```js
{
  "smarthr-ui/best-practice-for-default-props": ["error", {
    "defaultProps": {
      "Button": {
        "size": "default",
        "variant": "primary"
      },
      "Stack": {
        "gap": 2  // 既存のデフォルト値(1)を上書き
      }
    }
  }]
}
```

## rules

このルールは `--fix` オプションでの自動修正に対応しています。

```js
{
  rules: {
    'smarthr-ui/best-practice-for-default-props': 'error', // 'warn', 'off'
  },
}
```

### 自動修正されないケース

スプレッド属性より後ろにある属性は、それより前にあるスプレッドの値を上書きしている可能性があるため、報告だけを行い、自動修正しません。

```jsx
// props.type が "submit" の場合、type="button" を削除すると挙動が変わるため、自動修正しない
<Button {...props} type="button">ボタン</Button>

// スプレッドより前にある場合は、削除しても結果が変わらないため、自動修正する
<Button type="button" {...props}>ボタン</Button>
```

報告された場合は、次のいずれかで対応してください。

- それより前にあるスプレッド属性のいずれも、同じpropを含まない場合: 属性を削除する
- スプレッド属性の値を意図して上書きしている場合: `eslint-disable-next-line` で理由を明示する

## ❌ Incorrect

```tsx
// Layout
<Stack as="div" inline={false} gap={1}>...</Stack>
<Cluster inline={false} gap={0.5}>...</Cluster>
<Reel gap={0.5} padding={0}>...</Reel>
<Container size="DEFAULT">...</Container>

// その他
<Heading type="sectionTitle">Title</Heading>
<Button type="button" size="M" wide={false} variant="secondary" loading={false}>
  Click
</Button>
<Loader size="M" type="primary" />
<Table reel={true}>...</Table>
<Tooltip type="description" ariaDescribedbyTarget="wrapper" message="hint">...</Tooltip>
<Panel as="div">...</Panel>
<Scroller as="div">...</Scroller>
<VisuallyHiddenText as="span">...</VisuallyHiddenText>
```

## ✅ Correct

```tsx
// デフォルト値は省略
<Stack>...</Stack>
<Cluster>...</Cluster>
<Reel>...</Reel>
<Container>...</Container>
<Heading>Title</Heading>
<Button>Click</Button>
<Loader />
<Table>...</Table>
<Tooltip message="hint">...</Tooltip>
<Panel>...</Panel>
<Scroller>...</Scroller>
<VisuallyHiddenText>...</VisuallyHiddenText>

// デフォルト値と異なる値を指定する場合は必要
<Stack as="section" inline gap={2}>...</Stack>
<Cluster gap={1}>...</Cluster>
<Reel gap={1} padding={1}>...</Reel>
<Container size="S">...</Container>
<Heading type="screenTitle">Title</Heading>
<Button variant="primary" size="S" wide loading>
  Click
</Button>
<Panel as="aside">...</Panel>
<VisuallyHiddenText as="div">...</VisuallyHiddenText>
```

## 参考

デフォルト値は以下のsmarthr-uiソースコードから取得しています：

### Layout
- [Center.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Layout/Center/Center.tsx)
- [Cluster.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Layout/Cluster/Cluster.tsx)
- [Container.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Layout/client/Container/Container.tsx)
- [Reel.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Layout/Reel/Reel.tsx)
- [Stack.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Layout/Stack/Stack.tsx)

### その他
- [Accordion.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Accordion/client/Accordion.tsx)
- [AnchorButton.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Button/AnchorButton.tsx)
- [Button.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Button/Button.tsx)
- [ControlledTooltip.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Tooltip/ControlledTooltip.tsx)（`Balloon`という名前で公開しています）
- [DropdownCloser.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Dropdown/DropdownCloser.tsx)
- [DropZone.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/DropZone/DropZone.tsx) / [ActualDropZone.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/DropZone/client/ActualDropZone.tsx)
- [Heading.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Heading/client/Heading.tsx)
- [InformationPanel.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/InformationPanel/client/InformationPanel.tsx)
- [LiveRegion.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/LiveRegion/client/LiveRegion.tsx)
- [Loader.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Loader/Loader.tsx)
- [DraggableArea.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/DraggableArea/client/DraggableArea.tsx)（`ModelessDialog`は`DraggableArea`のalias）
- [MultiCombobox.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Combobox/client/MultiCombobox/MultiCombobox.tsx)
- [PageHeading.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Heading/client/PageHeading/PageHeading.tsx)
- [Panel.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Panel/Panel.tsx)
- [Portal.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Portal/client/Portal.tsx)
- [ResponseMessage.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/ResponseMessage/ResponseMessage.tsx)
- [Scroller.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Scroller/client/Scroller.tsx)
- [SegmentedControl.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/SegmentedControl/client/SegmentedControl.tsx)
- [SideMenu.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/SideMenu/SideMenu.tsx)
- [SideNav.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/SideNav/SideNav.tsx)
- [SingleCombobox.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Combobox/client/SingleCombobox/SingleCombobox.tsx)
- [SmartHRAILogo.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/SmartHRAILogo/SmartHRAILogo.tsx)
- [StatusLabel.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/StatusLabel/StatusLabel.tsx)
- [TabItem.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/TabBar/client/TabItem.tsx)
- [Table.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Table/Table.tsx)
- [Textarea.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Textarea/client/Textarea.tsx)
- [Tooltip.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/Tooltip/client/Tooltip.tsx)
- [VisuallyHiddenText.tsx](https://github.com/kufu/smarthr-ui/blob/master/packages/smarthr-ui/src/components/VisuallyHiddenText/VisuallyHiddenText.tsx)
