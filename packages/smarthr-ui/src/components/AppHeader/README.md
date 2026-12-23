## このコンポーネントについて

props を埋めていくだけで良い感じに共通のヘッダー/ナビゲーションの UI が組み立てられるコンポーネントです。

## どのように使うのか

`types.ts` にある HeaderProps というのが最終的な props なのであり、これらを穴埋めしていくことになります。
`xxxAdditionalContent` 以外の props は積極的に埋めてください。

```ts
type HeaderProps = ComponentPropsWithRef<typeof Header> & {
  locale?: LocaleProps | null
  enableNew?: boolean
  appName?: ReactNode
  schoolUrl?: string | null
  helpPageUrl?: string | null
  userInfo?: UserInfoProps | null
  desktopAdditionalContent?: ReactNode
  navigations?: Navigation[] | null
  desktopNavigationAdditionalContent?: ReactNode
  releaseNote?: ReleaseNoteProps | null
  features?: Array<Launcher['feature']>
  fetchFeatures?: () => Promise<Array<Launcher['feature']>>
  mobileAdditionalContent?: ReactNode
}
```

下記に、少し特殊な動きをするものやパッと見分かりづらいであろうと思われる props だけ補足説明を書きます。

- `tenants`
  - デスクトップ表示時
    - Header コンポーネントと同じです。
  - モバイル表示時
    - ハンバーガーメニューが表示されている場合はメニューの中に、そうでない場合はデスクトップ表示時と同じ箇所 (ロゴの横) に表示されます。
    - もし既存の独自実装ハンバーガーメニュー内にテナント選択の UI があるなどの理由で「ハンバーガーメニューは表示しないがモバイル表示時にヘッダーにテナント選択の UI を表示したくない」という場合は、ウィンドウサイズが 751px 以下のときに tenants props に undefined を渡すようにしてください。
- `navigations`
  - ヘッダーの下にナビゲーションが表示されるようになります。
  - AppNavi コンポーネントの buttons props とほぼ同じ型のデータを取ります。
  - AppNavi コンポーネントの buttons にはなかった、ドロップダウン内でのナビゲーションのグルーピングができるようになっています。
    - storybook の「VRT Navigation Dropdown Group」を参考にしてください。
  - **navigations props に値が渡されているときのみ、モバイル表示時にハンバーガーメニューが表示されます。独自実装の ハンバーガーメニューが存在する場合は、navigations props を利用するタイミングで移行してください。**
- `features` / `fetchFeatures`
  - どちらもアプリランチャー（ヘッダーの「アプリ」ボタン）に表示するアプリ一覧を渡す props です。
  - `fetchFeatures` を指定すると、アプリランチャーを開いたタイミング（デスクトップの「アプリ」ボタン押下 / モバイルの「アプリ一覧」タップ）で呼び出してアプリ一覧を取得します（遅延ロード）。取得中は Loader、失敗時はエラーメッセージを表示し、失敗時は次にランチャーを開いたときに再試行します。
  - `fetchFeatures` を指定した場合、`features` は無視されます。
  - デスクトップ・モバイルのどちらから開いても呼び出しは1回だけで、初回取得に成功した結果は同一マウント中キャッシュされます。
- `desktopAdditionalContent`
  - ユーザー名をクリックしたときのドロップダウンの、「個人設定」の下に入れたいものがある場合に使います。
  - 見た目の共通化のため、乱用は避けてください
- `desktopNavigationAdditionalContent`
  - ナビゲーション内で右寄せ、かつリリースノートの左側に入れたい物がある場合に使います。
  - 見た目の共通化のため、乱用は避けてください
- `mobileAdditionalContent`
  - モバイル表示時に、メニュー内に何か追加で起きたいものがある場合に使います。
  - 見た目の共通化のため、乱用は避けてほしいですが、もし何かしらのパーツを配置する必要がある場合は、デザイナーと相談しながら実装してください。

## デスクトップ表示とモバイル表示の切り替えについて

- 基本的に画面幅に応じて、CSS のメディアクエリで切り替わります。SSR でもレイアウトシフトは発生しません。
- 表示を固定したい場合は、`EnvironmentProvider` で `mobile` を指定してください。ヘッダーだけを固定したい場合は、AppHeader だけを囲みます。

```tsx
// 常にモバイル表示にする
<EnvironmentProvider environment={{ mobile: true }}>
  <AppHeader {...props} />
</EnvironmentProvider>
```

- 特定の条件のときだけ固定したい場合は、それ以外のときに `false` ではなく `undefined` を指定してください。`false` を指定すると、狭い画面でもデスクトップ表示になります。
  - サーバー側で判定できない条件を使う場合、ハイドレーション後に表示が切り替わることがあります。

```tsx
// タッチ端末では常にモバイル表示にし、それ以外では画面幅に応じて切り替える
<EnvironmentProvider environment={{ mobile: isTouchDevice || undefined }}>
  <AppHeader {...props} />
</EnvironmentProvider>
```

## 多言語対応について

- コンポーネント側で辞書を持っているので、`locale` の props を埋めると内部的に持っているテキストは翻訳されます。
- 外部から渡すテキストはアプリケーション側で翻訳されたものを渡すようにしてください。
