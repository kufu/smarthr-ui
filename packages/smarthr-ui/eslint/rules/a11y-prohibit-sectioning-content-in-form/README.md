# smarthr-ui/a11y-prohibit-sectioning-content-in-form

form, fieldset, smarthr-ui/Fieldset 以下でSectioningContent(section, aside, article, nav)が利用されている場合、smarthr-ui/Fieldsetに置き換えることを促すルールです。

fieldset要素・legend要素の直接利用は、[smarthr-ui/a11y-input-in-form-control](../a11y-input-in-form-control) で禁止しています。

## なぜSectioninContent要素ではなく、Fieldsetを使うことを推奨するのか

このルールは適用することでマークアップの方針が定められ、利用者の利便性を上げることを目的にしています。

前提としてスクリーンリーダーなど、一部ブラウザには要素の種類毎にジャンプする機能が存在します。<br />
(例: h1~h6の見出し要素のみに連続して移動できる等)

またSectioninContent要素は基本的に子孫にHeadingを保つ必要があります。

フォーム内で`SectioningContent>heading` と `fieldset>legend` 混在した場合、スクリーンリーダーのジャンプ機能を利用する際**headingだけ、legendだけなど特定の要素毎にジャンプしてしまう**ため**フォーム内の要素を見落としてしまう可能性**が高くなります。<br />
仮に見落とさなかったとしても都度ジャンプ先を切り替える必要性が生じ、ユーザーの利便性を著しく損ないます。<br />
そのため基本的に同一フォーム内でheadingとlegend・label要素を混在させることは非推奨です。<br />

**フォーム内でlegend・label要素を利用しないことはa11yの観点からは不可能なため、SectioningContent+Heading要素は利用しないことを推奨しています**。

### 内部に入力要素を持たない場合もFieldsetでマークアップすることは問題ないのか？

前提として**Fieldsetが出力するfieldset要素は、内部に入力要素を含まない場合でもvalidであり、利用可能**です。<br />
formとしてマークアップされている要素の子要素として存在する場合、見出し・説明文などもフォームを構成する一要素である、という思想のルールになっています。

## ファイルのパスによる判定について

このルールは、ファイルのパス（ディレクトリ名・ファイル名）からも、フォームを構成するコンポーネントかどうかを判定します。

判定に使うのは、ファイルが属するパッケージ（ファイルから祖先へ辿って、最初に `package.json` があるディレクトリ）より下のパスです。パッケージより上のディレクトリ名（リポジトリを置いている場所など）は、判定に使いません。`package.json` が見つからない場合は、パス全体を判定に使います。

lintを実行するディレクトリや、`tsconfig.json` の設定には依存しません。

### `package.json` を追加・削除した場合

パッケージの境界は、lintのプロセスが終了するまで保持されます。エディタの拡張機能など、プロセスが残り続ける環境で `package.json` を追加・削除した場合は、ESLintのプロセス（エディタの拡張機能）を再起動してください。コマンドでの実行は、実行のたびに判定されるため、影響はありません。

### `package.json` をパッケージ以外の目的で置いている場合

`package.json` があるディレクトリは、すべてパッケージの境界として扱います。ディレクトリの入口を指定するためなどの目的で、コンポーネントのディレクトリに `package.json` を置いている場合、そのディレクトリより上の名前は判定に使われません。

```
src/components/Form/Inner/package.json  ← 入口を指定するためのpackage.json
src/components/Form/Inner/Body.tsx      ← 判定に使われるのは Body だけ（Form・Inner は使われない）
```

## rules

```js
{
  rules: {
    'smarthr-ui/a11y-prohibit-sectioning-content-in-form': 'error', // 'warn', 'off'
  },
}
```

## ❌ Incorrect

```jsx
// form要素以下にSectionが存在するためNG
const AnyComponent = <form>
  <Section>
    <Heading>ANY TITLE.</Heading>
  </Section>
</form>
```

```jsx
// Fieldset以下にAsideが存在するためNG
const AnyComponent = <Fieldset>
  <Aside>
    <Heading>ANY TITLE.</Heading>
  </Aside>
</Fieldset>
```

```jsx
// ファイル名、もしくは所属するディレクトリがform, fieldsetなどフォームに関連する名称になっている場合
// 内部でArticleを使っているとNG
const AnyComponent = <>
  <Article>
    <Heading>ANY TITLE.</Heading>
  </Article>
</>
```

## ✅ Correct

```jsx
// form内でSectioningContentを利用していないのでOK
const AnyComponent = (
  <form>
    <Fieldset title="ANY TITLE.">
      Hoge.
      <Fieldset title="ANY TITLE.">
        Fuga.
        <FormControl  title="ANY TITLE.">
          Piyo.
        </FormControl>
      </Fieldset>
    </Fieldset>
  </form>
)
```
