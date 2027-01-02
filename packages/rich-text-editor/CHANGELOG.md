# Changelog

## [0.3.0](https://github.com/kufu/smarthr-ui/compare/rich-text-editor-v0.2.4...rich-text-editor-v0.3.0) (2027-01-02)


### ⚠ BREAKING CHANGES

* **Icon:** FaChevron系・FaPen・FaPenToSquare・FaUserLarge・FaFloppyDiskのアイコンを削除する ([#7841](https://github.com/kufu/smarthr-ui/issues/7841))

### Features

* **eslint:** a11y-input-in-form-controlで、RichTextEditorを入力要素として扱う ([#7934](https://github.com/kufu/smarthr-ui/issues/7934)) ([b954272](https://github.com/kufu/smarthr-ui/commit/b954272df9d8fa1cd285390b1c1def38f9e7372b))
* **eslint:** label・legend要素の中に操作可能な要素を配置することを禁止するルールを追加 ([#7893](https://github.com/kufu/smarthr-ui/issues/7893)) ([7b8892e](https://github.com/kufu/smarthr-ui/commit/7b8892e4669f3384ff3c88e4d5ef944006b667a7))
* peerDependenciesのreact-intlに、12系を追加 ([#7960](https://github.com/kufu/smarthr-ui/issues/7960)) ([2b7c2e1](https://github.com/kufu/smarthr-ui/commit/2b7c2e11080a00a369565629e25b16f314a3a2de))


### Bug Fixes

* **RichTextEditor:** 埋め込んだYouTube動画のiframeに、支援技術が内容を判別するための名前が無い問題を修正 ([#7909](https://github.com/kufu/smarthr-ui/issues/7909)) ([14644f1](https://github.com/kufu/smarthr-ui/commit/14644f1136294a7d66d76563ef3ac077bac0989c))
* **RichTextEditor:** 本文中のリンクの文字色を、TextLinkの表示に揃える ([#7950](https://github.com/kufu/smarthr-ui/issues/7950)) ([cb464a6](https://github.com/kufu/smarthr-ui/commit/cb464a6e0e365a77fe0a6f71ed3dd591f1a5876b))


### Code Refactoring

* **Icon:** FaChevron系・FaPen・FaPenToSquare・FaUserLarge・FaFloppyDiskのアイコンを削除する ([#7841](https://github.com/kufu/smarthr-ui/issues/7841)) ([18ce115](https://github.com/kufu/smarthr-ui/commit/18ce115c06019865f7f83f378ecb44d35115bbe9))

## [0.2.4](https://github.com/kufu/smarthr-ui/compare/rich-text-editor-v0.2.3...rich-text-editor-v0.2.4) (2026-12-28)


### Bug Fixes

* **RichTextEditor:** HTML で読み込んだ空行が 2 行分になり、画像の前に余分な空行ができる不具合を修正する ([#7759](https://github.com/kufu/smarthr-ui/issues/7759)) ([ac86696](https://github.com/kufu/smarthr-ui/commit/ac86696788276fb24487364e88d7d4ef4f8a69a2))

## [0.2.3](https://github.com/kufu/smarthr-ui/compare/rich-text-editor-v0.2.2...rich-text-editor-v0.2.3) (2026-12-24)


### Features

* **DraggableArea:** ModelessDialogをDraggableAreaとしてDialog外に独立させる ([#7713](https://github.com/kufu/smarthr-ui/issues/7713)) ([11ddf48](https://github.com/kufu/smarthr-ui/commit/11ddf48a4fa31383ba7537061068911f07697e79))


### Bug Fixes

* **RichTextViewer:** Enter だけで作った空行が表示されない不具合を修正する ([#7758](https://github.com/kufu/smarthr-ui/issues/7758)) ([9a6ba1a](https://github.com/kufu/smarthr-ui/commit/9a6ba1a8a793f5c61f11cad1b56124904000a147))

## [0.2.2](https://github.com/kufu/smarthr-ui/compare/rich-text-editor-v0.2.1...rich-text-editor-v0.2.2) (2026-12-18)


### Features

* **Scroller:** asに指定した要素に連動してref・イベントの型が決まるようにする ([#7719](https://github.com/kufu/smarthr-ui/issues/7719)) ([7ae6bb1](https://github.com/kufu/smarthr-ui/commit/7ae6bb1b716bd01ab49699b0a79c2e17d2557218))


### Bug Fixes

* moduleResolutionがnodenext/node16の利用側で型定義が解決できない問題を修正 ([#7741](https://github.com/kufu/smarthr-ui/issues/7741)) ([15d190e](https://github.com/kufu/smarthr-ui/commit/15d190ebab38c0f407c0a515ad56eecccbc85b06))
* **RichTextEditor:** overflow領域のキーボード操作性を改善する ([#7696](https://github.com/kufu/smarthr-ui/issues/7696)) ([e83ea4f](https://github.com/kufu/smarthr-ui/commit/e83ea4f92c026ae0d0e6036fc6870415687abb5e))

## [0.2.1](https://github.com/kufu/smarthr-ui/compare/rich-text-editor-v0.2.0...rich-text-editor-v0.2.1) (2026-12-03)


### Features

* **RichTextEditor:** 段落・見出し・リストに幅全体の背景色を付けられるようにする ([#7656](https://github.com/kufu/smarthr-ui/issues/7656)) ([ddb47de](https://github.com/kufu/smarthr-ui/commit/ddb47def1ea3b7b45ef09ce037feea39fd160c11))

## [0.2.0](https://github.com/kufu/smarthr-ui/compare/rich-text-editor-v0.1.2...rich-text-editor-v0.2.0) (2026-11-26)


### ⚠ BREAKING CHANGES

* Reactの最低要求バージョンを19.2.0に引き上げる ([#7590](https://github.com/kufu/smarthr-ui/issues/7590))

### Features

* **RichTextEditor:** アップロード済みの動画を本文に埋め込めるようにする ([#7558](https://github.com/kufu/smarthr-ui/issues/7558)) ([16170dd](https://github.com/kufu/smarthr-ui/commit/16170dd3cb4da714206650b31ea92944e8be0247))
* **RichTextEditor:** スラッシュコマンドでブロックと色を挿入できるようにする ([#7559](https://github.com/kufu/smarthr-ui/issues/7559)) ([808a959](https://github.com/kufu/smarthr-ui/commit/808a95937d224305a5909a639ef361746934dbad))
* **RichTextEditor:** ブロックを移動・複製・削除・変換できるようにする ([#7579](https://github.com/kufu/smarthr-ui/issues/7579)) ([bb2d622](https://github.com/kufu/smarthr-ui/commit/bb2d6225573f0b268c7278cdf78d5eefb0368a58))


### Bug Fixes

* ブラウザの自動翻訳機能によるクラッシュを防ぐSafeBrowserTranslationとそれを検知するESLintルールを追加する ([#7642](https://github.com/kufu/smarthr-ui/issues/7642)) ([9ee78d9](https://github.com/kufu/smarthr-ui/commit/9ee78d98c82ea6c8af3e581738635f06184cd3e6))


### Miscellaneous Chores

* Reactの最低要求バージョンを19.2.0に引き上げる ([#7590](https://github.com/kufu/smarthr-ui/issues/7590)) ([0be6e21](https://github.com/kufu/smarthr-ui/commit/0be6e217ab2b6530abbfed786fa81db476037121))

## [0.1.2](https://github.com/kufu/smarthr-ui/compare/rich-text-editor-v0.1.1...rich-text-editor-v0.1.2) (2026-11-19)


### Features

* best-practice-for-functions-depsでfunctionsと同スコープのuseCallback使用を禁止する ([#7588](https://github.com/kufu/smarthr-ui/issues/7588)) ([cc7c3b7](https://github.com/kufu/smarthr-ui/commit/cc7c3b7d5b4e0e9b27b2b598da3450e7642223c0))
* best-practice-for-use-latestにlatestプロパティの即時代入キャプチャ検知を追加する ([#7584](https://github.com/kufu/smarthr-ui/issues/7584)) ([8dcd34c](https://github.com/kufu/smarthr-ui/commit/8dcd34ceb59cbd4cb4d3b1191320c0dac5bfa0fa))
* functionsのuseMemo依存配列を検知するESLintルールを追加する ([#7583](https://github.com/kufu/smarthr-ui/issues/7583)) ([02ace01](https://github.com/kufu/smarthr-ui/commit/02ace01a0fbec583beca333ed96578bb1def56e2))

## [0.1.1](https://github.com/kufu/smarthr-ui/compare/rich-text-editor-v0.1.0...rich-text-editor-v0.1.1) (2026-11-12)


### Bug Fixes

* **RichTextViewer:** ブロックの間隔・空白・コードブロックの表示をエディタとそろえる ([#7537](https://github.com/kufu/smarthr-ui/issues/7537)) ([5321430](https://github.com/kufu/smarthr-ui/commit/53214303c6d58b6aa5f08f51a420fd7aacf16f8e))

## 0.1.0 (2026-11-10)


### Features

* **RichTextEditor:** Tiptapベースのリッチテキストエディタを追加 ([#6269](https://github.com/kufu/smarthr-ui/issues/6269)) ([8540d4f](https://github.com/kufu/smarthr-ui/commit/8540d4f2b433a7347482d41e24bd78a27a9c84c7))


### Miscellaneous Chores

* リリースバージョンを99.6.1に固定する（再送） ([6efa754](https://github.com/kufu/smarthr-ui/commit/6efa754b5be397a74f5893c5f2a6ae222ac20349))
