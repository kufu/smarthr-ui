# smarthr-ui/best-practice-for-remote-trigger-dialog

RemoteDialogTriggerと、それに対応するDialog（ActionDialog・FormDialog・MessageDialog・ModelessDialog）のベストプラクティスをチェックするルールです。

## なぜリテラル文字列が必要なのか

RemoteDialogTriggerとActionDialogなどのDialogは、`id`と`targetId`を使って対応関係を定義します。リテラル文字列を使うことで、DialogとTriggerが指すIDは常に一意の文字列になり、コード検索などで簡単に紐づく対象を見つけることができます。

変数を使うと、異なる変数名や生成方法が使われることで、紐づくTriggerとDialogを調べることが困難になる場合があります。

```jsx
// NG: 変数を使った例 - 異なるファイルで異なる変数名
// fileA.tsx
const dialogId = 'help_dialog'
<RemoteDialogTrigger targetId={dialogId}>open</RemoteDialogTrigger>

// fileB.tsx
const id = 'help_dialog'
<ActionDialog id={id}>content</ActionDialog>

// この場合、"help_dialog"で検索しても変数名しかヒットせず、
// 対応するTriggerとDialogを見つけることが困難
```

```jsx
// OK: リテラル文字列を使った例
// fileA.tsx
<RemoteDialogTrigger targetId="help_dialog">open</RemoteDialogTrigger>

// fileB.tsx
<ActionDialog id="help_dialog">content</ActionDialog>

// "help_dialog"で検索すれば、対応するTriggerとDialogが両方見つかる
```

### ベストプラクティス：Dialogは1つ、Triggerは複数

複数アイテム毎（例: 従業員一覧）にDialogをレンダリングするのではなく、Dialogは一つでTriggerが複数になるようにロジックを組むことがベストプラクティスです。

```jsx
// NG: 各従業員ごとにDialogを作成（パフォーマンス上問題）
{employees.map(employee => (
  <>
    <RemoteDialogTrigger targetId={`employee-${employee.id}`}>
      詳細
    </RemoteDialogTrigger>
    <ActionDialog id={`employee-${employee.id}`}>
      {employee.name}の詳細
    </ActionDialog>
  </>
))}

// OK: Dialogは1つ、Triggerが複数（Dialogのレンダリングは高コストのため、一つにまとめる）
{employees.map(employee => (
  <RemoteDialogTrigger
    targetId="employee_detail"
    onClick={() => setSelectedEmployee(employee)}
  >
    詳細
  </RemoteDialogTrigger>
))}
<ActionDialog id="employee_detail">
  {selectedEmployee?.name}の詳細
</ActionDialog>
```

Dialogのレンダリングは高コストのため、一つにまとめることでパフォーマンスが向上します。そのため、「何のためのダイアログか」を表すid属性（`employee_detail`）はプロダクト内で常に一意になります。アイテムのidなどの変数を使わずとも一意の文字列を指定でき、リテラル文字列で統一的に管理することが適切です。

## 対象

- `RemoteDialogTrigger`（名前の末尾が一致するコンポーネントを含む）の `targetId` 属性
- `ActionDialog`・`FormDialog`・`MessageDialog`・`ModelessDialog` の `id` 属性
  - 名前が完全に一致するコンポーネントのみが対象です。`ControlledActionDialog` や `StepFormDialog` は対象になりません

いずれも、コンポーネント自身の属性のみをチェックします（`actionButton` などに渡した要素の `id` 属性は対象になりません）。

## rules

```js
{
  rules: {
    'smarthr-ui/best-practice-for-remote-trigger-dialog': 'error', // 'warn', 'off'
  },
}
```

## ❌ Incorrect

```js
<RemoteDialogTrigger targetId={id}>open.</RemoteDialogTrigger>
<ActionDialog {...args} id={'hoge'}>content.</ActionDialog>
```

## ✅ Correct


```js
<RemoteDialogTrigger targetId="help_dialog">open.</RemoteDialogTrigger>
<ActionDialog {...args} id="help_dialog">content.</ActionDialog>
```
