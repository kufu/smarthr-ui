# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [106.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v105.5.0...smarthr-ui-v106.0.0) (2027-01-02)


### ⚠ BREAKING CHANGES

* **TextLink:** hrefに空文字列を指定した場合に、href属性として出力する ([#7945](https://github.com/kufu/smarthr-ui/issues/7945))
* **Combobox:** 検索文字列がquery_付きの名前でFormDataに含まれてしまう問題を修正 ([#7842](https://github.com/kufu/smarthr-ui/issues/7842))
* 非推奨のBase/BaseColumnを削除する ([#7488](https://github.com/kufu/smarthr-ui/issues/7488))
* **Accordion:** AccordionPanelをAccordionにリネームする ([#7380](https://github.com/kufu/smarthr-ui/issues/7380))
* **Icon:** FaChevron系・FaPen・FaPenToSquare・FaUserLarge・FaFloppyDiskのアイコンを削除する ([#7841](https://github.com/kufu/smarthr-ui/issues/7841))

### Features

* **eslint:** a11y-input-in-form-controlで、fieldset要素の直接利用を禁止する ([#7885](https://github.com/kufu/smarthr-ui/issues/7885)) ([7a4a695](https://github.com/kufu/smarthr-ui/commit/7a4a69572ccbab448afd002a6722b9549115cda2))
* **eslint:** a11y-input-in-form-controlで、RichTextEditorを入力要素として扱う ([#7934](https://github.com/kufu/smarthr-ui/issues/7934)) ([b954272](https://github.com/kufu/smarthr-ui/commit/b954272df9d8fa1cd285390b1c1def38f9e7372b))
* **eslint:** label・legend要素の中に操作可能な要素を配置することを禁止するルールを追加 ([#7893](https://github.com/kufu/smarthr-ui/issues/7893)) ([7b8892e](https://github.com/kufu/smarthr-ui/commit/7b8892e4669f3384ff3c88e4d5ef944006b667a7))
* **eslint:** legend要素の直接利用と、styled-componentsでのfieldset・legend要素の指定を禁止する ([#7889](https://github.com/kufu/smarthr-ui/issues/7889)) ([bd5a496](https://github.com/kufu/smarthr-ui/commit/bd5a49648486974e785a434e1c14d597ac0650ea))
* **LiveRegion:** roleに指定できる値をstatus・alertに限定する ([#7978](https://github.com/kufu/smarthr-ui/issues/7978)) ([c833b23](https://github.com/kufu/smarthr-ui/commit/c833b2349b95b7a914e849d23fd1dbd854d009ad))
* **LiveRegion:** テキストの変化をスクリーンリーダーに確実に通知するLiveRegionコンポーネントを公開する ([#7974](https://github.com/kufu/smarthr-ui/issues/7974)) ([b951a4c](https://github.com/kufu/smarthr-ui/commit/b951a4ce3c286f3d1fc1dd19d99c5b71a11ae605))
* peerDependenciesのreact-intlに、12系を追加 ([#7960](https://github.com/kufu/smarthr-ui/issues/7960)) ([2b7c2e1](https://github.com/kufu/smarthr-ui/commit/2b7c2e11080a00a369565629e25b16f314a3a2de))


### Bug Fixes

* **Button:** アイコンのみのButtonをloadingにすると、ボタンの名前と処理中の通知が失われる問題を修正 ([#7905](https://github.com/kufu/smarthr-ui/issues/7905)) ([c3568fb](https://github.com/kufu/smarthr-ui/commit/c3568fb1b3d02712978cb6a9bab85ea8b04d4507))
* **Combobox:** listboxの中に、選択肢以外の要素(該当なし・読み込み中の表示など)が出力される問題を修正 ([#7906](https://github.com/kufu/smarthr-ui/issues/7906)) ([18c653a](https://github.com/kufu/smarthr-ui/commit/18c653ac88cc083051735126966e378e7ba26897))
* **Combobox:** 検索文字列がquery_付きの名前でFormDataに含まれてしまう問題を修正 ([#7842](https://github.com/kufu/smarthr-ui/issues/7842)) ([d46a985](https://github.com/kufu/smarthr-ui/commit/d46a9850fccf588e8b95796c2b6d6fe6ea45918c))
* **DropdownMenuButton:** hrefを持たないAnchorButtonがあると、矢印キーでの移動がそこで止まる問題を修正 ([#7933](https://github.com/kufu/smarthr-ui/issues/7933)) ([7ca99b6](https://github.com/kufu/smarthr-ui/commit/7ca99b6b308311c4e9ba2283ff33704616db1d8d))
* **eslint:** best-practice-for-layoutsで、Array.fromの第2引数で子を生成する場合を複数の子として扱う ([#7980](https://github.com/kufu/smarthr-ui/issues/7980)) ([99bf7a9](https://github.com/kufu/smarthr-ui/commit/99bf7a96be8e49088e7b368d363977e5f8367424))
* **Fieldset:** legendを非表示にした場合に、内包する要素の上に余白が出来てしまう問題を修正 ([#7887](https://github.com/kufu/smarthr-ui/issues/7887)) ([e12e9c2](https://github.com/kufu/smarthr-ui/commit/e12e9c214a56e1d1db4ec6e5f68822635b7dc7e4))
* **FileViewer:** react-pdfを11.1.0に更新し、追加された注釈のスタイルを反映 ([#7956](https://github.com/kufu/smarthr-ui/issues/7956)) ([92258d5](https://github.com/kufu/smarthr-ui/commit/92258d56b44fa1e97fa52b1db363731929b2d9b4))
* **FileViewer:** 別のファイルに切り替えたときに、読み込み中の表示に戻らない問題を修正 ([#7982](https://github.com/kufu/smarthr-ui/issues/7982)) ([10ad7f2](https://github.com/kufu/smarthr-ui/commit/10ad7f21c5569b3cbba94bee5bc58002d5cfc0c0))
* **SearchInput:** subActionAreaなどの操作可能な要素が、label要素の中に出力されてしまう問題を修正 ([#7890](https://github.com/kufu/smarthr-ui/issues/7890)) ([3dba5eb](https://github.com/kufu/smarthr-ui/commit/3dba5ebd219189f1b50524b957038dcfe2cda7c1))
* **StepFormDialog:** Escapeキーなどで閉じた場合に、次に開いたときステップが最初に戻らない問題を修正 ([#7962](https://github.com/kufu/smarthr-ui/issues/7962)) ([974beb1](https://github.com/kufu/smarthr-ui/commit/974beb1e0ffb164b40f68706b9db433f1b73f12c))
* **TabBar:** disabledReasonを指定したTabItemが、tabとして扱われない問題を修正 ([#7903](https://github.com/kufu/smarthr-ui/issues/7903)) ([de0e617](https://github.com/kufu/smarthr-ui/commit/de0e6173d29813a1066099d304747ad494da0302))
* **Textarea:** FormControlの中などに置いた場合に、下に意図しない余白ができる問題を修正 ([#7931](https://github.com/kufu/smarthr-ui/issues/7931)) ([d4ebc0d](https://github.com/kufu/smarthr-ui/commit/d4ebc0de9925f87c4ad103b8d85fd4f220c3b6ec))
* **Textarea:** maxLettersの文字数カウンタがStrictModeやActivityの再表示で0文字にリセットされる問題を修正する ([#7650](https://github.com/kufu/smarthr-ui/issues/7650)) ([fae27c1](https://github.com/kufu/smarthr-ui/commit/fae27c13d49f8b27f67e29aea5949e0473fcbdbb))
* **TextLink:** hrefに空文字列を指定した場合に、href属性として出力する ([#7945](https://github.com/kufu/smarthr-ui/issues/7945)) ([429ce63](https://github.com/kufu/smarthr-ui/commit/429ce63fa3a77b6061b1c65cf86f4fbdc50c183c))
* **TextLink:** hrefを持たないTextLink・AnchorButtonが無効であることを、支援技術に伝える ([#7941](https://github.com/kufu/smarthr-ui/issues/7941)) ([7116d30](https://github.com/kufu/smarthr-ui/commit/7116d305d34dc26659fcd8cfebc1a0301668c8ed))
* **WarekiPicker:** 入力要素をcomboboxにし、aria-expandedを指定できないroleで出力される問題を修正 ([#7904](https://github.com/kufu/smarthr-ui/issues/7904)) ([06ea451](https://github.com/kufu/smarthr-ui/commit/06ea451bdeff1364fd1b3803e3022acfeaaa18a7))


### Code Refactoring

* **Accordion:** AccordionPanelをAccordionにリネームする ([#7380](https://github.com/kufu/smarthr-ui/issues/7380)) ([8e86aa4](https://github.com/kufu/smarthr-ui/commit/8e86aa41e5807a5af3a0a137ac1730ca98719f33))
* **Icon:** FaChevron系・FaPen・FaPenToSquare・FaUserLarge・FaFloppyDiskのアイコンを削除する ([#7841](https://github.com/kufu/smarthr-ui/issues/7841)) ([18ce115](https://github.com/kufu/smarthr-ui/commit/18ce115c06019865f7f83f378ecb44d35115bbe9))
* 非推奨のBase/BaseColumnを削除する ([#7488](https://github.com/kufu/smarthr-ui/issues/7488)) ([d219e1a](https://github.com/kufu/smarthr-ui/commit/d219e1af8663b241f3d9c0f7597f9ea238b83841))

## [105.5.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v105.4.0...smarthr-ui-v105.5.0) (2026-12-28)


### Features

* **eslint:** a11y-clickable-element-has-textで、type="label"のTooltipの直接の子をテキストが設定されたものとして扱う ([#7857](https://github.com/kufu/smarthr-ui/issues/7857)) ([79c55b2](https://github.com/kufu/smarthr-ui/commit/79c55b2be76aa03715d961e97eb4543c1d721fd0))
* **eslint:** a11y-scroller-has-tabindexのscroll可能な要素・インタラクティブでない要素のチェックを、tabIndexの値がリテラル以外の場合にも対応させる ([#7832](https://github.com/kufu/smarthr-ui/issues/7832)) ([a910e17](https://github.com/kufu/smarthr-ui/commit/a910e17ed331998e83983a958900a1a28343da61))
* **eslint:** a11y-scroller-has-tabindexのtabIndexの値のチェックを、0, -1になることが確定している式だけ許容するように変更する ([#7828](https://github.com/kufu/smarthr-ui/issues/7828)) ([6e66d9d](https://github.com/kufu/smarthr-ui/commit/6e66d9d787dbc543b3c04df7454c57a101d86645))
* **eslint:** smarthr-ui/eslintをプラグインとして利用できるようにし、推奨設定を公開する ([#7847](https://github.com/kufu/smarthr-ui/issues/7847)) ([d713ea4](https://github.com/kufu/smarthr-ui/commit/d713ea44f81e6250ab92982e5edf8810f586f466))


### Bug Fixes

* **AppHeader:** アプリ検索のクリアボタンに代替テキストを設定する ([#7853](https://github.com/kufu/smarthr-ui/issues/7853)) ([2aeca85](https://github.com/kufu/smarthr-ui/commit/2aeca8551d0c81fa66459f7419b61901496f8d25))
* **CurrencyInput:** autoFocusを指定した際、フォーカス中にもかかわらずカンマ付きの値が表示されるのを修正する ([#7836](https://github.com/kufu/smarthr-ui/issues/7836)) ([1f60773](https://github.com/kufu/smarthr-ui/commit/1f60773267e75cf202ad469f4c111c112f27166a))
* **CurrencyInput:** form.reset()後にフォーマットが外れたまま残る問題を修正する ([#7415](https://github.com/kufu/smarthr-ui/issues/7415)) ([27e86ac](https://github.com/kufu/smarthr-ui/commit/27e86ac7e72cbb03a64f9b5cd90efefb73eee372))
* **DraggableArea:** ModelessDialogの非推奨を解除する ([#7840](https://github.com/kufu/smarthr-ui/issues/7840)) ([975a3fd](https://github.com/kufu/smarthr-ui/commit/975a3fdf7d8e7f405db3606cfa19852c7c502be3))
* **eslint:** a11y-clickable-element-has-textがテキストのないクリッカブルな要素を見逃すのを修正する ([#7834](https://github.com/kufu/smarthr-ui/issues/7834)) ([1c97e56](https://github.com/kufu/smarthr-ui/commit/1c97e567bbe9a0b83b633ead946a5d36ca8bcfea))
* **eslint:** a11y-input-in-form-controlが独立した条件式にある複数の入力要素を見逃すのを修正する ([#7835](https://github.com/kufu/smarthr-ui/issues/7835)) ([a0db977](https://github.com/kufu/smarthr-ui/commit/a0db9774ae502df2d4933aca711950f1d322337b))
* **eslint:** a11y-prohibit-input-placeholderが入れ子になった要素の属性を外側の要素の属性として扱うのを修正する ([#7829](https://github.com/kufu/smarthr-ui/issues/7829)) ([add16fc](https://github.com/kufu/smarthr-ui/commit/add16fcf24b04d781fd575ba17ab371fb7bf4499))
* **eslint:** a11y-prohibit-sectioning-content-in-formがtsconfig.jsonに依存しないようにする ([#7860](https://github.com/kufu/smarthr-ui/issues/7860)) ([7a7865e](https://github.com/kufu/smarthr-ui/commit/7a7865e62c5498ef11d98044608c4936c2210fd9))
* **eslint:** best-practice-for-default-propsがスプレッドの値を上書きしている属性を自動修正で削除するのを修正する ([#7830](https://github.com/kufu/smarthr-ui/issues/7830)) ([2648f35](https://github.com/kufu/smarthr-ui/commit/2648f352362768dfc42527085c9015fe54904954))
* **eslint:** best-practice-for-response-messageの自動修正が誤ったコードを出力するのを修正する ([#7826](https://github.com/kufu/smarthr-ui/issues/7826)) ([a7fae3d](https://github.com/kufu/smarthr-ui/commit/a7fae3d2e9036f7193fae85e012ab64f761ee64e))
* **eslint:** best-practice-for-text-componentの自動修正が属性を重複させる・残すクラスの引用符を壊すのを修正する ([#7833](https://github.com/kufu/smarthr-ui/issues/7833)) ([25618ae](https://github.com/kufu/smarthr-ui/commit/25618aea628be47961a7d23dc59a9f16a176e020))
* **eslint:** design-system-guideline-prefer-panelがhover:などの修飾子をclassのprefixと誤認するのを修正する ([#7831](https://github.com/kufu/smarthr-ui/issues/7831)) ([e440554](https://github.com/kufu/smarthr-ui/commit/e440554d07df8f8adc066e98899cefb8b02b3eab))
* variant付きのborder-noneでフォーカスインジケータの白い縁が細くなる問題を修正 ([#7736](https://github.com/kufu/smarthr-ui/issues/7736)) ([840193c](https://github.com/kufu/smarthr-ui/commit/840193c6bbb87107a628ed95c778556f52529188))

## [105.4.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v105.3.1...smarthr-ui-v105.4.0) (2026-12-24)


### Features

* **DraggableArea:** ModelessDialogをDraggableAreaとしてDialog外に独立させる ([#7713](https://github.com/kufu/smarthr-ui/issues/7713)) ([11ddf48](https://github.com/kufu/smarthr-ui/commit/11ddf48a4fa31383ba7537061068911f07697e79))


### Bug Fixes

* **Dropdown:** 祖先要素のスクロールにもドロップダウンの位置を追従させる ([#7810](https://github.com/kufu/smarthr-ui/issues/7810)) ([d9e277c](https://github.com/kufu/smarthr-ui/commit/d9e277c02c36aa71ee66101b2ef3b9912e7e710f))
* **eslint:** a11y-form-control-in-formがas属性に値がない場合に例外になるのを修正する ([#7818](https://github.com/kufu/smarthr-ui/issues/7818)) ([08ef445](https://github.com/kufu/smarthr-ui/commit/08ef4456d4a2b7d925c39163d1765187340bc584))
* **eslint:** a11y-form-control-in-formでFormGroupをFormControl相当として扱わない ([#7803](https://github.com/kufu/smarthr-ui/issues/7803)) ([b1a8634](https://github.com/kufu/smarthr-ui/commit/b1a8634733ef06917a795de70db2ab7d09658ef5))
* **eslint:** a11y-heading-in-sectioning-contentが値のない属性などで例外になるのを修正する ([#7822](https://github.com/kufu/smarthr-ui/issues/7822)) ([d41bfc0](https://github.com/kufu/smarthr-ui/commit/d41bfc0674940d2a5bfca0765d9d932f1e347d3b))
* **eslint:** a11y-heading-in-sectioning-contentでSidebarをレイアウトコンポーネントとして扱わない ([#7790](https://github.com/kufu/smarthr-ui/issues/7790)) ([0415f8d](https://github.com/kufu/smarthr-ui/commit/0415f8d14f65d0075c54325ec2581604d0fddf14))
* **eslint:** a11y-help-link-with-support-hrefがhref属性に値がない場合に例外になるのを修正する ([#7819](https://github.com/kufu/smarthr-ui/issues/7819)) ([8a6ffcd](https://github.com/kufu/smarthr-ui/commit/8a6ffcd625f5c7b525a8da77f2e8d59d508ce117))
* **eslint:** a11y-input-in-form-controlが値のない属性などで例外になるのを修正する ([#7823](https://github.com/kufu/smarthr-ui/issues/7823)) ([5a7e604](https://github.com/kufu/smarthr-ui/commit/5a7e604f82f3a699d5be88eda9aa032c6e4b7edb))
* **eslint:** a11y-input-in-form-controlでFormGroupをFormControl相当として扱わない ([#7804](https://github.com/kufu/smarthr-ui/issues/7804)) ([071b3d7](https://github.com/kufu/smarthr-ui/commit/071b3d786bf9e6a9d2982bf1a145165e57aa9c57))
* **eslint:** a11y-input-in-form-controlでSidebarをレイアウトコンポーネントとして扱わない ([#7791](https://github.com/kufu/smarthr-ui/issues/7791)) ([4a2e8cd](https://github.com/kufu/smarthr-ui/commit/4a2e8cd6108579f978c091725d0a2c9b9e1c4abd))
* **eslint:** a11y-prohibit-input-placeholderのdefaultItemをemptySelectionFallbackItemに変更する ([#7800](https://github.com/kufu/smarthr-ui/issues/7800)) ([9cfd5da](https://github.com/kufu/smarthr-ui/commit/9cfd5da3d28e81be5243e756cfe7f8ec01f3fa38))
* **eslint:** a11y-prohibit-useless-sectioning-fragmentでSidebarをレイアウトコンポーネントとして扱わない ([#7793](https://github.com/kufu/smarthr-ui/issues/7793)) ([2971f8f](https://github.com/kufu/smarthr-ui/commit/2971f8f4eb35c25804ca66bd65b714a2379a3dc5))
* **eslint:** a11y-trigger-has-buttonでHelpDialogTriggerを対象外にしない ([#7794](https://github.com/kufu/smarthr-ui/issues/7794)) ([02f6cc0](https://github.com/kufu/smarthr-ui/commit/02f6cc008e2cf00433381d8f2a9413a2cf0067dd))
* **eslint:** autofixer-smarthr-ui-migrationがESLint v10で例外になるのを修正する ([#7825](https://github.com/kufu/smarthr-ui/issues/7825)) ([f4188bc](https://github.com/kufu/smarthr-ui/commit/f4188bc526b2b32bae8fdef5e8e172d0c12a3132))
* **eslint:** autofixer-smarthr-ui-migrationで範囲外のバージョンを指定した場合のメッセージを原因ごとに分ける ([#7811](https://github.com/kufu/smarthr-ui/issues/7811)) ([549fd82](https://github.com/kufu/smarthr-ui/commit/549fd822b7be037f449a35ce9429b962221ed346))
* **eslint:** autofixer-smarthr-ui-migrationの移行ルールを直近10メジャーバージョン分に絞る ([#7812](https://github.com/kufu/smarthr-ui/issues/7812)) ([de34fbe](https://github.com/kufu/smarthr-ui/commit/de34fbe1fdbc7d40237d533038da54be40c7c29b))
* **eslint:** best-practice-for-default-propsの定義を公開しているコンポーネントに合わせる ([#7795](https://github.com/kufu/smarthr-ui/issues/7795)) ([980d4a6](https://github.com/kufu/smarthr-ui/commit/980d4a6474a4592443736d4a7ba7d53300a7db30))
* **eslint:** best-practice-for-interactive-elementがイベント属性の値が式でない場合に例外になるのを修正する ([#7820](https://github.com/kufu/smarthr-ui/issues/7820)) ([67b90a3](https://github.com/kufu/smarthr-ui/commit/67b90a3ff5f3de98605d0ef7e9f3c078ca14f906))
* **eslint:** best-practice-for-interactive-elementからFormGroupを削除する ([#7805](https://github.com/kufu/smarthr-ui/issues/7805)) ([986e1eb](https://github.com/kufu/smarthr-ui/commit/986e1eb67976bbf10687d896436a84cac50342f0))
* **eslint:** best-practice-for-interactive-elementの対象を現在のコンポーネントに合わせる ([#7796](https://github.com/kufu/smarthr-ui/issues/7796)) ([e0a1de4](https://github.com/kufu/smarthr-ui/commit/e0a1de4a822c414264a6b90bb8cdb1cf68d3dc70))
* **eslint:** best-practice-for-layoutsでSidebarをレイアウトコンポーネントとして扱わない ([#7797](https://github.com/kufu/smarthr-ui/issues/7797)) ([f97c7ea](https://github.com/kufu/smarthr-ui/commit/f97c7ea73b07cca527ece9fa4b2e4651331af840))
* **eslint:** best-practice-for-remote-trigger-dialogの検査対象を現在のDialogに合わせる ([#7788](https://github.com/kufu/smarthr-ui/issues/7788)) ([94a0b6c](https://github.com/kufu/smarthr-ui/commit/94a0b6c65b3515ec18c4edfcc66cb3c46393e0df))
* **eslint:** best-practice-for-response-messageがESLint v10で例外になるのを修正する ([#7824](https://github.com/kufu/smarthr-ui/issues/7824)) ([83a367f](https://github.com/kufu/smarthr-ui/commit/83a367fd488b2fedf603621a1cd7050d033f8306))
* **eslint:** best-practice-for-response-messageからtype・iconGap属性の処理を削除する ([#7807](https://github.com/kufu/smarthr-ui/issues/7807)) ([d5f13af](https://github.com/kufu/smarthr-ui/commit/d5f13afdbd75541df3be54f41e284f3a7dde9fdd))
* **eslint:** best-practice-for-text-componentが自己終了タグのTextで例外になるのを修正する ([#7806](https://github.com/kufu/smarthr-ui/issues/7806)) ([74a1bbe](https://github.com/kufu/smarthr-ui/commit/74a1bbec90350980289b4ae1095b78037487a6b7))
* **eslint:** component-nameからsmarthr-uiに存在しないコンポーネントの命名規約を削除する ([#7798](https://github.com/kufu/smarthr-ui/issues/7798)) ([436a8ba](https://github.com/kufu/smarthr-ui/commit/436a8ba66c13b7cfb6891bd8144853759f17d821))
* **eslint:** component-nameが分割代入の宣言で例外になるのを修正する ([#7821](https://github.com/kufu/smarthr-ui/issues/7821)) ([4c34539](https://github.com/kufu/smarthr-ui/commit/4c34539049d0ca110cf1b2f04d42d70bfffc5fad))
* **eslint:** design-system-guideline-prohibit-dialog-button-iconの対象属性を現在のDialogに合わせる ([#7801](https://github.com/kufu/smarthr-ui/issues/7801)) ([f029d64](https://github.com/kufu/smarthr-ui/commit/f029d64ba3e31a85fa35ab5ddab5cb56764bf166))
* **eslint:** Textのアイコンの判定からprefixIcon・suffixIcon・iconGapを削除する ([#7802](https://github.com/kufu/smarthr-ui/issues/7802)) ([23e6419](https://github.com/kufu/smarthr-ui/commit/23e64196c123093c930964b0ec5de754365eacd5))
* **eslint:** tsconfigのpaths設定を、必要とするルールの実行時に読み込む ([#7817](https://github.com/kufu/smarthr-ui/issues/7817)) ([2003a13](https://github.com/kufu/smarthr-ui/commit/2003a13d9545045e3c6df62e7bbc881d057c4fc6))
* **eslint:** エラーメッセージ内のドキュメントのURLをsmarthr-uiのものに変更する ([#7809](https://github.com/kufu/smarthr-ui/issues/7809)) ([bef6de4](https://github.com/kufu/smarthr-ui/commit/bef6de4ea389787ba73a4706779de5dfab4d383b))
* **eslint:** 入力要素のルールでMonthPicker・DatetimeLocalPickerを対象にする ([#7799](https://github.com/kufu/smarthr-ui/issues/7799)) ([07e86be](https://github.com/kufu/smarthr-ui/commit/07e86be3086eaeb524e0dbe696f2fa27d05a687d))

## [105.3.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v105.3.0...smarthr-ui-v105.3.1) (2026-12-21)


### Bug Fixes

* **Text:** maxLines に tooltip を指定した2行以上の省略で、省略されていない文章にもツールチップが付く問題を修正する ([#7729](https://github.com/kufu/smarthr-ui/issues/7729)) ([4e87efa](https://github.com/kufu/smarthr-ui/commit/4e87efabf2f6d9d717bec1c7f0c621beb94508de))

## [105.3.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v105.2.0...smarthr-ui-v105.3.0) (2026-12-18)


### Features

* asを持つコンポーネントのref・イベントの型をasに指定した要素に連動させる ([#7723](https://github.com/kufu/smarthr-ui/issues/7723)) ([50105d5](https://github.com/kufu/smarthr-ui/commit/50105d596aceb71286ab2f2accc2565688f5e04c))
* **eslint:** smarthr-uiに依存するESLintルールをsmarthr-ui/eslintとして公開する ([#7752](https://github.com/kufu/smarthr-ui/issues/7752)) ([b2b97bc](https://github.com/kufu/smarthr-ui/commit/b2b97bcfba81240a80d97ce92d8c5681cd1e3603))
* **Scroller:** asに指定した要素に連動してref・イベントの型が決まるようにする ([#7719](https://github.com/kufu/smarthr-ui/issues/7719)) ([7ae6bb1](https://github.com/kufu/smarthr-ui/commit/7ae6bb1b716bd01ab49699b0a79c2e17d2557218))


### Bug Fixes

* **AppHeader:** モバイルメニューを開いていないのにマウント時にページ先頭へスクロールする問題を修正する ([#7718](https://github.com/kufu/smarthr-ui/issues/7718)) ([e66f3e4](https://github.com/kufu/smarthr-ui/commit/e66f3e4a335e19bba318ad47c7dabadb849977f6))
* **AppHeader:** ユーザーメニューの区切り線をDropdownMenuGroupで表現する ([#7739](https://github.com/kufu/smarthr-ui/issues/7739)) ([f102802](https://github.com/kufu/smarthr-ui/commit/f102802f71065bb24abad9bb2deea6d95bdb9757))
* **Browser:** 初期値がない場合は先頭の項目を選択状態にする ([#7745](https://github.com/kufu/smarthr-ui/issues/7745)) ([6409560](https://github.com/kufu/smarthr-ui/commit/6409560548b92c108fbc2b8f3a16dde9e9e3b783))
* **Combobox:** リストボックスがトリガーから離れた位置に表示されることがある問題を修正 ([#7710](https://github.com/kufu/smarthr-ui/issues/7710)) ([e64a31c](https://github.com/kufu/smarthr-ui/commit/e64a31ce62ed996fcad88e37eead65ba052c66be))
* **InputFile:** ドラッグ&ドロップ時にもacceptによる拡張子/MIMEタイプ制限を適用する ([#7746](https://github.com/kufu/smarthr-ui/issues/7746)) ([a31e53d](https://github.com/kufu/smarthr-ui/commit/a31e53d727134dc7fd5db4a37073cd74c4ac21fb))
* moduleResolutionがnodenext/node16の利用側で型定義が解決できない問題を修正 ([#7741](https://github.com/kufu/smarthr-ui/issues/7741)) ([15d190e](https://github.com/kufu/smarthr-ui/commit/15d190ebab38c0f407c0a515ad56eecccbc85b06))
* SelectとRadioButtonの端末判定が、SSRでhydration errorを起こすのを解消する ([#7755](https://github.com/kufu/smarthr-ui/issues/7755)) ([5ea576c](https://github.com/kufu/smarthr-ui/commit/5ea576c18169cf9eb35821cf7c4021056966432d))

## [105.2.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v105.1.0...smarthr-ui-v105.2.0) (2026-12-08)


### Features

* **TimelineItem:** 日付・時刻の表示タイムゾーンを指定できるようにする ([#7709](https://github.com/kufu/smarthr-ui/issues/7709)) ([84a2aee](https://github.com/kufu/smarthr-ui/commit/84a2aee2055277e25a2ee534a5ae6552c3e97287))


### Bug Fixes

* **AppHeader:** UserInfoのavatar画像をaria-labelledbyでTextに紐づける ([#7662](https://github.com/kufu/smarthr-ui/issues/7662)) ([ca33747](https://github.com/kufu/smarthr-ui/commit/ca337470d58aab0b577147c2f3fe76948122ded8))
* **AppLauncher:** navにアクセシブルネームを設定する ([#7672](https://github.com/kufu/smarthr-ui/issues/7672)) ([a6b8a58](https://github.com/kufu/smarthr-ui/commit/a6b8a58850ccc3a484d9c337b38a773d9df0f63a))
* **AppNavi:** 横スクロール領域をScrollerコンポーネントに置き換える ([#7693](https://github.com/kufu/smarthr-ui/issues/7693)) ([29ce29f](https://github.com/kufu/smarthr-ui/commit/29ce29fe39d4335526bd7d5bf2da51200845f46d))
* **DialogContent:** overflow領域をScrollerコンポーネントに置き換える ([#7689](https://github.com/kufu/smarthr-ui/issues/7689)) ([5572ae6](https://github.com/kufu/smarthr-ui/commit/5572ae6200d129cda6c82e0245c1bc5a8b6d047d))
* **DropZone:** ドラッグ&ドロップ時にもacceptによる拡張子/MIMEタイプ制限を適用する ([#7705](https://github.com/kufu/smarthr-ui/issues/7705)) ([6528a2e](https://github.com/kufu/smarthr-ui/commit/6528a2ee87370b6c9ca11a351931929db07e7332))
* **DropZone:** 隠しinputにアクセシブルネームを設定する ([#7667](https://github.com/kufu/smarthr-ui/issues/7667)) ([24f91c3](https://github.com/kufu/smarthr-ui/commit/24f91c3bbd879e50a49bed6402ad9a0d940969c3))
* **Heading:** SectioningContentに囲まれていない場合、h1ではなくh2になるよう修正する ([#7685](https://github.com/kufu/smarthr-ui/issues/7685)) ([e3d9404](https://github.com/kufu/smarthr-ui/commit/e3d94048102db396af78cbfae567255fadc8e0a1))
* **InputFile:** form.reset()後にファイルリストの表示が残留する問題を修正する ([#7555](https://github.com/kufu/smarthr-ui/issues/7555)) ([daa4deb](https://github.com/kufu/smarthr-ui/commit/daa4debf096a5d30cb858ff910366e539eb8bfbf))
* **ModelessDialog:** resizable時のoverflow-autoクラスの重複指定を解消する ([#7690](https://github.com/kufu/smarthr-ui/issues/7690)) ([0793c8a](https://github.com/kufu/smarthr-ui/commit/0793c8a1d0bf87dc8ff72c663060f24d94739a55))
* **SortDropdown:** 適用せずに閉じたとき、編集中の並べ替え項目と並び順を適用済みの値に戻す ([#7678](https://github.com/kufu/smarthr-ui/issues/7678)) ([063cda7](https://github.com/kufu/smarthr-ui/commit/063cda7545d80a8b4965a5303c154b666975d963))
* **Tooltip:** ariaDescribedbyTarget="inner"かつchildrenが非focusableの場合にaria-describedbyが失われる不具合を修正する ([#7699](https://github.com/kufu/smarthr-ui/issues/7699)) ([3228ff5](https://github.com/kufu/smarthr-ui/commit/3228ff5b69517a34af030983143ce5f1b6de79cc))
* **Tooltip:** childrenが動的に変わってもfocusable判定が追従するようにする ([#7702](https://github.com/kufu/smarthr-ui/issues/7702)) ([0e85bd9](https://github.com/kufu/smarthr-ui/commit/0e85bd932adf211a431462fc97d8efcb6ab69d34))
* **Tooltip:** トリガのクリックでDropdownのメニューを開いてもツールチップが閉じない問題を修正する ([#7695](https://github.com/kufu/smarthr-ui/issues/7695)) ([3ee1f4e](https://github.com/kufu/smarthr-ui/commit/3ee1f4e2b9fc2edc7eb87f478e4691f99fe429a9))

## [105.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v105.0.0...smarthr-ui-v105.1.0) (2026-12-03)


### Features

* **SideNav:** 背景色を指定するbgColor propsを追加 ([#7534](https://github.com/kufu/smarthr-ui/issues/7534)) ([8f2d5d3](https://github.com/kufu/smarthr-ui/commit/8f2d5d31ccc9601f8d119732973551d8de6096c2))


### Bug Fixes

* **Calendar:** 年切り替え時に選べる月を表示する ([#7652](https://github.com/kufu/smarthr-ui/issues/7652)) ([fb0adb1](https://github.com/kufu/smarthr-ui/commit/fb0adb162edc6bf6e5f434bea2a9a8fc90b5d4db))
* **Table:** VRTTable.stories.tsxのFragmentにkeyを付与する ([#7679](https://github.com/kufu/smarthr-ui/issues/7679)) ([df5a624](https://github.com/kufu/smarthr-ui/commit/df5a624470bfa7ae30aa823cc3aa575f8d0d6f0c))
* **test:** InputFile.test.tsxのDataTransfer関連FIXMEを解消する ([#7683](https://github.com/kufu/smarthr-ui/issues/7683)) ([d976a3d](https://github.com/kufu/smarthr-ui/commit/d976a3d73b527e04d70de10737cd367fe578d5b2))
* **Textarea:** onResetでpreventDefault()された場合も文字数カウンタが変化してしまう不具合を修正する ([#7556](https://github.com/kufu/smarthr-ui/issues/7556)) ([5901133](https://github.com/kufu/smarthr-ui/commit/59011334aa895d97a9bfe469a8a8ef148dd20739))
* **Tooltip:** トリガからツールチップへポインタを移すと閉じてしまう問題を修正する ([#7649](https://github.com/kufu/smarthr-ui/issues/7649)) ([34441a6](https://github.com/kufu/smarthr-ui/commit/34441a6996a43b408f5107adca35f2943032d152))
* **Tooltip:** 中身の変更で位置を再計算・中身をスクロール可能にする ([#7648](https://github.com/kufu/smarthr-ui/issues/7648)) ([031a07a](https://github.com/kufu/smarthr-ui/commit/031a07a37995f1b75a857a980ebeecbcd6e6d083))


### Performance Improvements

* ビルドの並列度を下げてCIのOOM killを防ぐ ([#7659](https://github.com/kufu/smarthr-ui/issues/7659)) ([b28636a](https://github.com/kufu/smarthr-ui/commit/b28636a7134af2eece5878613803f323400a507e))

## [105.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v104.0.0...smarthr-ui-v105.0.0) (2026-11-26)


### ⚠ BREAKING CHANGES

* Reactの最低要求バージョンを19.2.0に引き上げる ([#7590](https://github.com/kufu/smarthr-ui/issues/7590))

### Features

* **List:** dividerで最後のアイテムの区切り線を引くかを選べるようにする ([#7645](https://github.com/kufu/smarthr-ui/issues/7645)) ([5de2605](https://github.com/kufu/smarthr-ui/commit/5de2605da1dbfe8a01d72f306387378cd2ec32a0))
* **List:** Listコンポーネントを追加 ([#6391](https://github.com/kufu/smarthr-ui/issues/6391)) ([9f12350](https://github.com/kufu/smarthr-ui/commit/9f123504271180d6721f31ca3107d4c9730711c3))
* **TabBar:** grow props を追加して TabItem を均等配置できるようにする ([#7626](https://github.com/kufu/smarthr-ui/issues/7626)) ([cef0e39](https://github.com/kufu/smarthr-ui/commit/cef0e397d1e12ee928d2d147849dc55b2aba52b5))


### Bug Fixes

* **DisclosureContent:** StrictMode で初回の isOpen が反映されない問題を修正する ([#7581](https://github.com/kufu/smarthr-ui/issues/7581)) ([89347bd](https://github.com/kufu/smarthr-ui/commit/89347bdc797276bb197aa97b53312f2a276f2aa6))
* **Table:** roundedを指定しても横スクロール時やtheadが無いときに角が丸まらない不具合を修正する ([#7594](https://github.com/kufu/smarthr-ui/issues/7594)) ([62d1f2f](https://github.com/kufu/smarthr-ui/commit/62d1f2f88e7f8bb69c7780dc6f6db45f4ccdfe2a))
* ブラウザの自動翻訳機能によるクラッシュを防ぐSafeBrowserTranslationとそれを検知するESLintルールを追加する ([#7642](https://github.com/kufu/smarthr-ui/issues/7642)) ([9ee78d9](https://github.com/kufu/smarthr-ui/commit/9ee78d98c82ea6c8af3e581738635f06184cd3e6))


### Miscellaneous Chores

* Reactの最低要求バージョンを19.2.0に引き上げる ([#7590](https://github.com/kufu/smarthr-ui/issues/7590)) ([0be6e21](https://github.com/kufu/smarthr-ui/commit/0be6e217ab2b6530abbfed786fa81db476037121))

## [104.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v103.1.1...smarthr-ui-v104.0.0) (2026-11-19)


### ⚠ BREAKING CHANGES

* **Charts:** チャートデータをテーブル表示切り替え機能を追加しました ([#7203](https://github.com/kufu/smarthr-ui/issues/7203))

### Features

* best-practice-for-functions-depsでfunctionsと同スコープのuseCallback使用を禁止する ([#7588](https://github.com/kufu/smarthr-ui/issues/7588)) ([cc7c3b7](https://github.com/kufu/smarthr-ui/commit/cc7c3b7d5b4e0e9b27b2b598da3450e7642223c0))
* best-practice-for-use-latestにuseLatestの未使用プロパティ検知を追加する ([#7585](https://github.com/kufu/smarthr-ui/issues/7585)) ([3ab195c](https://github.com/kufu/smarthr-ui/commit/3ab195c8df20a99c842f009c4448dc01d1503615))
* **Charts:** チャートデータをテーブル表示切り替え機能を追加しました ([#7203](https://github.com/kufu/smarthr-ui/issues/7203)) ([6fff279](https://github.com/kufu/smarthr-ui/commit/6fff279b2e43b1fd676f8a6e66346c4224cfcd1c))
* **FormDialog:** form actionとform要素の属性を渡せるようにする ([#7549](https://github.com/kufu/smarthr-ui/issues/7549)) ([2a1ba49](https://github.com/kufu/smarthr-ui/commit/2a1ba49987760443ea7cf96c7669f9a7f7472acc))
* functionsのuseMemo依存配列を検知するESLintルールを追加する ([#7583](https://github.com/kufu/smarthr-ui/issues/7583)) ([02ace01](https://github.com/kufu/smarthr-ui/commit/02ace01a0fbec583beca333ed96578bb1def56e2))
* **Icon:** FaMicrophoneIcon・FaStopIcon・FaPauseIconを追加 ([#7596](https://github.com/kufu/smarthr-ui/issues/7596)) ([30bd32d](https://github.com/kufu/smarthr-ui/commit/30bd32de889e3426d2c69bb41b34ce545749a44a))
* **MultiCombobox:** selectedItemsをoptional化し非制御(uncontrolled)使用に対応する ([#7352](https://github.com/kufu/smarthr-ui/issues/7352)) ([6c037d0](https://github.com/kufu/smarthr-ui/commit/6c037d08392b89a41378a4822c0f4ed50cd7175e))
* **SingleCombobox:** selectedItemをoptional化し非制御(uncontrolled)使用に対応する ([#7355](https://github.com/kufu/smarthr-ui/issues/7355)) ([7d08e71](https://github.com/kufu/smarthr-ui/commit/7d08e71fcb81d872a5016ff86619ed587e6e36e4))


### Bug Fixes

* **AppHeader:** モバイルメニューのアコーディオン見出しでタイトルが長い場合に開閉ボタンが2行目に落ちるレイアウト崩れを修正する ([#7571](https://github.com/kufu/smarthr-ui/issues/7571)) ([9276082](https://github.com/kufu/smarthr-ui/commit/927608260aba4568c4c173e9446d745ac656b40a))
* **Dialog:** 処理中(responseStatus.status === "processing")にEscapeキーでダイアログが閉じられる不具合を修正する ([#7592](https://github.com/kufu/smarthr-ui/issues/7592)) ([03d7e46](https://github.com/kufu/smarthr-ui/commit/03d7e46ccf40b71a12ba7fab3f2b6842984bf7a1))
* **InputFile:** モバイル表示でファイル名が長いとプレビューの閉じるボタンが折り返る不具合を修正する ([#7574](https://github.com/kufu/smarthr-ui/issues/7574)) ([c97a54d](https://github.com/kufu/smarthr-ui/commit/c97a54dd9fc017cac9e4489fc6c7593147a6bdeb))
* ModelessDialog のフォーカス管理が Strict Mode でだけ壊れる問題を修正 ([#7554](https://github.com/kufu/smarthr-ui/issues/7554)) ([78f01c4](https://github.com/kufu/smarthr-ui/commit/78f01c4dcec691fbafc47294516038f548381e89))
* **Switch:** 複数のSwitchを横に並べると改行されてしまう不具合を修正する ([#7572](https://github.com/kufu/smarthr-ui/issues/7572)) ([7f44f1a](https://github.com/kufu/smarthr-ui/commit/7f44f1a05ab2dc56fbfcf4de1daa1391b53dc15d))
* **Text:** maxLines が 1 のとき短い文章が親の幅まで広がる不具合を修正する ([#7595](https://github.com/kufu/smarthr-ui/issues/7595)) ([b61829a](https://github.com/kufu/smarthr-ui/commit/b61829a36b361e9ce85e88d35de775440c28bf52))
* **WarekiPicker:** 非制御時にform.reset()でdefaultValueへ戻るよう対応する ([#7413](https://github.com/kufu/smarthr-ui/issues/7413)) ([88ef2cc](https://github.com/kufu/smarthr-ui/commit/88ef2cc49baf8d1d5c1568901cc0fe2d79389c38))

## [103.1.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v103.1.0...smarthr-ui-v103.1.1) (2026-11-13)


### Bug Fixes

* **AppLauncher:** クリアボタン押下後に検索欄へフォーカスが戻らない問題を修正 ([#7550](https://github.com/kufu/smarthr-ui/issues/7550)) ([ff8aecd](https://github.com/kufu/smarthr-ui/commit/ff8aecd27c28abe23bd6faca0022df60e2f2f277))
* **SingleCombobox:** 未選択状態でblurした際に入力値が残留する問題を修正する ([#7476](https://github.com/kufu/smarthr-ui/issues/7476)) ([29d37e5](https://github.com/kufu/smarthr-ui/commit/29d37e592b1e57927946fae261b9b2ab9e6a8aa6))

## [103.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v103.0.0...smarthr-ui-v103.1.0) (2026-11-12)


### Features

* **InputFile:** variant属性を追加 ([#7533](https://github.com/kufu/smarthr-ui/issues/7533)) ([2cf684a](https://github.com/kufu/smarthr-ui/commit/2cf684a9d92baf42a602957a7ee51c523d901825))
* iOSのsafe area(env(safe-area-inset-*))に対応 ([#7160](https://github.com/kufu/smarthr-ui/issues/7160)) ([bf4ae61](https://github.com/kufu/smarthr-ui/commit/bf4ae61026efb7ce8c77c861cfa83d38385ea10e))


### Bug Fixes

* **ModelessDialog:** ダイアログを開いた直後にもフォーカスを戻すべき要素が設定されるように修正 ([#7527](https://github.com/kufu/smarthr-ui/issues/7527)) ([10fcafe](https://github.com/kufu/smarthr-ui/commit/10fcafe7b7e507803d3f0e6dc6ee77f3300fab2a))
* **Textarea:** maxLettersの文字数カウンタをform.reset()に対応させる ([#7414](https://github.com/kufu/smarthr-ui/issues/7414)) ([4b54bf8](https://github.com/kufu/smarthr-ui/commit/4b54bf8f346538be87f5a8d53f4be857450837fa))

## [103.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v102.1.0...smarthr-ui-v103.0.0) (2026-11-10)


### ⚠ BREAKING CHANGES

* **Combobox:** 非推奨のonChangeを削除する ([#7500](https://github.com/kufu/smarthr-ui/issues/7500))
* 非推奨のLineClampを削除する ([#7481](https://github.com/kufu/smarthr-ui/issues/7481))
* 非推奨のSidebarを削除する ([#7489](https://github.com/kufu/smarthr-ui/issues/7489))
* **BottomFixedArea:** 非推奨のBottomFixedAreaを削除する ([#7491](https://github.com/kufu/smarthr-ui/issues/7491))
* **WarekiPicker:** 非推奨のonChangeDateを削除する ([#7499](https://github.com/kufu/smarthr-ui/issues/7499))
* **Icon:** 非推奨のsizeを削除する ([#7503](https://github.com/kufu/smarthr-ui/issues/7503))
* Dialog/ModelessDialogの非推奨width属性を削除する ([#7490](https://github.com/kufu/smarthr-ui/issues/7490))

### Features

* **Combobox:** disableFilteringを追加しクライアント側絞り込みを無効化できるようにする ([#7366](https://github.com/kufu/smarthr-ui/issues/7366)) ([9eecb7c](https://github.com/kufu/smarthr-ui/commit/9eecb7c2b2454a2c474c690762d9de57522e3640))
* **InputFile:** onPassword属性を追加し、パスワード保護PDFを閲覧可能にする ([#7426](https://github.com/kufu/smarthr-ui/issues/7426)) ([bad8eb0](https://github.com/kufu/smarthr-ui/commit/bad8eb000f8dc38730156cbb00602d729687cadc))
* **Input:** prefix/suffix使用時にaria-labelledbyでlabel・input・prefix・suffixを紐づける ([#7386](https://github.com/kufu/smarthr-ui/issues/7386)) ([c9b7f31](https://github.com/kufu/smarthr-ui/commit/c9b7f31c04e1cd92644517a7e9670c5573477351))
* **RichTextEditor:** Tiptapベースのリッチテキストエディタを追加 ([#6269](https://github.com/kufu/smarthr-ui/issues/6269)) ([8540d4f](https://github.com/kufu/smarthr-ui/commit/8540d4f2b433a7347482d41e24bd78a27a9c84c7))
* **TextLink:** hrefが未指定の場合にdisabled的な見た目にする ([#7438](https://github.com/kufu/smarthr-ui/issues/7438)) ([735c736](https://github.com/kufu/smarthr-ui/commit/735c736d85026abdc887a36810cefc66f85d67b0))


### Bug Fixes

* **AppHeader:** client専用APIを使用しているのに'use client'が無いファイルに追加する ([#7518](https://github.com/kufu/smarthr-ui/issues/7518)) ([f67cd39](https://github.com/kufu/smarthr-ui/commit/f67cd3946b2757ef18ce2ee7277392ded16a0e11))
* **Combobox:** 矢印キー操作でpreventDefaultし、ページスクロールの誤発火を防ぐ ([#7457](https://github.com/kufu/smarthr-ui/issues/7457)) ([76f0419](https://github.com/kufu/smarthr-ui/commit/76f0419b878272c348a363b0d97a94acf1102fee))
* **Dialog:** 縦幅が狭いときにダイアログ全体にもスクロールバーが出る問題を修正 ([#7528](https://github.com/kufu/smarthr-ui/issues/7528)) ([c21c682](https://github.com/kufu/smarthr-ui/commit/c21c6826959a20513b3c26af2e62068294d3401e))
* **DropdownMenuButton:** 開閉を示すアイコンを回転ではなく入れ替えで表現する ([#7461](https://github.com/kufu/smarthr-ui/issues/7461)) ([8e8776f](https://github.com/kufu/smarthr-ui/commit/8e8776fa7d19a66f38003deed834403c79640828))
* ModelessDialog のハンドラーの説明に重複する ID が設定されている問題を修正 ([#7524](https://github.com/kufu/smarthr-ui/issues/7524)) ([6a552d3](https://github.com/kufu/smarthr-ui/commit/6a552d3d230ed6afd6441dbfe9715b25466316dd))
* **RemoteDialogTrigger:** Docsページで2つのダイアログが表示される不具合を修正 ([#7514](https://github.com/kufu/smarthr-ui/issues/7514)) ([e4b9df8](https://github.com/kufu/smarthr-ui/commit/e4b9df81e1290d49e6ae0075db61bb9d10b68e6d))


### Code Refactoring

* **BottomFixedArea:** 非推奨のBottomFixedAreaを削除する ([#7491](https://github.com/kufu/smarthr-ui/issues/7491)) ([a0e1681](https://github.com/kufu/smarthr-ui/commit/a0e1681eee1ab90605a1ff65fe2f185dde0e75c7))
* **Combobox:** 非推奨のonChangeを削除する ([#7500](https://github.com/kufu/smarthr-ui/issues/7500)) ([9e810e2](https://github.com/kufu/smarthr-ui/commit/9e810e2c3774ca76cf689d707adcb3b534aee9d2))
* Dialog/ModelessDialogの非推奨width属性を削除する ([#7490](https://github.com/kufu/smarthr-ui/issues/7490)) ([75de311](https://github.com/kufu/smarthr-ui/commit/75de3110086eb026f9bbbc39f9837ffab793e5ed))
* **Icon:** 非推奨のsizeを削除する ([#7503](https://github.com/kufu/smarthr-ui/issues/7503)) ([e5f0662](https://github.com/kufu/smarthr-ui/commit/e5f06627281061017beb3ca21d200ae4bc861703))
* **WarekiPicker:** 非推奨のonChangeDateを削除する ([#7499](https://github.com/kufu/smarthr-ui/issues/7499)) ([9f572f5](https://github.com/kufu/smarthr-ui/commit/9f572f5abf4a34041fbb4e4be89da6a1589cf2ad))
* 非推奨のLineClampを削除する ([#7481](https://github.com/kufu/smarthr-ui/issues/7481)) ([d26d4a6](https://github.com/kufu/smarthr-ui/commit/d26d4a64d9564cbfce8d09ccacfa198d773a8aa9))
* 非推奨のSidebarを削除する ([#7489](https://github.com/kufu/smarthr-ui/issues/7489)) ([67f1dc0](https://github.com/kufu/smarthr-ui/commit/67f1dc0b8734093325976714383bfb241bbb2261))

## [102.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v102.0.0...smarthr-ui-v102.1.0) (2026-11-05)


### Features

* **Cluster:** grow属性で段落ち時の優先制御を実現しSidebarを非推奨化 ([#7404](https://github.com/kufu/smarthr-ui/issues/7404)) ([5fe84d1](https://github.com/kufu/smarthr-ui/commit/5fe84d11203b7bbc799765ccaaec1089216bf320))
* **Panel:** 背景色を指定するbgColor propsを追加する ([#7474](https://github.com/kufu/smarthr-ui/issues/7474)) ([fdf807c](https://github.com/kufu/smarthr-ui/commit/fdf807c3532d8432b664291f83ba72cccad8e1ae))
* **WarekiPicker:** 幅が狭いときに和暦表示を下段へ折り返す ([#7399](https://github.com/kufu/smarthr-ui/issues/7399)) ([31c5a95](https://github.com/kufu/smarthr-ui/commit/31c5a95abed1f9e797ac84a534479d09750f12bf))


### Bug Fixes

* createThemeが既定のテーマ値を書き換える問題を修正し、lodash・decimal.jsを削除する ([#7465](https://github.com/kufu/smarthr-ui/issues/7465)) ([a79e6f2](https://github.com/kufu/smarthr-ui/commit/a79e6f241a42d688f0fd225494b1053a2e7e7a06))
* **MultiCombobox:** 入力途中の文字列が閉じて再度開くと復元してしまう不具合を修正する ([#7383](https://github.com/kufu/smarthr-ui/issues/7383)) ([152f9d6](https://github.com/kufu/smarthr-ui/commit/152f9d61b3ede0bc2455f6741529a6c3d914d77a))
* **PageCounter:** enダッシュを半角ハイフンに修正する ([#7487](https://github.com/kufu/smarthr-ui/issues/7487)) ([812a1a9](https://github.com/kufu/smarthr-ui/commit/812a1a95f25779222e9647625d9c15059d3370c8))
* **UnstyledButton:** disabled のときに Tab や Esc でフォーカスを移動できない問題を修正 ([#7431](https://github.com/kufu/smarthr-ui/issues/7431)) ([2ce152e](https://github.com/kufu/smarthr-ui/commit/2ce152e14b7c35bb3d6f67572ba50de4ce8d52b6))

## [102.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v101.0.0...smarthr-ui-v102.0.0) (2026-10-29)


### ⚠ BREAKING CHANGES

* **FilterDropdown:** フィルター済みを表現するアイコンをFilterIconとして切り出し、filtered.iconAltをfiltered.altに変更 ([#7428](https://github.com/kufu/smarthr-ui/issues/7428))
* **DropdownMenuButton:** triggerのオブジェクト形式キーをchildrenからtextにリネームする ([#7419](https://github.com/kufu/smarthr-ui/issues/7419))
* **TabItem:** disabledReason/inactiveReasonでReactNodeを直接指定できるようにする ([#7427](https://github.com/kufu/smarthr-ui/issues/7427))
* **Button:** disabledReason/inactiveReasonでReactNodeを直接指定できるようにする ([#7418](https://github.com/kufu/smarthr-ui/issues/7418))
* **Combobox:** 選択値をhidden inputでFormDataから取得できるようにする ([#7409](https://github.com/kufu/smarthr-ui/issues/7409))

### Features

* **AppHeader, SmartHRLogo, SmartHRAILogo:** 強制カラーモードの色を設定した ([#7417](https://github.com/kufu/smarthr-ui/issues/7417)) ([b1cd1bb](https://github.com/kufu/smarthr-ui/commit/b1cd1bb53367a2c01c7621981c93481069683bc8))
* **Button:** disabledReason/inactiveReasonでReactNodeを直接指定できるようにする ([#7418](https://github.com/kufu/smarthr-ui/issues/7418)) ([d2e2196](https://github.com/kufu/smarthr-ui/commit/d2e21961b1a2307887a7030b5498d5de5fd8bda6))
* **Combobox:** 選択値をhidden inputでFormDataから取得できるようにする ([#7409](https://github.com/kufu/smarthr-ui/issues/7409)) ([a87e95d](https://github.com/kufu/smarthr-ui/commit/a87e95db9a4b8ab000b2173cf50277e6fec41a51))
* **DropZone:** multiple={{ appendable: true }} で選択済みのファイルに追加できるようにする ([#7331](https://github.com/kufu/smarthr-ui/issues/7331)) ([9b5951b](https://github.com/kufu/smarthr-ui/commit/9b5951b0359baa2310874615875068291ff1cd08))
* **FilterDropdown:** フィルター済みを表現するアイコンをFilterIconとして切り出し、filtered.iconAltをfiltered.altに変更 ([#7428](https://github.com/kufu/smarthr-ui/issues/7428)) ([ab3d00a](https://github.com/kufu/smarthr-ui/commit/ab3d00a26dec8882d5e65f20a74278f0089ecebd))
* **Groupbox:** 内容にあわせてサイズを縮小するfit属性を追加 ([#7429](https://github.com/kufu/smarthr-ui/issues/7429)) ([d44bff8](https://github.com/kufu/smarthr-ui/commit/d44bff8338263c63b7ac3c5bc97678bffad74fda))
* **SmartHRAILogo:** ロゴタイプを表示するcompactと色を指定するfillを追加する ([#7411](https://github.com/kufu/smarthr-ui/issues/7411)) ([5fbb07a](https://github.com/kufu/smarthr-ui/commit/5fbb07aa2cc73fbef47c1c5ea3f6d4186c3c7f17))
* **TabItem:** disabledReason/inactiveReasonでReactNodeを直接指定できるようにする ([#7427](https://github.com/kufu/smarthr-ui/issues/7427)) ([761c58f](https://github.com/kufu/smarthr-ui/commit/761c58fc97307e539125482c2339c6462ac2ead6))


### Bug Fixes

* Dialog 上の Dropdown を Esc キーで閉じたときに Dialog が閉じてしまうのを防ぐ ([#7398](https://github.com/kufu/smarthr-ui/issues/7398)) ([3179dad](https://github.com/kufu/smarthr-ui/commit/3179dad09245ada9c86eb206dde4e3b3f10ea468))
* **Dropdown:** Contentに常にmax-heightを持たせ、開いた後の高さ変化に追従させる ([#7371](https://github.com/kufu/smarthr-ui/issues/7371)) ([7154ddb](https://github.com/kufu/smarthr-ui/commit/7154ddb7a5a69fdf57833d30c5481e01fdf86914))
* **FileViewer:** react-pdfをv11に更新する ([#7412](https://github.com/kufu/smarthr-ui/issues/7412)) ([c49afcb](https://github.com/kufu/smarthr-ui/commit/c49afcb217cf777eb75c962c83e1b1900c9025a5))
* **SegmentedControl:** VoiceOverの移動操作でSegmentedControlの親スコープに無視してページレベルのスコープに移動する現象がある ([#7088](https://github.com/kufu/smarthr-ui/issues/7088)) ([c5ca228](https://github.com/kufu/smarthr-ui/commit/c5ca228deb00e05230991b78793b04017e6941f9))


### Code Refactoring

* **DropdownMenuButton:** triggerのオブジェクト形式キーをchildrenからtextにリネームする ([#7419](https://github.com/kufu/smarthr-ui/issues/7419)) ([82e5a76](https://github.com/kufu/smarthr-ui/commit/82e5a763ac63b7d2493b411ebc78eae2834574c1))

## [101.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v100.1.0...smarthr-ui-v101.0.0) (2026-10-22)


### ⚠ BREAKING CHANGES

* **WarekiPicker:** showAlternativeでfalse/関数を指定可能にし、DatePickerを非公開化する ([#7392](https://github.com/kufu/smarthr-ui/issues/7392))
* コンポーネントの型を拡張し、予想されるhtml要素の属性を設定可能にする ([#7334](https://github.com/kufu/smarthr-ui/issues/7334))
* **SingleCombobox:** defaultItemをemptySelectionFallbackItemにリネームする ([#7353](https://github.com/kufu/smarthr-ui/issues/7353))
* **useEnvironment:** EnvironmentProviderが無い場合にエラーにする ([#7372](https://github.com/kufu/smarthr-ui/issues/7372))
* **Badge:** type属性をcolorにリネームする ([#7332](https://github.com/kufu/smarthr-ui/issues/7332))

### Features

* **DatePicker:** defaultValueを追加し非制御使用時の初期値を指定できるようにする ([#7358](https://github.com/kufu/smarthr-ui/issues/7358)) ([f824522](https://github.com/kufu/smarthr-ui/commit/f824522cd0b218ffecf2af84249ba7351334a693))
* **InputFile:** アップロード済みファイルの初期一覧を表示・削除できるdefaultExistingFilesを追加する ([#7360](https://github.com/kufu/smarthr-ui/issues/7360)) ([ded1b37](https://github.com/kufu/smarthr-ui/commit/ded1b37cc87180c9eef37864eff6e55a7afaf26e))
* **Input:** 操作用の要素を配置するsubActionArea属性を追加する ([#7385](https://github.com/kufu/smarthr-ui/issues/7385)) ([416b5f9](https://github.com/kufu/smarthr-ui/commit/416b5f9ca709a4a4e25a7ba697cb7b57f4f130b5))
* **SearchInput:** variant="ai"を追加しAI意匠のグラデーション検索アイコンに対応 ([#7367](https://github.com/kufu/smarthr-ui/issues/7367)) ([a0a7864](https://github.com/kufu/smarthr-ui/commit/a0a7864c51695dbf347073eca0548221a02278a0))
* **Text:** emphasis指定時にem要素がブラウザデフォルトでitalic表示されないようにする ([#7365](https://github.com/kufu/smarthr-ui/issues/7365)) ([ac56439](https://github.com/kufu/smarthr-ui/commit/ac56439a74cea49f8d4b5fbe2362e65099a94e45))
* **useEnvironment:** EnvironmentProviderが無い場合にエラーにする ([#7372](https://github.com/kufu/smarthr-ui/issues/7372)) ([9a0f722](https://github.com/kufu/smarthr-ui/commit/9a0f722734f7d81ce7cc30b68cf32c67fffcf614))
* **WarekiPicker:** showAlternativeでfalse/関数を指定可能にし、DatePickerを非公開化する ([#7392](https://github.com/kufu/smarthr-ui/issues/7392)) ([ccba5d7](https://github.com/kufu/smarthr-ui/commit/ccba5d7bce44dc321768255132aff9afeaf7d6c8))
* コンポーネントの型を拡張し、予想されるhtml要素の属性を設定可能にする ([#7334](https://github.com/kufu/smarthr-ui/issues/7334)) ([90da902](https://github.com/kufu/smarthr-ui/commit/90da9029cd92d93668c16c8baa9fd993d32e488a))


### Bug Fixes

* **Button:** disabled時にprefix/suffixの固定colorアイコンも無効化色へ揃える ([#7364](https://github.com/kufu/smarthr-ui/issues/7364)) ([c8e98a6](https://github.com/kufu/smarthr-ui/commit/c8e98a60b665d798017958939287e7e83193e358))
* **Center:** style propがminHeight/maxWidthで上書きされる不具合を修正する ([#7381](https://github.com/kufu/smarthr-ui/issues/7381)) ([61677fa](https://github.com/kufu/smarthr-ui/commit/61677fa369c10c81784dec8cd96f006c80ea13f0))
* **Dialog:** Dialogにもmax-heightとoverflow-y-autoを設定する ([#7369](https://github.com/kufu/smarthr-ui/issues/7369)) ([83485b0](https://github.com/kufu/smarthr-ui/commit/83485b0f8a7a8e6432caf3f4d5354189c4a9e7a6))
* **FileViewer:** iOS 18未満などURL.parseが無い環境でPDFを表示できない不具合を修正する ([#7376](https://github.com/kufu/smarthr-ui/issues/7376)) ([d263753](https://github.com/kufu/smarthr-ui/commit/d263753e0dcd75350f9dcd0fad2d911050a540ba))


### Code Refactoring

* **Badge:** type属性をcolorにリネームする ([#7332](https://github.com/kufu/smarthr-ui/issues/7332)) ([ea7b9da](https://github.com/kufu/smarthr-ui/commit/ea7b9da359b0f375cb090b888ecb194f989982cd))
* **SingleCombobox:** defaultItemをemptySelectionFallbackItemにリネームする ([#7353](https://github.com/kufu/smarthr-ui/issues/7353)) ([3d087a2](https://github.com/kufu/smarthr-ui/commit/3d087a2eb351558af5b47459d882c8e81a921e81))

## [100.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v100.0.0...smarthr-ui-v100.1.0) (2026-10-15)


### Features

* **SegmentedControl:** defaultValueを追加し非制御(uncontrolled)使用に対応する ([#7351](https://github.com/kufu/smarthr-ui/issues/7351)) ([1953eba](https://github.com/kufu/smarthr-ui/commit/1953ebadd69c86b5ab2440a5153f8721a3bcf1a0))


### Bug Fixes

* **Checkbox:** mixed状態を非制御(uncontrolled)使用時でも機能させる ([#7349](https://github.com/kufu/smarthr-ui/issues/7349)) ([dedaccc](https://github.com/kufu/smarthr-ui/commit/dedaccc0e3b5f4ff62d433c36d8c1ff9d6a2dffa))
* **Dropdown:** ポータル内でクリックした要素がクリック処理中に取り除かれるとDropdownが閉じてしまう問題を修正する ([#7361](https://github.com/kufu/smarthr-ui/issues/7361)) ([db60a62](https://github.com/kufu/smarthr-ui/commit/db60a629ea45ba91700d472653f516655a423045))
* **FloatArea:** sticky 解除時の余白を維持する ([#7350](https://github.com/kufu/smarthr-ui/issues/7350)) ([8ff9b5e](https://github.com/kufu/smarthr-ui/commit/8ff9b5eae9cabce5f4bf4126adebfeca1a2cc09e))
* **ModelessDialog:** classNameがPanel本体に反映されるよう修正する ([#7286](https://github.com/kufu/smarthr-ui/issues/7286)) ([0048372](https://github.com/kufu/smarthr-ui/commit/004837210d96a4f5e93ecd9036cd4aa1210a5bf1))

## [100.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.9.0...smarthr-ui-v100.0.0) (2026-10-08)


### ⚠ BREAKING CHANGES

* **DefinitionListItem:** props型をterm/children/fullWidth/maxColumns/classNameのみに縮小する ([#7325](https://github.com/kufu/smarthr-ui/issues/7325))
* **DropdownMenuGroup:** props型をname/children/classNameのみに縮小する ([#7321](https://github.com/kufu/smarthr-ui/issues/7321))
* SmartHRLogo/SmartHRAILogoのProps型を縮小する ([#7305](https://github.com/kufu/smarthr-ui/issues/7305))
* **Icon:** ComponentPropsのexportをやめgenerateIconから型を導出する ([#7263](https://github.com/kufu/smarthr-ui/issues/7263))
* **WakuWakuButton:** 非推奨のWakuWakuButtonを削除する ([#7284](https://github.com/kufu/smarthr-ui/issues/7284))
* **Header:** AppLauncher/LanguageSwitcherの型生成元をDropdownにする ([#7272](https://github.com/kufu/smarthr-ui/issues/7272))
* **DefinitionList:** Props型を実態に合わせて縮小する ([#7280](https://github.com/kufu/smarthr-ui/issues/7280))
* **DropdownTrigger:** HTML属性を受け付けない型にする ([#7277](https://github.com/kufu/smarthr-ui/issues/7277))
* **NotificaionBar:** `base` propを `paneled` propに変更 ([#7159](https://github.com/kufu/smarthr-ui/issues/7159))
* **Dialog:** onClickClose/onPressEscapeのイベント型を統一する ([#7040](https://github.com/kufu/smarthr-ui/issues/7040))
* **Dialog:** DialogWrapperによる非制御パターンを廃止しDialogに一本化する ([#7130](https://github.com/kufu/smarthr-ui/issues/7130))
* peerDependenciesのReactサポートを19系のみに変更する ([#7008](https://github.com/kufu/smarthr-ui/issues/7008))
* **Combobox:** ComboboxItem.labelを調整し、stringが必要な箇所に利用できるlabelText属性を追加 ([#6956](https://github.com/kufu/smarthr-ui/issues/6956))
* **createShadow:** styled-componentsに依存しないようにする ([#6946](https://github.com/kufu/smarthr-ui/issues/6946))
* **Dialog:** portalParentがRefObjectの場合に意図した位置に配置されない不具合を修正 ([#6942](https://github.com/kufu/smarthr-ui/issues/6942))
* **UnstyledButton:** disabled属性をaria-disabledに変更しイベントをキャンセル ([#6749](https://github.com/kufu/smarthr-ui/issues/6749))

### Features

* **SHRComponentProps:** asオプションを追加しstring | ComponentType&lt;any&gt;を簡易に指定できるようにする ([#7315](https://github.com/kufu/smarthr-ui/issues/7315)) ([7226ed1](https://github.com/kufu/smarthr-ui/commit/7226ed1b0bef8d07c986ae1598be38b4750a7cf0))
* SHRComponentProps型ヘルパーを追加する ([#7299](https://github.com/kufu/smarthr-ui/issues/7299)) ([4b06db5](https://github.com/kufu/smarthr-ui/commit/4b06db5e917b756c2028f2dfacaa084188f7f453))
* **Tuck:** 入りきらない部分を自動的にまとめるコンポーネントを追加 ([#7134](https://github.com/kufu/smarthr-ui/issues/7134)) ([36abd0a](https://github.com/kufu/smarthr-ui/commit/36abd0a75573ed2390019c8a0e54958ba28aba6c))
* **UnstyledButton:** disabled属性をaria-disabledに変更しイベントをキャンセル ([#6749](https://github.com/kufu/smarthr-ui/issues/6749)) ([6e69bb5](https://github.com/kufu/smarthr-ui/commit/6e69bb542f439e941bc694b9897ba12630a17daf))


### Bug Fixes

* **Dialog:** portalParentがRefObjectの場合に意図した位置に配置されない不具合を修正 ([#6942](https://github.com/kufu/smarthr-ui/issues/6942)) ([488b9c3](https://github.com/kufu/smarthr-ui/commit/488b9c34e22947b8554bf79dcb34b8696de437dd))
* **Dialog:** 閉じた直後にダイアログの中身が開く前の状態で描画されるのを修正する ([#7221](https://github.com/kufu/smarthr-ui/issues/7221)) ([db20215](https://github.com/kufu/smarthr-ui/commit/db20215b4c072f6a9ec0cccc47b266a661fd53b7))
* **ModelessDialog:** 上方向へのドラッグ範囲が表示位置とずれる問題を修正 ([#7297](https://github.com/kufu/smarthr-ui/issues/7297)) ([1af98f7](https://github.com/kufu/smarthr-ui/commit/1af98f7d5ed7afa04f7de8d4ea47b541a23628cd))
* **NotificaionBar:** `base` propを `paneled` propに変更 ([#7159](https://github.com/kufu/smarthr-ui/issues/7159)) ([d8f524b](https://github.com/kufu/smarthr-ui/commit/d8f524bd91aa0aa22fd18dde7cbbc28bf7dde8a4))
* peerDependenciesのReactサポートを19系のみに変更する ([#7008](https://github.com/kufu/smarthr-ui/issues/7008)) ([0346ec8](https://github.com/kufu/smarthr-ui/commit/0346ec8cfe992c17a138bef8fc5aed4e63c66761))
* **SHRComponentProps:** BaseがUnion型の場合にメンバー固有のプロパティが失われる問題を修正 ([#7311](https://github.com/kufu/smarthr-ui/issues/7311)) ([2f955b8](https://github.com/kufu/smarthr-ui/commit/2f955b86a8d6ec509c614fb9d641102a4ef81962))
* 実装で上書きされ無視されるpropsを型から除外する ([#7292](https://github.com/kufu/smarthr-ui/issues/7292)) ([2cc5ddf](https://github.com/kufu/smarthr-ui/commit/2cc5ddf579a510fb4dc253abe6ae8e5e9661385a))


### Code Refactoring

* **Combobox:** ComboboxItem.labelを調整し、stringが必要な箇所に利用できるlabelText属性を追加 ([#6956](https://github.com/kufu/smarthr-ui/issues/6956)) ([39cd5ae](https://github.com/kufu/smarthr-ui/commit/39cd5ae19cf3b2b5a219479af0a90adb8ee0015d))
* **createShadow:** styled-componentsに依存しないようにする ([#6946](https://github.com/kufu/smarthr-ui/issues/6946)) ([61fa071](https://github.com/kufu/smarthr-ui/commit/61fa071d7a67b60299ae3db8a245133b224b5087))
* **DefinitionListItem:** props型をterm/children/fullWidth/maxColumns/classNameのみに縮小する ([#7325](https://github.com/kufu/smarthr-ui/issues/7325)) ([b366b47](https://github.com/kufu/smarthr-ui/commit/b366b4769a9f998898f2c39c986b0bcd60b5c713))
* **DefinitionList:** Props型を実態に合わせて縮小する ([#7280](https://github.com/kufu/smarthr-ui/issues/7280)) ([fc8976f](https://github.com/kufu/smarthr-ui/commit/fc8976f3b38a0b47d261fefa9310a332832a0329))
* **Dialog:** DialogWrapperによる非制御パターンを廃止しDialogに一本化する ([#7130](https://github.com/kufu/smarthr-ui/issues/7130)) ([febd6ce](https://github.com/kufu/smarthr-ui/commit/febd6cee717927bd7b1523271e09ee21f8dc3330))
* **Dialog:** onClickClose/onPressEscapeのイベント型を統一する ([#7040](https://github.com/kufu/smarthr-ui/issues/7040)) ([fc704c0](https://github.com/kufu/smarthr-ui/commit/fc704c03099d42c61d427bbc387136a408cbd361))
* **DropdownMenuGroup:** props型をname/children/classNameのみに縮小する ([#7321](https://github.com/kufu/smarthr-ui/issues/7321)) ([ad6e4e5](https://github.com/kufu/smarthr-ui/commit/ad6e4e526d8364e0744a34814bd36f7fa2941f46))
* **DropdownTrigger:** HTML属性を受け付けない型にする ([#7277](https://github.com/kufu/smarthr-ui/issues/7277)) ([aa7b751](https://github.com/kufu/smarthr-ui/commit/aa7b751cfbdaad814585101ce01004b25db952ab))
* **Header:** AppLauncher/LanguageSwitcherの型生成元をDropdownにする ([#7272](https://github.com/kufu/smarthr-ui/issues/7272)) ([67e0003](https://github.com/kufu/smarthr-ui/commit/67e00030533d0fc579ba3c217b462cd7021787b7))
* **Icon:** ComponentPropsのexportをやめgenerateIconから型を導出する ([#7263](https://github.com/kufu/smarthr-ui/issues/7263)) ([b7860f6](https://github.com/kufu/smarthr-ui/commit/b7860f6c17720c440282c3040f2c8e58fe9c8e90))
* SmartHRLogo/SmartHRAILogoのProps型を縮小する ([#7305](https://github.com/kufu/smarthr-ui/issues/7305)) ([45756cc](https://github.com/kufu/smarthr-ui/commit/45756ccbe4dc94f62c940f0a57069a07f510cea1))
* **WakuWakuButton:** 非推奨のWakuWakuButtonを削除する ([#7284](https://github.com/kufu/smarthr-ui/issues/7284)) ([4d1fb3d](https://github.com/kufu/smarthr-ui/commit/4d1fb3ddfb83e0ed5107f5666548fb0967ad0919))

## [99.9.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.8.0...smarthr-ui-v99.9.0) (2026-10-01)


### Features

* **StepFormDialog:** submitButton等でtext/theme/disabled/hiddenをまとめて返す関数形式をサポート ([#7214](https://github.com/kufu/smarthr-ui/issues/7214)) ([9bb0ac8](https://github.com/kufu/smarthr-ui/commit/9bb0ac8e7fb9133077c4491ef0ff58babf247a77))
* **Text:** maxLinesをオブジェクト指定にしオーバーフロー時のTooltip表示に対応、LineClampを非推奨化 ([#7172](https://github.com/kufu/smarthr-ui/issues/7172)) ([80286c9](https://github.com/kufu/smarthr-ui/commit/80286c9d1b873a8bfdd1a6231eed8ab28a43c7ba))


### Bug Fixes

* Base・BaseColumn を非推奨にし、Panel・Groupbox への移行を促す ([#7171](https://github.com/kufu/smarthr-ui/issues/7171)) ([14a802e](https://github.com/kufu/smarthr-ui/commit/14a802ef9abc30263f95c45b7de4a4ebc4b2bf4c))

## [99.8.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.7.2...smarthr-ui-v99.8.0) (2026-09-28)


### Features

* status iconに代替テキスト追加 ([#7021](https://github.com/kufu/smarthr-ui/issues/7021)) ([b994df0](https://github.com/kufu/smarthr-ui/commit/b994df00e01703c17666edd53f632d71d3657a61))


### Bug Fixes

* **FileViewer:** 画像プレビューでコンテナ幅が無限に振動しちらつく問題を修正 ([#7183](https://github.com/kufu/smarthr-ui/issues/7183)) ([41c0573](https://github.com/kufu/smarthr-ui/commit/41c0573ad3696be46b66959b877ba19f59785608))
* **FormControl, Fieldset:** exampleMessageをi要素かつ立体で表示 ([#5902](https://github.com/kufu/smarthr-ui/issues/5902)) ([94ac679](https://github.com/kufu/smarthr-ui/commit/94ac6791da1e10fac62ef957fb20b659b4a1e6b9))
* **ListBox:** ローダー表示中のスクリーンリーダー向けアナウンスを修正 ([#7166](https://github.com/kufu/smarthr-ui/issues/7166)) ([a3bcb69](https://github.com/kufu/smarthr-ui/commit/a3bcb692ed09630a2b6ff2b0fecc78fea38a6d4f))
* **ModelessDialog:** 初回マウント時にisOpen=trueの場合中央寄せがずれる問題を修正 ([#7167](https://github.com/kufu/smarthr-ui/issues/7167)) ([1568844](https://github.com/kufu/smarthr-ui/commit/1568844407e7a225dc65da3f1ce2b4646a682c16))
* **ThCheckbox:** tooltip位置を調整 ([#7152](https://github.com/kufu/smarthr-ui/issues/7152)) ([6319d8c](https://github.com/kufu/smarthr-ui/commit/6319d8c9869be4b5160bed8d29c8a57ec92c497e))

## [99.7.2](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.7.1...smarthr-ui-v99.7.2) (2026-09-17)


### Bug Fixes

* **SingleCombobox:** 未選択のままblurすると絞り込みだけが解除される不具合を修正 ([#7128](https://github.com/kufu/smarthr-ui/issues/7128)) ([42fa5fe](https://github.com/kufu/smarthr-ui/commit/42fa5fefa858530723e480cf4ede409e0576ad0e))

## [99.7.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.7.0...smarthr-ui-v99.7.1) (2026-09-17)


### Bug Fixes

* **FormGroup:** 自身にerrorMessagesが無い場合でも入力要素側のaria-invalidを消さないようにする ([#7126](https://github.com/kufu/smarthr-ui/issues/7126)) ([4e0dcee](https://github.com/kufu/smarthr-ui/commit/4e0dceef3c23349cda0f5541d0509aa95445a976))

## [99.7.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.6.1...smarthr-ui-v99.7.0) (2026-09-17)


### Features

* **LiveRegion:** テキスト変更を確実に読み上げるLiveRegionを内部コンポーネントとして追加 ([#6960](https://github.com/kufu/smarthr-ui/issues/6960)) ([2acc213](https://github.com/kufu/smarthr-ui/commit/2acc2132c9be30fa94a841a2bceef5021ca7cf79))
* **useLayoutEffectRef:** useMergeRefs向けの安定したrefを作るhookを追加しFormControlへ適用する ([#7033](https://github.com/kufu/smarthr-ui/issues/7033)) ([1f6665f](https://github.com/kufu/smarthr-ui/commit/1f6665f3a39e93bae29c01897b8dd87db363d14d))


### Bug Fixes

* **Combobox:** 候補なしメッセージがインライン要素のため折り返されずはみ出る問題を修正 ([#7109](https://github.com/kufu/smarthr-ui/issues/7109)) ([ff2b8d6](https://github.com/kufu/smarthr-ui/commit/ff2b8d6efa35b4935148cea70c34a4bad3cf1799))
* **Combobox:** 候補選択後、外側クリックでフォーカスが外れなくなる問題を修正 ([#7110](https://github.com/kufu/smarthr-ui/issues/7110)) ([5744a2a](https://github.com/kufu/smarthr-ui/commit/5744a2a21a4f00906080dc09c88f49dbed3b3964))
* **DropdownCloser:** role/onClick以外のdiv属性を渡せるようにする ([#7080](https://github.com/kufu/smarthr-ui/issues/7080)) ([293b620](https://github.com/kufu/smarthr-ui/commit/293b620f92245d8d511eea9fad2c54b2ca209745))
* **Dropdown:** DropdownMenuGroupがclient専用関数を呼び出せない問題を解消 ([#7099](https://github.com/kufu/smarthr-ui/issues/7099)) ([0bed1b4](https://github.com/kufu/smarthr-ui/commit/0bed1b4e7d37b9ae605c31f41136a8656e51ce91))
* **Dropdown:** ネストしたDropdown内で最後の要素からTabした際にトリガーへフォーカスが戻らない不具合を修正 ([#7093](https://github.com/kufu/smarthr-ui/issues/7093)) ([6dba3d1](https://github.com/kufu/smarthr-ui/commit/6dba3d1a0f3b94e91e9094849d0b76328b593047))
* **FormControl,Fieldset:** ラベルのクリック領域が横に伸びてしまうのを修正 ([#7094](https://github.com/kufu/smarthr-ui/issues/7094)) ([0082453](https://github.com/kufu/smarthr-ui/commit/0082453fb6e3422cbe18896cdb8d4ac9497e172e))
* **FormGroup:** innerMarginの型をPositiveGapに絞る ([#7055](https://github.com/kufu/smarthr-ui/issues/7055)) ([c403220](https://github.com/kufu/smarthr-ui/commit/c403220b9433abd62a74d9e85b33fbf81d66c817))
* **MultiCombobox:** ダイアログ内でフォーカス時にESCキーが伝搬しない不具合を修正する ([#7083](https://github.com/kufu/smarthr-ui/issues/7083)) ([568ee71](https://github.com/kufu/smarthr-ui/commit/568ee7156710e28cf539e154a4ce9a2ef5c00f55))

## [99.6.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.6.0...smarthr-ui-v99.6.1) (2026-09-10)


### Bug Fixes

* **DropdownMenuButton:** 矢印キーでのフォーカス移動時に背後のページがスクロールする不具合を修正 ([#7012](https://github.com/kufu/smarthr-ui/issues/7012)) ([55b8bb4](https://github.com/kufu/smarthr-ui/commit/55b8bb496c03b243c9aa40129b6a2f9031f23562))
* **FormControl:** describedbyIdsがDOM要素に漏れる問題を修正 ([#6961](https://github.com/kufu/smarthr-ui/issues/6961)) ([36532d1](https://github.com/kufu/smarthr-ui/commit/36532d14be8ef348b63cd1f606be6cb9469591da))
* **TableReel:** ResizeObserverのloop通知(コンソール警告)を解消 ([#6994](https://github.com/kufu/smarthr-ui/issues/6994)) ([a13d834](https://github.com/kufu/smarthr-ui/commit/a13d834eb4c4ad15ba0ccf82045b455d715f8785))
* vrtMobileをStorybook 10のAPIに追従させる ([#6995](https://github.com/kufu/smarthr-ui/issues/6995)) ([fdffc95](https://github.com/kufu/smarthr-ui/commit/fdffc9519c1bd3f74edebd1ee64276921f5e2476))

## [99.6.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.5.0...smarthr-ui-v99.6.0) (2026-09-03)


### Features

* **AppHeader:** アプリ一覧の遅延読み込みを追加 ([#6899](https://github.com/kufu/smarthr-ui/issues/6899)) ([13139e5](https://github.com/kufu/smarthr-ui/commit/13139e509d6c805ebee30b5d5ff29be66c439355))
* **InputFile:** ファイルプレビューに別タブで開くリンクを追加 ([#6958](https://github.com/kufu/smarthr-ui/issues/6958)) ([ba08e6f](https://github.com/kufu/smarthr-ui/commit/ba08e6ff46a3371c99a8b7b38cc161f33eae9748))


### Bug Fixes

* **Browser:** classNameが効かない・4カラム以上でレイアウトが崩れる不具合を修正 ([#6894](https://github.com/kufu/smarthr-ui/issues/6894)) ([61f7d30](https://github.com/kufu/smarthr-ui/commit/61f7d303e8e544235fb26def6e0d29909c2aa261))
* **Combobox:** ItemButtonの色がiOSで意図しない色になっているのを修正 ([#6512](https://github.com/kufu/smarthr-ui/issues/6512)) ([7921b36](https://github.com/kufu/smarthr-ui/commit/7921b36233e7b1ce720f063199e34a63b1c5ff27))
* **ModelessDialog:** top/left/right/bottomを開いたときの初期位置として扱う ([#6906](https://github.com/kufu/smarthr-ui/issues/6906)) ([d7d1bbe](https://github.com/kufu/smarthr-ui/commit/d7d1bbe63d3625d41724d47f627a196219d87b46))
* **ModelessDialog:** ヘッダーの文字列が長いときの表示崩れを修正する ([#6908](https://github.com/kufu/smarthr-ui/issues/6908)) ([aa1b0e8](https://github.com/kufu/smarthr-ui/commit/aa1b0e8391ed55c77d092a8577ea43866da1988d))
* **ModelessDialog:** 中央寄せが不要になった際にcenteringをリセットする ([#6910](https://github.com/kufu/smarthr-ui/issues/6910)) ([3ec4f55](https://github.com/kufu/smarthr-ui/commit/3ec4f55ec3ae8dabb04e90d0d2dab7955e8071de))
* **NotificationBar:** Successの状態のroleをalertからstatusに変更する ([#6902](https://github.com/kufu/smarthr-ui/issues/6902)) ([ae675cf](https://github.com/kufu/smarthr-ui/commit/ae675cf7cb9c2f0e23e4e00202a17bd808678c33))
* **RequiredLabel:** 'use client'を削除する ([#6935](https://github.com/kufu/smarthr-ui/issues/6935)) ([848f526](https://github.com/kufu/smarthr-ui/commit/848f52662cbf6c7b4c2a68defe16d18e4a75292a))
* **SideNav:** client境界を張る ([#6914](https://github.com/kufu/smarthr-ui/issues/6914)) ([27442de](https://github.com/kufu/smarthr-ui/commit/27442de3898d4354d2648061db92f9539a352170))
* **TabItem:** Server Componentから使うとエラーになる不具合を修正 ([#6948](https://github.com/kufu/smarthr-ui/issues/6948)) ([da19d4d](https://github.com/kufu/smarthr-ui/commit/da19d4d966cdc7b7be5335be9eee8092be824a50))
* **TableReel:** 複数行・複数方向の固定列でセル幅変更時に位置が更新されないバグを修正 ([#6801](https://github.com/kufu/smarthr-ui/issues/6801)) ([7b6261b](https://github.com/kufu/smarthr-ui/commit/7b6261b6abe02d365d280e39101366d070976072))
* **TextLink:** Server Componentとして描画できない問題を修正する ([#6904](https://github.com/kufu/smarthr-ui/issues/6904)) ([a901f8d](https://github.com/kufu/smarthr-ui/commit/a901f8dda2f4adc2096d2d50e010c990d2f95a23))
* **WarekiPicker:** client境界を張る ([#6917](https://github.com/kufu/smarthr-ui/issues/6917)) ([38f80ca](https://github.com/kufu/smarthr-ui/commit/38f80ca4ebb84a4313a379c4b6e9dd05b58fa401))

## [99.5.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.4.0...smarthr-ui-v99.5.0) (2026-08-27)


### Features

* **Icon:** FaArrowsSplitUpAndLeftIconを追加 ([#6890](https://github.com/kufu/smarthr-ui/issues/6890)) ([a37391e](https://github.com/kufu/smarthr-ui/commit/a37391e1735dad7cf8e7a956f99cf95c8973fe56))
* **Icon:** FaPasteIconを追加 ([#6871](https://github.com/kufu/smarthr-ui/issues/6871)) ([9009034](https://github.com/kufu/smarthr-ui/commit/9009034331fc5f43e6efe88348d216a3b97eef72))


### Bug Fixes

* **FormGroup:** autoBindErrorInput解除後もaria-invalidが残る問題を修正 ([#6892](https://github.com/kufu/smarthr-ui/issues/6892)) ([3c1a20d](https://github.com/kufu/smarthr-ui/commit/3c1a20db1dc7fc95e794367f78f3a041cc2b565c))
* **FormGroup:** describedbyIdsの依存を安定させ、errorMessagesの判定漏れを修正する ([#6887](https://github.com/kufu/smarthr-ui/issues/6887)) ([1b3ace2](https://github.com/kufu/smarthr-ui/commit/1b3ace2b629f476be05057a111099f9ac7f5714d))
* **InputFile:** FilePreviewDialogのFileViewer周りの余白を除去 ([#6875](https://github.com/kufu/smarthr-ui/issues/6875)) ([6e55833](https://github.com/kufu/smarthr-ui/commit/6e55833c90b8ed83e3b2d6d63e9deaeb96ffadc6))

## [99.4.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.3.2...smarthr-ui-v99.4.0) (2026-08-24)


### Features

* **Input:** CurrencyInputの数値フォーマット関数をformatNumericStringとして公開 ([#6847](https://github.com/kufu/smarthr-ui/issues/6847)) ([ce3db91](https://github.com/kufu/smarthr-ui/commit/ce3db91c635adb8433dc85cf93c49f992ca0b20f))


### Bug Fixes

* **Fieldset:** legend変更時にaria-labelへ古いlegend文言が蓄積する不具合を修正 ([#6855](https://github.com/kufu/smarthr-ui/issues/6855)) ([7b17e93](https://github.com/kufu/smarthr-ui/commit/7b17e93cb523bd9093b4735885b679f03a14acfa))
* **FormControl:** aria-describedbyのid重複バグを修正 ([#6831](https://github.com/kufu/smarthr-ui/issues/6831)) ([25519fc](https://github.com/kufu/smarthr-ui/commit/25519fcbb4eb1da762a5e419d29fda72abc50fd0))
* **MobileHeader:** 特定条件でのHeaderへのcurrentTenantId・onTenantSelect転送漏れがあったため修正 ([#6873](https://github.com/kufu/smarthr-ui/issues/6873)) ([35186fc](https://github.com/kufu/smarthr-ui/commit/35186fcfa273850a6b9a134e5749e71781e3bff2))
* **RemoteDialogTrigger:** onOpen等のコールバックが状態更新前に発火する不具合を修正 ([#6848](https://github.com/kufu/smarthr-ui/issues/6848)) ([4a16d48](https://github.com/kufu/smarthr-ui/commit/4a16d486a186ec21144399c772ccebf59305fa84))

## [99.3.2](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.3.1...smarthr-ui-v99.3.2) (2026-08-20)


### Bug Fixes

* debounce を使用するコンポーネントで、アンマウント時にタイマーを取り残さずにキャンセルできるようにする ([#6803](https://github.com/kufu/smarthr-ui/issues/6803)) ([151c67a](https://github.com/kufu/smarthr-ui/commit/151c67a46a271ffbe0205b139e0fdb9e6c541f78))
* **FocusTrap:** useImperativeHandle に [focus] を追加して不要な再実行を防止 ([#6797](https://github.com/kufu/smarthr-ui/issues/6797)) ([c048823](https://github.com/kufu/smarthr-ui/commit/c0488233820fac31ddd645ed863bd5f4e1fd20ae))
* **MultiCombobox:** 選択ダイアログのフォーカス状態は色覚異常の方々には分かりづらい ([#6799](https://github.com/kufu/smarthr-ui/issues/6799)) ([25747d0](https://github.com/kufu/smarthr-ui/commit/25747d04fec30114af093429e3bf4adb1ebfd9a2))

## [99.3.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.3.0...smarthr-ui-v99.3.1) (2026-08-18)


### Bug Fixes

* **Checkbox:** useImperativeHandleに[]を追加して毎レンダリングの不要な再実行を防止 ([#6791](https://github.com/kufu/smarthr-ui/issues/6791)) ([174aa97](https://github.com/kufu/smarthr-ui/commit/174aa97fb2ba8b06c7757f2a4d9836d4913d6074))
* **CurrencyInput:** useImperativeHandle に [] を追加して毎レンダリングの不要な再実行を防止 ([#6796](https://github.com/kufu/smarthr-ui/issues/6796)) ([b8e01e1](https://github.com/kufu/smarthr-ui/commit/b8e01e12bb615b1cd1d54ae1f6f74b4fb04e9917))
* **DatePicker:** useImperativeHandle に [] を追加して毎レンダリングの不要な再実行を防止 ([#6793](https://github.com/kufu/smarthr-ui/issues/6793)) ([ee76fa6](https://github.com/kufu/smarthr-ui/commit/ee76fa67477ba4c17b2c7516522794a7ca9ec3b4))
* **DropZone:** useImperativeHandleに[]を追加して毎レンダリングの不要な再実行を防止 ([#6787](https://github.com/kufu/smarthr-ui/issues/6787)) ([93c067a](https://github.com/kufu/smarthr-ui/commit/93c067a7a3755c75a58a4180aa06c4eccc8c78ba))
* **InputFile:** useImperativeHandleに[]を追加して毎レンダリングの不要な再実行を防止 ([#6786](https://github.com/kufu/smarthr-ui/issues/6786)) ([a17c71c](https://github.com/kufu/smarthr-ui/commit/a17c71c7a5fe6ff9cf72caa51117a16e6ca9eba6))
* **Input:** useImperativeHandle に [] を追加して毎レンダリングの不要な再実行を防止 ([#6795](https://github.com/kufu/smarthr-ui/issues/6795)) ([ebdeed9](https://github.com/kufu/smarthr-ui/commit/ebdeed9d6dc8de9126bef7bd9d4850b88d4c3b06))
* **MultiCombobox:** useImperativeHandleに[]を追加して毎レンダリングの不要な再実行を防止 ([#6790](https://github.com/kufu/smarthr-ui/issues/6790)) ([93bc90d](https://github.com/kufu/smarthr-ui/commit/93bc90dc9f111cf7841ed19755323cda79ec70ab))
* **PageHeading:** useImperativeHandle に [] を追加して毎レンダリングの不要な再実行を防止 ([#6794](https://github.com/kufu/smarthr-ui/issues/6794)) ([d835590](https://github.com/kufu/smarthr-ui/commit/d835590ab34b8b3159d0de05ca6bc073f0a9534d))
* **Scroller, DatePicker:** useImperativeHandleに[]を追加して毎レンダリングの不要な再実行を防止 ([#6785](https://github.com/kufu/smarthr-ui/issues/6785)) ([497db1a](https://github.com/kufu/smarthr-ui/commit/497db1a5066158567cd1dce9df4ca9c911735f4d))
* **SingleCombobox:** useImperativeHandleに[]を追加して毎レンダリングの不要な再実行を防止 ([#6789](https://github.com/kufu/smarthr-ui/issues/6789)) ([b43ed74](https://github.com/kufu/smarthr-ui/commit/b43ed7456c19f747e26061228013a5563363d08c))
* **Textarea:** useImperativeHandleに[]を追加して毎レンダリングの不要な再実行を防止 ([#6788](https://github.com/kufu/smarthr-ui/issues/6788)) ([0dadf59](https://github.com/kufu/smarthr-ui/commit/0dadf591e89152864cc5c53ccd7611cecd527570))

## [99.3.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.2.0...smarthr-ui-v99.3.0) (2026-08-18)


### Features

* **FileViewer:** searchable prop を追加して検索ボックスの表示/非表示を制御できるようにする ([#6798](https://github.com/kufu/smarthr-ui/issues/6798)) ([d7acb14](https://github.com/kufu/smarthr-ui/commit/d7acb14ae677c89aac566826707ab2eb4a89457c))


### Bug Fixes

* **AppHeader:** プラットフォーム固有のpropsがDOM要素に渡る問題を修正 ([#6779](https://github.com/kufu/smarthr-ui/issues/6779)) ([9f33263](https://github.com/kufu/smarthr-ui/commit/9f332635935b9d195979cb82f9f27a0050fd5d37))
* **Combobox:** 画面の右端に寄せて配置した場合にドロップダウンが指定した幅で表示されない問題を修正 ([#6771](https://github.com/kufu/smarthr-ui/issues/6771)) ([174ecbf](https://github.com/kufu/smarthr-ui/commit/174ecbfd56d7469ca2f4cddd2337cb5dedd222ef))

## [99.2.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.1.1...smarthr-ui-v99.2.0) (2026-08-13)


### Features

* **InputFile:** モバイル環境でFilePreviewDialogをフルスクリーンDialogで表示する ([#6778](https://github.com/kufu/smarthr-ui/issues/6778)) ([e0d0355](https://github.com/kufu/smarthr-ui/commit/e0d03555bf5eb11fc2968813e5d24e40e8ec3cbf))


### Bug Fixes

* **InputFile:** previewable時のアイコン縮小と横方向オーバーフローを修正 ([#6777](https://github.com/kufu/smarthr-ui/issues/6777)) ([4a29134](https://github.com/kufu/smarthr-ui/commit/4a29134f303a30ab56539c783326390a96e694f0))

## [99.1.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.1.0...smarthr-ui-v99.1.1) (2026-08-13)


### Bug Fixes

* **CalendarTable:** disabled:をaria-disabled:に変更 ([6b01c0b](https://github.com/kufu/smarthr-ui/commit/6b01c0bf699e305387e616c692c825bbe6a29c92))
* **Combobox:** スクロール・リサイズ時に選択肢の位置が追従しない問題を修正 ([#6772](https://github.com/kufu/smarthr-ui/issues/6772)) ([225cdb6](https://github.com/kufu/smarthr-ui/commit/225cdb6550b7197ff1835ebcc5d7c34d12492759))
* **Dialog:** closeButtonのtext型をオプショナルに変更 ([#6736](https://github.com/kufu/smarthr-ui/issues/6736)) ([ee24575](https://github.com/kufu/smarthr-ui/commit/ee24575566843b091373661d72426ef090019097))
* **Dropdown:** aria-controlsの参照先要素が存在しない場合があるのを解消 ([#6729](https://github.com/kufu/smarthr-ui/issues/6729)) ([ea8a32f](https://github.com/kufu/smarthr-ui/commit/ea8a32fa983cd655425c317a7b75a1414920284a))
* **Dropdown:** Dropdownコンテンツ内のスクロールが動作しない問題を修正 ([#6775](https://github.com/kufu/smarthr-ui/issues/6775)) ([74cefbb](https://github.com/kufu/smarthr-ui/commit/74cefbb85e0b848032c512844351ab4797281749))
* DropdownとComboboxにforced-colors時のoutlineを追加 ([#6506](https://github.com/kufu/smarthr-ui/issues/6506)) ([acae3fd](https://github.com/kufu/smarthr-ui/commit/acae3fdd83440a0791ae57f4a8930df82911fc9c))
* **Dropdown:** メニュー開放中のスクロール/リサイズでメニュー位置を追従させる ([#6769](https://github.com/kufu/smarthr-ui/issues/6769)) ([1fc6c8a](https://github.com/kufu/smarthr-ui/commit/1fc6c8a5c2823a633bc0176289f0bb00bc4e8ffd))
* **DropZone:** className が hidden input ではなく wrapper div に適用されるよう修正 ([#6711](https://github.com/kufu/smarthr-ui/issues/6711)) ([7e28958](https://github.com/kufu/smarthr-ui/commit/7e28958a0b49e9a0ad4c9102f6a9a661dec62922))
* **FileViewer:** レイアウトを調整し親の幅で折り返すよう修正 ([#6753](https://github.com/kufu/smarthr-ui/issues/6753)) ([30f1c39](https://github.com/kufu/smarthr-ui/commit/30f1c39ddd7f49209cb5b97746190ceecd4099d4))
* **InputFile:** previewableでファイル名が長い場合に折り返されない問題を修正 ([#6768](https://github.com/kufu/smarthr-ui/issues/6768)) ([277a5f3](https://github.com/kufu/smarthr-ui/commit/277a5f3bfd002147911577c3abdb2e6ea3484fa5))
* **ModelessDialog:** 画面サイズを超えてはみ出す問題を修正 ([#6773](https://github.com/kufu/smarthr-ui/issues/6773)) ([12a80c2](https://github.com/kufu/smarthr-ui/commit/12a80c2f6289fa29c85c77936ed4c5c4ceafe217))
* **MultiSelectedItem:** disabled:をaria-disabled:に変更 ([1bb19e0](https://github.com/kufu/smarthr-ui/commit/1bb19e0c6a92af4f4ff4d95da04a783da1ca3190))
* **PageHeading:** React 18でページタイトルが自動設定されない問題を修正 ([#6738](https://github.com/kufu/smarthr-ui/issues/6738)) ([65e76a0](https://github.com/kufu/smarthr-ui/commit/65e76a0ca79071cdc2ed88e781b4924054ee35a6))
* **SortDropdown:** 初期値の計算をuseEffectからuseStateの遅延初期化に変更 ([#6635](https://github.com/kufu/smarthr-ui/issues/6635)) ([f9ef2c2](https://github.com/kufu/smarthr-ui/commit/f9ef2c26c271aa25586438aad2d4000e1ccffb4d))
* **TabItem:** disabled:をaria-disabled:に変更 ([d5a88cf](https://github.com/kufu/smarthr-ui/commit/d5a88cf8f30cec24b91201990d25449bb92d0762))

## [99.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v99.0.0...smarthr-ui-v99.1.0) (2026-08-06)


### Features

* **InputFile:** プレビュー機能を追加 ([#6631](https://github.com/kufu/smarthr-ui/issues/6631)) ([b551db8](https://github.com/kufu/smarthr-ui/commit/b551db8dc30a415bd7d430f8cc3043f33aa1a4c2))


### Bug Fixes

* pnpm audit --prod の脆弱性検知に対応 ([#6673](https://github.com/kufu/smarthr-ui/issues/6673)) ([383cd92](https://github.com/kufu/smarthr-ui/commit/383cd929a6e1abb5f7d2629128f4cee85c713bef))
* **RadioButtonPanel:** aria-describedbyの構築ロジックを修正・リファクタリング ([#6679](https://github.com/kufu/smarthr-ui/issues/6679)) ([9778ffe](https://github.com/kufu/smarthr-ui/commit/9778ffe7153a1f491756713b627c12f31df5bb06))
* **SideNav:** SideNavContextにデフォルト値を設定し型の安全性を向上 ([#6678](https://github.com/kufu/smarthr-ui/issues/6678)) ([c12dc7b](https://github.com/kufu/smarthr-ui/commit/c12dc7b574414b57fbbf21e7ac33680eca1fb147))

## [99.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v98.1.1...smarthr-ui-v99.0.0) (2026-07-30)


### ⚠ BREAKING CHANGES

* **intl:** useIntlから日付フォーマット機能をuseDateFormatに分離 ([#6484](https://github.com/kufu/smarthr-ui/issues/6484))

### Bug Fixes

* **Badge:** Badgeにforced-colors時のoutlineを追加 ([#6498](https://github.com/kufu/smarthr-ui/issues/6498)) ([8c25031](https://github.com/kufu/smarthr-ui/commit/8c250313c892557bb76d5c561e4bd6b1ab013201))
* **FileViewer:** onLoadError の引数の型を修正 ([#6637](https://github.com/kufu/smarthr-ui/issues/6637)) ([3fbe3d8](https://github.com/kufu/smarthr-ui/commit/3fbe3d86130bf88dc7f0853ad0ab04622e4d0ccb))
* **TdCheckbox/ThCheckbox:** rowSpanとcolSpanが有効にしてTd/Thコンポネントの機能パリティにしました ([#6630](https://github.com/kufu/smarthr-ui/issues/6630)) ([a0d9b93](https://github.com/kufu/smarthr-ui/commit/a0d9b93aadbfce1e97e2f448fc97b4bd92a26376))
* **Tooltip:** ツールチップを閉じる際にrectをリセット ([#6565](https://github.com/kufu/smarthr-ui/issues/6565)) ([6be2087](https://github.com/kufu/smarthr-ui/commit/6be20879648f797a2f6eff06d33682d3b0d146ae))


### Code Refactoring

* **intl:** useIntlから日付フォーマット機能をuseDateFormatに分離 ([#6484](https://github.com/kufu/smarthr-ui/issues/6484)) ([077d4e7](https://github.com/kufu/smarthr-ui/commit/077d4e7c76a4e6805822526008d51b1c0dff5243))

## [98.1.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v98.1.0...smarthr-ui-v98.1.1) (2026-07-23)


### Bug Fixes

* **AppHeader:** ヘルプリンクのrel属性をHelpLinkと統一 ([#6508](https://github.com/kufu/smarthr-ui/issues/6508)) ([a2aba4d](https://github.com/kufu/smarthr-ui/commit/a2aba4dee55311ca9f1868eb4a2586ff60ab6fa7))
* **DatePicker:** Enterキー押下時のカレンダー開閉ロジックを修正 ([#6559](https://github.com/kufu/smarthr-ui/issues/6559)) ([fb322d6](https://github.com/kufu/smarthr-ui/commit/fb322d6a44424756544bc1d6e598c6b3f5909e59))

## [98.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v98.0.0...smarthr-ui-v98.1.0) (2026-07-15)


### Features

* **FileViewer:** 表示 PDF 内のテキストを検索できる機能を追加 ([#6309](https://github.com/kufu/smarthr-ui/issues/6309)) ([61e03b7](https://github.com/kufu/smarthr-ui/commit/61e03b7e496f47c62e607e09dbc4928acf2e1bbf))
* useLatestフックを追加してunstableRefパターンを改善 ([#6483](https://github.com/kufu/smarthr-ui/issues/6483)) ([a728adb](https://github.com/kufu/smarthr-ui/commit/a728adb695a7efd6a5bc440be3c402871cc0ce93))


### Bug Fixes

* disabled なトリガーで Dialog・Disclosure が発火しないようにする ([#6497](https://github.com/kufu/smarthr-ui/issues/6497)) ([a5bea7f](https://github.com/kufu/smarthr-ui/commit/a5bea7f76ee6f31696bbb9d116e363ef4fafb928))

## [98.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v97.0.0...smarthr-ui-v98.0.0) (2026-07-09)


### ⚠ BREAKING CHANGES

* **SideNav:** cloneElementを削除しContext APIに移行、interfaceを整理 ([#6400](https://github.com/kufu/smarthr-ui/issues/6400))
* **Th:** decorators propsとuseDecoratorフックを削除 ([#6446](https://github.com/kufu/smarthr-ui/issues/6446))
* **useDevice:** useDeviceフックを削除 ([#6461](https://github.com/kufu/smarthr-ui/issues/6461))
* **FilterDropdown:** iconAltの型をstringに変更 ([#6450](https://github.com/kufu/smarthr-ui/issues/6450))

### Bug Fixes

* **Dialog:** IME 変換中の Tab がフォーカストラップに奪われないようにする ([#6481](https://github.com/kufu/smarthr-ui/issues/6481)) ([6ed79cd](https://github.com/kufu/smarthr-ui/commit/6ed79cd79699b2e6efa391a7d5e0453abbb9067c))
* **SingleCombobox:** onChangeInputの発火タイミングを修正 ([#6468](https://github.com/kufu/smarthr-ui/issues/6468)) ([5e84945](https://github.com/kufu/smarthr-ui/commit/5e849453883b680ce04f3b9eb2207611b46dcd84))


### Code Refactoring

* **FilterDropdown:** iconAltの型をstringに変更 ([#6450](https://github.com/kufu/smarthr-ui/issues/6450)) ([1418770](https://github.com/kufu/smarthr-ui/commit/1418770c74c65046ac7ab4a702b90f96426d139f))
* **SideNav:** cloneElementを削除しContext APIに移行、interfaceを整理 ([#6400](https://github.com/kufu/smarthr-ui/issues/6400)) ([8d39471](https://github.com/kufu/smarthr-ui/commit/8d39471dfa81df7427af3c098d92afa0c35d68f7))
* **Th:** decorators propsとuseDecoratorフックを削除 ([#6446](https://github.com/kufu/smarthr-ui/issues/6446)) ([565de20](https://github.com/kufu/smarthr-ui/commit/565de20d4baa227a4355ae5bd8d6d4b291374410))
* **useDevice:** useDeviceフックを削除 ([#6461](https://github.com/kufu/smarthr-ui/issues/6461)) ([755b5b0](https://github.com/kufu/smarthr-ui/commit/755b5b011f8533beb380c8859b6312d0d08c1ca5))

## [97.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v96.1.3...smarthr-ui-v97.0.0) (2026-07-02)


### ⚠ BREAKING CHANGES

* **TabItem:** onClickの型をイベントハンドラに変更 ([#6421](https://github.com/kufu/smarthr-ui/issues/6421))

### Bug Fixes

* **DropdownMenuButton:** IconのaltにReactNodeを直接渡すように修正 ([#6442](https://github.com/kufu/smarthr-ui/issues/6442)) ([29f8b31](https://github.com/kufu/smarthr-ui/commit/29f8b317fb65b073398f8a1263a38ddcaf95ad47))
* **DropdownTrigger:** トリガーのdisabled動的切り替え時にメニューが開閉しなくなる問題を修正 ([#6445](https://github.com/kufu/smarthr-ui/issues/6445)) ([cc44aa7](https://github.com/kufu/smarthr-ui/commit/cc44aa73e77027c2f117f24c6a435962d1d7c83d))
* MutationObserverの属性監視を追加しbutton要素の動的な属性変更に対応 ([#6458](https://github.com/kufu/smarthr-ui/issues/6458)) ([8268597](https://github.com/kufu/smarthr-ui/commit/82685974c8eec9c5a5da6148a466b49f07b67e7e))


### Code Refactoring

* **TabItem:** onClickの型をイベントハンドラに変更 ([#6421](https://github.com/kufu/smarthr-ui/issues/6421)) ([cc56610](https://github.com/kufu/smarthr-ui/commit/cc5661017219fe57199e790783e1bb6ebe1960fe))

## [96.1.3](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v96.1.2...smarthr-ui-v96.1.3) (2026-06-25)


### Bug Fixes

* **DropZone:** onDrop時にinputのfilesが更新されないのを修正 ([#6439](https://github.com/kufu/smarthr-ui/issues/6439)) ([b38d864](https://github.com/kufu/smarthr-ui/commit/b38d8643142690efdd66d03c71b7a6197f368027))

## [96.1.2](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v96.1.1...smarthr-ui-v96.1.2) (2026-06-25)


### Bug Fixes

* **Scroller:** ResizeObserverでの監視とpropsデフォルト値への移行 ([#6405](https://github.com/kufu/smarthr-ui/issues/6405)) ([3992da0](https://github.com/kufu/smarthr-ui/commit/3992da0c31fc3b89d361e0aa16ade895f9d50f74))

## [96.1.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v96.1.0...smarthr-ui-v96.1.1) (2026-06-18)


### Bug Fixes

* **BottomFixedArea:** hookの依存配列からReactNodeを削除 ([#6390](https://github.com/kufu/smarthr-ui/issues/6390)) ([1677783](https://github.com/kufu/smarthr-ui/commit/16777834808bb355187cc0db7d78070e7e13529a))
* **Button:** Maximum update depth exceededエラーを修正 ([#6384](https://github.com/kufu/smarthr-ui/issues/6384)) ([36cd5f1](https://github.com/kufu/smarthr-ui/commit/36cd5f1fdd04e02c1a1bdb82cd199eb7067b9471))
* **DropdownMenuButton:** hookの依存配列からReactNodeを削除 ([#6389](https://github.com/kufu/smarthr-ui/issues/6389)) ([3049435](https://github.com/kufu/smarthr-ui/commit/3049435335fdaf2d2647895a0b72e447cf865a99))
* **Header:** Headerコンポーネントが受け取った属性を適切に設定出来ていなかったバグを修正 ([#6393](https://github.com/kufu/smarthr-ui/issues/6393)) ([f912ca2](https://github.com/kufu/smarthr-ui/commit/f912ca26531c3361958ee8b3d23a9ef193f15f14))
* **Tooltip:** focusable な子要素への aria 属性設定とパフォーマンス改善 ([#6388](https://github.com/kufu/smarthr-ui/issues/6388)) ([a0c62c1](https://github.com/kufu/smarthr-ui/commit/a0c62c1a3dde48b1f121f5f2fde16f8b6272fcbb))
* **usePortal:** ポータル要素の削除時にNotFoundErrorが発生する問題を修正 ([#6386](https://github.com/kufu/smarthr-ui/issues/6386)) ([1334850](https://github.com/kufu/smarthr-ui/commit/13348501820b1cd57995e342b62e8fa0eeac9855))

## [96.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v96.0.1...smarthr-ui-v96.1.0) (2026-06-10)


### Features

* **Tooltip:** type propの追加とchildrenのタブストップ二重問題の解消 ([#6307](https://github.com/kufu/smarthr-ui/issues/6307)) ([2124884](https://github.com/kufu/smarthr-ui/commit/21248846d4154c06f6b858f0b5f6e3d620a56bf3))


### Bug Fixes

* maxLinesに収まる場合でもTooltipが表示される問題を修正 ([#6374](https://github.com/kufu/smarthr-ui/issues/6374)) ([d6bb449](https://github.com/kufu/smarthr-ui/commit/d6bb449a2f625088b46a3b41e5ebecca72679e4c))
* **SideNavItemAnchor:** 必須のidを任意に変更 ([#6369](https://github.com/kufu/smarthr-ui/issues/6369)) ([e5fa4df](https://github.com/kufu/smarthr-ui/commit/e5fa4dfb452d0092464fb90ca7ee2fddb7e642a5))

## [96.0.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v96.0.0...smarthr-ui-v96.0.1) (2026-06-04)


### Bug Fixes

* **Icon:** generateIconからuse client directiveを削除 ([#6366](https://github.com/kufu/smarthr-ui/issues/6366)) ([198ab91](https://github.com/kufu/smarthr-ui/commit/198ab916984d8ca007d2c3197659d5bd40b2117a))

## [96.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v95.0.1...smarthr-ui-v96.0.0) (2026-06-03)


### ⚠ BREAKING CHANGES

* **Chip:** size表記を "s" から "S"に修正 ([#6360](https://github.com/kufu/smarthr-ui/issues/6360))

### Features

* **intl:** convertLangをsmarthr-uiとしてexport ([#6361](https://github.com/kufu/smarthr-ui/issues/6361)) ([b9bbd07](https://github.com/kufu/smarthr-ui/commit/b9bbd07d2b35f0d557ae133f5e8881de710ac9cf))


### Bug Fixes

* **Chip:** size表記を "s" から "S"に修正 ([#6360](https://github.com/kufu/smarthr-ui/issues/6360)) ([f5186eb](https://github.com/kufu/smarthr-ui/commit/f5186ebefe26599fd5ccf4f16f45a3a931e05e40))

## [95.0.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v95.0.0...smarthr-ui-v95.0.1) (2026-05-27)


### Bug Fixes

* **i18n:** ロケール判定修正：マカオ・香港追加、Export可 ([#6358](https://github.com/kufu/smarthr-ui/issues/6358)) ([774a2f9](https://github.com/kufu/smarthr-ui/commit/774a2f91bd497b199f5ae424726d87180ae5232f))

## [95.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v94.0.0...smarthr-ui-v95.0.0) (2026-05-21)


### ⚠ BREAKING CHANGES

* **LanguageSwitcher,AppLauncher:** decorators属性を削除 ([#6233](https://github.com/kufu/smarthr-ui/issues/6233))
* **InputFile:** decorators属性を削除しIntlProviderのみを使用 ([#6234](https://github.com/kufu/smarthr-ui/issues/6234))
* FormDialogのボタン属性をObject形式に統合 ([#6229](https://github.com/kufu/smarthr-ui/issues/6229))
* MessageDialogのdecorators削除とcloseButton属性への統一 ([#6230](https://github.com/kufu/smarthr-ui/issues/6230))
* ActionDialogのボタン属性をObject形式に統合 ([#6228](https://github.com/kufu/smarthr-ui/issues/6228))

### Bug Fixes

* **DropZone:** ファイル以外のドロップ時にonSelectFilesを呼ばないように修正 ([#6347](https://github.com/kufu/smarthr-ui/issues/6347)) ([929dd94](https://github.com/kufu/smarthr-ui/commit/929dd944450b2af46eb0d43fd76a125fcbd615a4))
* **SegmentedControl/SideNav:** フォーカス中でフォーカスリングと選択中の要素を見分けれない ([#6291](https://github.com/kufu/smarthr-ui/issues/6291)) ([199b030](https://github.com/kufu/smarthr-ui/commit/199b030475f0da94b74608a1b03fc5dbcc5be7a3))
* **TimeFormatter,TimestampFormatter:** パッケージからexport ([#6349](https://github.com/kufu/smarthr-ui/issues/6349)) ([ac67f95](https://github.com/kufu/smarthr-ui/commit/ac67f959692238ff6cb9d0547ade766e67c497e5))


### Code Refactoring

* ActionDialogのボタン属性をObject形式に統合 ([#6228](https://github.com/kufu/smarthr-ui/issues/6228)) ([73eac60](https://github.com/kufu/smarthr-ui/commit/73eac60b2eef4be18314a6fbc1c1f8597bafbd17))
* FormDialogのボタン属性をObject形式に統合 ([#6229](https://github.com/kufu/smarthr-ui/issues/6229)) ([d4ef841](https://github.com/kufu/smarthr-ui/commit/d4ef8410fe0104285e152cd9f0941f12bad4ee35))
* **InputFile:** decorators属性を削除しIntlProviderのみを使用 ([#6234](https://github.com/kufu/smarthr-ui/issues/6234)) ([13bfdd4](https://github.com/kufu/smarthr-ui/commit/13bfdd4691e0e35aae36cb30ced68f25e3e094ba))
* **LanguageSwitcher,AppLauncher:** decorators属性を削除 ([#6233](https://github.com/kufu/smarthr-ui/issues/6233)) ([ab0b636](https://github.com/kufu/smarthr-ui/commit/ab0b63690fbbdcb4f1572949a73d90a0c4c164b2))
* MessageDialogのdecorators削除とcloseButton属性への統一 ([#6230](https://github.com/kufu/smarthr-ui/issues/6230)) ([ff5dd30](https://github.com/kufu/smarthr-ui/commit/ff5dd30662f0d26047ed0807217ee6cca1e24e50))

## [94.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v93.1.2...smarthr-ui-v94.0.0) (2026-05-13)


### ⚠ BREAKING CHANGES

* **ThCheckbox:** decorators属性を削除しIntlProviderのみを使用 ([#6235](https://github.com/kufu/smarthr-ui/issues/6235))

### Features

* **BulkActionRow:** BulkActionRow内にButton[variant="tertiary"]がある場合コントラスト比を上げるスタイル追加 ([#6285](https://github.com/kufu/smarthr-ui/issues/6285)) ([f9fb34a](https://github.com/kufu/smarthr-ui/commit/f9fb34a3e47302b059f39b7a97b2890fe21246fe))
* **TimeFormatter, TimestampFormatter:** 時間とタイムスタンプを言語に合った形式に変換できるようにしたい ([#6013](https://github.com/kufu/smarthr-ui/issues/6013)) ([e6ea561](https://github.com/kufu/smarthr-ui/commit/e6ea561e2d590740bade2f4de1ce9fd690838e3c))


### Bug Fixes

* **Icon:** generateIconから'use client'を削除してサーバーコンポーネント対応 ([#6310](https://github.com/kufu/smarthr-ui/issues/6310)) ([a0e4e31](https://github.com/kufu/smarthr-ui/commit/a0e4e31d5fa5af326aa3b57f2b9befc327861927))
* **RadioButtonPanel:** onClick属性を正しく処理し二重実行を防止 ([#6327](https://github.com/kufu/smarthr-ui/issues/6327)) ([1fc6239](https://github.com/kufu/smarthr-ui/commit/1fc623914035ad99ee076e09d7c3b9f016594b98))


### Code Refactoring

* **ThCheckbox:** decorators属性を削除しIntlProviderのみを使用 ([#6235](https://github.com/kufu/smarthr-ui/issues/6235)) ([3ccc2c7](https://github.com/kufu/smarthr-ui/commit/3ccc2c77927f2e615b96314b7903f497de786a00))

## [93.1.2](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v93.1.1...smarthr-ui-v93.1.2) (2026-05-08)


### Bug Fixes

* エラー画面のexportを修正 ([#6305](https://github.com/kufu/smarthr-ui/issues/6305)) ([50fd3be](https://github.com/kufu/smarthr-ui/commit/50fd3bebf85d2b604e123b6c40a148e295c8260b))

## [93.1.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v93.1.0...smarthr-ui-v93.1.1) (2026-05-07)


### Bug Fixes

* useTheme()を使用しているファイルで'use client'してサーバーコンポーネント内でも利用できるように対応 ([#6290](https://github.com/kufu/smarthr-ui/issues/6290)) ([847c70e](https://github.com/kufu/smarthr-ui/commit/847c70ed9a6a6871d7637de054db5ecc098fdf0f))

## [93.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v93.0.1...smarthr-ui-v93.1.0) (2026-04-24)


### Features

* 各種エラー画面を追加 ([#6274](https://github.com/kufu/smarthr-ui/issues/6274)) ([893bcce](https://github.com/kufu/smarthr-ui/commit/893bcceffe5db1ff86f8765c12bfb57e8434b86e))

## [93.0.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v93.0.0...smarthr-ui-v93.0.1) (2026-04-21)


### Bug Fixes

* **Table:** fixedHeadのテーブルコンポネントが縦スクロール出来なくなっている ([#6275](https://github.com/kufu/smarthr-ui/issues/6275)) ([2971884](https://github.com/kufu/smarthr-ui/commit/29718846b439da9af0fde195b6771d13ca394a21))

## [93.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v92.0.0...smarthr-ui-v93.0.0) (2026-04-16)


### ⚠ BREAKING CHANGES

* **DropZone:** decorators属性を削除しIntlProviderのみを使用 ([#6236](https://github.com/kufu/smarthr-ui/issues/6236))

### Features

* FaCirclePlayIconを追加 ([#6272](https://github.com/kufu/smarthr-ui/issues/6272)) ([0d96e81](https://github.com/kufu/smarthr-ui/commit/0d96e8191ef1b23f339530d432a2964806d733df))


### Bug Fixes

* sideEffectsにエントリポイントを追加しconfigureTwMergeが確実に実行されるようにする ([#6273](https://github.com/kufu/smarthr-ui/issues/6273)) ([89023ba](https://github.com/kufu/smarthr-ui/commit/89023ba0d8bfa801534a6693c769e9c714e26f7f))


### Code Refactoring

* **DropZone:** decorators属性を削除しIntlProviderのみを使用 ([#6236](https://github.com/kufu/smarthr-ui/issues/6236)) ([00d7ac8](https://github.com/kufu/smarthr-ui/commit/00d7ac8b8a905a77d0ac8d970569431bcb59d1f1))

## [92.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v91.0.0...smarthr-ui-v92.0.0) (2026-04-08)


### ⚠ BREAKING CHANGES

* **Combobox:** decorators属性を削除しIntlProviderのみを使用 ([#6238](https://github.com/kufu/smarthr-ui/issues/6238))
* RemoteTriggerダイアログのプレフィックスを削除して推奨版として提供 ([#6196](https://github.com/kufu/smarthr-ui/issues/6196))
* **SearchInput:** decorators属性を削除しIntlProviderのみを使用 ([#6237](https://github.com/kufu/smarthr-ui/issues/6237))
* **Textarea:** decorators属性を削除 ([#6232](https://github.com/kufu/smarthr-ui/issues/6232))
* コンポーネントサイズ指定を大文字に統一 ([#6239](https://github.com/kufu/smarthr-ui/issues/6239))
* **InformationPanel:** decorators属性を削除 ([#6231](https://github.com/kufu/smarthr-ui/issues/6231))

### Bug Fixes

* **Balloon:** Tooltipの表示が他の要素の後ろにいかないように修正 ([#6243](https://github.com/kufu/smarthr-ui/issues/6243)) ([b859cf0](https://github.com/kufu/smarthr-ui/commit/b859cf0cf0bdac2fd03f0bc01e74c91c118ecb86))
* **DropZone:** inputとButtonの両方にフォーカスが当たってしまうのを解消 ([#6242](https://github.com/kufu/smarthr-ui/issues/6242)) ([c411761](https://github.com/kufu/smarthr-ui/commit/c4117611a74a9f2dbdc7612d16c6722fc8963461))
* **Input,Picker:** BACKGROUNDの間違った使い方を修正 ([#6259](https://github.com/kufu/smarthr-ui/issues/6259)) ([12a2312](https://github.com/kufu/smarthr-ui/commit/12a23128f5a7771ade0855c228cb8772434c57b2))
* **ModelessDialog:** ダイアログヘッダのフォーカスリング修正 ([#6250](https://github.com/kufu/smarthr-ui/issues/6250)) ([e630fc3](https://github.com/kufu/smarthr-ui/commit/e630fc332d22c60550c3deca60250856c7589ed1))
* twMergeConfigの副作用がランタイムで実行されない問題を修正 ([#6254](https://github.com/kufu/smarthr-ui/issues/6254)) ([c78e5fd](https://github.com/kufu/smarthr-ui/commit/c78e5fdf36f332bd68cb981e0394cedfaceaca20))


### Code Refactoring

* **Combobox:** decorators属性を削除しIntlProviderのみを使用 ([#6238](https://github.com/kufu/smarthr-ui/issues/6238)) ([bedf2b3](https://github.com/kufu/smarthr-ui/commit/bedf2b3b978ee4ba091590a94805d4875487da58))
* **InformationPanel:** decorators属性を削除 ([#6231](https://github.com/kufu/smarthr-ui/issues/6231)) ([ca621c8](https://github.com/kufu/smarthr-ui/commit/ca621c865bf605abbc70e68de50a5bf266e4d1cf))
* RemoteTriggerダイアログのプレフィックスを削除して推奨版として提供 ([#6196](https://github.com/kufu/smarthr-ui/issues/6196)) ([c652930](https://github.com/kufu/smarthr-ui/commit/c652930ce59060e5437dca8654d37a5b49cda8d1))
* **SearchInput:** decorators属性を削除しIntlProviderのみを使用 ([#6237](https://github.com/kufu/smarthr-ui/issues/6237)) ([2637cfd](https://github.com/kufu/smarthr-ui/commit/2637cfd68121da047e5335b526fd0c5431d3d0a0))
* **Textarea:** decorators属性を削除 ([#6232](https://github.com/kufu/smarthr-ui/issues/6232)) ([d37c904](https://github.com/kufu/smarthr-ui/commit/d37c904cecf1080ba351d912e6ae5c98eebd1890))
* コンポーネントサイズ指定を大文字に統一 ([#6239](https://github.com/kufu/smarthr-ui/issues/6239)) ([502409b](https://github.com/kufu/smarthr-ui/commit/502409bc942ad7ed6129f32ce741a6727d4cf1cb))

## [91.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v90.0.1...smarthr-ui-v91.0.0) (2026-04-02)


### ⚠ BREAKING CHANGES

* Dialog* コンポーネントを ControlledDialog* に変更 ([#6195](https://github.com/kufu/smarthr-ui/issues/6195))
* **StepFormDialog:** キャンセル・次へ・戻る・submitボタンの設定をstep毎に分岐できるようにする ([#6157](https://github.com/kufu/smarthr-ui/issues/6157))
* **ResponseMessage,Heading,FormControl,Fieldset:** ResponseMessageの意図外の利用を阻止するため、iconGap属性を削除 & 必要な箇所でiconとテキストの間隔を調整できるようにする ([#5981](https://github.com/kufu/smarthr-ui/issues/5981))
* barrel fileの明示的export化 ([#6217](https://github.com/kufu/smarthr-ui/issues/6217))
* AppHeader から arbitraryDisplayName props を削除 ([#6183](https://github.com/kufu/smarthr-ui/issues/6183))

### Features

* Base[overflow="hidden"]を使わずとも角丸を実現できるよう、各コンポーネントにrounded属性を追加する ([#6181](https://github.com/kufu/smarthr-ui/issues/6181)) ([28d1227](https://github.com/kufu/smarthr-ui/commit/28d122745ca76c828e60570365cff49921f2ad94))
* export/import パターンの制限ルール追加 ([#6219](https://github.com/kufu/smarthr-ui/issues/6219)) ([d2d8229](https://github.com/kufu/smarthr-ui/commit/d2d82299089619b8a57576b8015fa305cf1ed584))
* **ResponseMessage,Heading,FormControl,Fieldset:** ResponseMessageの意図外の利用を阻止するため、iconGap属性を削除 & 必要な箇所でiconとテキストの間隔を調整できるようにする ([#5981](https://github.com/kufu/smarthr-ui/issues/5981)) ([a7d03d9](https://github.com/kufu/smarthr-ui/commit/a7d03d9dfb9e7cfa66bfc0d57fb5c390f8d3905c))
* Scrollerコンポーネントを定義 ([#6187](https://github.com/kufu/smarthr-ui/issues/6187)) ([bb10eea](https://github.com/kufu/smarthr-ui/commit/bb10eeae52b5214bee91eefbde42b6181977a963))
* **SingleCombobox, MultipleCombobox:** 選択肢を選んだ際、onChangeInputを空文字で発火する処理を追加 ([#6191](https://github.com/kufu/smarthr-ui/issues/6191)) ([e964ad4](https://github.com/kufu/smarthr-ui/commit/e964ad4b1183ed63d35d07739d10e7d6652b5841))
* **StepFormDialog:** キャンセル・次へ・戻る・submitボタンの設定をstep毎に分岐できるようにする ([#6157](https://github.com/kufu/smarthr-ui/issues/6157)) ([2c2731d](https://github.com/kufu/smarthr-ui/commit/2c2731dc97f179de9da572e4d7632f4d5a0db6b7))


### Bug Fixes

* AccordionPanelのrounded cornersが表示されない問題を修正 ([#6227](https://github.com/kufu/smarthr-ui/issues/6227)) ([6accfc6](https://github.com/kufu/smarthr-ui/commit/6accfc6a0c8307684b150ca078af337c9c1c9561))
* AppHeader から arbitraryDisplayName props を削除 ([#6183](https://github.com/kufu/smarthr-ui/issues/6183)) ([596659f](https://github.com/kufu/smarthr-ui/commit/596659f49a69d8eb1798e215a50f9751beadd9ce))
* LineClampで短いテキストがw-fullによって意図せず引き伸ばされる問題を修正 ([#6220](https://github.com/kufu/smarthr-ui/issues/6220)) ([d36f908](https://github.com/kufu/smarthr-ui/commit/d36f908560f86059109be73a6b863bd0a83eaf40))


### Code Refactoring

* barrel fileの明示的export化 ([#6217](https://github.com/kufu/smarthr-ui/issues/6217)) ([52fcd4f](https://github.com/kufu/smarthr-ui/commit/52fcd4f43043b21da2a750f4bcb2dedfd9d7f5d4))
* Dialog* コンポーネントを ControlledDialog* に変更 ([#6195](https://github.com/kufu/smarthr-ui/issues/6195)) ([50c33b9](https://github.com/kufu/smarthr-ui/commit/50c33b90992e7a0f7a83ea7dbb5a2a8ff0efe64b))

## [90.0.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v90.0.0...smarthr-ui-v90.0.1) (2026-03-26)


### Bug Fixes

* AppLauncherのmain要素をdiv要素に置き換える ([#6190](https://github.com/kufu/smarthr-ui/issues/6190)) ([7c942ac](https://github.com/kufu/smarthr-ui/commit/7c942acacaae96144c77a7d5f62392902ade8e15))
* **FileViewer:** PDFのrotateが考慮されないのを修正した ([#6202](https://github.com/kufu/smarthr-ui/issues/6202)) ([6036368](https://github.com/kufu/smarthr-ui/commit/6036368e355378b3dccd361c0521ebe0db6e6a51))
* SideNavItemAnchorをエクスポートに追加 ([#6199](https://github.com/kufu/smarthr-ui/issues/6199)) ([235a93b](https://github.com/kufu/smarthr-ui/commit/235a93b39c3f5ea13abca1ae4a48af9f1039febf))
* Tableコンポーネントにuse client を追加してサーバーコンポーネント内でも利用できるように修正 ([#6193](https://github.com/kufu/smarthr-ui/issues/6193)) ([b121a04](https://github.com/kufu/smarthr-ui/commit/b121a04f1db24bedf49dfd3f718cc8fd9fed126b))

## [90.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v89.0.0...smarthr-ui-v90.0.0) (2026-03-18)


### ⚠ BREAKING CHANGES

* **Select:** hasBlankのデフォルトの選択肢を空にする ([#6189](https://github.com/kufu/smarthr-ui/issues/6189))
* **ModelessDialog:** VOがドラッグハンドルを読み上げる時、適切じゃない案内をされます ([#6173](https://github.com/kufu/smarthr-ui/issues/6173))

### Bug Fixes

* **intl:** 日本語ロケールでdisableSlashInJa使用時のゼロ埋め問題を修正 ([#6186](https://github.com/kufu/smarthr-ui/issues/6186)) ([139bc44](https://github.com/kufu/smarthr-ui/commit/139bc44acee97ef890bbb45756492227b38a9dad))
* Launcher の position を optional に変更 ([#6185](https://github.com/kufu/smarthr-ui/issues/6185)) ([1439b67](https://github.com/kufu/smarthr-ui/commit/1439b6744ac60352b59e18b5766dbb4e6358cdbb))
* **ModelessDialog:** VOがドラッグハンドルを読み上げる時、適切じゃない案内をされます ([#6173](https://github.com/kufu/smarthr-ui/issues/6173)) ([80f6327](https://github.com/kufu/smarthr-ui/commit/80f63270062cf25e63eec624c4747a25031c8a52))
* **Select:** hasBlankのデフォルトの選択肢を空にする ([#6189](https://github.com/kufu/smarthr-ui/issues/6189)) ([e05e712](https://github.com/kufu/smarthr-ui/commit/e05e712945961d5917331989d6aad6e88e031944))

## [89.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v88.0.0...smarthr-ui-v89.0.0) (2026-03-12)


### ⚠ BREAKING CHANGES

* フォーカスインジケータをデフォルト内側に表示する ([#6010](https://github.com/kufu/smarthr-ui/issues/6010))

### Features

* リリースノートリンクからReferrer情報を送信できるように修正 ([#6115](https://github.com/kufu/smarthr-ui/issues/6115)) ([11f7f9b](https://github.com/kufu/smarthr-ui/commit/11f7f9b0544f572abf2b1a8ad84d7f93fae279f7))


### Bug Fixes

* フォーカスインジケータをデフォルト内側に表示する ([#6010](https://github.com/kufu/smarthr-ui/issues/6010)) ([7abf656](https://github.com/kufu/smarthr-ui/commit/7abf65677e5224e993017991a9e013d8efc44cbe))

## [88.0.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v87.2.0...smarthr-ui-v88.0.0) (2026-03-05)


### ⚠ BREAKING CHANGES

* **FormDialog,ActionDialog:** onSubmit/onClickActionのコールバックインターフェースを変更 ([#6024](https://github.com/kufu/smarthr-ui/issues/6024))
* **StepFormDialog:** onSubmitの内部の自由度を向上 ([#5914](https://github.com/kufu/smarthr-ui/issues/5914))

### Features

* **FormDialog,ActionDialog:** onSubmit/onClickActionのコールバックインターフェースを変更 ([#6024](https://github.com/kufu/smarthr-ui/issues/6024)) ([fd7a303](https://github.com/kufu/smarthr-ui/commit/fd7a303d8cd5dd39717c8c662eb9d25b65e2d99c))
* **StepFormDialog:** onSubmitの内部の自由度を向上 ([#5914](https://github.com/kufu/smarthr-ui/issues/5914)) ([e11f684](https://github.com/kufu/smarthr-ui/commit/e11f68456209c145de26564d2ed2604e1ccd1f81))


### Bug Fixes

* **DisclosureTrigger:** なんの要素も出力していないかのように扱えるように調整する ([#6165](https://github.com/kufu/smarthr-ui/issues/6165)) ([ecfa172](https://github.com/kufu/smarthr-ui/commit/ecfa17226cf48d24465ea910031d8ad104160ef5))

## [87.2.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v87.1.1...smarthr-ui-v87.2.0) (2026-03-04)


### Features

* **Th:** デフォルトでwhite-space: nowrapを設定する ([#6119](https://github.com/kufu/smarthr-ui/issues/6119)) ([49d7664](https://github.com/kufu/smarthr-ui/commit/49d766483d52481ad1e30bfe4f0644c83b1f998b))

## [87.1.1](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v87.1.0...smarthr-ui-v87.1.1) (2026-02-27)


### Bug Fixes

* READMEにIntlProviderを追加 ([#6145](https://github.com/kufu/smarthr-ui/issues/6145)) ([323778b](https://github.com/kufu/smarthr-ui/commit/323778b2fefae364d4b7f0446bd404baa194c8d1))

## [87.1.0](https://github.com/kufu/smarthr-ui/compare/smarthr-ui-v87.0.0...smarthr-ui-v87.1.0) (2026-02-27)


### Features

* **Text:** maxLines属性を追加する ([#6058](https://github.com/kufu/smarthr-ui/issues/6058)) ([1209cbe](https://github.com/kufu/smarthr-ui/commit/1209cbe73c9d7f046de63a0154c0ca75ceadc352))

## [87.0.0](https://github.com/kufu/smarthr-ui/compare/v86.0.0...v87.0.0) (2026-02-26)


### ⚠ BREAKING CHANGES

* **SideMenuGroup:** title関連の属性を整理し、heading属性に変更 (#5980)

### Features

* **SideMenuGroup:** title関連の属性を整理し、heading属性に変更 ([#5980](https://github.com/kufu/smarthr-ui/issues/5980)) ([a27dd7b](https://github.com/kufu/smarthr-ui/commit/a27dd7b463b7ab70e213e49b56b75f5673a4af6d))


### Bug Fixes

* **Container:** useEnvironmentに対応する ([#6128](https://github.com/kufu/smarthr-ui/issues/6128)) ([9846bc0](https://github.com/kufu/smarthr-ui/commit/9846bc041065aa5a2f5b4ed1f455e7ed44414822))
* useMediaQueries起因でEnvironmentProviderがSSRエラーが出るため、SSR時にwindowを使わないようにした  ([#6125](https://github.com/kufu/smarthr-ui/issues/6125)) ([03276d7](https://github.com/kufu/smarthr-ui/commit/03276d7e3124ef3302069f84cc93c312d7c064ce))

## [86.0.0](https://github.com/kufu/smarthr-ui/compare/v85.0.0...v86.0.0) (2026-02-19)


### ⚠ BREAKING CHANGES

* **Table:** SHRUI-1393: TableReelとTableのコンポネントを合併し、a11y問題を解決する修正で入ってしまった不具合をなくす (#6106)
* SideNavItemAnchorを追加 (#6094)
* **DefinitionList:** DefinitionListItemに対する指定をDefinitionListで行わない形式に変更する (#6015)
* **InformationPanel:** title関連の属性をheading属性にobjectとしてまとめる (#5979)
* **Dialog:** title関連の属性をheading属性に変更する (#5975)

### Features

* **charts:** グラフコンポーネントのオプション拡張とデータラベル機能の追加 ([#6072](https://github.com/kufu/smarthr-ui/issues/6072)) ([7387e3b](https://github.com/kufu/smarthr-ui/commit/7387e3b6d9b2bd1395ad93efd8dd676ca76bf182))
* **DefinitionList:** DefinitionListItemに対する指定をDefinitionListで行わない形式に変更する ([#6015](https://github.com/kufu/smarthr-ui/issues/6015)) ([0cc3bf7](https://github.com/kufu/smarthr-ui/commit/0cc3bf72fc20ba39fbb4285f61d7e53dfef61a52))
* **InformationPanel:** title関連の属性をheading属性にobjectとしてまとめる ([#5979](https://github.com/kufu/smarthr-ui/issues/5979)) ([6116631](https://github.com/kufu/smarthr-ui/commit/61166317e8f67c2fad56ce3c768aebfa827bacc7))
* SideNavItemAnchorを追加 ([#6094](https://github.com/kufu/smarthr-ui/issues/6094)) ([92d72bc](https://github.com/kufu/smarthr-ui/commit/92d72bc3a01533b6d8ebd87133ec07de15d5c7b1))


### Bug Fixes

* CommonJS向けのビルドをrollupで行うように修正 ([#6096](https://github.com/kufu/smarthr-ui/issues/6096)) ([d06b539](https://github.com/kufu/smarthr-ui/commit/d06b53982d6efbd0c536e38feb30764bd90fd4c2))
* **Table:** SHRUI-1393: TableReelとTableのコンポネントを合併し、a11y問題を解決する修正で入ってしまった不具合をなくす ([#6106](https://github.com/kufu/smarthr-ui/issues/6106)) ([1d5a4b0](https://github.com/kufu/smarthr-ui/commit/1d5a4b06aa4cffabac735f3471d63486fb2c0931))


* **Dialog:** title関連の属性をheading属性に変更する ([#5975](https://github.com/kufu/smarthr-ui/issues/5975)) ([92a7e76](https://github.com/kufu/smarthr-ui/commit/92a7e76364c7b94bba46936b660dc3e254ec8277))

## [85.0.0](https://github.com/kufu/smarthr-ui/compare/v84.0.0...v85.0.0) (2026-02-12)


### ⚠ BREAKING CHANGES

* **MessageDialog:** description属性をchildrenに変更 (#5976)
* **FilterDropdown:** 属性のフォーマットを変更する (#6011)
* **SortDropdown:** decoratorsを廃止し、個別にテキスト指定を行うように修正 (#6012)
* **FormControl,Fieldset:** deprecatedであるstatusLabelProps属性を削除する (#6007)
* **Icon:** text,iconGap,right属性を削除する (#5971)
* **Text:** prefixIcon, suffixIcon, iconGap属性をicon属性にまとめる  (#5970)

### Features

* **FilterDropdown:** 属性のフォーマットを変更する ([#6011](https://github.com/kufu/smarthr-ui/issues/6011)) ([c58d3af](https://github.com/kufu/smarthr-ui/commit/c58d3af65386cdccea41b2f5d57fa6178db4e21b))
* **FormControl,Fieldset:** deprecatedであるstatusLabelProps属性を削除する ([#6007](https://github.com/kufu/smarthr-ui/issues/6007)) ([c7acc5b](https://github.com/kufu/smarthr-ui/commit/c7acc5b63b5a7c3bab11fd80a36a1c6d6f469787))
* **Icon:** text,iconGap,right属性を削除する ([#5971](https://github.com/kufu/smarthr-ui/issues/5971)) ([76133f0](https://github.com/kufu/smarthr-ui/commit/76133f04036d9c71a044ec2315bc745afdcf2c34))
* **Input:** 日付入力のUIの挙動改善のため、max属性をデフォルトで設定する ([#6082](https://github.com/kufu/smarthr-ui/issues/6082)) ([b4e948b](https://github.com/kufu/smarthr-ui/commit/b4e948b87b56db33915e7e2bb1dfdc6c70c88c97))
* **SortDropdown:** decoratorsを廃止し、個別にテキスト指定を行うように修正 ([#6012](https://github.com/kufu/smarthr-ui/issues/6012)) ([3429b1c](https://github.com/kufu/smarthr-ui/commit/3429b1c08fecd26a2613a95366c654501159bf77))
* フォーカスインジケータをoutlineベースの実装に変更 ([#6050](https://github.com/kufu/smarthr-ui/issues/6050)) ([1bbac85](https://github.com/kufu/smarthr-ui/commit/1bbac858f7fab2f7eb52a0bfb86db9a5ae7b23fc))


### Bug Fixes

* **charts:** strictモードでキーボード操作時にエラーが発生する問題を修正 ([#6083](https://github.com/kufu/smarthr-ui/issues/6083)) ([4c61843](https://github.com/kufu/smarthr-ui/commit/4c61843bf236692ea5c5175afed84e10c93af81f))
* **Text:** prefixIcon, suffixIcon, iconGap属性をicon属性にまとめる  ([#5970](https://github.com/kufu/smarthr-ui/issues/5970)) ([77d1053](https://github.com/kufu/smarthr-ui/commit/77d10538400c4c81e5332c8c7d607eb99b0eac14))


* **MessageDialog:** description属性をchildrenに変更 ([#5976](https://github.com/kufu/smarthr-ui/issues/5976)) ([ca27d5d](https://github.com/kufu/smarthr-ui/commit/ca27d5dbb11f3348ef02dc59a853a8d55463ed47))

## [84.0.0](https://github.com/kufu/smarthr-ui/compare/v83.0.1...v84.0.0) (2026-02-05)


### ⚠ BREAKING CHANGES

* 基本的に使ってほしくはないが利用することは可能という属性は、unrecommendedXxxという形式にリネーム (#6057)
* **PageHeading:** Next.js環境ではページの自動設定を無効にするよう修正 (#6047)

### Features

* FaBookmarkIconを追加 ([#6071](https://github.com/kufu/smarthr-ui/issues/6071)) ([6bba6fa](https://github.com/kufu/smarthr-ui/commit/6bba6fa1ad1b6300341fcd89f0827fbe097dccae))


### Bug Fixes

* **Calendar:** Dropdown 内に DatePicker を設置した場合に、年を切り替えることが出来ない問題を修正する ([#6056](https://github.com/kufu/smarthr-ui/issues/6056)) ([65f2c7e](https://github.com/kufu/smarthr-ui/commit/65f2c7e9b151a7d5faba40ad4a5ce572a814cfea))
* DropdownMenuButtonの内部処理でclassNameを受け取れない拡張が施されたButtonを設置するとstyle崩れが起きる問題を修正する ([#6038](https://github.com/kufu/smarthr-ui/issues/6038)) ([a1f6395](https://github.com/kufu/smarthr-ui/commit/a1f63953bc058bf7581f0b9fe77889fb53b956c9))
* **PageHeading:** Next.js環境ではページの自動設定を無効にするよう修正 ([#6047](https://github.com/kufu/smarthr-ui/issues/6047)) ([41f67d3](https://github.com/kufu/smarthr-ui/commit/41f67d3e324b53791ed1d0476bc47ab0ce7b2bda))
* ReactIntlProvider が アプリケーション側の onError などを引き継げるようにした ([#6014](https://github.com/kufu/smarthr-ui/issues/6014)) ([8ebb699](https://github.com/kufu/smarthr-ui/commit/8ebb699528557fdf56376a7b74fa10c87536c34d))


* 基本的に使ってほしくはないが利用することは可能という属性は、unrecommendedXxxという形式にリネーム ([#6057](https://github.com/kufu/smarthr-ui/issues/6057)) ([2823d11](https://github.com/kufu/smarthr-ui/commit/2823d117a88acfa2a7f811b9d2a1fe1c30157aaf))

### [83.0.1](https://github.com/kufu/smarthr-ui/compare/v83.0.0...v83.0.1) (2026-01-22)


### Bug Fixes

* **SideNavItemButton:** classNameを指定しても設定されないバグを修正する ([#6049](https://github.com/kufu/smarthr-ui/issues/6049)) ([dc31c01](https://github.com/kufu/smarthr-ui/commit/dc31c0171a5106bdf7e50ea81f34449e82d9569d))
* **Table:** Revert "fixedHeadのPropsがある場合、キーボード操作の逆タブ操作でフォーカス中のエレメントが被ってしまう ([#6051](https://github.com/kufu/smarthr-ui/issues/6051)) ([3b4395c](https://github.com/kufu/smarthr-ui/commit/3b4395cb8df69e7a982c2bbc726bdc673b91afb0))

## [83.0.0](https://github.com/kufu/smarthr-ui/compare/v82.1.0...v83.0.0) (2026-01-15)


### ⚠ BREAKING CHANGES

* **DropdownMenuButton:** label, trigger関連の属性をtrigger属性一つにまとめる (#6008)

### Features

* DatePickerを内部的に利用する用になるため、onChangeDateを非推奨にし、onChangeを追加する ([#5936](https://github.com/kufu/smarthr-ui/issues/5936)) ([ad34993](https://github.com/kufu/smarthr-ui/commit/ad3499362bef42b951bedbb265b5658ac6f19214))
* **DropdownMenuButton:** label, trigger関連の属性をtrigger属性一つにまとめる ([#6008](https://github.com/kufu/smarthr-ui/issues/6008)) ([9d91934](https://github.com/kufu/smarthr-ui/commit/9d919340ae717da8c3aee79176f93bdd88a36690))
* **SideNavItemButton:** suffix属性を実装 ([#6043](https://github.com/kufu/smarthr-ui/issues/6043)) ([6a6db3c](https://github.com/kufu/smarthr-ui/commit/6a6db3cccd63df4929b5e11df3243e1511b44763))


### Bug Fixes

* AppHeaderの言語切替ボタンでの矢印キーの動作を修正 ([#6041](https://github.com/kufu/smarthr-ui/issues/6041)) ([f623792](https://github.com/kufu/smarthr-ui/commit/f6237921fa5162802b028fcb425be0596253fdac))
* AppHeader内のAppNaviCustomTagのスタイル修正 ([#6042](https://github.com/kufu/smarthr-ui/issues/6042)) ([298ae9b](https://github.com/kufu/smarthr-ui/commit/298ae9b8129c8eae3e362c6205b0c44b3b86ba9e))

## [82.1.0](https://github.com/kufu/smarthr-ui/compare/v82.0.0...v82.1.0) (2026-01-08)


### Features

* **DateFormatter:** date属性にstring型で日付を指定できるように修正 ([#6019](https://github.com/kufu/smarthr-ui/issues/6019)) ([aee6509](https://github.com/kufu/smarthr-ui/commit/aee65095eeed982254e7ed99b137f7ba9609f7a1))
* **FormControl:** 内部の入力要素に対してidを指定した場合でもlabelと正しく紐づくように修正 ([#6034](https://github.com/kufu/smarthr-ui/issues/6034)) ([d0a45d2](https://github.com/kufu/smarthr-ui/commit/d0a45d2c6d66d3f708fff81fa3049ffd0c58533c))
* **UpwardLink:** モバイル対応 ([#6032](https://github.com/kufu/smarthr-ui/issues/6032)) ([3db7656](https://github.com/kufu/smarthr-ui/commit/3db76560b228a2b98c4bd34cdff2a2484ec1bf8f))
* useEnvironment/EnvironmentProviderとmediaQueryトークンを追加 ([#5954](https://github.com/kufu/smarthr-ui/issues/5954)) ([65761dd](https://github.com/kufu/smarthr-ui/commit/65761dd5cabd0a340be045b2db10650e29fba93a))

## [82.0.0](https://github.com/kufu/smarthr-ui/compare/v81.0.0...v82.0.0) (2025-12-18)


### ⚠ BREAKING CHANGES

* **InputFile:** multipleAppendableを multiple={{ appendable: true }}という形式で指定するように修正 (#5992)

### Features

* **InputFile:** multipleAppendableを multiple={{ appendable: true }}という形式で指定するように修正 ([#5992](https://github.com/kufu/smarthr-ui/issues/5992)) ([917267d](https://github.com/kufu/smarthr-ui/commit/917267d3f30310165d2c99a132e146ae23dc3002))


### Bug Fixes

* **Table:** fixedHeadのPropsがある場合、キーボード操作の逆タブ操作でフォーカス中のエレメントが被ってしまう ([#6009](https://github.com/kufu/smarthr-ui/issues/6009)) ([02e7f4b](https://github.com/kufu/smarthr-ui/commit/02e7f4bf4f74b063a28c9a28559c8208cf843341))

## [81.0.0](https://github.com/kufu/smarthr-ui/compare/v80.0.0...v81.0.0) (2025-12-12)


### ⚠ BREAKING CHANGES

* **Icon:** FaUpRightFromSquareIconを削除し、OpenInNewTabIconとしてaltのデフォルト値が設定されている状態でexportする (#5991)
* remove ErrorScreen (#5978)
* **RadioButtonPanel:** labelSuffix属性を削除し、Clusterを利用してもらう方式に変更 (#5982)
* **Icon:** 非推奨など利用してほしくないアイコンを削除する (#5972)

### Features

* FaLocationDot, FaMugHot, FaPersonWalkingArrowLoopLeft アイコンを追加 ([#5973](https://github.com/kufu/smarthr-ui/issues/5973)) ([4a2c219](https://github.com/kufu/smarthr-ui/commit/4a2c219ad86393687fc4ecfab25b240c22a79cc5))
* **Icon:** FaUpRightFromSquareIconを削除し、OpenInNewTabIconとしてaltのデフォルト値が設定されている状態でexportする ([#5991](https://github.com/kufu/smarthr-ui/issues/5991)) ([5e51885](https://github.com/kufu/smarthr-ui/commit/5e51885b79a63d53529fb6231d8ea1bc74f7e2c8))
* **RadioButtonPanel:** labelSuffix属性を削除し、Clusterを利用してもらう方式に変更 ([#5982](https://github.com/kufu/smarthr-ui/issues/5982)) ([0140e67](https://github.com/kufu/smarthr-ui/commit/0140e6703afcee95e8fbf019f9e65d0b060bc832))
* remove ErrorScreen ([#5978](https://github.com/kufu/smarthr-ui/issues/5978)) ([b0a39ce](https://github.com/kufu/smarthr-ui/commit/b0a39ce46bba98a1642b20ccaeaf20704a5805d4))


### Bug Fixes

* **BulkActionRow:** colSpanを初期表示時999にすることで横幅がTableと揃うようにする ([#5974](https://github.com/kufu/smarthr-ui/issues/5974)) ([9ca8ec0](https://github.com/kufu/smarthr-ui/commit/9ca8ec00df4d7e03578ff0eae4b17db5c2c26251))
* **Icon:** 非推奨など利用してほしくないアイコンを削除する ([#5972](https://github.com/kufu/smarthr-ui/issues/5972)) ([448c21c](https://github.com/kufu/smarthr-ui/commit/448c21c007723621a8eb880431289b33e8b83647))

## [80.0.0](https://github.com/kufu/smarthr-ui/compare/v79.2.0...v80.0.0) (2025-12-04)


### ⚠ BREAKING CHANGES

* InformationPanelのtogglable属性をtoggleableに変更 (#5956)

### Bug Fixes

* InformationPanelのtogglable属性をtoggleableに変更 ([#5956](https://github.com/kufu/smarthr-ui/issues/5956)) ([7cd6c94](https://github.com/kufu/smarthr-ui/commit/7cd6c94cddb6b38277c4bd110013af1ad5b4fc75))
* NotificationBar において iconGap が適用されていない箇所を修正 ([#5955](https://github.com/kufu/smarthr-ui/issues/5955)) ([786532a](https://github.com/kufu/smarthr-ui/commit/786532a6af691e67f170e7d0d5014acd179ee52b))

## [79.2.0](https://github.com/kufu/smarthr-ui/compare/v79.1.0...v79.2.0) (2025-11-20)


### Features

* PageHeadingを利用時、自動的にtitle要素のテキストを設定する ([#5855](https://github.com/kufu/smarthr-ui/issues/5855)) ([2db4e0e](https://github.com/kufu/smarthr-ui/commit/2db4e0e2581fc3edef215e5e71a477ab16624ddd))

## [79.1.0](https://github.com/kufu/smarthr-ui/compare/v79.0.0...v79.1.0) (2025-11-13)


### Features

* smarthr-ui-charts のリリースワークフローを追加 ([#5923](https://github.com/kufu/smarthr-ui/issues/5923)) ([379c6de](https://github.com/kufu/smarthr-ui/commit/379c6deaa7b08397790b1a79bec2212366ee7b9b))


### Bug Fixes

* **AnchorButton,TextLink:** suffix=nullの場合にexternalIconを出さないようにした ([#5930](https://github.com/kufu/smarthr-ui/issues/5930)) ([12d96a5](https://github.com/kufu/smarthr-ui/commit/12d96a55cf5ccf90db93749f8c8706de0fa797c6))
* NotificationBarのsubActionArea属性をoptionalに修正する ([#5926](https://github.com/kufu/smarthr-ui/issues/5926)) ([1871460](https://github.com/kufu/smarthr-ui/commit/1871460c2569a998e18a2585f56e9bac4ceb3f0d))

## [79.0.0](https://github.com/kufu/smarthr-ui/compare/v78.1.0...v79.0.0) (2025-11-06)


### ⚠ BREAKING CHANGES

* **Button, AnchorButton, TabItem:** disabledDetail属性をButton[disabledReason],AnchorButton[inactiveReason]に変更 (#5908)
* **NotificationBar:** children -> subActionArea属性、message属性 -> childrenに変更 (#5905)

### Bug Fixes

* Comboboxにgroupロールを追加し、削除ボタンとの関係を明らかにする ([#5901](https://github.com/kufu/smarthr-ui/issues/5901)) ([a414885](https://github.com/kufu/smarthr-ui/commit/a4148857df9163a1e519697caf2d4fdbcdbdd685))


* **Button, AnchorButton, TabItem:** disabledDetail属性をButton[disabledReason],AnchorButton[inactiveReason]に変更 ([#5908](https://github.com/kufu/smarthr-ui/issues/5908)) ([cc39d9f](https://github.com/kufu/smarthr-ui/commit/cc39d9f12e4f6fe366011ed9965ed1ca398ddae0))
* **NotificationBar:** children -> subActionArea属性、message属性 -> childrenに変更 ([#5905](https://github.com/kufu/smarthr-ui/issues/5905)) ([7254c29](https://github.com/kufu/smarthr-ui/commit/7254c29fb4e9eee09079c9073e67fa65920eaccf))

## [78.1.0](https://github.com/kufu/smarthr-ui/compare/v78.0.0...v78.1.0) (2025-10-30)


### Features

* add new icons: FaLinkSlash ([#5912](https://github.com/kufu/smarthr-ui/issues/5912)) ([38d1d23](https://github.com/kufu/smarthr-ui/commit/38d1d23168f747af4e0070f1a0a8d2570e57c3ae))


### Bug Fixes

* **FileViewer:** pdf回転時にハイパーリンクが正常に動作しないのを修正 ([#5915](https://github.com/kufu/smarthr-ui/issues/5915)) ([cba4a35](https://github.com/kufu/smarthr-ui/commit/cba4a358710a6252ea4e0332a5494994cfdf8fbb))
* target="_blank"を指定していてもprefixがあればOpenInNewTabIconを表示しない ([#5916](https://github.com/kufu/smarthr-ui/issues/5916)) ([0006f50](https://github.com/kufu/smarthr-ui/commit/0006f50751380fce5c3ce9c643e862f6e8043cd8))

## [78.0.0](https://github.com/kufu/smarthr-ui/compare/v77.0.0...v78.0.0) (2025-10-23)


### ⚠ BREAKING CHANGES

* **Heading,PageHeading:** size propsを追加 (#5858)
* RangeSeparatorコンポーネントを削除する (#5900)
* **FormControl, Fieldset:** title関連の名称をlabel/legendに、dangerously*Hidden をdangerouslyHide*に修正 (#5886)

### Features

* AnchorButtonでtarget="_blank"を指定した場合にアイコンを表示する ([#5879](https://github.com/kufu/smarthr-ui/issues/5879)) ([da7f12c](https://github.com/kufu/smarthr-ui/commit/da7f12cd6e67cedb36f9e97c527d2eb8f8d1deb3))
* DateFormatterをクライアントコンポーネントとして扱うように修正 ([#5898](https://github.com/kufu/smarthr-ui/issues/5898)) ([aa5f91f](https://github.com/kufu/smarthr-ui/commit/aa5f91fc556761e65ec9704ae438a1e144489dfe))
* **Heading,PageHeading:** size propsを追加 ([#5858](https://github.com/kufu/smarthr-ui/issues/5858)) ([d7a6b40](https://github.com/kufu/smarthr-ui/commit/d7a6b407d2d5ee3dd84a529843fb1d778d935060))
* Text, Heading, FormControl[label], Fieldset[legend] に対してIconを表示できる属性を追加 ([#5897](https://github.com/kufu/smarthr-ui/issues/5897)) ([26b2b8c](https://github.com/kufu/smarthr-ui/commit/26b2b8c52cc40919a235d3701336c7f4ba1cef88))


### Bug Fixes

* **InputFile:** InputFileをinputの挙動に寄せ、フォーム内でデータが適切に処理できるように修正 ([#5864](https://github.com/kufu/smarthr-ui/issues/5864)) ([74219b1](https://github.com/kufu/smarthr-ui/commit/74219b1f31b90820e8c436683acbd5ca25b8e327))
* **Textarea:** スクロール可能領域内で日本語入力中にスクロール位置が先頭に戻る問題を修正 ([#5906](https://github.com/kufu/smarthr-ui/issues/5906)) ([991664d](https://github.com/kufu/smarthr-ui/commit/991664deb6a80c568083bb8cc6efdd76699ce3c1))


* **FormControl, Fieldset:** title関連の名称をlabel/legendに、dangerously*Hidden をdangerouslyHide*に修正 ([#5886](https://github.com/kufu/smarthr-ui/issues/5886)) ([cc5f557](https://github.com/kufu/smarthr-ui/commit/cc5f557a127d5ec0bc1bd5f66573994a8fcf95ab))
* RangeSeparatorコンポーネントを削除する ([#5900](https://github.com/kufu/smarthr-ui/issues/5900)) ([02c847b](https://github.com/kufu/smarthr-ui/commit/02c847b93bcd35ad4ca6f6629aecf50b37b8e780))

## [77.0.0](https://github.com/kufu/smarthr-ui/compare/v76.1.1...v77.0.0) (2025-10-14)


### ⚠ BREAKING CHANGES

* ResponseMessage コンポーネントで size プロパティを受け取れるようにする (#5859)

### Features

* Paginationをクライアントコンポーネントとして扱うように修正 ([#5889](https://github.com/kufu/smarthr-ui/issues/5889)) ([a493ec9](https://github.com/kufu/smarthr-ui/commit/a493ec9450af6ce987d8ee1c1e0c7951f2fbe376))
* ResponseMessage コンポーネントで size プロパティを受け取れるようにする ([#5859](https://github.com/kufu/smarthr-ui/issues/5859)) ([9ca70c2](https://github.com/kufu/smarthr-ui/commit/9ca70c24af3609df54d2c6f9b5d53ae9c42fd13c))

### [76.1.1](https://github.com/kufu/smarthr-ui/compare/v76.1.0...v76.1.1) (2025-10-09)


### Bug Fixes

* SingleCombobox で意図せぬタイミングでの input の値の変更が発生しないように修正 ([#5833](https://github.com/kufu/smarthr-ui/issues/5833)) ([9af289a](https://github.com/kufu/smarthr-ui/commit/9af289a1b75d9743b2f8957187fdd3a9989753f2))
* **SortDropdown:** 適用ボタンが正しく動作するように修正 ([#5873](https://github.com/kufu/smarthr-ui/issues/5873)) ([cad49fb](https://github.com/kufu/smarthr-ui/commit/cad49fbd4fbc3b05f8663da5d08d233976210ec0))
* useTableHeadCellCountでcolSpanを考慮したカラム数の計算に対応 ([#5862](https://github.com/kufu/smarthr-ui/issues/5862)) ([4fa8044](https://github.com/kufu/smarthr-ui/commit/4fa804420ad1ca7e461d5504c530cc75d30f4ce9))

## [76.1.0](https://github.com/kufu/smarthr-ui/compare/v76.0.0...v76.1.0) (2025-10-08)


### Features

* TextLink の size プロパティに XS を追加する ([#5861](https://github.com/kufu/smarthr-ui/issues/5861)) ([9beb355](https://github.com/kufu/smarthr-ui/commit/9beb355af3686c738ab538dee4c6a4e18a903aca))


### Bug Fixes

* IntlProvider で受け取る locale と availableLocales を SmartHR UI で使っている言語コード以外でも渡せるようにする ([#5853](https://github.com/kufu/smarthr-ui/issues/5853)) ([824b09c](https://github.com/kufu/smarthr-ui/commit/824b09c3a7657065d75a14d319f810779d76a626))
* tar-fs の脆弱性対応 ([#5863](https://github.com/kufu/smarthr-ui/issues/5863)) ([e36b81e](https://github.com/kufu/smarthr-ui/commit/e36b81e5a9cd32b806baec8b66881c6ab7e51040))

## [76.0.0](https://github.com/kufu/smarthr-ui/compare/v75.4.1...v76.0.0) (2025-09-30)


### ⚠ BREAKING CHANGES

* AppHeader の言語選択 UI に IntlProvider で渡した locale や availableLocales が反映されるようにする (#5848)

### Bug Fixes

* AppHeader の言語選択 UI に IntlProvider で渡した locale や availableLocales が反映されるようにする ([#5848](https://github.com/kufu/smarthr-ui/issues/5848)) ([6f46385](https://github.com/kufu/smarthr-ui/commit/6f46385f2030fececaa9b0b8ee05fa4bcf77ffcb))
* SpreadsheetTableのthのコントラスト比を改善 ([#5846](https://github.com/kufu/smarthr-ui/issues/5846)) ([55f8a41](https://github.com/kufu/smarthr-ui/commit/55f8a411df39fcd43a8e287585ff30af24a19f9b))

### [75.4.1](https://github.com/kufu/smarthr-ui/compare/v75.4.0...v75.4.1) (2025-09-17)


### Bug Fixes

* **StepFormDialog:** ステップ数が1だったときはstepTextを表示しない ([#5843](https://github.com/kufu/smarthr-ui/issues/5843)) ([e52c2e3](https://github.com/kufu/smarthr-ui/commit/e52c2e3e8e678a04f9db38d05d4cee8802414275))

## [75.4.0](https://github.com/kufu/smarthr-ui/compare/v75.3.2...v75.4.0) (2025-09-09)


### Features

* add new icons: FaAt ([#5835](https://github.com/kufu/smarthr-ui/issues/5835)) ([a752cad](https://github.com/kufu/smarthr-ui/commit/a752cadc9a4de71c244f6905507b7a299bc90b90))
* SideMenuItemにsuffix機能を追加 ([#5828](https://github.com/kufu/smarthr-ui/issues/5828)) ([f955efd](https://github.com/kufu/smarthr-ui/commit/f955efd490c9afc22a3e0e0ceb43870df5c52621))


### Bug Fixes

* DisclosureContent / DisclosureTriggerでDOMの順序にかかわらずisOpenが反映されるよう修正 ([#5830](https://github.com/kufu/smarthr-ui/issues/5830)) ([f3f497c](https://github.com/kufu/smarthr-ui/commit/f3f497c802bc979f7125d8c08de6f65287972ce1))
* RangeSeparatorを非推奨化する ([#5829](https://github.com/kufu/smarthr-ui/issues/5829)) ([32dfcae](https://github.com/kufu/smarthr-ui/commit/32dfcae1bc8cf81cc1bede17a891a72abc4aeb81))

### [75.3.2](https://github.com/kufu/smarthr-ui/compare/v75.3.1...v75.3.2) (2025-08-26)


### Bug Fixes

* **Fieldset:** dangerouslyTitleHiddenのFormControlで囲われていた場合の考慮漏れに対応 ([#5816](https://github.com/kufu/smarthr-ui/issues/5816)) ([a51eac4](https://github.com/kufu/smarthr-ui/commit/a51eac4cc8283059fd44a071d4dda8333e2dc894))

### [75.3.1](https://github.com/kufu/smarthr-ui/compare/v75.3.0...v75.3.1) (2025-08-19)

## [75.3.0](https://github.com/kufu/smarthr-ui/compare/v75.2.1...v75.3.0) (2025-08-05)


### Features

* Buttonにvariant=tertiaryを追加 ([#5777](https://github.com/kufu/smarthr-ui/issues/5777)) ([7a53478](https://github.com/kufu/smarthr-ui/commit/7a53478e3dc973751e66407fc117093d5a1d1c33))


### Bug Fixes

* a11y担保のためDropZone内のinput要素をdisplay:noneではなくvisually hiddenで非表示にする ([#5815](https://github.com/kufu/smarthr-ui/issues/5815)) ([d1a0248](https://github.com/kufu/smarthr-ui/commit/d1a02489a9fba500bf110cf484bb70bde22086a8))
* **Fieldset:** アクセシブルネームの計算にtitle属性を含めるのをやめる ([#5812](https://github.com/kufu/smarthr-ui/issues/5812)) ([e273719](https://github.com/kufu/smarthr-ui/commit/e273719fee392965ee9057210b3755b972f5b355))
* **InputFile:** ファイル名が長いときに削除ボタンが見えなくなってしまうのを修正 ([#5795](https://github.com/kufu/smarthr-ui/issues/5795)) ([7447fa4](https://github.com/kufu/smarthr-ui/commit/7447fa4efcd0f89ea64f5f8c76b88d4b7d90d8ee))

### [75.2.1](https://github.com/kufu/smarthr-ui/compare/v75.2.0...v75.2.1) (2025-07-29)

## [75.2.0](https://github.com/kufu/smarthr-ui/compare/v75.1.1...v75.2.0) (2025-07-22)


### Features

* **FileViewer:** 読み込みエラー時のハンドラーを追加した ([#5798](https://github.com/kufu/smarthr-ui/issues/5798)) ([13bf4f4](https://github.com/kufu/smarthr-ui/commit/13bf4f40966dc76ed7cacb8c3765ca6380d4665b))


### Bug Fixes

* **Fieldset:** legendの文字を可視ラベルを持たないフォームコントロール要素のアクセシブルネームに追加する ([#5783](https://github.com/kufu/smarthr-ui/issues/5783)) ([22f9778](https://github.com/kufu/smarthr-ui/commit/22f97788b5601f566d8a37c56a19f8d2d3b69e2d))

### [75.1.1](https://github.com/kufu/smarthr-ui/compare/v75.1.0...v75.1.1) (2025-07-15)


### Bug Fixes

* **TabItem:** 不要なスタイルを消す ([#5791](https://github.com/kufu/smarthr-ui/issues/5791)) ([8cf4218](https://github.com/kufu/smarthr-ui/commit/8cf421875e4ae736d9f524e62bf49165154e4e08))

## [75.1.0](https://github.com/kufu/smarthr-ui/compare/v75.0.0...v75.1.0) (2025-07-08)


### Features

* **FileViewer:** iOS17.4未満でpdfを開くとエラーを吐くためPolyfill処理を加えた ([#5774](https://github.com/kufu/smarthr-ui/issues/5774)) ([c8f7504](https://github.com/kufu/smarthr-ui/commit/c8f7504bb1da0cc53e5286eb6537b82f9ea24852))
* **Icon:** FaCamera と FaImages アイコンを追加 ([#5775](https://github.com/kufu/smarthr-ui/issues/5775)) ([07970f1](https://github.com/kufu/smarthr-ui/commit/07970f1c6ad5195410dddec5913d3669ea843a14))
* **Icon:** FaFileCirclePlusIcon を追加 ([#5776](https://github.com/kufu/smarthr-ui/issues/5776)) ([cefb5a6](https://github.com/kufu/smarthr-ui/commit/cefb5a6a1db6db7743e6f91ab20cafe9ed6abb7e))


### Bug Fixes

* **Browser:** 装飾を見直し ([#5707](https://github.com/kufu/smarthr-ui/issues/5707)) ([9688c5a](https://github.com/kufu/smarthr-ui/commit/9688c5a32f36ce53d1682482a34ad525b95ee1e2))
* **FileViewer:** cmapsの読み込み先が存在しないリンクになっていたため変更した ([#5778](https://github.com/kufu/smarthr-ui/issues/5778)) ([afafbb4](https://github.com/kufu/smarthr-ui/commit/afafbb4081e34cc47f224b91bb071f6329d65231))

## [75.0.0](https://github.com/kufu/smarthr-ui/compare/v74.2.0...v75.0.0) (2025-07-01)


### ⚠ BREAKING CHANGES

* **useIntl:** 日付のフォーマットをロケール毎に変更、週の開始日を特定できるようにする (#5749)

### Features

* **DropZone:** disabled と error を追加 ([#5759](https://github.com/kufu/smarthr-ui/issues/5759)) ([cf566d6](https://github.com/kufu/smarthr-ui/commit/cf566d6bcd9b73893ebf4b8a3028e3106a05aa69))
* **FileView:** PDFViewer でパスワード付き PDF を開くときの操作を利用側で制御できるようにする ([#5762](https://github.com/kufu/smarthr-ui/issues/5762)) ([3442d85](https://github.com/kufu/smarthr-ui/commit/3442d8517b69f8cd8e89e29f32b8873f9ea23baf))
* **useIntl:** 日付のフォーマットをロケール毎に変更、週の開始日を特定できるようにする ([#5749](https://github.com/kufu/smarthr-ui/issues/5749)) ([894d1e3](https://github.com/kufu/smarthr-ui/commit/894d1e314886c2a1aa44d497bab08ff592d1be7a))
* 幅のトークンと Container を追加 ([#5704](https://github.com/kufu/smarthr-ui/issues/5704)) ([8ae4933](https://github.com/kufu/smarthr-ui/commit/8ae49333d4f19bbfc8685bb91cc52f6f1a46d566))


### Bug Fixes

* imageViewerの初期読み込み時、画像サイズの計算処理でゼロ除算によるエラーが発生していたため修正 ([#5757](https://github.com/kufu/smarthr-ui/issues/5757)) ([bae3225](https://github.com/kufu/smarthr-ui/commit/bae3225bc35529f840ce8d59bb2685b7bf11600e))
* **smarthr-ui-preset:** width 周りのマージ設定を修正 ([#5763](https://github.com/kufu/smarthr-ui/issues/5763)) ([546f800](https://github.com/kufu/smarthr-ui/commit/546f8008399c0c7503ab0dda1a0e4fc8d24ca7c9))
* typo matrics → matrices ([#5770](https://github.com/kufu/smarthr-ui/issues/5770)) ([5bfc450](https://github.com/kufu/smarthr-ui/commit/5bfc45042cf566850b61d1b6793340e2ca385852))

## [74.2.0](https://github.com/kufu/smarthr-ui/compare/v74.1.1...v74.2.0) (2025-06-25)


### Features

* **intl:** IntlProviderにavailableLocalesを指定できるようにする ([#5718](https://github.com/kufu/smarthr-ui/issues/5718)) ([ac4e481](https://github.com/kufu/smarthr-ui/commit/ac4e481db84615cda9b636e1356b59fbdf562f72))
* **intl:** localesにやさしい日本語を追加 ([#5712](https://github.com/kufu/smarthr-ui/issues/5712)) ([a2acfd2](https://github.com/kufu/smarthr-ui/commit/a2acfd28d18d7c1f63054527389c3829a1ae4f67))
* ThCheckbox と TdCheckbox で fixed を渡せるようにしたい ([#5723](https://github.com/kufu/smarthr-ui/issues/5723)) ([2fa5cfd](https://github.com/kufu/smarthr-ui/commit/2fa5cfd75e65cc75613104483bcf0061c0fd523e))


### Bug Fixes

* **FlashMessage:** 消し漏れていたトークンを削除 ([#5724](https://github.com/kufu/smarthr-ui/issues/5724)) ([e9b6fe7](https://github.com/kufu/smarthr-ui/commit/e9b6fe7d4762854049de62024eb127ca94bbd300))
* **Select:** Select の示唆アイコンを見直し ([#5721](https://github.com/kufu/smarthr-ui/issues/5721)) ([2ed68ec](https://github.com/kufu/smarthr-ui/commit/2ed68ec91b150c5b10691e0e9630dd5d137cae96))
* **StepFormDialog:** 副題付きのステップ表示を修正 ([#5688](https://github.com/kufu/smarthr-ui/issues/5688)) ([0cbad39](https://github.com/kufu/smarthr-ui/commit/0cbad392c4f8788aa1ca171011803f42a1bc787b))
* **twMerge:** leading-[0] も leading 扱いになるように修正 ([#5719](https://github.com/kufu/smarthr-ui/issues/5719)) ([9a4cc99](https://github.com/kufu/smarthr-ui/commit/9a4cc9918d7d6efd79b7f3b83f983ebee78abaea))

### [74.1.1](https://github.com/kufu/smarthr-ui/compare/v74.1.0...v74.1.1) (2025-06-17)


### Bug Fixes

* **Combobox:** decoratorsにデフォルトテキストが渡るように修正 ([#5663](https://github.com/kufu/smarthr-ui/issues/5663)) ([3fc8aa6](https://github.com/kufu/smarthr-ui/commit/3fc8aa66c0ead37291a0c8913f068dec3b0289c9))
* **InformationPanel:** トグルが段落ちしないように修正 ([#5593](https://github.com/kufu/smarthr-ui/issues/5593)) ([7c82f22](https://github.com/kufu/smarthr-ui/commit/7c82f22df13231472bb0084c3351b1492bea90d4))
* **Textarea:** 非同期に value が更新された場合に文字数カウンタが更新されない不具合を修正する ([#5703](https://github.com/kufu/smarthr-ui/issues/5703)) ([0b4ee4a](https://github.com/kufu/smarthr-ui/commit/0b4ee4a8a6cfa5b45d8594ceb2ee60699fbaed19))

## [74.1.0](https://github.com/kufu/smarthr-ui/compare/v74.0.0...v74.1.0) (2025-06-16)


### Features

* **FileViewer:** FileViewerを追加 ([#5603](https://github.com/kufu/smarthr-ui/issues/5603)) ([1cbb75e](https://github.com/kufu/smarthr-ui/commit/1cbb75ecaa575a2b74f0ed8062acce7977bb9029))
* Timeline を追加 ([#5680](https://github.com/kufu/smarthr-ui/issues/5680)) ([ba96f08](https://github.com/kufu/smarthr-ui/commit/ba96f082263cfa64c7c0896547a26af436c5b387))
* 単色チャートの色を追加 ([#5687](https://github.com/kufu/smarthr-ui/issues/5687)) ([1f7d380](https://github.com/kufu/smarthr-ui/commit/1f7d380d956e2ed20ced4ccb676929ded81649e5))


### Bug Fixes

* **Disclosure:** RSC環境でのエラーを修正 ([#5702](https://github.com/kufu/smarthr-ui/issues/5702)) ([fdd5309](https://github.com/kufu/smarthr-ui/commit/fdd530911a4114f20f254650efbd32dd4fec348b))
* prettier-plugin-tailwindcss が効くように修正 ([#5686](https://github.com/kufu/smarthr-ui/issues/5686)) ([5798cf4](https://github.com/kufu/smarthr-ui/commit/5798cf4c71e7779262fb152e0b30ae1e4cda2309))
* tsconfigのmoduleをes2022からcommonjsに戻した ([#5706](https://github.com/kufu/smarthr-ui/issues/5706)) ([2342df5](https://github.com/kufu/smarthr-ui/commit/2342df5e05b67e44edb46bb427f556a1881ab48e))
* ドロップダウンナビゲーションボタンの current が false の場合は aria-current を undefined にする ([#5690](https://github.com/kufu/smarthr-ui/issues/5690)) ([2e41575](https://github.com/kufu/smarthr-ui/commit/2e41575a9b9f2f4126ce4bfd82eed243acea00d2))
* 強制カラーモードやハイコントラストモード下における Dialog と Select の枠線を修正 ([#5689](https://github.com/kufu/smarthr-ui/issues/5689)) ([f68d3b0](https://github.com/kufu/smarthr-ui/commit/f68d3b053a34a34d3ddd306c0b2bbb066d5aa866))

## [74.0.0](https://github.com/kufu/smarthr-ui/compare/v73.0.1...v74.0.0) (2025-06-10)


### ⚠ BREAKING CHANGES

* 非推奨コンポーネントのFlashMessageを削除する SHRUI-800 (#5579)
* color.ORANGE と color.GREEN を見直し (#5671)

### Bug Fixes

* color.ORANGE と color.GREEN を見直し ([#5671](https://github.com/kufu/smarthr-ui/issues/5671)) ([132330c](https://github.com/kufu/smarthr-ui/commit/132330cf73b66793f286ae9d68294832f329aa41))
* 非推奨コンポーネントのFlashMessageを削除する SHRUI-800 ([#5579](https://github.com/kufu/smarthr-ui/issues/5579)) ([0d13cf6](https://github.com/kufu/smarthr-ui/commit/0d13cf6db9878f284d06cc49c0e29f4da18f9697))

### [73.0.1](https://github.com/kufu/smarthr-ui/compare/v73.0.0...v73.0.1) (2025-06-10)


### Bug Fixes

* RemoteDialogTriggerがasync-awaitなど非同期処理と併用されると正常動作しない可能性があるため修正する ([#5666](https://github.com/kufu/smarthr-ui/issues/5666)) ([d7f82c8](https://github.com/kufu/smarthr-ui/commit/d7f82c80ca859a4dbaebd8f8158c284bee319986))
* RollupとTypeScriptの設定でinlineSourcesを有効にする ([#5668](https://github.com/kufu/smarthr-ui/issues/5668)) ([6268aaa](https://github.com/kufu/smarthr-ui/commit/6268aaac91a88910b042511c1bb8bb802bf45734))
* StepFormDialogでバリデーションエラー時に戻るボタンが動かない問題の修正 ([#5679](https://github.com/kufu/smarthr-ui/issues/5679)) ([622623d](https://github.com/kufu/smarthr-ui/commit/622623daa36246bb69787ec6edf9041f16623bfc))

## [73.0.0](https://github.com/kufu/smarthr-ui/compare/v72.1.0...v73.0.0) (2025-06-03)


### ⚠ BREAKING CHANGES

* ActionDialogWithTriggerを削除 SHRUI-1273 (#5636)
* ActionDialogContent, FormDialogContentを削除する SHRUI-1272 (#5652)
* RemoteDialogTriggerからvariant属性を削除し、Button自体に持つ形で修正する SHRUI-1275 (#5651)
* GoogleDrive 関連のアイコンを削除 (#5650)

### Features

* ActionDialogContent, FormDialogContentを削除する SHRUI-1272 ([#5652](https://github.com/kufu/smarthr-ui/issues/5652)) ([d42c2ad](https://github.com/kufu/smarthr-ui/commit/d42c2ad38e5b5c8c5674c73b141061558c50200c))
* ActionDialogWithTriggerを削除 SHRUI-1273 ([#5636](https://github.com/kufu/smarthr-ui/issues/5636)) ([f866a48](https://github.com/kufu/smarthr-ui/commit/f866a4845278cef017d5a32d3a00d6b33581ff44))
* Disclosureコンポーネントを追加 SHRUI-1253 ([#5616](https://github.com/kufu/smarthr-ui/issues/5616)) ([dfb566f](https://github.com/kufu/smarthr-ui/commit/dfb566f2ca75d2a8349b6ba5b22ff7ab9bf8e3db))
* FaClipboardQuestionIcon を追加 ([#5645](https://github.com/kufu/smarthr-ui/issues/5645)) ([05b7e30](https://github.com/kufu/smarthr-ui/commit/05b7e30d03ad36c3997e69f0c873f8f6a58eb756))


### Bug Fixes

* ActionDialog, FormDialogでcloseDisabledが指定されている場合、onPressEscapeも動作しないようにする SHRUI-1276 ([#5641](https://github.com/kufu/smarthr-ui/issues/5641)) ([ac3d45d](https://github.com/kufu/smarthr-ui/commit/ac3d45d651b0749f74c831bf9befc70e4fefb80b))
* Dialog内のresponseStatusメッセージのlive regionが通知されるように修正 SHRUI-1282 ([#5648](https://github.com/kufu/smarthr-ui/issues/5648)) ([f32b5f3](https://github.com/kufu/smarthr-ui/commit/f32b5f33eb8518df4d39de8b52276a2952ff269b))
* DropdownCustomTagがcurrentの場合にも下線を表示する ([#5659](https://github.com/kufu/smarthr-ui/issues/5659)) ([7267f74](https://github.com/kufu/smarthr-ui/commit/7267f74a836e0538ef25c1425a52f227a751c21e))
* GoogleDrive 関連のアイコンを削除 ([#5650](https://github.com/kufu/smarthr-ui/issues/5650)) ([3880ec7](https://github.com/kufu/smarthr-ui/commit/3880ec7ea01b0776f8cafba58b6f33568c671037))
* RadioButtonPanel に cursor: pointer; がつくように修正 SHRUI-1285 ([#5639](https://github.com/kufu/smarthr-ui/issues/5639)) ([9bec6f7](https://github.com/kufu/smarthr-ui/commit/9bec6f763b90d602106d757854cd525b83a3efd9))
* RemoteDialogTriggerからvariant属性を削除し、Button自体に持つ形で修正する SHRUI-1275 ([#5651](https://github.com/kufu/smarthr-ui/issues/5651)) ([83fbafb](https://github.com/kufu/smarthr-ui/commit/83fbafbf902ebeec630fa3a45e2914a6416a4eec))
* SideMenu のグループタイトルの type を `blockTitle` から `subBlockTitle` に変更する ([#5640](https://github.com/kufu/smarthr-ui/issues/5640)) ([769b529](https://github.com/kufu/smarthr-ui/commit/769b5290b30b21b3534d82354c927dc8539a1ccd))
* Tableで<table>タグにpropsのclassNameが渡されなくなっている不具合修正 ([#5649](https://github.com/kufu/smarthr-ui/issues/5649)) ([ab49cad](https://github.com/kufu/smarthr-ui/commit/ab49cad34a78c557cb12d5bbc2c4f2771d7446fa))

## [72.1.0](https://github.com/kufu/smarthr-ui/compare/v72.0.0...v72.1.0) (2025-05-27)


### Features

* **Table:** border の種類とスタイル、角丸を追加 ([#5622](https://github.com/kufu/smarthr-ui/issues/5622)) ([5125cc8](https://github.com/kufu/smarthr-ui/commit/5125cc8904ceb08d5d70c7906f36c4888a1e8179))


### Bug Fixes

* HelpLink が export されていなかった問題を修正 ([#5630](https://github.com/kufu/smarthr-ui/issues/5630)) ([bac2d47](https://github.com/kufu/smarthr-ui/commit/bac2d47cf6ddee08786e487352a2dd6faef7565f))

## [72.0.0](https://github.com/kufu/smarthr-ui/compare/v71.0.0...v72.0.0) (2025-05-20)


### ⚠ BREAKING CHANGES

* RadioButtonPanel に説明テキストを渡せるようにする (#5556)

### Features

* RadioButtonPanel に説明テキストを渡せるようにする ([#5556](https://github.com/kufu/smarthr-ui/issues/5556)) ([056ff9d](https://github.com/kufu/smarthr-ui/commit/056ff9d1da9d0015182e65960e6c363a0bc3aaff))
* RemoteTriggerStepFormDialogを追加 SHRUI-1262 ([#5606](https://github.com/kufu/smarthr-ui/issues/5606)) ([69d3d18](https://github.com/kufu/smarthr-ui/commit/69d3d1806f392d5c802ccf30e947b522b4b7eaea))


### Bug Fixes

* **Stepper:** タイトルが長いときに縦積み Stepper の接続線が途切れるのを修正 ([#5594](https://github.com/kufu/smarthr-ui/issues/5594)) ([9d8bed0](https://github.com/kufu/smarthr-ui/commit/9d8bed0ee08c39c69fe9041f3c639945a55bdce8))

## [71.0.0](https://github.com/kufu/smarthr-ui/compare/v70.3.0...v71.0.0) (2025-05-13)


### ⚠ BREAKING CHANGES

* intlで多言語化しdecoratorsを廃止 (Button) (#5615)
* themeから非推奨のプロパティ、メソッドなどを削除 SHRUI-332 (#5531)

### Features

* themeから非推奨のプロパティ、メソッドなどを削除 SHRUI-332 ([#5531](https://github.com/kufu/smarthr-ui/issues/5531)) ([58bc0c1](https://github.com/kufu/smarthr-ui/commit/58bc0c1a60eb57ce412cec29b4efca8522b7dde2))


### Bug Fixes

* intlで多言語化しdecoratorsを廃止 (Button) ([#5615](https://github.com/kufu/smarthr-ui/issues/5615)) ([be8b7c7](https://github.com/kufu/smarthr-ui/commit/be8b7c74df7bce66503284e938be4d0794bf4d1a))

## [70.3.0](https://github.com/kufu/smarthr-ui/compare/v70.2.0...v70.3.0) (2025-05-13)


### Features

* **HelpLink:** HelpLinkを追加 ([#5589](https://github.com/kufu/smarthr-ui/issues/5589)) ([bb8b4cc](https://github.com/kufu/smarthr-ui/commit/bb8b4cc2ad23c0d5322dea75c2da8fa152a7403f))


### Bug Fixes

* **Input:** disabled 時に、prefix/suffix もグレーアウトさせる ([#5596](https://github.com/kufu/smarthr-ui/issues/5596)) ([c0aaaa5](https://github.com/kufu/smarthr-ui/commit/c0aaaa503c2231b72b3c76972aef12774d089615))
* **InputFile:** onChangeが2度呼ばれてしまう問題を修正 ([#5610](https://github.com/kufu/smarthr-ui/issues/5610)) ([ddccce0](https://github.com/kufu/smarthr-ui/commit/ddccce0e0c22f3d3b2f31c61414dc6c9f090c221))
* **IntlProvider:** 複数のIntlProviderをネストできるように修正 ([#5595](https://github.com/kufu/smarthr-ui/issues/5595)) ([0efaf92](https://github.com/kufu/smarthr-ui/commit/0efaf924c1b41f431990d71033ce8721ad46b335))
* SideNavItemButton に渡した props が漏れなく渡るように修正 ([#5604](https://github.com/kufu/smarthr-ui/issues/5604)) ([ef41264](https://github.com/kufu/smarthr-ui/commit/ef41264b6641bd5b2cc83abb3f29f4c8c82f90dd))
* StepFormDialogのstepが切り替わる際、内容のスクロール位置を先頭に戻す処理を追加 SHRUI-1261 ([#5605](https://github.com/kufu/smarthr-ui/issues/5605)) ([3ee2c2d](https://github.com/kufu/smarthr-ui/commit/3ee2c2d2b9fb8f9efa09e8a7de41a45de0358182))
* TableReelとPaginationを組み合わせた場合、うまく再レンダリングされない場合に対応 SHRUI-1181 ([#5526](https://github.com/kufu/smarthr-ui/issues/5526)) ([a2e994f](https://github.com/kufu/smarthr-ui/commit/a2e994ffbcde7aa5445fc1b588f15ac99be970d5))
* TableコンポーネントのfixedHeadとTh,Tdのfixedを併用した場合、重なり順がおかしい問題を修正 ([#5580](https://github.com/kufu/smarthr-ui/issues/5580)) ([52d62d1](https://github.com/kufu/smarthr-ui/commit/52d62d1ea211820b5149a5604aae85c92a8c36c5))

## [70.2.0](https://github.com/kufu/smarthr-ui/compare/v70.1.0...v70.2.0) (2025-04-30)


### Features

* **InputFile:** ファイルを追加して複数選択できるようにする ([#5281](https://github.com/kufu/smarthr-ui/issues/5281)) ([083a4ad](https://github.com/kufu/smarthr-ui/commit/083a4ad80e683488f3944f0b953bdd62ea7342b0))


### Bug Fixes

* AppHeaderの表示モードの判定をSSRでも最適に行えるようにする ([#5574](https://github.com/kufu/smarthr-ui/issues/5574)) ([8683ede](https://github.com/kufu/smarthr-ui/commit/8683edeb5811ff0fb069b450220710e5e099e0aa))
* AppNaviはh1より先に設置されることが多く、heading levelが崩れるため、aria-labelledbyで表現する ([#5575](https://github.com/kufu/smarthr-ui/issues/5575)) ([2be4829](https://github.com/kufu/smarthr-ui/commit/2be4829bbfe20a3abe354822fa13c6af8e5039fd))
* localesファイルをexportする ([#5569](https://github.com/kufu/smarthr-ui/issues/5569)) ([610ed8c](https://github.com/kufu/smarthr-ui/commit/610ed8cc364d5efb67772817c74fc7bfd5be45ec))
* process is not definedエラーを解消 ([#5568](https://github.com/kufu/smarthr-ui/issues/5568)) ([16016e3](https://github.com/kufu/smarthr-ui/commit/16016e3fb1e3b74fddd6c439d52c437dc65e23ff))

## [70.1.0](https://github.com/kufu/smarthr-ui/compare/v70.0.1...v70.1.0) (2025-04-22)


### Features

* FloatAreaのresponseStatus表示位置を調整 SHRUI-1219 ([#5517](https://github.com/kufu/smarthr-ui/issues/5517)) ([bf00e8b](https://github.com/kufu/smarthr-ui/commit/bf00e8b620f196e88a46a61595082c249433583e))


### Bug Fixes

* LineClampのテキストが上下に見きれないように修正 ([#5558](https://github.com/kufu/smarthr-ui/issues/5558)) ([1daa316](https://github.com/kufu/smarthr-ui/commit/1daa31651f9313b55193f1c2e32762371a3d1e6b))
* Tooltipのサイズ・位置計算をwindowサイズの変更時に再計算する SHRUI-1254 ([#5563](https://github.com/kufu/smarthr-ui/issues/5563)) ([8c75510](https://github.com/kufu/smarthr-ui/commit/8c755101792d385d60a03c19deed5b9b9ecff4d5))

### [70.0.1](https://github.com/kufu/smarthr-ui/compare/v70.0.0...v70.0.1) (2025-04-17)


### Bug Fixes

* ESM形式でimportできるように修正 ([#5557](https://github.com/kufu/smarthr-ui/issues/5557)) ([e90265e](https://github.com/kufu/smarthr-ui/commit/e90265e51309d3e144e0d305249f5d46caf21214))

## [70.0.0](https://github.com/kufu/smarthr-ui/compare/v69.0.0...v70.0.0) (2025-04-15)


### ⚠ BREAKING CHANGES

* Buttonからsquare属性を削除 SHRUI-1179 (#5534)
* SideNavのisSelectedをcurrentにrename SHRUI-1212 (#5519)
* SegmentedControllのisSquareオプションを削除 SHRUI-1179 (#5533)

### Features

* AppNaviDropdownMenuButton コンポーネントに onOpen/onClose オプションを追加する ([#5550](https://github.com/kufu/smarthr-ui/issues/5550)) ([9d9ad5b](https://github.com/kufu/smarthr-ui/commit/9d9ad5b4e21165a158cca9e1c13175cc00f952f0))
* Buttonからsquare属性を削除 SHRUI-1179 ([#5534](https://github.com/kufu/smarthr-ui/issues/5534)) ([7fd193e](https://github.com/kufu/smarthr-ui/commit/7fd193ee98eb0d4dbf24058c8fcace96d67071ca))
* SegmentedControllのisSquareオプションを削除 SHRUI-1179 ([#5533](https://github.com/kufu/smarthr-ui/issues/5533)) ([91154b2](https://github.com/kufu/smarthr-ui/commit/91154b295d823700ac1dc5a6a749717be0bd2d16))


### Bug Fixes

* DropdownMenuGroupを利用した場合、キーボード移動がうまく行えない問題を修正する ([#5542](https://github.com/kufu/smarthr-ui/issues/5542)) ([dc2bf6c](https://github.com/kufu/smarthr-ui/commit/dc2bf6ce0b458b623711a6a688bb8487c3bef855))
* FormControle, FieldsetのstatusLabels propsを指定するとキーが付与されていないwarnが出る問題の修正 ([#5528](https://github.com/kufu/smarthr-ui/issues/5528)) ([dcf3c6c](https://github.com/kufu/smarthr-ui/commit/dcf3c6ce544a2940057140ad1d30705740f86e1e))
* SideNavのisSelectedをcurrentにrename SHRUI-1212 ([#5519](https://github.com/kufu/smarthr-ui/issues/5519)) ([d1b87e5](https://github.com/kufu/smarthr-ui/commit/d1b87e548f78940b142ddde73bdfe71ad74670ef))
* v69 から SideMenuGroup, SideMenuItem が export されなくなってしまったので export する ([#5541](https://github.com/kufu/smarthr-ui/issues/5541)) ([b8b14e9](https://github.com/kufu/smarthr-ui/commit/b8b14e9a336f486f154baaac123127ca27ca5ac1))

## [69.0.0](https://github.com/kufu/smarthr-ui/compare/v68.0.1...v69.0.0) (2025-04-08)


### ⚠ BREAKING CHANGES

* Tooltipの表示位置の計算ロジックを調整する  SHRUI-573 (#5518)

### Features

* SideMenuのExperimentalを解除 SHRUI-1036 ([#5521](https://github.com/kufu/smarthr-ui/issues/5521)) ([b09c6bf](https://github.com/kufu/smarthr-ui/commit/b09c6bf55adc863458502518838f5218cab7e61f))
* SideMenuのアイテムにaria-currentを設定し、選択済みであることを明示する SHRUI-1228 ([#5525](https://github.com/kufu/smarthr-ui/issues/5525)) ([d3523bf](https://github.com/kufu/smarthr-ui/commit/d3523bfc90a6de1d292ce09f6aaf7af205246506))
* **SideNav:** Composition できるように修正 ([#5157](https://github.com/kufu/smarthr-ui/issues/5157)) ([970aec3](https://github.com/kufu/smarthr-ui/commit/970aec3c41b8311be7f0c730dcfd097fde24bb17))
* SingleComboboxにreadOnly属性が設定された場合のUIを調整 SHRUI-1215 ([#5500](https://github.com/kufu/smarthr-ui/issues/5500)) ([a328bdb](https://github.com/kufu/smarthr-ui/commit/a328bdb2bdb5b02bf6c29f2637f3cb855c677bb3))
* TextLinkコンポーネントにsize属性を追加 ([#5498](https://github.com/kufu/smarthr-ui/issues/5498)) ([51b2118](https://github.com/kufu/smarthr-ui/commit/51b211888439529725ed3a5f64d8714d9312c9f1))
* Th, Tdのfixed属性を複数指定可能にする SHRUI-1005 ([#5509](https://github.com/kufu/smarthr-ui/issues/5509)) ([61fe1d2](https://github.com/kufu/smarthr-ui/commit/61fe1d2c63926d7455b56a2136bb616d92376415))


### Bug Fixes

* Paginationの切り替えボタンをa要素にするhrefTemplateオプションを追加 ([#5491](https://github.com/kufu/smarthr-ui/issues/5491)) ([b141fc2](https://github.com/kufu/smarthr-ui/commit/b141fc241c05b50c1d02c1e2a8b3ba3c5a28f8bb))
* tagsでもChromaticを動くようにする ([#5527](https://github.com/kufu/smarthr-ui/issues/5527)) ([f174745](https://github.com/kufu/smarthr-ui/commit/f174745ae1dd34a45ee6236d2ba67b36f14e1141))
* Tooltipの表示位置の計算ロジックを調整する  SHRUI-573 ([#5518](https://github.com/kufu/smarthr-ui/issues/5518)) ([fcfe828](https://github.com/kufu/smarthr-ui/commit/fcfe828dae7fab626608aa1fd1f2f96dd61b4c60))

### [68.0.1](https://github.com/kufu/smarthr-ui/compare/v68.0.0...v68.0.1) (2025-04-02)


### Bug Fixes

* TextareaのmaxLettersを指定した場合の処理がエラーになるバグを修正する ([#5513](https://github.com/kufu/smarthr-ui/issues/5513)) ([83f12a6](https://github.com/kufu/smarthr-ui/commit/83f12a6442730ee6478023a6f95fb75cbb7536bf))

## [68.0.0](https://github.com/kufu/smarthr-ui/compare/v67.0.0...v68.0.0) (2025-04-01)

### ⚠ BREAKING CHANGES

* Tableのカラム固定を左右で行えるようにする SHRUI-1005 (#5507)

### Features

* MultiComboboxの選択済みアイテムの削除ボタンのaltを詳細化 SHRUI-1191 ([#5504](https://github.com/kufu/smarthr-ui/issues/5504)) ([b974c14](https://github.com/kufu/smarthr-ui/commit/b974c146c646c3146c442dd423bb86a6244f9510))
* Inputコンポーネントのwidth属性をwidth & maxWidthに変更 SHRUI-693 ([#5501](https://github.com/kufu/smarthr-ui/issues/5501)) ([43bc032](https://github.com/kufu/smarthr-ui/commit/43bc032ef011a638cf4d611535012870a813001a))
* RequiredLabelを作成 SHRUI-1230 ([#5497](https://github.com/kufu/smarthr-ui/issues/5497)) ([48467c2](https://github.com/kufu/smarthr-ui/commit/48467c22afb2402f6be2160dded4291aee03bd2b))
* **SmartHRAILogo**: SmartHRAILogoを追加 ([#5444](https://github.com/kufu/smarthr-ui/pull/5444)) ([68b6c5e](https://github.com/kufu/smarthr-ui/commit/68b6c5e30646dfcb82d247209f56d0bc46d03439))

### Bug Fixes

* DropdownMenuButtonのtab,arrow-keyの挙動を揃える SHRUI-727 ([#5495](https://github.com/kufu/smarthr-ui/issues/5495)) ([02739e6](https://github.com/kufu/smarthr-ui/commit/02739e62556277c4fa204a2468e93ba0f72b1d5b))
* **SegmentedControl**: isSquare を指定しなくても使えるように修正 ([#5478](https://github.com/kufu/smarthr-ui/pull/5478))([0a71107](https://github.com/kufu/smarthr-ui/commit/0a71107c270ddb2138e7f111f2e7b909d6e1fb36))

## [67.0.0](https://github.com/kufu/smarthr-ui/compare/v66.1.0...v67.0.0) (2025-03-25)


### ⚠ BREAKING CHANGES

* CheckBox, ComboBox を Checkbox, Combobox にリネームする SHRUI-1210 (#5481)
* ModelessDialogの見出し部分がHeadingかつ、自動レベル計算されるように修正する SHRUI-961 (#5459)

### Features

* add FaGoogleDrive and FaMicrosoft icon ([#5483](https://github.com/kufu/smarthr-ui/issues/5483)) ([50e9a98](https://github.com/kufu/smarthr-ui/commit/50e9a988f8f1aa5f28d0ead2168c7b1a13e026db))


### Bug Fixes

* CheckBox, ComboBox を Checkbox, Combobox にリネームする SHRUI-1210 ([#5481](https://github.com/kufu/smarthr-ui/issues/5481)) ([671e4bb](https://github.com/kufu/smarthr-ui/commit/671e4bb7a9cff0876ac52ade4af20208d088d1fa))
* ModelessDialogの見出し部分がHeadingかつ、自動レベル計算されるように修正する SHRUI-961 ([#5459](https://github.com/kufu/smarthr-ui/issues/5459)) ([b95e7c7](https://github.com/kufu/smarthr-ui/commit/b95e7c7bc51030efd936cb9037b1a5e6e5de922c))

## [66.1.0](https://github.com/kufu/smarthr-ui/compare/v66.0.0...v66.1.0) (2025-03-18)


### Features

* FormControl, Fieldset コンポーネントに直接StatusLabelコンポーネントを渡せる属性、statusLabelsを追加する ([#5465](https://github.com/kufu/smarthr-ui/issues/5465)) ([324ac76](https://github.com/kufu/smarthr-ui/commit/324ac7619871e2d99867ac9960b980340bf82ba9))


### Bug Fixes

* AccordionPanelが特定の状況でスクロール領域を不自然に伸ばしてしまう場合がある問題を修正する ([#5461](https://github.com/kufu/smarthr-ui/issues/5461)) ([75a0426](https://github.com/kufu/smarthr-ui/commit/75a0426cca29018396d830120ab29f85bd6c6db8))
* **AppHeader:** Navigationのaria-currentがpageにならない修正漏れを改修 ([#5466](https://github.com/kufu/smarthr-ui/issues/5466)) ([ae1de53](https://github.com/kufu/smarthr-ui/commit/ae1de538c00c536902585d256c02aa5726136336))
* libディレクトリをexportできるように修正 ([#5456](https://github.com/kufu/smarthr-ui/issues/5456)) ([1c94624](https://github.com/kufu/smarthr-ui/commit/1c9462425518d2628061279ea737d3cdd610e342))
* package.jsonをexportsに含める ([#5462](https://github.com/kufu/smarthr-ui/issues/5462)) ([57744d0](https://github.com/kufu/smarthr-ui/commit/57744d0cb3fc964538954af5cb83c4dc834227cc))
* **StepFormDialog, useDialogPortal, SectioningContent:** RSC対応 ([#5457](https://github.com/kufu/smarthr-ui/issues/5457)) ([2ad3fb3](https://github.com/kufu/smarthr-ui/commit/2ad3fb366da1772cc98f634533c9affdc5168d96))

## [66.1.1](https://github.com/kufu/smarthr-ui/compare/v66.1.0...v66.1.1) (2025-04-02)

### Bug Fixes

* TextareaのmaxLettersを指定した場合の処理がエラーになるバグを修正する ([#5513](https://github.com/kufu/smarthr-ui/issues/5513)) ([e8c00f636956d26e9fc9d28d1175e2f84202c2b2](https://github.com/kufu/smarthr-ui/pull/5513/commits/e8c00f636956d26e9fc9d28d1175e2f84202c2b2))

## [66.0.0](https://github.com/kufu/smarthr-ui/compare/v65.3.0...v66.0.0) (2025-03-11)


### ⚠ BREAKING CHANGES

* responseMessage → responseStatus propsに、ResponseMessageType → ResponseStatusに名称変更 (#5399)

### Features

* **AppNaviDropdownMenuButton:** 選択中の項目が視覚的にも伝わるように装飾を追加 ([#5193](https://github.com/kufu/smarthr-ui/issues/5193)) ([0ff8392](https://github.com/kufu/smarthr-ui/commit/0ff839237b3c533f58a53e88616e5d233de4e6e8))
* TdRadioButton を追加 ([#5439](https://github.com/kufu/smarthr-ui/issues/5439)) ([6a9ca59](https://github.com/kufu/smarthr-ui/commit/6a9ca5922a8359dc47ac4c969d3eefc797d9026f))


### Bug Fixes

* responseMessage → responseStatus propsに、ResponseMessageType → ResponseStatusに名称変更 ([#5399](https://github.com/kufu/smarthr-ui/issues/5399)) ([fe21e25](https://github.com/kufu/smarthr-ui/commit/fe21e25ba42b405e48ee5a85e0af556efdec6bfa))

## [65.3.0](https://github.com/kufu/smarthr-ui/compare/v65.2.1...v65.3.0) (2025-03-04)


### Features

* Chipコンポーネントでボーダー色を受け取れるようにする ([#5295](https://github.com/kufu/smarthr-ui/issues/5295)) ([ad5498b](https://github.com/kufu/smarthr-ui/commit/ad5498b729eb2200f10554e7bddad62239cc38b4))
* 多言語化対応の基盤を作成 ([#5220](https://github.com/kufu/smarthr-ui/issues/5220)) ([ab7bd7e](https://github.com/kufu/smarthr-ui/commit/ab7bd7e5b307225446b345f96d02738e38e46933))


### Bug Fixes

* **Fieldset:** innerMarginとして0.5を受け取れるように修正 ([#5421](https://github.com/kufu/smarthr-ui/issues/5421)) ([d8b6b69](https://github.com/kufu/smarthr-ui/commit/d8b6b6900cce50a8ebe938ac826edb076cd4b85f))

### [65.2.1](https://github.com/kufu/smarthr-ui/compare/v65.2.0...v65.2.1) (2025-02-25)

## [65.2.0](https://github.com/kufu/smarthr-ui/compare/v65.1.0...v65.2.0) (2025-02-18)


### Features

* StepFormDialogコンポーネントの作成 ([#5004](https://github.com/kufu/smarthr-ui/issues/5004)) ([918f08a](https://github.com/kufu/smarthr-ui/commit/918f08a5e249a0d2f860bd6cc395a9326cf76b4b))


### Bug Fixes

* **AppHeader:** elementAs, current, keyまわりのエラーを解消 ([#5355](https://github.com/kufu/smarthr-ui/issues/5355)) ([4e90ad0](https://github.com/kufu/smarthr-ui/commit/4e90ad05ae365333cf0073f423d50029f683f9a2))
* StepFormDialogにuseResponseMessageを適用する ([#5388](https://github.com/kufu/smarthr-ui/issues/5388)) ([e02a233](https://github.com/kufu/smarthr-ui/commit/e02a233b20ac0ac5c2cba7a04510de4052d7a6ac))
* **Textarea:** rows指定が正しく動かないのを修正 ([#5394](https://github.com/kufu/smarthr-ui/issues/5394)) ([272a3c9](https://github.com/kufu/smarthr-ui/commit/272a3c994eff90bbab15ae696f062555d5184d90))

## [65.1.0](https://github.com/kufu/smarthr-ui/compare/v65.0.1...v65.1.0) (2025-02-12)


### Features

* **DropdownTrigger:** Dropdown triggerでtooltipを表示できるようにする ([#5291](https://github.com/kufu/smarthr-ui/issues/5291)) ([6279377](https://github.com/kufu/smarthr-ui/commit/6279377f402d11579f55285be62f84cb3a71c184))


### Bug Fixes

* **ActionDialog,FormDialog:** スクロールできない問題を修正 ([#5367](https://github.com/kufu/smarthr-ui/issues/5367)) ([35b79ab](https://github.com/kufu/smarthr-ui/commit/35b79abfedb683516ec52a02c17af4e890aac096))
* **MultiComboBox:** item.labelがReactNodeだった場合のitemの比較を内部の文字列によって行うように ([#5191](https://github.com/kufu/smarthr-ui/issues/5191)) ([547d2e5](https://github.com/kufu/smarthr-ui/commit/547d2e50640cb37ac55e4061b4024f30b211b951))

### [65.0.1](https://github.com/kufu/smarthr-ui/compare/v65.0.0...v65.0.1) (2025-02-04)


### Bug Fixes

* aria-describedbyがinputに紐づいている場合もFormControlのaria-describedbyを設定する ([#5344](https://github.com/kufu/smarthr-ui/issues/5344)) ([3c636f1](https://github.com/kufu/smarthr-ui/commit/3c636f109f9a93ba3e02663442a065d749473e2f))
* SegmentedControl内の選択済み項目でButton[variant=primary]を利用する ([#5310](https://github.com/kufu/smarthr-ui/issues/5310)) ([d286b90](https://github.com/kufu/smarthr-ui/commit/d286b9061bb232c23560b5700b6c8a1960ea1053))

## [65.0.0](https://github.com/kufu/smarthr-ui/compare/v64.0.1...v65.0.0) (2025-01-28)


### ⚠ BREAKING CHANGES

* FloatAreaのresponseMessage属性の型を実装に合わせて調整する (#5299)

### Bug Fixes

* **AppHeader:** AppNaviを使うように修正 ([#5296](https://github.com/kufu/smarthr-ui/issues/5296)) ([f71c333](https://github.com/kufu/smarthr-ui/commit/f71c333bbd7a133e652408cafc25bdcc2a2355da))
* **Button:** テキストのラベルが存在しない場合に自動的にsquareにする ([#5294](https://github.com/kufu/smarthr-ui/issues/5294)) ([b92fb8a](https://github.com/kufu/smarthr-ui/commit/b92fb8aaeb2ce7deee51415e05a1b77c068fe4ef))
* FloatAreaのresponseMessage属性の型を実装に合わせて調整する ([#5299](https://github.com/kufu/smarthr-ui/issues/5299)) ([0fd3afa](https://github.com/kufu/smarthr-ui/commit/0fd3afaf17f22e4b8bc7eb270a92d02780519896))
* FormControl、FieldsetでdangerouslyTitleHiddenを指定した場合、多くのtest用ライブラリで用意されているメソッドで対象にできなくなってしまう問題に対応したい ([#5339](https://github.com/kufu/smarthr-ui/issues/5339)) ([09fedd9](https://github.com/kufu/smarthr-ui/commit/09fedd96dac1dce378c44aa3e4a254ac3b7fddf0))
* **Textarea:** autoResize時にvalue, defaultValueの初期値でも高さを反映するように修正 ([#5330](https://github.com/kufu/smarthr-ui/issues/5330)) ([8d09ffa](https://github.com/kufu/smarthr-ui/commit/8d09ffaf3674d90bfaf1cd30cbedbaf0f6eeb573))

### [64.0.1](https://github.com/kufu/smarthr-ui/compare/v64.0.0...v64.0.1) (2025-01-21)


### Bug Fixes

* AccordionPanelのkeydownイベントリスナーをTriggerに移動 ([#5215](https://github.com/kufu/smarthr-ui/issues/5215)) ([b139a6f](https://github.com/kufu/smarthr-ui/commit/b139a6f74a4b34d7ca7ee85622f44be2a009afbb))
* FieldsetコンポーネントにdangerouslyTitleHiddenを設定した場合、余計な余白が出力されてしまう問題を修正 ([#5305](https://github.com/kufu/smarthr-ui/issues/5305)) ([df19c82](https://github.com/kufu/smarthr-ui/commit/df19c829536515958ea87788b63af6246c7372cb))
* **Tooltip:** マークアップをpタグからdivタグに変更 ([#5275](https://github.com/kufu/smarthr-ui/issues/5275)) ([3557460](https://github.com/kufu/smarthr-ui/commit/35574602a37c180c04feffe1bb47fa63f2d46173))

## [64.0.0](https://github.com/kufu/smarthr-ui/compare/v63.0.0...v64.0.0) (2025-01-14)


### ⚠ BREAKING CHANGES

* FormControl,Fieldsetのtitleにアイコンやボタンを含めずマークアップできるよう属性を追加 (#5235)

### Features

* FormControl,Fieldsetのtitleにアイコンやボタンを含めずマークアップできるよう属性を追加 ([#5235](https://github.com/kufu/smarthr-ui/issues/5235)) ([042e888](https://github.com/kufu/smarthr-ui/commit/042e888c24234e733fc8dbb9443acfb93359b0e3))


### Bug Fixes

* Textareaの文字数カウントテキストの生成時、ReactComponentが利用される場合があることの考慮漏れを対応 ([#5269](https://github.com/kufu/smarthr-ui/issues/5269)) ([9dbd633](https://github.com/kufu/smarthr-ui/commit/9dbd633f38800649bf51d57f8f2b5d398c3d9940))

## [63.0.0](https://github.com/kufu/smarthr-ui/compare/v62.3.1...v63.0.0) (2025-01-07)


### ⚠ BREAKING CHANGES

* **typo:** BACKGRUOND → BACKGROUND (#5230)

### Bug Fixes

* **typo:** BACKGRUOND → BACKGROUND ([#5230](https://github.com/kufu/smarthr-ui/issues/5230)) ([efd166a](https://github.com/kufu/smarthr-ui/commit/efd166aa2c9632b583e7244344da8faa0daeed76))

### [62.3.1](https://github.com/kufu/smarthr-ui/compare/v62.3.0...v62.3.1) (2024-12-24)


### Bug Fixes

* AppHeader を Server Component から呼べるようにする ([#5226](https://github.com/kufu/smarthr-ui/issues/5226)) ([cc9c481](https://github.com/kufu/smarthr-ui/commit/cc9c4812d05ff76a9a855f5907cd13bd7baa19ff))

## [62.3.0](https://github.com/kufu/smarthr-ui/compare/v62.2.3...v62.3.0) (2024-12-24)


### Features

* AppHeader コンポーネントを追加  ([#5203](https://github.com/kufu/smarthr-ui/issues/5203)) ([4804f44](https://github.com/kufu/smarthr-ui/commit/4804f4479a1173d79a19f1590060131cc67c1c66))
* WarekiPicker を追加 ([#5196](https://github.com/kufu/smarthr-ui/issues/5196)) ([30ea4bf](https://github.com/kufu/smarthr-ui/commit/30ea4bfdc471e1fa0c800180701796e863353d9d))

### [62.2.3](https://github.com/kufu/smarthr-ui/compare/v62.2.2...v62.2.3) (2024-12-18)


### Bug Fixes

* **FormDialog:** コンテンツがスクロールできるよう修正 ([#5192](https://github.com/kufu/smarthr-ui/issues/5192)) ([2af1c20](https://github.com/kufu/smarthr-ui/commit/2af1c20cf5cbab08e58caa0917ad546b62ba49ed))
* **ModelessDialog:** modeless dialog閉じたときのフォーカス処理修正 ([#5177](https://github.com/kufu/smarthr-ui/issues/5177)) ([1590159](https://github.com/kufu/smarthr-ui/commit/15901594157eb4ecea0667dc492a5f0292bb3abe))
* **Textarea:** 最大文字数を超えたエラーを色以外でも表現する ([#5084](https://github.com/kufu/smarthr-ui/issues/5084)) ([0cc1ab4](https://github.com/kufu/smarthr-ui/commit/0cc1ab4813f7c7c363d568e225d335619d207779))

### [62.2.2](https://github.com/kufu/smarthr-ui/compare/v62.2.1...v62.2.2) (2024-12-18)


### Bug Fixes

* **Th:** ソートアイコンが左寄せになっていたのを修正 ([#5205](https://github.com/kufu/smarthr-ui/issues/5205)) ([85a29ec](https://github.com/kufu/smarthr-ui/commit/85a29ece8ad4ec522f01eee27414aaada7c93fe7))

### [62.2.1](https://github.com/kufu/smarthr-ui/compare/v62.2.0...v62.2.1) (2024-12-17)


### Bug Fixes

* **EmptyTableBody:** 文字列が中央揃えになるよう修正 ([#5186](https://github.com/kufu/smarthr-ui/issues/5186)) ([d10d1be](https://github.com/kufu/smarthr-ui/commit/d10d1be73b794ac04939ab9d3a6efd89b97fdc43))
* nanoidのバージョンを3.3.8にあげる ([#5187](https://github.com/kufu/smarthr-ui/issues/5187)) ([1af0bff](https://github.com/kufu/smarthr-ui/commit/1af0bff2446b09d84eac98974ecb2489c02fd0c4))

## [62.2.0](https://github.com/kufu/smarthr-ui/compare/v62.1.1...v62.2.0) (2024-12-10)


### Features

* Browserコンポーネントを実装 ([#5125](https://github.com/kufu/smarthr-ui/issues/5125)) ([b1a1bc6](https://github.com/kufu/smarthr-ui/commit/b1a1bc62e83d8bfa5b47cde6c4695405f362f00a))
* ほぼすべてのコンポーネントをサーバーコンポーネント内で利用できるようにする ([#5167](https://github.com/kufu/smarthr-ui/issues/5167)) ([69d74c4](https://github.com/kufu/smarthr-ui/commit/69d74c4df1a74580b2ddb4475cef7c77f4ded7dd))


### Bug Fixes

* declarationsが空配列の場合も後続の処理をスキップする ([#5182](https://github.com/kufu/smarthr-ui/issues/5182)) ([fd654f3](https://github.com/kufu/smarthr-ui/commit/fd654f30ad0e722e53068d625a2682953b50f36e))
* **DropdownMenuButton:** ボタンリストの装飾適用条件を緩和 ([#5154](https://github.com/kufu/smarthr-ui/issues/5154)) ([fe67ad9](https://github.com/kufu/smarthr-ui/commit/fe67ad9695fa2befd7e42cf2dd20b8d60824d7ea))
* **DropdownMenuGroup:** オーバーライド用のクラス名を追加 ([#5162](https://github.com/kufu/smarthr-ui/issues/5162)) ([1463828](https://github.com/kufu/smarthr-ui/commit/14638281b99c49c3df88415afc6c61ab7655ec7a))
* input[type=search] のスタイルを normalize ([#5172](https://github.com/kufu/smarthr-ui/issues/5172)) ([34ab280](https://github.com/kufu/smarthr-ui/commit/34ab280a538e0796c77840bd205421c432d5e270))

### [62.1.1](https://github.com/kufu/smarthr-ui/compare/v62.1.0...v62.1.1) (2024-12-03)


### Bug Fixes

* FilterDropdownのonApplyがsubmitキャンセルされるバグを修正 ([#5152](https://github.com/kufu/smarthr-ui/issues/5152)) ([e891740](https://github.com/kufu/smarthr-ui/commit/e8917406afb38939808b5b94be622a79dd4bf8de))

## [62.1.0](https://github.com/kufu/smarthr-ui/compare/v62.0.1...v62.1.0) (2024-11-28)


### Features

* DatetimeLocalPicker を追加 ([#5138](https://github.com/kufu/smarthr-ui/issues/5138)) ([6fc38a1](https://github.com/kufu/smarthr-ui/commit/6fc38a16222bf796a710a0d30a595e21ed22cc2e))
* **Table:** 縦線を引くための bordetType を追加、ほか ([#5144](https://github.com/kufu/smarthr-ui/issues/5144)) ([216df36](https://github.com/kufu/smarthr-ui/commit/216df366afecf4e58e71f6696276fb32d5dea5a5))


### Bug Fixes

* **DropdownMenuButton:** RemoteDialogTrigger の考慮漏れを修正 ([#5147](https://github.com/kufu/smarthr-ui/issues/5147)) ([63f209a](https://github.com/kufu/smarthr-ui/commit/63f209aad67e5d38610035e50a6b2219656d99ab))

### [62.0.1](https://github.com/kufu/smarthr-ui/compare/v62.0.0...v62.0.1) (2024-11-27)


### Bug Fixes

* **Header:** enableNew を隠す ([#5140](https://github.com/kufu/smarthr-ui/issues/5140)) ([d8168f8](https://github.com/kufu/smarthr-ui/commit/d8168f8c43a70675249f6c53b14d9250ec4373f5))

## [62.0.0](https://github.com/kufu/smarthr-ui/compare/v61.0.0...v62.0.0) (2024-11-26)


### ⚠ BREAKING CHANGES

* SSR対応や必要以上にイベントを登録しないように `useDevice` を変更した (#5119)
* **CompactInformationPanel:** コンポーネントを削除 (#5129)

### Features

* AnchorButton の disabledDetail 対応 ([#5133](https://github.com/kufu/smarthr-ui/issues/5133)) ([01c76fd](https://github.com/kufu/smarthr-ui/commit/01c76fd96e13e3228a1caae3270d0e77891ff3a0))
* **AppNavi:** 補足領域を追加 ([#5127](https://github.com/kufu/smarthr-ui/issues/5127)) ([798976f](https://github.com/kufu/smarthr-ui/commit/798976f15ed99801ffab46aca82c138df6102376))
* **CompactInformationPanel:** コンポーネントを削除 ([#5129](https://github.com/kufu/smarthr-ui/issues/5129)) ([15a0453](https://github.com/kufu/smarthr-ui/commit/15a0453bb2d2767dffc38008fc92b3d941f6dbb2))
* DropdownMenuGroup を追加 ([#5115](https://github.com/kufu/smarthr-ui/issues/5115)) ([3026b20](https://github.com/kufu/smarthr-ui/commit/3026b2086dfa9856f14395b65ec0af01ca6c6de9))
* 新 Header 切り替えフラグを追加 ([#5083](https://github.com/kufu/smarthr-ui/issues/5083)) ([58caa90](https://github.com/kufu/smarthr-ui/commit/58caa90637b7532d6a9787791e3ba00963598145))


### Bug Fixes

* **Button:** disabled の説明が不用意に折り返されないように見直し ([#5132](https://github.com/kufu/smarthr-ui/issues/5132)) ([5b24fda](https://github.com/kufu/smarthr-ui/commit/5b24fdadb280c3e5419e28c0aaf7a28821e23101))
* eslintのwarningを解消する ([#5117](https://github.com/kufu/smarthr-ui/issues/5117)) ([e5646bf](https://github.com/kufu/smarthr-ui/commit/e5646bf249cdf635a8e03dfe8ac681bbe108fcee))
* FilterDropdownをformでマークアップする ([#5126](https://github.com/kufu/smarthr-ui/issues/5126)) ([a19e54a](https://github.com/kufu/smarthr-ui/commit/a19e54a92d7041b248e8db72127e86b9c8df3770))
* SSR対応や必要以上にイベントを登録しないように `useDevice` を変更した ([#5119](https://github.com/kufu/smarthr-ui/issues/5119)) ([893421a](https://github.com/kufu/smarthr-ui/commit/893421a2d35ee1d5a3a8fed357f46215ac41615c))

## [61.0.0](https://github.com/kufu/smarthr-ui/compare/v60.1.1...v61.0.0) (2024-11-20)


### ⚠ BREAKING CHANGES

* **FloatArea:** fixed と top、width を削除 (#5099)

### Features

* **FloatArea:** fixed と top、width を削除 ([#5099](https://github.com/kufu/smarthr-ui/issues/5099)) ([5650cb5](https://github.com/kufu/smarthr-ui/commit/5650cb5f3a413c6904ef772472b94e71dd3d13ab))
* **Icon:** FaArrowRightArrowLeft を追加 ([#5114](https://github.com/kufu/smarthr-ui/issues/5114)) ([e4dff72](https://github.com/kufu/smarthr-ui/commit/e4dff721486676fb8ca20d1fcbe78e948f8d7d3c))
* レイアウト系コンポーネントをサーバーコンポーネント内でも利用できるようにする ([#5071](https://github.com/kufu/smarthr-ui/issues/5071)) ([135daaf](https://github.com/kufu/smarthr-ui/commit/135daaf47b1173c831d03d261ddd4387293c4273))

### [60.1.1](https://github.com/kufu/smarthr-ui/compare/v60.1.0...v60.1.1) (2024-11-13)


### Bug Fixes

* **BottomFixedArea:** deprecated ([#5098](https://github.com/kufu/smarthr-ui/issues/5098)) ([71b08a0](https://github.com/kufu/smarthr-ui/commit/71b08a0a0e572b4abab01d54d9d876adce6e38ef))
* **DefinitionList:** children に null が渡ってきた場合の不具合を修正 ([#5105](https://github.com/kufu/smarthr-ui/issues/5105)) ([fbc2902](https://github.com/kufu/smarthr-ui/commit/fbc2902b66e8867eeea2bac969f6ed55fc0aa190))

## [60.1.0](https://github.com/kufu/smarthr-ui/compare/v60.0.1...v60.1.0) (2024-11-13)


### Features

* **DefinitionList:** Composition できるように修正 ([#5094](https://github.com/kufu/smarthr-ui/issues/5094)) ([e888f0a](https://github.com/kufu/smarthr-ui/commit/e888f0a90d56d32608036582e133e736ca43266a))
* **InformationPanel:** bold を追加しつつ装飾を見直し ([#5075](https://github.com/kufu/smarthr-ui/issues/5075)) ([e27744d](https://github.com/kufu/smarthr-ui/commit/e27744dd22eb6fe2b08abfa90567b36a0ad41abc))


### Bug Fixes

* **AccordionPanelTrigger:** disabled な装飾を追加 ([#5086](https://github.com/kufu/smarthr-ui/issues/5086)) ([c13b38c](https://github.com/kufu/smarthr-ui/commit/c13b38cf02c51ff036c3ff24fcf3f591062a55e5))
* **AccordionPanelTrigger:** キャレットが shrink してしまう不具合を修正 ([#5101](https://github.com/kufu/smarthr-ui/issues/5101)) ([f27862f](https://github.com/kufu/smarthr-ui/commit/f27862f48524ba91e8eb5c642f83eaee81ac0d40))
* DropdownContentの最後の要素でTabを押したときDropdownを閉じる ([#5070](https://github.com/kufu/smarthr-ui/issues/5070)) ([ceaf059](https://github.com/kufu/smarthr-ui/commit/ceaf059f289074de59ac681477d2300c40c4363d))
* **InputFile:** disabled の装飾を修正 ([#5085](https://github.com/kufu/smarthr-ui/issues/5085)) ([e9e0af1](https://github.com/kufu/smarthr-ui/commit/e9e0af141539c2daf181824da435c2c61454515a))
* **ModelessDialog:** ヘッダー部にキーボードフォーカスが当たると文字列が消えてしまう不具合を修正 ([#5090](https://github.com/kufu/smarthr-ui/issues/5090)) ([7765378](https://github.com/kufu/smarthr-ui/commit/77653786d55d8d01dae8da0d998758098db209db))

### [60.0.1](https://github.com/kufu/smarthr-ui/compare/v60.0.0...v60.0.1) (2024-11-05)


### Bug Fixes

* FloatArea の z-index を見直し ([#5066](https://github.com/kufu/smarthr-ui/issues/5066)) ([befa773](https://github.com/kufu/smarthr-ui/commit/befa7738d2af8969f40a4e862766081d9c530832))
* FormControl内のInputFileのアクセシブルネームに可視ラベルを含める ([#5056](https://github.com/kufu/smarthr-ui/issues/5056)) ([b8a69db](https://github.com/kufu/smarthr-ui/commit/b8a69db9e723b6be1b57221c6b33cb9d95d97714))
* TabItem に disabledDetail があるときのフォーカスリングを修正 ([#5057](https://github.com/kufu/smarthr-ui/issues/5057)) ([236a744](https://github.com/kufu/smarthr-ui/commit/236a744d82b1098dc67d2ab5b1e0031e3456e648))

## [60.0.0](https://github.com/kufu/smarthr-ui/compare/v59.0.0...v60.0.0) (2024-10-29)


### ⚠ BREAKING CHANGES

* TimePicker/MonthPickerにtypeを指定できないようにする (#5051)

### Features

* 月選択UI (`MonthPicker`) を追加したい ([#5030](https://github.com/kufu/smarthr-ui/issues/5030)) ([f0c7dbe](https://github.com/kufu/smarthr-ui/commit/f0c7dbe3682b5df84eb02b5267bf0df380bc1ee0))


### Bug Fixes

* Comboboxの選択肢表示位置がズレてしまう問題を修正 ([#5047](https://github.com/kufu/smarthr-ui/issues/5047)) ([4b030cc](https://github.com/kufu/smarthr-ui/commit/4b030ccbd8789af1de11979c9c3f0b9e045c0106))
* ModelessDialog のグラブ領域を修正 ([#5055](https://github.com/kufu/smarthr-ui/issues/5055)) ([0635680](https://github.com/kufu/smarthr-ui/commit/063568068b8bad4f8e358ae64cddf60a47ea8e3e))
* SearchInput に幅があたらない不具合を修正 ([#5036](https://github.com/kufu/smarthr-ui/issues/5036)) ([95eca0b](https://github.com/kufu/smarthr-ui/commit/95eca0b6a10eb8c609c8a520c5e458263283575b))
* **Switch:** 未選択時のコントラスト比を 3:1 確保する ([#5027](https://github.com/kufu/smarthr-ui/issues/5027)) ([f109afa](https://github.com/kufu/smarthr-ui/commit/f109afa8083d3ae4623e6f95c37e8be30135f488))
* TabBar が margin を持たないように修正 ([#5054](https://github.com/kufu/smarthr-ui/issues/5054)) ([032f9b7](https://github.com/kufu/smarthr-ui/commit/032f9b7ff04c4069d5f5a99fa6e0db1028601546))
* TimePicker/MonthPickerにtypeを指定できないようにする ([#5051](https://github.com/kufu/smarthr-ui/issues/5051)) ([c109eff](https://github.com/kufu/smarthr-ui/commit/c109eff6f709fe29544cad5aab340a04c29b66eb))

## [59.0.0](https://github.com/kufu/smarthr-ui/compare/v58.1.2...v59.0.0) (2024-10-22)


### ⚠ BREAKING CHANGES

* DropdownScrollArea と DropdownContent の scrollable を削除 (#5000)

### Features

* WakuWakuButton を追加 ([#5018](https://github.com/kufu/smarthr-ui/issues/5018)) ([ba5df40](https://github.com/kufu/smarthr-ui/commit/ba5df408774b751759775c8d679ff60dd5249b92))
* 一括選択のチェックボックスに可視のラベルを追加 ([#4149](https://github.com/kufu/smarthr-ui/issues/4149)) ([cfd9fb8](https://github.com/kufu/smarthr-ui/commit/cfd9fb833c6eb5225758b4c677f73d6672fa2cb9))


### Bug Fixes

* AppNaviDropdown の deprecated を削除 ([#5024](https://github.com/kufu/smarthr-ui/issues/5024)) ([b8d004e](https://github.com/kufu/smarthr-ui/commit/b8d004e5e6c363b7d7c39ba45712da5dc5aec2b9))
* DropdownScrollArea と DropdownContent の scrollable を削除 ([#5000](https://github.com/kufu/smarthr-ui/issues/5000)) ([b6f6548](https://github.com/kufu/smarthr-ui/commit/b6f65486b127f34e84295544fac3eed4df315f09))
* **LanguageSwitcher:** スクリーンリーダーで各言語のリンクを正しく読み上げられるようにlang属性を追加 ([#5002](https://github.com/kufu/smarthr-ui/issues/5002)) ([e211233](https://github.com/kufu/smarthr-ui/commit/e211233710399e52f12a20d00ad1c256f0685a8d))
* Loaderの表示遅延処理を削除する ([#5003](https://github.com/kufu/smarthr-ui/issues/5003)) ([8025cc3](https://github.com/kufu/smarthr-ui/commit/8025cc3ab5e9080b82597555859851b0361a568a))
* レイアウトコンポーネントなどと StyledComponent を組み合わせた場合に、見出しレベルの自動設定が機能しない不具合を修正 ([#5028](https://github.com/kufu/smarthr-ui/issues/5028)) ([950b06b](https://github.com/kufu/smarthr-ui/commit/950b06b718998eeba9c90506f7e616ca40ede783))

### [58.1.2](https://github.com/kufu/smarthr-ui/compare/v58.1.1...v58.1.2) (2024-10-15)


### Bug Fixes

* AppNaviDropdownMenuButton の current 装飾ロジックを見直し ([#4971](https://github.com/kufu/smarthr-ui/issues/4971)) ([9081990](https://github.com/kufu/smarthr-ui/commit/90819907e703fcdb7a3a08dc4c438e43c5870fae))

### [58.1.1](https://github.com/kufu/smarthr-ui/compare/v58.1.0...v58.1.1) (2024-10-09)


### Bug Fixes

* ModelessDialog に渡した className が当たる場所を変更 ([#4978](https://github.com/kufu/smarthr-ui/issues/4978)) ([cdc7e4e](https://github.com/kufu/smarthr-ui/commit/cdc7e4e5fa133320161f4a54e7729d672710ec94))
* SearchInputのwrapperであるlabel要素に対してwidthを指定する ([#4961](https://github.com/kufu/smarthr-ui/issues/4961)) ([7d6aea3](https://github.com/kufu/smarthr-ui/commit/7d6aea3d8e95a4e3fd8e488c68caf91ed21045fb))

## [58.1.0](https://github.com/kufu/smarthr-ui/compare/v58.0.3...v58.1.0) (2024-10-01)


### Features

* AppNaviAnchorにelementAsのpropsを追加 ([#4955](https://github.com/kufu/smarthr-ui/issues/4955)) ([ad680c3](https://github.com/kufu/smarthr-ui/commit/ad680c3dd6dfac5d232a95edb250d34e0ad8e047))
* FormControlのエラー表示設定方法を変更し、より確実に設定されるように修正する ([#4925](https://github.com/kufu/smarthr-ui/issues/4925)) ([e16aa25](https://github.com/kufu/smarthr-ui/commit/e16aa2526cb6bb4a3f88e969ddf320d9ddefd6f0))


### Bug Fixes

* **DropZone:** ドラッグ＆ドロップ時に選択したファイルがFormDataに格納されるようにした ([#4964](https://github.com/kufu/smarthr-ui/issues/4964)) ([53775fb](https://github.com/kufu/smarthr-ui/commit/53775fb8b9f01910b760f8711067345730f2649e))

### [58.0.3](https://github.com/kufu/smarthr-ui/compare/v58.0.2...v58.0.3) (2024-09-25)


### Bug Fixes

* **RadioButton:** 外部からのidをdefaultIdより優先するように修正 ([#4948](https://github.com/kufu/smarthr-ui/issues/4948)) ([26f689a](https://github.com/kufu/smarthr-ui/commit/26f689a3aeeec2c9a55af37b60ae9542716c7839))

### [58.0.2](https://github.com/kufu/smarthr-ui/compare/v58.0.1...v58.0.2) (2024-09-24)


### Bug Fixes

* FormControlのlabel自動紐づけが不要な場合の対応を追加 ([#4918](https://github.com/kufu/smarthr-ui/issues/4918)) ([2c17a17](https://github.com/kufu/smarthr-ui/commit/2c17a17648547687d1450a22ecd43bd48e27542e))
* ModelessDialog に指定した幅や高さを超えて resize できるように修正 ([#4937](https://github.com/kufu/smarthr-ui/issues/4937)) ([e707dbe](https://github.com/kufu/smarthr-ui/commit/e707dbea6220b089ea72cd49e65b3ef99aa24219))

### [58.0.1](https://github.com/kufu/smarthr-ui/compare/v58.0.0...v58.0.1) (2024-09-18)


### Bug Fixes

* ダイアログの背景がスクロールに依ってズレる不具合を修正 ([#4933](https://github.com/kufu/smarthr-ui/issues/4933)) ([cf5ea5f](https://github.com/kufu/smarthr-ui/commit/cf5ea5fd55b7d5c522fd59c418789f19e2686212))

## [58.0.0](https://github.com/kufu/smarthr-ui/compare/v57.1.0...v58.0.0) (2024-09-17)


### ⚠ BREAKING CHANGES

* useId の独自実装を削除し、React 18 未満のサポートを終了する (#4920)
* Combobox の inputAttributes を消し、input に直接渡すように修正 (#4911)

### Features

* AnchorButtonをnext/linkなどのラップされたコンポーネントに対応 ([#4901](https://github.com/kufu/smarthr-ui/issues/4901)) ([a07d257](https://github.com/kufu/smarthr-ui/commit/a07d2573bff0326cdc959070316de118aec11150))
* Combobox の inputAttributes を消し、input に直接渡すように修正 ([#4911](https://github.com/kufu/smarthr-ui/issues/4911)) ([8b9f611](https://github.com/kufu/smarthr-ui/commit/8b9f6118bbb4a0357f7dfda512afabfc63796c16))
* FormControlのlabelとchildren内のinputの紐づけ方を変更する ([#4894](https://github.com/kufu/smarthr-ui/issues/4894)) ([593ba25](https://github.com/kufu/smarthr-ui/commit/593ba2537bcf6490f797a859af4c6cf4e81b56c8))
* useId の独自実装を削除し、React 18 未満のサポートを終了する ([#4920](https://github.com/kufu/smarthr-ui/issues/4920)) ([28e590e](https://github.com/kufu/smarthr-ui/commit/28e590ed702660a74e136d982b7d3ca9bcae8314))


### Bug Fixes

* SideMenuのPropsにchildrenを追加 ([#4919](https://github.com/kufu/smarthr-ui/issues/4919)) ([51dbdb8](https://github.com/kufu/smarthr-ui/commit/51dbdb86fdb69b6decdbeb4347232c9fd7a89cc7))
* Table コンポーネントの使われていない記述を削除 ([#4921](https://github.com/kufu/smarthr-ui/issues/4921)) ([fe3e56f](https://github.com/kufu/smarthr-ui/commit/fe3e56fd95d1b802ce15114bf1e1962a847ff715))
* Textareaの文字数カウンタをonChangeで処理するように修正 ([#4916](https://github.com/kufu/smarthr-ui/issues/4916)) ([a054e07](https://github.com/kufu/smarthr-ui/commit/a054e07c7a66f496b670e8ca855c5d0f8fe891ea))

## [57.1.0](https://github.com/kufu/smarthr-ui/compare/v57.0.0...v57.1.0) (2024-09-11)


### Features

* ファイル系アイコンを追加 ([#4905](https://github.com/kufu/smarthr-ui/issues/4905)) ([c8f3d09](https://github.com/kufu/smarthr-ui/commit/c8f3d09665972c0f2de795f0ebc18782c5ce2e57))


### Bug Fixes

* Dialog 背景に z-index を追加 ([#4910](https://github.com/kufu/smarthr-ui/issues/4910)) ([1039225](https://github.com/kufu/smarthr-ui/commit/103922566a7a6465b8f849e7beda25244fc44e1e))

## [57.0.0](https://github.com/kufu/smarthr-ui/compare/v56.0.1...v57.0.0) (2024-09-10)


### ⚠ BREAKING CHANGES

* SideMenuを実装 (#4895)
* Dialog の位置指定を消し、スタイリングを見直し (#4848)

### Features

* AppNavi を再設計 ([#4823](https://github.com/kufu/smarthr-ui/issues/4823)) ([f64fbe5](https://github.com/kufu/smarthr-ui/commit/f64fbe590f787eca34b93ceb676c79258c8b4b40))
* Dialog の位置指定を消し、スタイリングを見直し ([#4848](https://github.com/kufu/smarthr-ui/issues/4848)) ([25d83ec](https://github.com/kufu/smarthr-ui/commit/25d83ec6b0633aba4dc800b3e769d7de66bb5d42))
* ModelessDialog をリサイズ可能にするオプションを追加 ([#4904](https://github.com/kufu/smarthr-ui/issues/4904)) ([01d127a](https://github.com/kufu/smarthr-ui/commit/01d127a4888f5698b2bf17be855ce1e985b575ea))
* SideMenuを実装 ([#4895](https://github.com/kufu/smarthr-ui/issues/4895)) ([b02531a](https://github.com/kufu/smarthr-ui/commit/b02531a3d00e415bce37b26c4950fe37028a21cd))
* Switchのchildrenを必須にし、label要素として紐づけることでa11yを改善する ([#4874](https://github.com/kufu/smarthr-ui/issues/4874)) ([eb3b2c0](https://github.com/kufu/smarthr-ui/commit/eb3b2c08ce30716758b97556326fce8c26eb4218))


### Bug Fixes

* AccordionPanelのタイトルのline-heightをTIGHTに修正 ([#4897](https://github.com/kufu/smarthr-ui/issues/4897)) ([5aaf6f5](https://github.com/kufu/smarthr-ui/commit/5aaf6f5e69d3547a14047500fec769fe24b09dc4))
* DropdownMenuButtonで矢印キーを押してフォーカスを移動できる ([#4902](https://github.com/kufu/smarthr-ui/issues/4902)) ([c2657b0](https://github.com/kufu/smarthr-ui/commit/c2657b050fefd9a7575b65f0cccaa070de4f4cd8))

### [56.0.1](https://github.com/kufu/smarthr-ui/compare/v56.0.0...v56.0.1) (2024-09-03)


### Bug Fixes

* **SectioningContent:** refが要素に渡るように修正 ([#4882](https://github.com/kufu/smarthr-ui/issues/4882)) ([126a0db](https://github.com/kufu/smarthr-ui/commit/126a0db2599afb6c32adb838ba800336be792efd))
* TimePicker[disabled] のテキストカラーを修正した ([#4880](https://github.com/kufu/smarthr-ui/issues/4880)) ([7e27441](https://github.com/kufu/smarthr-ui/commit/7e27441c9ad91d6503a92e2902be1208c240995b))

## [56.0.0](https://github.com/kufu/smarthr-ui/compare/v55.1.0...v56.0.0) (2024-08-27)


### ⚠ BREAKING CHANGES

* FormControl から disabled を消す (#4845)

### Features

* **Icon:** `FaEnvelopeIcon` を追加 ([#4849](https://github.com/kufu/smarthr-ui/issues/4849)) ([eb70b74](https://github.com/kufu/smarthr-ui/commit/eb70b74ab434c96a0e6a30d53627e3e7e4200afa))
* TextLinkをnext/linkなどのラップされたコンポーネントに対応 ([#4867](https://github.com/kufu/smarthr-ui/issues/4867)) ([68cf805](https://github.com/kufu/smarthr-ui/commit/68cf805826f131ab68b7c15451455bb708b50e51))
* TimePickerに様々な状態に応じたスタイルをあてたい ([#4858](https://github.com/kufu/smarthr-ui/issues/4858)) ([c897dc6](https://github.com/kufu/smarthr-ui/commit/c897dc6edf0dc2d5c4442135ad4471720c2cf51f))


### Bug Fixes

* DropdownMenuButtonのlabelに指定したアイコンが上下反転しないようにしたい ([#4851](https://github.com/kufu/smarthr-ui/issues/4851)) ([1798960](https://github.com/kufu/smarthr-ui/commit/1798960069e384625e03687a80198961c2aa5a46))
* FormControl から disabled を消す ([#4845](https://github.com/kufu/smarthr-ui/issues/4845)) ([0ae399f](https://github.com/kufu/smarthr-ui/commit/0ae399fb5ad0b6a598d0f5f2eb97ed1320c35d4c))
* **TabBar:** suffixにテキストのスタイルが継承されないように修正 ([#4857](https://github.com/kufu/smarthr-ui/issues/4857)) ([9a2859f](https://github.com/kufu/smarthr-ui/commit/9a2859f86cbc9aae09c64bf804440535892c9104))

## [55.1.0](https://github.com/kufu/smarthr-ui/compare/v55.0.0...v55.1.0) (2024-08-13)


### Features

* UpwardLink を追加 ([#4828](https://github.com/kufu/smarthr-ui/issues/4828)) ([7790bd2](https://github.com/kufu/smarthr-ui/commit/7790bd2e84e54559f57da12a245893de5a17232d))


### Bug Fixes

* body の base スタイルに約物を詰めないよう指定 ([#4833](https://github.com/kufu/smarthr-ui/issues/4833)) ([5767718](https://github.com/kufu/smarthr-ui/commit/57677181af9ecd20b99d6f6d708cb88549d36076))
* Button コンポーネントが disabled/loading の場合も onClick イベントがバブリングしてしまう問題を修正 ([#4832](https://github.com/kufu/smarthr-ui/issues/4832)) ([ddadb1b](https://github.com/kufu/smarthr-ui/commit/ddadb1b6d94d94ea1bc9e72c87ae30f0e98eb3a1))
* Tooltip メッセージが機械側に過足提供していたので修正 ([#4827](https://github.com/kufu/smarthr-ui/issues/4827)) ([53b01e0](https://github.com/kufu/smarthr-ui/commit/53b01e08407f5680296413ae09b680d69cc36e5f))

## [55.0.0](https://github.com/kufu/smarthr-ui/compare/v54.1.0...v55.0.0) (2024-08-06)


### ⚠ BREAKING CHANGES

* FlashMessageList を削除 (#4822)
* SearchInput コンポーネントから onClickClear オプションを削除 (#4818)

### Features

* FlashMessageList を削除 ([#4822](https://github.com/kufu/smarthr-ui/issues/4822)) ([b1bcd98](https://github.com/kufu/smarthr-ui/commit/b1bcd983ddbd6613c2a22f9ac6e1827038d79bcd))
* SearchInput コンポーネントから onClickClear オプションを削除 ([#4818](https://github.com/kufu/smarthr-ui/issues/4818)) ([1712740](https://github.com/kufu/smarthr-ui/commit/1712740e8a6f66b4438e45537bd3996269f4f0d9))
* Stepper を追加 ([#4817](https://github.com/kufu/smarthr-ui/issues/4817)) ([f66b70d](https://github.com/kufu/smarthr-ui/commit/f66b70dfe883df11205a1a79e91b0bbaac1e3aea))
* TimePicker を追加 ([#4821](https://github.com/kufu/smarthr-ui/issues/4821)) ([3f32ec5](https://github.com/kufu/smarthr-ui/commit/3f32ec54882d0cfdd8a9a23341afc7bf44b0f2c1))


### Bug Fixes

* UnstyledButton のデフォルト cursor を pointer に変更 ([#4824](https://github.com/kufu/smarthr-ui/issues/4824)) ([fab5f5b](https://github.com/kufu/smarthr-ui/commit/fab5f5bf490764f6514d7caf49fadfd390909da4))

## [54.1.0](https://github.com/kufu/smarthr-ui/compare/v54.0.0...v54.1.0) (2024-07-30)


### Features

* TabItem に suffix と disabled な理由を渡せるように修正 ([#4804](https://github.com/kufu/smarthr-ui/issues/4804)) ([af520c4](https://github.com/kufu/smarthr-ui/commit/af520c49ad0c8577b230de7c98750dc6f9d1931a))


### Bug Fixes

* AppNavi 内の StatusLabel が潰れないように修正 ([#4808](https://github.com/kufu/smarthr-ui/issues/4808)) ([bbbe499](https://github.com/kufu/smarthr-ui/commit/bbbe499b38b94491e0b12114d3ac1cbe6a09703b))
* TabBar 内の Tooltip 縦位置を自動調整に変更 ([#4809](https://github.com/kufu/smarthr-ui/issues/4809)) ([6650bcb](https://github.com/kufu/smarthr-ui/commit/6650bcb71e297f6d82f327b274452bcb35d619c6))
* tailwind-merge に prefix を追加 ([#4798](https://github.com/kufu/smarthr-ui/issues/4798)) ([75d34ca](https://github.com/kufu/smarthr-ui/commit/75d34ca563f1e59deee82d3b3636a63b9e34d68d))

## [54.0.0](https://github.com/kufu/smarthr-ui/compare/v53.1.0...v54.0.0) (2024-07-23)


### ⚠ BREAKING CHANGES

* Tooltipのmessageを常にhtml上に存在するように修正する (#4788)

### Features

* Loaderを200ms経過後に表示する ([#4723](https://github.com/kufu/smarthr-ui/issues/4723)) ([bb5d1a1](https://github.com/kufu/smarthr-ui/commit/bb5d1a1167a760bdd75298fe843f4a0070dd7de9)), closes [#4787](https://github.com/kufu/smarthr-ui/issues/4787)
* useDevice を追加 ([#4781](https://github.com/kufu/smarthr-ui/issues/4781)) ([8a4269e](https://github.com/kufu/smarthr-ui/commit/8a4269e77a3c461c2202f177aed41b077309a542))


### Bug Fixes

* **LineClamp:** 表示されている行数が最大行数以下のときにTooltipを表示しないように修正 ([#4710](https://github.com/kufu/smarthr-ui/issues/4710)) ([544465d](https://github.com/kufu/smarthr-ui/commit/544465d59dbb6f67363cf9154f9ec990e6c8cf02))
* ModelessDialogマウント時の警告を消したい ([#4790](https://github.com/kufu/smarthr-ui/issues/4790)) ([e660533](https://github.com/kufu/smarthr-ui/commit/e66053303c479b6b641060d0ee664c8009044cbe))
* Tooltipのmessageを常にhtml上に存在するように修正する ([#4788](https://github.com/kufu/smarthr-ui/issues/4788)) ([5142205](https://github.com/kufu/smarthr-ui/commit/5142205da5ecaba7c7681744f9f2b362ebd7dcd6))
* ソートできる Th に `cursor: pointer` を当てた ([#4773](https://github.com/kufu/smarthr-ui/issues/4773)) ([a55c48e](https://github.com/kufu/smarthr-ui/commit/a55c48e4c2eb9fa50c6dc2c40c7cbd25826c90fb))

## [53.1.0](https://github.com/kufu/smarthr-ui/compare/v53.0.0...v53.1.0) (2024-07-16)


### Features

* DatePicker に onBlur を渡せるように修正 ([#4770](https://github.com/kufu/smarthr-ui/issues/4770)) ([0422440](https://github.com/kufu/smarthr-ui/commit/04224408824ee6afd8459a17b086be2bf01ee398))
* Icon に FaTableColumns を 追加 ([#4776](https://github.com/kufu/smarthr-ui/issues/4776)) ([a9d43c8](https://github.com/kufu/smarthr-ui/commit/a9d43c8ddc55d0bb3fd339e605bf549c3bc64441))


### Bug Fixes

* AccordionPanel 開閉時にコンソールエラーが発生する問題を修正 ([#4777](https://github.com/kufu/smarthr-ui/issues/4777)) ([25f8f83](https://github.com/kufu/smarthr-ui/commit/25f8f83686768f63aba6d4a63ed346827a5bf8af))
* Dialog 開閉時にコンソールエラーが発生する問題を修正 ([#4778](https://github.com/kufu/smarthr-ui/issues/4778)) ([8b5f3ae](https://github.com/kufu/smarthr-ui/commit/8b5f3ae5153a967c05ef9bdcd3e8d7402d91f232))
* titleCheck action の script injection 対策 ([#4771](https://github.com/kufu/smarthr-ui/issues/4771)) ([51bdca1](https://github.com/kufu/smarthr-ui/commit/51bdca1610e12466b28b345ce6d3e6f725d0b92c))

## [53.0.0](https://github.com/kufu/smarthr-ui/compare/v52.2.0...v53.0.0) (2024-07-09)


### ⚠ BREAKING CHANGES

* FilterDropdownのhasStatusText propsをOmitする (#4747)

### Features

* FilterDropdownのhasStatusText propsをOmitする ([#4747](https://github.com/kufu/smarthr-ui/issues/4747)) ([cb11898](https://github.com/kufu/smarthr-ui/commit/cb11898642acefd82e7e018583f3569425a2afb1))
* Table に table-layout 相当の props を追加 ほか ([#4757](https://github.com/kufu/smarthr-ui/issues/4757)) ([35db275](https://github.com/kufu/smarthr-ui/commit/35db2757fb6c77b3a9113f6f237711ab5f1fba49))


### Bug Fixes

* Base 上に置いた AccordionPanel のフォーカスリングが出ない不具合を修正 ほか ([#4758](https://github.com/kufu/smarthr-ui/issues/4758)) ([e60cb7d](https://github.com/kufu/smarthr-ui/commit/e60cb7de5be4347d5590cd5ee087adcbf1fe917d))

## [52.2.0](https://github.com/kufu/smarthr-ui/compare/v52.1.0...v52.2.0) (2024-07-02)


### Features

* FormControl / Fieldset 内における入力要素の error 状態紐づけ制御用 props を足す ([#4748](https://github.com/kufu/smarthr-ui/issues/4748)) ([8737a75](https://github.com/kufu/smarthr-ui/commit/8737a757eb2b8223aa35adda4fed9a3349cdce51))


### Bug Fixes

* AccordionPanel がデフォルトで複数パネル開く設定に変更 ([#4745](https://github.com/kufu/smarthr-ui/issues/4745)) ([9beb511](https://github.com/kufu/smarthr-ui/commit/9beb511b2e307eb372a77e39670b4dece6ed20bc))
* Button を loading 状態に切り替えるとフォーカスが外れてしまう問題の修正 ([#4684](https://github.com/kufu/smarthr-ui/issues/4684)) ([945ca95](https://github.com/kufu/smarthr-ui/commit/945ca957fe3f0ab6f8f83f378b8627b4035b66e3)), closes [#4744](https://github.com/kufu/smarthr-ui/issues/4744)
* InformationPanel の開閉ボタンはデフォルトなしにする ([#4746](https://github.com/kufu/smarthr-ui/issues/4746)) ([0cca297](https://github.com/kufu/smarthr-ui/commit/0cca297133d2d429620d46e12992e9fab052f667))
* TextLink に color を指定できないように閉じる ([#4752](https://github.com/kufu/smarthr-ui/issues/4752)) ([4363383](https://github.com/kufu/smarthr-ui/commit/43633830d06dc0e9162ecdc7769119afa7d6bea7))

## [52.1.0](https://github.com/kufu/smarthr-ui/compare/v52.0.1...v52.1.0) (2024-06-25)


### Features

* Dropdown 及び FilterDropdown に onOpen/onClose オプションを追加する ([#4722](https://github.com/kufu/smarthr-ui/issues/4722)) ([acf3642](https://github.com/kufu/smarthr-ui/commit/acf364259b1bbb34bef7275b8377c310d49c2e95))
* Thumbtack アイコンを追加 ([#4737](https://github.com/kufu/smarthr-ui/issues/4737)) ([5d8b9cc](https://github.com/kufu/smarthr-ui/commit/5d8b9cc09981dce992a93ab37a096dc08a836e40))


### Bug Fixes

* Heading と Text の相互参照をなくして Text が Heading に依存しないようにする ([#4732](https://github.com/kufu/smarthr-ui/issues/4732)) ([d21c888](https://github.com/kufu/smarthr-ui/commit/d21c8881b933cd3674fc931af36bfafbb8498a6b))

### [52.0.1](https://github.com/kufu/smarthr-ui/compare/v52.0.0...v52.0.1) (2024-06-21)

## [52.0.0](https://github.com/kufu/smarthr-ui/compare/v51.2.0...v52.0.0) (2024-06-18)


### ⚠ BREAKING CHANGES

* ErrorScreen の `footer` props を omit する (#4714)

### Features

* anchor系コンポーネントがtarget属性を持つ場合、rel属性を自動設定する ([#4720](https://github.com/kufu/smarthr-ui/issues/4720)) ([46e4200](https://github.com/kufu/smarthr-ui/commit/46e42002d13a90888994dbee2413ade8ce133498))
* ErrorScreen の `footer` props を omit する ([#4714](https://github.com/kufu/smarthr-ui/issues/4714)) ([953d689](https://github.com/kufu/smarthr-ui/commit/953d689cf5115523e41812139ae9df0d1eb54b70))


### Bug Fixes

* PageCounter コンポーネントの decorators の型を修正 ([#4717](https://github.com/kufu/smarthr-ui/issues/4717)) ([4fce9f4](https://github.com/kufu/smarthr-ui/commit/4fce9f4c847df521dcf147d0dcbdb5f82c1af3eb))
* Storybook 上で props のドキュメントが表示されない問題を修正 ([#4719](https://github.com/kufu/smarthr-ui/issues/4719)) ([7a634ae](https://github.com/kufu/smarthr-ui/commit/7a634ae9ed2ae6aa3c559f1bc2cc6a14902bda78))
* Tooltip に入れ子にした要素のフォーカスリングが隠れてしまう問題を解消する ([#4694](https://github.com/kufu/smarthr-ui/issues/4694)) ([428cab6](https://github.com/kufu/smarthr-ui/commit/428cab6420397063ae5d074b804a61beaab58615))

## [51.2.0](https://github.com/kufu/smarthr-ui/compare/v51.1.1...v51.2.0) (2024-06-11)


### Features

* PageCounterのレイアウトを変更 ([#4685](https://github.com/kufu/smarthr-ui/issues/4685)) ([e864580](https://github.com/kufu/smarthr-ui/commit/e864580b69047316dda14574886fd0dacd8e013d))


### Bug Fixes

* **Balloon:** Safariで影の表示が崩れるバグを修正 ([#4697](https://github.com/kufu/smarthr-ui/issues/4697)) ([ffd29a8](https://github.com/kufu/smarthr-ui/commit/ffd29a8aafdbcc5a13ce0abd668ac605ad7dc17b))

### [51.1.1](https://github.com/kufu/smarthr-ui/compare/v51.1.0...v51.1.1) (2024-06-05)


### Bug Fixes

* iOS系端末の場合、Select, Radio系入力要素にrequired属性を設定しないように変更 ([#4660](https://github.com/kufu/smarthr-ui/issues/4660)) ([9096449](https://github.com/kufu/smarthr-ui/commit/9096449e5d23178ad60df2ccd40dd19d0678feb0))
* 背景色として使う可能性のない色を bgColor 関連 props から消す ([#4688](https://github.com/kufu/smarthr-ui/issues/4688)) ([3c9954d](https://github.com/kufu/smarthr-ui/commit/3c9954d2b81669be3e6be48a02f350e4857001e4))

## [51.1.0](https://github.com/kufu/smarthr-ui/compare/v51.0.0...v51.1.0) (2024-05-28)


### Features

* SearchInput コンポーネントに onClickClear オプションを追加 ([#4635](https://github.com/kufu/smarthr-ui/issues/4635)) ([48be8b4](https://github.com/kufu/smarthr-ui/commit/48be8b414a97dfd0d917ac6ace05a6f58d46af36))
* ダイアログコンテンツに背景色とパディングを設定できるようにする ([#4677](https://github.com/kufu/smarthr-ui/issues/4677)) ([ee8dbf3](https://github.com/kufu/smarthr-ui/commit/ee8dbf3dfa297af322e41dfde4e6439b3d2fbac9))

## [51.0.0](https://github.com/kufu/smarthr-ui/compare/v50.1.0...v51.0.0) (2024-05-28)


### ⚠ BREAKING CHANGES

* AccordionPanelのアイコン無し(NoIcon)の削除を行う (#4669)

### Features

* AccordionPanelのアイコン無し(NoIcon)の削除を行う ([#4669](https://github.com/kufu/smarthr-ui/issues/4669)) ([c12824c](https://github.com/kufu/smarthr-ui/commit/c12824c65775264ad3e830f445ffbc885241df92))
* Loaderを強制カラーモードに対応 ([#4645](https://github.com/kufu/smarthr-ui/issues/4645)) ([3a00da3](https://github.com/kufu/smarthr-ui/commit/3a00da3ed83463089497fac53cbff74203cd9c3c))


### Bug Fixes

* Combobox に autocomplete が渡せない不具合を修正 ([#4664](https://github.com/kufu/smarthr-ui/issues/4664)) ([4dd2838](https://github.com/kufu/smarthr-ui/commit/4dd28388ff9d5645026d7d1868a34e418bd91dd0))
* **MultiCombobox:** 高さのガタツキを修正 ([#4665](https://github.com/kufu/smarthr-ui/issues/4665)) ([9639371](https://github.com/kufu/smarthr-ui/commit/96393715a1f9872382265d60252ad02ca7c248c1))
* RadioButtonPanel.storiesのlist-styleを修正 ([#4666](https://github.com/kufu/smarthr-ui/issues/4666)) ([c990d2a](https://github.com/kufu/smarthr-ui/commit/c990d2ad787b326d78ffc8e8d7656ea76dbb13ab))

## [50.1.0](https://github.com/kufu/smarthr-ui/compare/v50.0.0...v50.1.0) (2024-05-21)


### Features

* 言語切替UIを実装 ([#4613](https://github.com/kufu/smarthr-ui/issues/4613)) ([3b6e5f8](https://github.com/kufu/smarthr-ui/commit/3b6e5f8b5e2272fd4a405dbc6f2c8f2780eecb30))


### Bug Fixes

* **Switch:** フォーカスリングが表示されるように修正 ([#4650](https://github.com/kufu/smarthr-ui/issues/4650)) ([9ac3738](https://github.com/kufu/smarthr-ui/commit/9ac37380cb5ecbd5ae5a0928456b357ee48e9738))
* Text[styleType] の時 Heading と同等とみなし leading="TIGHT" があたるように修正 ([#4655](https://github.com/kufu/smarthr-ui/issues/4655)) ([fc93b11](https://github.com/kufu/smarthr-ui/commit/fc93b11b8ebf798a3e82e0f0b46d73847dd186ae))
* すべてのダイアログコンテンツの padding を統一 ([#4644](https://github.com/kufu/smarthr-ui/issues/4644)) ([79211b4](https://github.com/kufu/smarthr-ui/commit/79211b4d5b654d2fae0e7ee3af56eec627bbac73))

## [50.0.0](https://github.com/kufu/smarthr-ui/compare/v49.0.1...v50.0.0) (2024-05-14)


### ⚠ BREAKING CHANGES

* TextareaコンポーネントのmaxLength属性をmaxLetters属性に変更 (#4607)

### Features

* NotificationBar に読込中状態を追加 ([#4584](https://github.com/kufu/smarthr-ui/issues/4584)) ([c20e784](https://github.com/kufu/smarthr-ui/commit/c20e784724e86ec2688f607742ca15f05c926f57))


### Bug Fixes

* DefinitionListItem が空の場合に高さが潰れる欠陥を修正 ([#4639](https://github.com/kufu/smarthr-ui/issues/4639)) ([fa267f1](https://github.com/kufu/smarthr-ui/commit/fa267f1ba7e02aa651e690d554593d9fb73bd38c))
* FormControlのエラーメッセージをlive regionに変更 ([#4603](https://github.com/kufu/smarthr-ui/issues/4603)) ([2e31af8](https://github.com/kufu/smarthr-ui/commit/2e31af8e9fdfd6a59e105ccf9d731e6ce95287d5))
* TextareaコンポーネントのmaxLength属性をmaxLetters属性に変更 ([#4607](https://github.com/kufu/smarthr-ui/issues/4607)) ([c0f91cc](https://github.com/kufu/smarthr-ui/commit/c0f91ccb26981f4aa6aab1761bfeba9884d9c783))
* セル内のチェックボックスの位置を調整 ([#4640](https://github.com/kufu/smarthr-ui/issues/4640)) ([18e1f77](https://github.com/kufu/smarthr-ui/commit/18e1f7776bd68c6601c5881fded4e2a388a498e4))
* デザインシステムに準拠した文言に変更 ([#4638](https://github.com/kufu/smarthr-ui/issues/4638)) ([84c4932](https://github.com/kufu/smarthr-ui/commit/84c4932634feb8c5f540d1f0f4e5a7d08187c699))

### [49.0.1](https://github.com/kufu/smarthr-ui/compare/v49.0.0...v49.0.1) (2024-05-07)


### Bug Fixes

* CompactInformationPanel を deprecated にする ([#4622](https://github.com/kufu/smarthr-ui/issues/4622)) ([51daee5](https://github.com/kufu/smarthr-ui/commit/51daee55f4072a26a1b1fc6c369f0d7c37e25b66))

## [49.0.0](https://github.com/kufu/smarthr-ui/compare/v48.0.0...v49.0.0) (2024-04-30)


### ⚠ BREAKING CHANGES

* SectioningFragmentを削除する (#4605)

### Features

* FormDialogのonSubmitの第二引数にFormEventを渡すように修正 ([#4610](https://github.com/kufu/smarthr-ui/issues/4610)) ([05598f2](https://github.com/kufu/smarthr-ui/commit/05598f2df26f5676ccfb9d8242527f250059ca2a))
* SectioningFragmentを削除する ([#4605](https://github.com/kufu/smarthr-ui/issues/4605)) ([a3df056](https://github.com/kufu/smarthr-ui/commit/a3df056bbb5858a787869e527ee2081bc72e7305))


### Bug Fixes

* Next.js 環境で hydration error が発生する問題を修正 ([#4594](https://github.com/kufu/smarthr-ui/issues/4594)) ([9cf5329](https://github.com/kufu/smarthr-ui/commit/9cf532947527d27510117c04182362eadce6f148))

## [48.0.0](https://github.com/kufu/smarthr-ui/compare/v47.1.0...v48.0.0) (2024-04-23)


### ⚠ BREAKING CHANGES

* FormGroup と FieldSet を消す (#4587)

### Features

* Base と BaseColumn に見出しのレベル自動計算機構を追加 ([#4588](https://github.com/kufu/smarthr-ui/issues/4588)) ([833656c](https://github.com/kufu/smarthr-ui/commit/833656cacd76e33426001c916f5c72a52c5914a8))
* Base,BaseColumnのas属性にsection,aside,article,navを設定した場合、SectioningContent同様に見出しレベル自動計算を行うように修正 ([#4590](https://github.com/kufu/smarthr-ui/issues/4590)) ([0b62c92](https://github.com/kufu/smarthr-ui/commit/0b62c926c8519d2b544e9d3053d308a814da090b))
* FormControl でも dangerouslyTitleHidden オプションを許容する ([#4583](https://github.com/kufu/smarthr-ui/issues/4583)) ([2dedb62](https://github.com/kufu/smarthr-ui/commit/2dedb621b8f06b6c59dea4e0d1b44a64e908ba2d))
* FormGroup と FieldSet を消す ([#4587](https://github.com/kufu/smarthr-ui/issues/4587)) ([50239ef](https://github.com/kufu/smarthr-ui/commit/50239ef83a52ab2c82995a6338ef8ee4a1d2782c))


### Bug Fixes

* BodyScrollSuppressor を styled-components に依存しない形で実装 ([#4595](https://github.com/kufu/smarthr-ui/issues/4595)) ([fd1b231](https://github.com/kufu/smarthr-ui/commit/fd1b231f7c2ca3ba5b12af7340d6d5470744e5cf))
* FormControl から内部コンポーネントが export されないように修正 ([#4592](https://github.com/kufu/smarthr-ui/issues/4592)) ([ce39fc9](https://github.com/kufu/smarthr-ui/commit/ce39fc92a0471c4b7c5709b3c9a3f10fb88717f6))
* FormControl, Fieldset で dangerouslyTitleHidden が指定されているときの余白を修正 ([#4585](https://github.com/kufu/smarthr-ui/issues/4585)) ([1d67660](https://github.com/kufu/smarthr-ui/commit/1d6766027569baa1a0f80f4dba3af0db214edfd6))
* **Icon:** Figmaにのみ存在するアイコンを復活 ([#4589](https://github.com/kufu/smarthr-ui/issues/4589)) ([56642ad](https://github.com/kufu/smarthr-ui/commit/56642ad0ec7321e8016a0a3e35483850722bfa6f))
* Tableの一括操作領域のborderがスクロール時にちらついてしまう場合があるためstyleを調整する ([#4596](https://github.com/kufu/smarthr-ui/issues/4596)) ([d0d045c](https://github.com/kufu/smarthr-ui/commit/d0d045ce7a5d20afa8df7b60f10eed4990b9b4d5))
* 強制カラーモードの時はテーブルの一括操作領域に枠線を付ける ([#4600](https://github.com/kufu/smarthr-ui/issues/4600)) ([3b00fca](https://github.com/kufu/smarthr-ui/commit/3b00fcad9c38171ef7a06f438a6a25ede3650659))

## [47.1.0](https://github.com/kufu/smarthr-ui/compare/v47.0.0...v47.1.0) (2024-04-16)


### Features

* Icon に FaStar を 追加 ([#4580](https://github.com/kufu/smarthr-ui/issues/4580)) ([376e2b0](https://github.com/kufu/smarthr-ui/commit/376e2b0003ce14d2363852c2f103bf3356af7248))

## [47.0.0](https://github.com/kufu/smarthr-ui/compare/v46.0.1...v47.0.0) (2024-04-16)


### ⚠ BREAKING CHANGES

* 非推奨のテーブル関係のコンポーネントを削除 (#4569)

### Features

* MultiComboBox で Backspace によるアイテムの削除をできるようにする ([#4347](https://github.com/kufu/smarthr-ui/issues/4347)) ([2b96de3](https://github.com/kufu/smarthr-ui/commit/2b96de3f82f0026bb7c511e03bda87cdb8ef70dd))
* 非推奨のテーブル関係のコンポーネントを削除 ([#4569](https://github.com/kufu/smarthr-ui/issues/4569)) ([a250ed1](https://github.com/kufu/smarthr-ui/commit/a250ed19d6cf5843cba13dc445d29af8f2fa50f4))


### Bug Fixes

* Add forced-colors support for Calendar ([#4563](https://github.com/kufu/smarthr-ui/issues/4563)) ([3af4b49](https://github.com/kufu/smarthr-ui/commit/3af4b49fbb3db0a3a42f5147b3748e0c27928d0e))
* Buttonのロード時のlive regionを読み上げるよう修正 ([#4558](https://github.com/kufu/smarthr-ui/issues/4558)) ([0573dc4](https://github.com/kufu/smarthr-ui/commit/0573dc42dcc3a46e7d577f60bbc87510182b5da4))
* Combobox内のlistboxのlive regionが読み上げるよう修正 ([#4562](https://github.com/kufu/smarthr-ui/issues/4562)) ([5831686](https://github.com/kufu/smarthr-ui/commit/58316860ba8061f72562dd7b6ff53e9ec01318bc))
* current が true でもクリックできるように戻した ([#4564](https://github.com/kufu/smarthr-ui/issues/4564)) ([ea19edc](https://github.com/kufu/smarthr-ui/commit/ea19edcb7df552e210cd71586d9eccdfe27b47d4))
* SortDropdown のラベルを修正 ([#4571](https://github.com/kufu/smarthr-ui/issues/4571)) ([cfef17a](https://github.com/kufu/smarthr-ui/commit/cfef17a5bade00552429ad5413df13d21971b88e))
* VRT にてスクリーンショットに要素が収まりきっていないストーリーを修正 ([#4565](https://github.com/kufu/smarthr-ui/issues/4565)) ([87edafd](https://github.com/kufu/smarthr-ui/commit/87edafd245c0c2af8569ae7673c863a5dcecbd2f))

### [46.0.1](https://github.com/kufu/smarthr-ui/compare/v46.0.0...v46.0.1) (2024-04-09)

## [46.0.0](https://github.com/kufu/smarthr-ui/compare/v45.2.0...v46.0.0) (2024-04-09)


### ⚠ BREAKING CHANGES

* 使用していないアイコンを消す (#4481)

### Features

* SortDropdown を追加 ([#4301](https://github.com/kufu/smarthr-ui/issues/4301)) ([bbd7f9c](https://github.com/kufu/smarthr-ui/commit/bbd7f9c51ba86e855af22f8b6f73a75bb06ee184))
* Storybook v8 ([#4516](https://github.com/kufu/smarthr-ui/issues/4516)) ([12f6e5d](https://github.com/kufu/smarthr-ui/commit/12f6e5d8f34fef404424ee4e92fadf0be175f3f0))


### Bug Fixes

* BodyScrollSuppressor を styled-components に依存しない形で実装 ([#4492](https://github.com/kufu/smarthr-ui/issues/4492)) ([11fc83e](https://github.com/kufu/smarthr-ui/commit/11fc83edb2ed491e3e52be10f13964f509cb1f77))
* lint エラーを修正 ([#4549](https://github.com/kufu/smarthr-ui/issues/4549)) ([c251602](https://github.com/kufu/smarthr-ui/commit/c251602b6ebe292967b9dd846ba248843f312f06))
* RemoteTriggerFormDialogのonPressEscapeにclose引数が渡されずとじることができないバグを修正する ([#4533](https://github.com/kufu/smarthr-ui/issues/4533)) ([0e8d0d9](https://github.com/kufu/smarthr-ui/commit/0e8d0d993a67e4df22de77b190359495f64a1fec))
* SingleComboBox の input 要素に対して combobox ロールを付与する ([#4494](https://github.com/kufu/smarthr-ui/issues/4494)) ([001ed08](https://github.com/kufu/smarthr-ui/commit/001ed086f8b25ad5100e66d55463005e8a10d9d9))
* specificity to overwrite background-color style ([#4548](https://github.com/kufu/smarthr-ui/issues/4548)) ([61ffedf](https://github.com/kufu/smarthr-ui/commit/61ffedf209c0c17402d2028a42c400c83d617287))
* typo ([fa389a1](https://github.com/kufu/smarthr-ui/commit/fa389a15bce04785232449057921d4710016e041))
* 検証環境のStorybookのページからGAの流入を除外する ([#4434](https://github.com/kufu/smarthr-ui/issues/4434)) ([a24c84a](https://github.com/kufu/smarthr-ui/commit/a24c84a83c4d2d3371d0af24e31fe4ae0dab0960))


* 使用していないアイコンを消す ([#4481](https://github.com/kufu/smarthr-ui/issues/4481)) ([bc2951c](https://github.com/kufu/smarthr-ui/commit/bc2951c626e35f2bff3ebd0a99dad99d3e31ad68))

## [45.2.0](https://github.com/kufu/smarthr-ui/compare/v45.1.0...v45.2.0) (2024-04-02)


### Features

* DropdownMenuButton[onlyIconTrigger] は任意のアイコンに差し替えられるようにする ([#4520](https://github.com/kufu/smarthr-ui/issues/4520)) ([6799448](https://github.com/kufu/smarthr-ui/commit/679944810ad68d99a28fcdd2ead52c93f0e5ee0f))
* FaChartColumnIcon を追加 ([#4521](https://github.com/kufu/smarthr-ui/issues/4521)) ([feef103](https://github.com/kufu/smarthr-ui/commit/feef10390b9eed1f8798022f8b6a0b608f040d63))

## [45.1.0](https://github.com/kufu/smarthr-ui/compare/v45.0.1...v45.1.0) (2024-03-29)


### Features

* ~ というテキストがスクリーンリーダーで正しく読み上げられる対応をしたコンポーネント、RangeSeparatorを追加 ([#4502](https://github.com/kufu/smarthr-ui/issues/4502)) ([4a03605](https://github.com/kufu/smarthr-ui/commit/4a036056117c0ca16bfd78ae328fcd17fd2e6b14))


### Bug Fixes

* AppNaviDropdown が current の時に押せなくなる不具合を修正 ([#4517](https://github.com/kufu/smarthr-ui/issues/4517)) ([650859c](https://github.com/kufu/smarthr-ui/commit/650859c2887df8cbb5b92ce2e8dc240b503de7d0))

### [45.0.1](https://github.com/kufu/smarthr-ui/compare/v45.0.0...v45.0.1) (2024-03-27)


### Bug Fixes

* Dialog の maxHeight に svh を使用する ([#4504](https://github.com/kufu/smarthr-ui/issues/4504)) ([086060b](https://github.com/kufu/smarthr-ui/commit/086060b8787ba1caf5809e8775bf8b2e4ea7431e))

## [45.0.0](https://github.com/kufu/smarthr-ui/compare/v44.0.0...v45.0.0) (2024-03-26)


### ⚠ BREAKING CHANGES

* AppNavi を Tailwind CSS 化 (#4459)

### Features

* smarthr-normalize-css と styled-reset を削除 ([#4466](https://github.com/kufu/smarthr-ui/issues/4466)) ([f649da1](https://github.com/kufu/smarthr-ui/commit/f649da12e403ec03801e742a6016535e752aec25))


### Bug Fixes

* AccodionPanel[iconPosition="right"] の開閉アイコン向きを調整 ([#4483](https://github.com/kufu/smarthr-ui/issues/4483)) ([dfd407f](https://github.com/kufu/smarthr-ui/commit/dfd407ff001816cc800fd29f8c34890080b46989))
* AppLauncherのホバー時の表示を修正 ([#4478](https://github.com/kufu/smarthr-ui/issues/4478)) ([6fe1850](https://github.com/kufu/smarthr-ui/commit/6fe18508d06cbd7bde8a0b7f2eb02138b38533de))
* change Header `ElementProps` type ([#4490](https://github.com/kufu/smarthr-ui/issues/4490)) ([da60a95](https://github.com/kufu/smarthr-ui/commit/da60a9587d9c37753a06305a3a5cbd60aa16aa15))
* focus-indicator の置換漏れを修正 ([#4327](https://github.com/kufu/smarthr-ui/issues/4327)) ([e4bd8af](https://github.com/kufu/smarthr-ui/commit/e4bd8af630f693ee15feb6be0724ebf35489cabd))
* MultiComboBox の story で差分が出てしまう問題の解消 ([#4487](https://github.com/kufu/smarthr-ui/issues/4487)) ([5bff61f](https://github.com/kufu/smarthr-ui/commit/5bff61f90f8db28a54e3127d0e2c61b454e97bfe))
* NotificationBarのhover時とfocus時のデザインを修正 ([#4479](https://github.com/kufu/smarthr-ui/issues/4479)) ([21d4fad](https://github.com/kufu/smarthr-ui/commit/21d4fad6922cf93346efdbafd197116e6f9e6441))
* RadioButton, CheckBoxの装飾用spanがスクリーンリーダーで読み上げられてしまう場合がある問題を修正 ([#4471](https://github.com/kufu/smarthr-ui/issues/4471)) ([81e153b](https://github.com/kufu/smarthr-ui/commit/81e153b9743fdbd790f05b225dfc75969f44b0bd))
* WarningIcon を Fontawesome v6 に追従 ([#4482](https://github.com/kufu/smarthr-ui/issues/4482)) ([933e759](https://github.com/kufu/smarthr-ui/commit/933e759f6922712f3a535ce8c12d22aade603b2b))
* 一部のコンポーネントと FormControl が紐づかない不具合を修正 ([#4423](https://github.com/kufu/smarthr-ui/issues/4423)) ([18c5635](https://github.com/kufu/smarthr-ui/commit/18c563547f20ff3bcc34f3f232b4e3caa18866ed))
* 開発用E2Eテストコマンドが動かない問題を修正する ([#4486](https://github.com/kufu/smarthr-ui/issues/4486)) ([9406d73](https://github.com/kufu/smarthr-ui/commit/9406d737f03e80f48a3e1891bb02d4058f148958))


* AppNavi を Tailwind CSS 化 ([#4459](https://github.com/kufu/smarthr-ui/issues/4459)) ([8f5840e](https://github.com/kufu/smarthr-ui/commit/8f5840eb2013a6152c4785feb1ce410b3d34fe09))

## [44.0.0](https://github.com/kufu/smarthr-ui/compare/v43.3.0...v44.0.0) (2024-03-19)


### ⚠ BREAKING CHANGES

* HeadlineArea と LineUp を削除 (#4465)
* LineClamp を Tailwind CSS 化し、withTooltip を必須とする (#4447)

### Features

* HeadlineArea と LineUp を削除 ([#4465](https://github.com/kufu/smarthr-ui/issues/4465)) ([11c3a05](https://github.com/kufu/smarthr-ui/commit/11c3a057dc3226069c24106aaba0d65d8e79b39d))


### Bug Fixes

* AppLauncher を Tailwind CSS 化しつつ、normalize 依存を修正 ([#4437](https://github.com/kufu/smarthr-ui/issues/4437)) ([a165a6f](https://github.com/kufu/smarthr-ui/commit/a165a6ff5d05a078b79059ea05b81dbb5ef1226b))
* BottomFiexArea を Tailwind CSS 化し、normalize 依存を修正 ([#4436](https://github.com/kufu/smarthr-ui/issues/4436)) ([09d6f8d](https://github.com/kufu/smarthr-ui/commit/09d6f8dd2e369aa53bb5e313722a07c23e1bb6da))
* Calendar の日付選択領域のスタイリングを修正 ([#4421](https://github.com/kufu/smarthr-ui/issues/4421)) ([73b7631](https://github.com/kufu/smarthr-ui/commit/73b7631d8639741e70f2fb85b0af6ac09052cacf))
* ErrorScreen の normalize 依存を修正 ([#4438](https://github.com/kufu/smarthr-ui/issues/4438)) ([bcd33a2](https://github.com/kufu/smarthr-ui/commit/bcd33a2af371002a3c91542febbe34e27d098426))
* LineClamp を Tailwind CSS 化し、withTooltip を必須とする ([#4447](https://github.com/kufu/smarthr-ui/issues/4447)) ([937588f](https://github.com/kufu/smarthr-ui/commit/937588fb1012330b7b24b4297eceb64d3264f407))
* SideMenu の normalize 依存を修正 ([#4440](https://github.com/kufu/smarthr-ui/issues/4440)) ([c11f6b0](https://github.com/kufu/smarthr-ui/commit/c11f6b06f2c777ce6078ef33b9d7a24370c86d71))
* TabBar の normalize 依存を修正 ([#4413](https://github.com/kufu/smarthr-ui/issues/4413)) ([a3faf3f](https://github.com/kufu/smarthr-ui/commit/a3faf3f21b6ce8126ad20c7ddf5b02af50f6a5ce))

## [43.3.0](https://github.com/kufu/smarthr-ui/compare/v43.2.1...v43.3.0) (2024-03-14)


### Features

* Action / FormDialog のフッター左端に操作領域を追加 ([#4414](https://github.com/kufu/smarthr-ui/issues/4414)) ([95e14af](https://github.com/kufu/smarthr-ui/commit/95e14afde209ac1ec0e916eed2d59cf2d7422323))


### Bug Fixes

* コンボボックスの normalize 依存を修正 ([#4420](https://github.com/kufu/smarthr-ui/issues/4420)) ([46d62fb](https://github.com/kufu/smarthr-ui/commit/46d62fb2411a056bd7e7be82821eb82727ca4500))

### [43.2.1](https://github.com/kufu/smarthr-ui/compare/v43.2.0...v43.2.1) (2024-03-12)

## [43.2.0](https://github.com/kufu/smarthr-ui/compare/v43.1.1...v43.2.0) (2024-03-12)


### Features

* AppNavi の normazlize 依存を修正 ([#4422](https://github.com/kufu/smarthr-ui/issues/4422)) ([66006ca](https://github.com/kufu/smarthr-ui/commit/66006cab3b94fb63011bf869419aaa9756648ca4))
* DefiinitionList の用語の見た目を変える termStyleType を追加 ([#4357](https://github.com/kufu/smarthr-ui/issues/4357)) ([e783716](https://github.com/kufu/smarthr-ui/commit/e7837161651bc6807d24af860c901c2bcce5b3f6))


### Bug Fixes

* button と input, textarea, select の font-family を normalize ([#4408](https://github.com/kufu/smarthr-ui/issues/4408)) ([9095dbb](https://github.com/kufu/smarthr-ui/commit/9095dbb121b15b34176c9ac43afef38af2d6c8f6))
* Input と Fieldset の normazlize 依存を修正 ([#4406](https://github.com/kufu/smarthr-ui/issues/4406)) ([bf29538](https://github.com/kufu/smarthr-ui/commit/bf295387c91287114e3b0f8e78bff8d0e9c4d779))
* Pagination の reset css 依存を修正 ([#4405](https://github.com/kufu/smarthr-ui/issues/4405)) ([227c5c1](https://github.com/kufu/smarthr-ui/commit/227c5c1a5d435c40fa55f13a95c84a53e95e8729))
* RadioButtonPanel の normazlize 依存を修正 ([#4407](https://github.com/kufu/smarthr-ui/issues/4407)) ([d92ea43](https://github.com/kufu/smarthr-ui/commit/d92ea4352f896e000b86d7565bd46bdbe3bc56b7))
* smarthr-normalize-css への依存を剥がすための下準備 ([#4398](https://github.com/kufu/smarthr-ui/issues/4398)) ([0cddab8](https://github.com/kufu/smarthr-ui/commit/0cddab82ec50d73518b2735a4dd60d8de766563d))
* Table の normazlize 依存を修正 ([#4410](https://github.com/kufu/smarthr-ui/issues/4410)) ([96eccb0](https://github.com/kufu/smarthr-ui/commit/96eccb07d106a4b56105288eb1ad0a3df43401c5))
* Textarea の normalize 依存を修正する ([#4412](https://github.com/kufu/smarthr-ui/issues/4412)) ([55122a6](https://github.com/kufu/smarthr-ui/commit/55122a6909e022902d93275e392bb8980041a00d))
* 角丸のデザイントークンが rem ベースになっていたので修正 ([#4411](https://github.com/kufu/smarthr-ui/issues/4411)) ([2400cb6](https://github.com/kufu/smarthr-ui/commit/2400cb6430ed7688689341e9cc492abfc3235f88))
* 順序なしリストと定義リストの余白を reset ([#4419](https://github.com/kufu/smarthr-ui/issues/4419)) ([830b026](https://github.com/kufu/smarthr-ui/commit/830b026add7d13ff86eb891659f8cb5dc62120a7))

### [43.1.1](https://github.com/kufu/smarthr-ui/compare/v43.1.0...v43.1.1) (2024-03-06)


### Bug Fixes

* DefinitionListのstyleがsmarthr-normalize-cssを利用していないプロダクトで崩れてしまう問題に対応する ([#4392](https://github.com/kufu/smarthr-ui/issues/4392)) ([1fd55bc](https://github.com/kufu/smarthr-ui/commit/1fd55bc3770d0f78772f3ff69821aefccab85968))

## [43.1.0](https://github.com/kufu/smarthr-ui/compare/v43.0.0...v43.1.0) (2024-03-05)


### Features

* MultiComboBox のアイテムが選択されたときに選択済みかどうかを判定するコールバック関数をオプションで渡せるようにする ([#4346](https://github.com/kufu/smarthr-ui/issues/4346)) ([f734a79](https://github.com/kufu/smarthr-ui/commit/f734a790bc03101749b6d808a07b1ceccf1b3974))
* アイコンを Font Awesome 6 へ更新 ([#4291](https://github.com/kufu/smarthr-ui/issues/4291)) ([a50f322](https://github.com/kufu/smarthr-ui/commit/a50f322c2c87cadcc43413d97fcb5c7a89818d1f))


### Bug Fixes

* Combobox関係のbuttonのtype属性がsubmitになっているものがあるため対応する ([#4372](https://github.com/kufu/smarthr-ui/issues/4372)) ([420cbae](https://github.com/kufu/smarthr-ui/commit/420cbae3857b78ea200c804aac84aeacf560caf8))
* Fieldset で innerMargin が作用しない不具合を修正 ([#4374](https://github.com/kufu/smarthr-ui/issues/4374)) ([3e7a776](https://github.com/kufu/smarthr-ui/commit/3e7a7760c5d28b66cab6650b8e4810119876e886))
* fix typo in NotificationBar component ([#4377](https://github.com/kufu/smarthr-ui/issues/4377)) ([ca1fba2](https://github.com/kufu/smarthr-ui/commit/ca1fba256bf6c3f6a28a3ddb3fb3a86f41a28f07))
* Loader の CSS アニメーションを修正 ([#4381](https://github.com/kufu/smarthr-ui/issues/4381)) ([533b151](https://github.com/kufu/smarthr-ui/commit/533b151f15fe4c3854a9cf16885591b7e8002779))
* style属性を無意味に指定されるため、widthのデフォルト値である"auto"を削除する ([#4385](https://github.com/kufu/smarthr-ui/issues/4385)) ([04819d0](https://github.com/kufu/smarthr-ui/commit/04819d05c7f6a39608bcc62c5f9bdb9a0fec1507))

## [43.0.0](https://github.com/kufu/smarthr-ui/compare/v42.0.0...v43.0.0) (2024-02-28)


### ⚠ BREAKING CHANGES

* BackgroundJobsPanel を削除 (#4359)

### Features

* Icon に FaPaintBrush を追加 ([#4345](https://github.com/kufu/smarthr-ui/issues/4345)) ([744a012](https://github.com/kufu/smarthr-ui/commit/744a012ba102dd85d71d0780f972bd29f351ca31))


### Bug Fixes

* FormControl コンポーネントの props が DOM に表出しないようにする ([#4344](https://github.com/kufu/smarthr-ui/issues/4344)) ([0626715](https://github.com/kufu/smarthr-ui/commit/062671517fa467cac12bb330fa5c3dda57eb0b0c))
* HeaderLink に className を渡せるように修正 ([715c315](https://github.com/kufu/smarthr-ui/commit/715c315c34667d74fceb4bbe13e219125429bee2))
* HeaderLink に className を渡せるように修正 ([#4358](https://github.com/kufu/smarthr-ui/issues/4358)) ([a016836](https://github.com/kufu/smarthr-ui/commit/a016836043d25e805b9361f3c7f1fd7c76331bde))
* Paginationコンポーネントの番号ボタンに不必要なlist-styleが表示されてしまう問題を修正 ([#4349](https://github.com/kufu/smarthr-ui/issues/4349)) ([f82ba44](https://github.com/kufu/smarthr-ui/commit/f82ba44005ef8e58d9db2dfc514903f476cdc093))
* TabItem の余白を調整 ([#4364](https://github.com/kufu/smarthr-ui/issues/4364)) ([08a7651](https://github.com/kufu/smarthr-ui/commit/08a7651d1ee6e5574d2f2a8b04ca76cf5c8a780f))
* Textareaでwidthを指定しない場合、style属性で"width=auto;"が指定されないようにする ([#4350](https://github.com/kufu/smarthr-ui/issues/4350)) ([6039bf3](https://github.com/kufu/smarthr-ui/commit/6039bf3713e3ce0ca85cc6b72ad3719fc59aac58))
* 強制カラーモードの時、borderのスタイルが適用されるようにした ([#4365](https://github.com/kufu/smarthr-ui/issues/4365)) ([5c74edc](https://github.com/kufu/smarthr-ui/commit/5c74edc0b60cc812e108d25038f12fd1859a559c))


* BackgroundJobsPanel を削除 ([#4359](https://github.com/kufu/smarthr-ui/issues/4359)) ([b9a0b64](https://github.com/kufu/smarthr-ui/commit/b9a0b64ddbd3289bbbeae1d414622506326fa28e))

## [42.0.0](https://github.com/kufu/smarthr-ui/compare/v41.3.0...v42.0.0) (2024-02-20)


### ⚠ BREAKING CHANGES

* RightFixedNote と DialogBase を削除 (#4318)

### Bug Fixes

* DOM に themes="[object Object]" がつかないように修正 ([#4293](https://github.com/kufu/smarthr-ui/issues/4293)) ([76df903](https://github.com/kufu/smarthr-ui/commit/76df90367b25bfe74486203537a6b442231f9cc8))
* PageCounterの-がスクリーンリーダーで読み上げられない問題を修正 ([#4297](https://github.com/kufu/smarthr-ui/issues/4297)) ([a4e4ed6](https://github.com/kufu/smarthr-ui/commit/a4e4ed631b434c55d161120361e6ecf25f7c8dee))
* TableReel内の要素のサイズが動的に変化したときにもfixedの計算をするようにした ([#4316](https://github.com/kufu/smarthr-ui/issues/4316)) ([0b0b6de](https://github.com/kufu/smarthr-ui/commit/0b0b6ded515fa76c10e0c194f6b83b382807fbec))


* RightFixedNote と DialogBase を削除 ([#4318](https://github.com/kufu/smarthr-ui/issues/4318)) ([d3e4ab3](https://github.com/kufu/smarthr-ui/commit/d3e4ab395935af5317c8a41b776812a74a5c391d))

## [41.3.0](https://github.com/kufu/smarthr-ui/compare/v41.2.0...v41.3.0) (2024-02-14)


### Features

* preset に border の簡略表記を追加し、overflow の初期化を削除 ([#4298](https://github.com/kufu/smarthr-ui/issues/4298)) ([3b59865](https://github.com/kufu/smarthr-ui/commit/3b598657ee91b9ab8edce7660b1777f041b125d5))
* RightFixedNoteにloadingとsubmittingの状態を追加 ([#4306](https://github.com/kufu/smarthr-ui/issues/4306)) ([4fff8eb](https://github.com/kufu/smarthr-ui/commit/4fff8ebfbfa23137529e0a61db60549301932d19))


### Bug Fixes

* broken character in ComboBox story ([#4309](https://github.com/kufu/smarthr-ui/issues/4309)) ([72e8516](https://github.com/kufu/smarthr-ui/commit/72e8516dfbac116d5cc5ddef1f23fd16e9409a38))
* FilterDropdown[disabled] 時のアイコン色を修正 ([#4299](https://github.com/kufu/smarthr-ui/issues/4299)) ([758c1db](https://github.com/kufu/smarthr-ui/commit/758c1db81d8fa29bfc43a064c5dacba410287d8a))
* FormControl, Fieldset の errorMessages に空配列が渡された場合、不必要な要素をレンダリングしないように修正 ([#4288](https://github.com/kufu/smarthr-ui/issues/4288)) ([79ff6ab](https://github.com/kufu/smarthr-ui/commit/79ff6abbc974bf952ef77581e0d5e8c9b327263d))
* ハイコントラストモード時、AppNaviのAnchorに下線を表示する ([#4292](https://github.com/kufu/smarthr-ui/issues/4292)) ([25c984c](https://github.com/kufu/smarthr-ui/commit/25c984c1ec25e00cd4cad704fa6c6432313143ad))

## [41.2.0](https://github.com/kufu/smarthr-ui/compare/v41.1.2...v41.2.0) (2024-02-06)


### Features

* Fieldset のタイトルを視覚的に隠す dangerouslyTitleHidden を追加 ([#4253](https://github.com/kufu/smarthr-ui/issues/4253)) ([98dc367](https://github.com/kufu/smarthr-ui/commit/98dc367812fc2a136525dd4c708b936679f4790d))
* loaderの色をmainに変更。差異がなくなるのでprefres-contrast: moreでの指定は削除。 ([#4251](https://github.com/kufu/smarthr-ui/issues/4251)) ([77a6a6d](https://github.com/kufu/smarthr-ui/commit/77a6a6d97766c4f60cce85d0258408940f82e042))
* SelectのValueに英字などが来た場合、ディセンダー部分が見切れるのを修正 ([#4261](https://github.com/kufu/smarthr-ui/issues/4261)) ([dccb116](https://github.com/kufu/smarthr-ui/commit/dccb1165ccfe3bc462a486bfe7cca70f12ea0618))


### Bug Fixes

* AccordionPanel の max-height に余計なスタイルがあたっていたため削除 ([#4250](https://github.com/kufu/smarthr-ui/issues/4250)) ([de478c9](https://github.com/kufu/smarthr-ui/commit/de478c96df474721879d84a2a24b787863d6d496))

### [41.1.2](https://github.com/kufu/smarthr-ui/compare/v41.1.1...v41.1.2) (2024-01-29)


### Bug Fixes

* RadioButtonPanel を Tailwind CSS 化 ([#4213](https://github.com/kufu/smarthr-ui/issues/4213)) ([2d5c985](https://github.com/kufu/smarthr-ui/commit/2d5c98559bffc17ee14f0e26136a6a4fc1485a9d))

### [41.1.1](https://github.com/kufu/smarthr-ui/compare/v41.1.0...v41.1.1) (2024-01-26)


### Bug Fixes

* border-box削除によるデグレの修正 ([#4232](https://github.com/kufu/smarthr-ui/issues/4232)) ([711c5b0](https://github.com/kufu/smarthr-ui/commit/711c5b026ba07d601f5c6d3646e512dafba99e4e))

## [41.1.0](https://github.com/kufu/smarthr-ui/compare/v41.0.0...v41.1.0) (2024-01-23)


### Features

* Combobox のスタイリングを見直し ([#4196](https://github.com/kufu/smarthr-ui/issues/4196)) ([d3a9a92](https://github.com/kufu/smarthr-ui/commit/d3a9a92f026d97263e2f0ef25e85c90dbfc33d5a))


### Bug Fixes

* typo in error type description ([#4193](https://github.com/kufu/smarthr-ui/issues/4193)) ([71520a4](https://github.com/kufu/smarthr-ui/commit/71520a44fed06c91d139401a596279b2d1bc9dc6))

## [41.0.0](https://github.com/kufu/smarthr-ui/compare/v40.1.3...v41.0.0) (2024-01-16)


### ⚠ BREAKING CHANGES

* Revert "Revert"RadioButtonをTailwindCSS化"" (#4136)

### Features

* Layout コンポーネントに SectioningFragment の自動挿入機構を作る ([#4070](https://github.com/kufu/smarthr-ui/issues/4070)) ([6d5b0d3](https://github.com/kufu/smarthr-ui/commit/6d5b0d336e12cdeaa01f2b4b803aa685fef707b1))
* RightFixedNoteのeditボタンの表示/非表示を切り替えられるようにする ([#4180](https://github.com/kufu/smarthr-ui/issues/4180)) ([64899e5](https://github.com/kufu/smarthr-ui/commit/64899e5ed5cbc54f4209a68440a53e153ca55c3c))


### Bug Fixes

* AccordionPanelTrigger 内の見出しテキストで折り返しが発生する際に、アイコンとの間に改行が発生しないようにする ([#4151](https://github.com/kufu/smarthr-ui/issues/4151)) ([383e2b7](https://github.com/kufu/smarthr-ui/commit/383e2b7c409ec24aace7503980084ec8cbc94dc4))
* Input[readOnly] の背景を正しい装飾に修正 ([#4181](https://github.com/kufu/smarthr-ui/issues/4181)) ([5435eaa](https://github.com/kufu/smarthr-ui/commit/5435eaa465eeadd998dbdb3f40557ea3b57dbef7))
* ModelessDialog ヘッダを hover した時の装飾を修正 ([#4168](https://github.com/kufu/smarthr-ui/issues/4168)) ([d7301bf](https://github.com/kufu/smarthr-ui/commit/d7301bf261846a658609d3a9d11cf11c7e65aa08))
* Revert "Revert"RadioButtonをTailwindCSS化"" ([#4136](https://github.com/kufu/smarthr-ui/issues/4136)) ([f0cc6cb](https://github.com/kufu/smarthr-ui/commit/f0cc6cb456cde5045934bceee24e2e20da35fe29)), closes [#4122](https://github.com/kufu/smarthr-ui/issues/4122) [#4122](https://github.com/kufu/smarthr-ui/issues/4122) [#4135](https://github.com/kufu/smarthr-ui/issues/4135) [#4122](https://github.com/kufu/smarthr-ui/issues/4122) [#4135](https://github.com/kufu/smarthr-ui/issues/4135)
* size="s" の Button でも、アイコンとテキストコンテントの縦位置が揃うようにする ([#4182](https://github.com/kufu/smarthr-ui/issues/4182)) ([22dbcb5](https://github.com/kufu/smarthr-ui/commit/22dbcb501c9042b66a30fc072c57f63a51f6b501))

### [40.1.3](https://github.com/kufu/smarthr-ui/compare/v40.1.2...v40.1.3) (2023-12-26)


### Bug Fixes

* DatePicker の inputSuffixWrapper の border が reset css に依存していたので修正 ([#4143](https://github.com/kufu/smarthr-ui/issues/4143)) ([36b36b5](https://github.com/kufu/smarthr-ui/commit/36b36b502f3f9940715cd57f00d2205a858a4ea9))
* 強制カラーモード時、TextLinkにunderlineを表示する ([#4144](https://github.com/kufu/smarthr-ui/issues/4144)) ([fcf2190](https://github.com/kufu/smarthr-ui/commit/fcf219036c97a7e014f0600a7d8cc5559cb4c59e))

### [40.1.2](https://github.com/kufu/smarthr-ui/compare/v40.1.1...v40.1.2) (2023-12-22)


### Bug Fixes

* InputとStatusLabelコンポーネントに白背景を追加 ([#4138](https://github.com/kufu/smarthr-ui/issues/4138)) ([adc78fe](https://github.com/kufu/smarthr-ui/commit/adc78feb5e35c363c94ab14776c5c310944f28d4))

### [40.1.1](https://github.com/kufu/smarthr-ui/compare/v40.1.0...v40.1.1) (2023-12-20)


### Bug Fixes

* form内にcomboboxが存在する場合、アイテムの選択をEnterキーで行うとformがsubmitされてしまう問題に対応する ([#4127](https://github.com/kufu/smarthr-ui/issues/4127)) ([64ba364](https://github.com/kufu/smarthr-ui/commit/64ba3647928ab6439cbcf6bc323b9d70cb940bf4))
* Heading のスタイリングが reset css に依存していたので修正 ([#4118](https://github.com/kufu/smarthr-ui/issues/4118)) ([c6487c0](https://github.com/kufu/smarthr-ui/commit/c6487c0a8e13574d9535ea300c33bd40a32e9a00))
* MultiComboBoxでアイテムを選択済みであるにも関わらず、requiredがhtml validationに引っかかってしまう問題を修正する ([#4115](https://github.com/kufu/smarthr-ui/issues/4115)) ([b4c2603](https://github.com/kufu/smarthr-ui/commit/b4c26035761f944d9c1b702fab000b1c0efe8ba5))
* RadioButtonPanel の装飾を見直し ([#4121](https://github.com/kufu/smarthr-ui/issues/4121)) ([d73b281](https://github.com/kufu/smarthr-ui/commit/d73b2813455c549a8c375eca6281ce7395a0be26))

## [40.1.0](https://github.com/kufu/smarthr-ui/compare/v40.0.2...v40.1.0) (2023-12-13)


### Features

* Chip コンポーネントを追加する ([#4101](https://github.com/kufu/smarthr-ui/issues/4101)) ([31d4a51](https://github.com/kufu/smarthr-ui/commit/31d4a5177f30c7dd1353332138e6af9ee717528b))


### Bug Fixes

* ButtonWrapper の prefix 付与漏れを修正 ([#4109](https://github.com/kufu/smarthr-ui/issues/4109)) ([08c5429](https://github.com/kufu/smarthr-ui/commit/08c5429e11b74b4709576a8a1a624afde02403e6))
* top 以外の三辺に border が当たらないように修正 ([#4108](https://github.com/kufu/smarthr-ui/issues/4108)) ([6d62867](https://github.com/kufu/smarthr-ui/commit/6d628674a9d6ebc1d7e5d04827e47949bb84a48c))
* typo Stack.stories.tsx ([#4102](https://github.com/kufu/smarthr-ui/issues/4102)) ([e5d622b](https://github.com/kufu/smarthr-ui/commit/e5d622b571ccfc32a7bc6ecb6abf4a49d0eea330))

### [40.0.2](https://github.com/kufu/smarthr-ui/compare/v40.0.1...v40.0.2) (2023-12-06)


### Bug Fixes

* Stack の詳細度が高すぎる欠陥を修正 ([#4093](https://github.com/kufu/smarthr-ui/issues/4093)) ([17e1b75](https://github.com/kufu/smarthr-ui/commit/17e1b759dc010df4c81be0054fd54d1e65afcf1d))

### [40.0.1](https://github.com/kufu/smarthr-ui/compare/v40.0.0...v40.0.1) (2023-12-06)


### Bug Fixes

* Layout コンポーネントに ref を渡せない不具合を修正 ([#4090](https://github.com/kufu/smarthr-ui/issues/4090)) ([8c54720](https://github.com/kufu/smarthr-ui/commit/8c547207706a8d0e98d807646af1d31759081bbe))

## [40.0.0](https://github.com/kufu/smarthr-ui/compare/v39.1.0...v40.0.0) (2023-12-05)


### ⚠ BREAKING CHANGES

* Stack の props を見直し、Tailwind CSS 化 (#4054)

### Features

* robotアイコンを追加 ([#4058](https://github.com/kufu/smarthr-ui/issues/4058)) ([2b34306](https://github.com/kufu/smarthr-ui/commit/2b34306e38d17e4dcf7de47daaa50dd0bf621907))


### Bug Fixes

* FormDialogのsubmit時、portal等で擬似的にネストしている親formをsubmitしてしまうためstopPropagationを追加する ([#4053](https://github.com/kufu/smarthr-ui/issues/4053)) ([ee51eaa](https://github.com/kufu/smarthr-ui/commit/ee51eaaf3166432795cf0340691d91c9c4fb9dd9))


* Stack の props を見直し、Tailwind CSS 化 ([#4054](https://github.com/kufu/smarthr-ui/issues/4054)) ([d6b1866](https://github.com/kufu/smarthr-ui/commit/d6b186623c639e6d5228cf8bfb53e656df178b69))

## [39.1.0](https://github.com/kufu/smarthr-ui/compare/v39.0.0...v39.1.0) (2023-11-28)


### Features

* BaseColumn の背景色に WHITE を追加 ([#4034](https://github.com/kufu/smarthr-ui/issues/4034)) ([0089888](https://github.com/kufu/smarthr-ui/commit/0089888502845b8f9173e61fff0d070e7639a100))


### Bug Fixes

* forwardRef によって壊れていた型情報を直した ([#4038](https://github.com/kufu/smarthr-ui/issues/4038)) ([6c4f144](https://github.com/kufu/smarthr-ui/commit/6c4f144d5287655f2166105dec7f639250c5e653))
* テキスト付き Icon における左右位置の実装を揃える ([#4009](https://github.com/kufu/smarthr-ui/issues/4009)) ([ba86b21](https://github.com/kufu/smarthr-ui/commit/ba86b217aea9948f42f2881b714fef9b3cb29c0e))

## [39.0.0](https://github.com/kufu/smarthr-ui/compare/v38.2.0...v39.0.0) (2023-11-22)


### ⚠ BREAKING CHANGES

* Checkbox から lineHeight を削除し、Tailwind CSS 化 (#3981)

### Features

* add new icons ([#4020](https://github.com/kufu/smarthr-ui/issues/4020)) ([f0407e8](https://github.com/kufu/smarthr-ui/commit/f0407e8098abe0f9d6936d90f8ff51baf855efaf))
* CheckBox と RadioButton の disabled 色を見直す ([#4023](https://github.com/kufu/smarthr-ui/issues/4023)) ([5687507](https://github.com/kufu/smarthr-ui/commit/56875070bd5d61b19393a3046d909833cf2db611))


### Bug Fixes

* Center に className が渡っていなかったため styled-components が使えていなかった欠陥を修正 ([#4031](https://github.com/kufu/smarthr-ui/issues/4031)) ([f0a5d79](https://github.com/kufu/smarthr-ui/commit/f0a5d79292f6646f5193f1bc206a3b8b84b1f0b9))
* DatePicker の VRT 用 story の日付を固定 ([#3986](https://github.com/kufu/smarthr-ui/issues/3986)) ([c1ec321](https://github.com/kufu/smarthr-ui/commit/c1ec3212a59e595500b860ca3158e8f38a0eaa48))
* FormGroupのGroupLabelTextでforwardedAsを使うように修正 ([#4029](https://github.com/kufu/smarthr-ui/issues/4029)) ([5852986](https://github.com/kufu/smarthr-ui/commit/585298687620a55c737b1b3fdfc96b499aec3bfa))
* props が DOM element に渡ってしまって warning になっている箇所を修正 ([#4030](https://github.com/kufu/smarthr-ui/issues/4030)) ([a0e9d41](https://github.com/kufu/smarthr-ui/commit/a0e9d4151ccab2d88d2cfebaf45cf71c8c879206))
* SmartHR UIのinput関連のコンポーネントがStyled-Componentでラップされている際にFormControlを使用してもラベルのid等が紐づかない問題を修正 ([#4001](https://github.com/kufu/smarthr-ui/issues/4001)) ([5641acb](https://github.com/kufu/smarthr-ui/commit/5641acbc872315ca97888edcff225d879a22f65b))
* 強制カラーモードの時、チェックマークが二重で表示されていたのでブラウザ標準UIのみを表示するようにした ([#3996](https://github.com/kufu/smarthr-ui/issues/3996)) ([f76954b](https://github.com/kufu/smarthr-ui/commit/f76954b994acfaa5c65acc591667a65e4ab49197))
* 画面幅が狭い時の NotificationBar の見た目を調整 ([#3967](https://github.com/kufu/smarthr-ui/issues/3967)) ([c99507c](https://github.com/kufu/smarthr-ui/commit/c99507cf85ea8056b577e813833b22b67ed30a24))


* Checkbox から lineHeight を削除し、Tailwind CSS 化 ([#3981](https://github.com/kufu/smarthr-ui/issues/3981)) ([e382f35](https://github.com/kufu/smarthr-ui/commit/e382f358f0d7e0eaa89d8251044c2aeb67c1e905))

## [38.2.0](https://github.com/kufu/smarthr-ui/compare/v38.1.0...v38.2.0) (2023-11-14)


### Features

* NotificationBar に下地の概念を追加 ([#3959](https://github.com/kufu/smarthr-ui/issues/3959)) ([2b50ae6](https://github.com/kufu/smarthr-ui/commit/2b50ae6cd01ab88985e27cd456f68b466c9e267a))

## [38.1.0](https://github.com/kufu/smarthr-ui/compare/v38.0.0...v38.1.0) (2023-11-07)


### Features

* PageCounterにdecoratorsを追加する ([#3923](https://github.com/kufu/smarthr-ui/issues/3923)) ([e4bd874](https://github.com/kufu/smarthr-ui/commit/e4bd874a07929dc3d5044cfaac3a352d4e10e43c))
* UnstyledButton を Tailwind CSS 化 ([#3919](https://github.com/kufu/smarthr-ui/issues/3919)) ([e417975](https://github.com/kufu/smarthr-ui/commit/e41797532a508050fb094fb196c9cf4b15fb3932))


### Bug Fixes

* Dialog の背景を押した時の挙動をデフォルトで閉じないように揃える ([#3921](https://github.com/kufu/smarthr-ui/issues/3921)) ([a294c97](https://github.com/kufu/smarthr-ui/commit/a294c97421a34dc91904ecab0235b2ec11259cfa))
* tailwind-variants の修正を取り込み Button に反映 ([#3918](https://github.com/kufu/smarthr-ui/issues/3918)) ([c238c49](https://github.com/kufu/smarthr-ui/commit/c238c4917f01730ba797f52c2317c7cf419b5f12))
* 強制カラーモード時に Icon の色が強制されない欠陥を修正 ([#3940](https://github.com/kufu/smarthr-ui/issues/3940)) ([8c78b63](https://github.com/kufu/smarthr-ui/commit/8c78b63fa9909d30e86e357ad7814820b868d029))

## [38.0.0](https://github.com/kufu/smarthr-ui/compare/v37.1.2...v38.0.0) (2023-10-31)


### ⚠ BREAKING CHANGES

* 旧 Button コンポーネントを削除 (#3911)

### Features

* Button を Tailwind CSS 化 ([#3899](https://github.com/kufu/smarthr-ui/issues/3899)) ([3e28784](https://github.com/kufu/smarthr-ui/commit/3e287847624f0f2d121e256ae966a1e62639ee8d))
* Cluster を Tailwind CSS 化 ([#3892](https://github.com/kufu/smarthr-ui/issues/3892)) ([0b9757f](https://github.com/kufu/smarthr-ui/commit/0b9757f74fa9f6d567bfe8eef7da063e2d6a5415))
* ComboBoxにrefを渡せるようにする ([#3903](https://github.com/kufu/smarthr-ui/issues/3903)) ([49fb344](https://github.com/kufu/smarthr-ui/commit/49fb344f1d34049fd873cbde06f7b0e1cda2b298))
* PageCounterをTailwindCSS化 ([#3910](https://github.com/kufu/smarthr-ui/issues/3910)) ([f3c6440](https://github.com/kufu/smarthr-ui/commit/f3c6440ccaf9c3ab1d9eddb986526df0eadaa872))


### Bug Fixes

* Headingコンポーネントのtag属性にspan, legendを指定不可能にする ([#3908](https://github.com/kufu/smarthr-ui/issues/3908)) ([9885058](https://github.com/kufu/smarthr-ui/commit/98850581413848c497d828fa6d4b3e1c3634fb54))
* 旧 Button コンポーネントを削除 ([#3911](https://github.com/kufu/smarthr-ui/issues/3911)) ([bde7e9e](https://github.com/kufu/smarthr-ui/commit/bde7e9ece6cce2086c2087d380fc09652424b805))

### [37.1.2](https://github.com/kufu/smarthr-ui/compare/v37.1.1...v37.1.2) (2023-10-24)


### Bug Fixes

* smarthr-ui-preset.ts を src ディレクトリ内に移動 ([#3873](https://github.com/kufu/smarthr-ui/issues/3873)) ([c5cfe06](https://github.com/kufu/smarthr-ui/commit/c5cfe06e1f9c71ef5045db7691abf9f37e81e71a))

### [37.1.1](https://github.com/kufu/smarthr-ui/compare/v37.1.0...v37.1.1) (2023-10-24)

## [37.1.0](https://github.com/kufu/smarthr-ui/compare/v37.0.2...v37.1.0) (2023-10-23)


### Features

* Dropdown を Tailwind CSS 化 ([#3833](https://github.com/kufu/smarthr-ui/issues/3833)) ([9b2ce2f](https://github.com/kufu/smarthr-ui/commit/9b2ce2f57c6e8e88803a088482a8090b1b36b658))
* tailwindcss 環境向けの ThemeProvider を追加 ([#3868](https://github.com/kufu/smarthr-ui/issues/3868)) ([5a6e70e](https://github.com/kufu/smarthr-ui/commit/5a6e70e7905226a375fc16b41158e60b59efd0e4))
* TextLink を Tailwind CSS 化 ([#3844](https://github.com/kufu/smarthr-ui/issues/3844)) ([ed6b751](https://github.com/kufu/smarthr-ui/commit/ed6b751698e8676f742e79ac42036932a4fcc46c)), closes [#3848](https://github.com/kufu/smarthr-ui/issues/3848)

### [37.0.2](https://github.com/kufu/smarthr-ui/compare/v37.0.1...v37.0.2) (2023-10-18)

### [37.0.1](https://github.com/kufu/smarthr-ui/compare/v37.0.0...v37.0.1) (2023-10-17)


### Bug Fixes

* FormDialogのonSubmit時に画面が更新されてしまう場合があるため、FormEventをpreventDefaultする ([#3817](https://github.com/kufu/smarthr-ui/issues/3817)) ([6778257](https://github.com/kufu/smarthr-ui/commit/6778257f2d3f821d649bdb182288ead7a60da7ee))
* prettier v3 系に更新 ([#3827](https://github.com/kufu/smarthr-ui/issues/3827)) ([0c7c892](https://github.com/kufu/smarthr-ui/commit/0c7c8928247a34021108b4dc782effa1c1c4977e))
* Select の文字位置が Firefox でズレていたので修正 ([#3830](https://github.com/kufu/smarthr-ui/issues/3830)) ([781185c](https://github.com/kufu/smarthr-ui/commit/781185c12e7a68279598fc01806083c8cf2eb4cd))
* Switch の参照フォントサイズを theme に置き換え ([#3831](https://github.com/kufu/smarthr-ui/issues/3831)) ([338b70f](https://github.com/kufu/smarthr-ui/commit/338b70fc7d849551d571b02aab5a0793c540d034))

## [37.0.0](https://github.com/kufu/smarthr-ui/compare/v36.0.0...v37.0.0) (2023-10-10)


### ⚠ BREAKING CHANGES

* Tailwind CSS を導入し Text の Story を置き換え (#3616)

### Features

* Tailwind CSS を導入し Text の Story を置き換え ([#3616](https://github.com/kufu/smarthr-ui/issues/3616)) ([7c628a4](https://github.com/kufu/smarthr-ui/commit/7c628a4095f3e70219be5d826d5e75d25000d99b)), closes [#3699](https://github.com/kufu/smarthr-ui/issues/3699)


### Bug Fixes

* Text の color や leading などの属性を DOM から隠す ([#3797](https://github.com/kufu/smarthr-ui/issues/3797)) ([07c4109](https://github.com/kufu/smarthr-ui/commit/07c4109a2dc9c39c77f711fb27b803ca3791d762))

## [36.0.0](https://github.com/kufu/smarthr-ui/compare/v35.4.0...v36.0.0) (2023-10-03)


### ⚠ BREAKING CHANGES

* FieldSet非推奨コンポーネントのヒント、エラーメッセージの配置をFormControlと揃える (#3774)

### Features

* FieldSet非推奨コンポーネントのヒント、エラーメッセージの配置をFormControlと揃える ([#3774](https://github.com/kufu/smarthr-ui/issues/3774)) ([70efd6a](https://github.com/kufu/smarthr-ui/commit/70efd6a35ad0ccfae8d4717d0348484aaffac596))
* 矢印キーでDropdownMenuButton内アイテムの移動を出来るように修正 ([#3780](https://github.com/kufu/smarthr-ui/issues/3780)) ([cc412e2](https://github.com/kufu/smarthr-ui/commit/cc412e211b43b2349976e6221c40a6d65b6f279f))

## [35.4.0](https://github.com/kufu/smarthr-ui/compare/v35.3.0...v35.4.0) (2023-09-27)


### Features

* Switch を追加 ([#3719](https://github.com/kufu/smarthr-ui/issues/3719)) ([956311b](https://github.com/kufu/smarthr-ui/commit/956311b3effddcbdee6548ef29e785934505ec3b))

## [35.3.0](https://github.com/kufu/smarthr-ui/compare/v35.2.0...v35.3.0) (2023-09-19)


### Features

* FilterDropdown にサイズ小オプションを追加 ([#3717](https://github.com/kufu/smarthr-ui/issues/3717)) ([f4bab37](https://github.com/kufu/smarthr-ui/commit/f4bab372d5c6a75cdd6f5ab2b9a37a9c94c80aa4))
* InputFileのラベルが2回スクリーンリーダーで読まれないように ([#3714](https://github.com/kufu/smarthr-ui/issues/3714)) ([b43c0eb](https://github.com/kufu/smarthr-ui/commit/b43c0eb3241cb7b42ffbcd4494b15d24c5dc00e6))

## [35.2.0](https://github.com/kufu/smarthr-ui/compare/v35.1.1...v35.2.0) (2023-09-12)


### Features

* add forced-colors: acitve mode ([#3702](https://github.com/kufu/smarthr-ui/issues/3702)) ([36385a5](https://github.com/kufu/smarthr-ui/commit/36385a5efd50e79269a741a2790cd9a4669c37f1))


### Bug Fixes

* style属性に渡すプロパティのため、camel caseに変更する ([#3698](https://github.com/kufu/smarthr-ui/issues/3698)) ([e65e098](https://github.com/kufu/smarthr-ui/commit/e65e098b159877602358ddaa4d651bccc5b5c454))

### [35.1.1](https://github.com/kufu/smarthr-ui/compare/v35.1.0...v35.1.1) (2023-09-04)


### Bug Fixes

* Combobox系コンポーネント内で利用している"hidden", "disabled"などのclassを指定する方法から、style属性を変化させる方法に変更する ([#3667](https://github.com/kufu/smarthr-ui/issues/3667)) ([0b2c3e0](https://github.com/kufu/smarthr-ui/commit/0b2c3e06e61692109bb4b2c7254e448889a60fb0))

## [35.1.0](https://github.com/kufu/smarthr-ui/compare/v35.0.0...v35.1.0) (2023-08-29)


### Features

* add onFocus and onBlur to SingleComboBox ([#3653](https://github.com/kufu/smarthr-ui/issues/3653)) ([d1479b5](https://github.com/kufu/smarthr-ui/commit/d1479b5a33df4fe14e8c355916385793bc3e750b))


### Bug Fixes

* RemoteTriggerActionDialogに渡したonPressEscapeが正しく処理されるようにする ([#3605](https://github.com/kufu/smarthr-ui/issues/3605)) ([de3ff46](https://github.com/kufu/smarthr-ui/commit/de3ff46683dd6b97705b94880435fc12a058331a))

## [35.0.0](https://github.com/kufu/smarthr-ui/compare/v34.3.1...v35.0.0) (2023-08-08)


### ⚠ BREAKING CHANGES

* Headingのtypeのデフォルト値をsectionTitleに、PageHeadingのtypeのデフォルト値をscreenTitleにする (#3561)

### Features

* Badge を追加 ([#3558](https://github.com/kufu/smarthr-ui/issues/3558)) ([c2cd481](https://github.com/kufu/smarthr-ui/commit/c2cd481119c85b0eedbe236871cd34188f40c3c9))
* Headingのtypeのデフォルト値をsectionTitleに、PageHeadingのtypeのデフォルト値をscreenTitleにする ([#3561](https://github.com/kufu/smarthr-ui/issues/3561)) ([8cc5c6c](https://github.com/kufu/smarthr-ui/commit/8cc5c6cbde2b55a4aa9c4c2463c4ea448b32a6e8))
* SectioningContent系コンポーネントに対してrefを設定可能にする ([#3607](https://github.com/kufu/smarthr-ui/issues/3607)) ([5127c08](https://github.com/kufu/smarthr-ui/commit/5127c087c3550b50a88206941e0b5cfde9c56731))


### Bug Fixes

* TextLink から不要な hover スタイルを削除 ([#3613](https://github.com/kufu/smarthr-ui/issues/3613)) ([ffc6e15](https://github.com/kufu/smarthr-ui/commit/ffc6e15ed7182da5824c04414b8093f3a1153fe5))

### [34.3.1](https://github.com/kufu/smarthr-ui/compare/v34.3.0...v34.3.1) (2023-07-31)

## [34.3.0](https://github.com/kufu/smarthr-ui/compare/v34.2.1...v34.3.0) (2023-07-26)


### Features

* RemoteTrigger系Dialogに onToggle, onOpen, onCloseオプションを追加する ([#3565](https://github.com/kufu/smarthr-ui/issues/3565)) ([2549760](https://github.com/kufu/smarthr-ui/commit/25497609d6cf7a2025dd33e935302a138c95a6d6))


### Bug Fixes

* ResponseMessage から不要な props を削除 ([#3577](https://github.com/kufu/smarthr-ui/issues/3577)) ([f81a4d7](https://github.com/kufu/smarthr-ui/commit/f81a4d7170329f6098a618c2e1281010654ff7af))
* SpreadsheetTable に className を追加 ([#3576](https://github.com/kufu/smarthr-ui/issues/3576)) ([528be7d](https://github.com/kufu/smarthr-ui/commit/528be7d7284cd9daa3a1f1dd4402da36f50042f0))
* TabItemがselectedでない場合にもborderが表示されてしまう場合があるため、transparent指定ではなく、border有無を切り替えるstyleに変更 ([#3594](https://github.com/kufu/smarthr-ui/issues/3594)) ([0aaf457](https://github.com/kufu/smarthr-ui/commit/0aaf4579c696d421c3fb162cc295743aed6b7843))
* Tooltip コンポーネントが全画面モード中でも画面上に描画されるように修正 ([#3578](https://github.com/kufu/smarthr-ui/issues/3578)) ([4d952a0](https://github.com/kufu/smarthr-ui/commit/4d952a08b4f8ede6500627dcd404cb3a299fadf2))

### [34.2.1](https://github.com/kufu/smarthr-ui/compare/v34.2.0...v34.2.1) (2023-07-18)


### Bug Fixes

* PageHeadingのexportミスを修正 ([#3570](https://github.com/kufu/smarthr-ui/issues/3570)) ([1a37885](https://github.com/kufu/smarthr-ui/commit/1a3788500527d19bfc8708b7540c46e8381455e0))

## [34.2.0](https://github.com/kufu/smarthr-ui/compare/v34.1.0...v34.2.0) (2023-07-18)


### Features

* PageHeadingコンポーネントを追加 ([#3546](https://github.com/kufu/smarthr-ui/issues/3546)) ([691df20](https://github.com/kufu/smarthr-ui/commit/691df20871f56ecfdf612c56f26a60dddb73f869))


### Bug Fixes

* DropdownMenuButton内にdisabledなButtonコンポーネントを設置するとstyle崩れが発生する問題を修正 ([#3559](https://github.com/kufu/smarthr-ui/issues/3559)) ([e88120c](https://github.com/kufu/smarthr-ui/commit/e88120c2876146ab3e364332166961b1a3990562))

## [34.1.0](https://github.com/kufu/smarthr-ui/compare/v34.0.0...v34.1.0) (2023-07-11)


### Features

* HeadingにvisuallyHiddenオプションを追加する ([#3530](https://github.com/kufu/smarthr-ui/issues/3530)) ([6e63c81](https://github.com/kufu/smarthr-ui/commit/6e63c81d8a12673f06c98427b7db83199acbce80))
* SectioningContent系コンポーネントに対してdata-specなどの属性を設定可能にする ([#3545](https://github.com/kufu/smarthr-ui/issues/3545)) ([ffa8280](https://github.com/kufu/smarthr-ui/commit/ffa8280f742a85128f95d881fa0bbe71bdfc54be))


### Bug Fixes

* AccodionPanelのマークアップを修正し、Section内にHeadingが存在する状態にします ([#3522](https://github.com/kufu/smarthr-ui/issues/3522)) ([9e13844](https://github.com/kufu/smarthr-ui/commit/9e1384450e3cfe73d404d11edd476301f88df3f0))
* AppLuncherのHeadingが自動計算されるようにマークアップを変更する ([#3526](https://github.com/kufu/smarthr-ui/issues/3526)) ([076af86](https://github.com/kufu/smarthr-ui/commit/076af86bbec6cf6499a6f9b7aeef481c020f7b10))
* Checkboxのmixed属性が意図せず表示されてしまう問題を修正 ([#3548](https://github.com/kufu/smarthr-ui/issues/3548)) ([19b3ca9](https://github.com/kufu/smarthr-ui/commit/19b3ca99da0253761bf4751ab7b0ff5cf80493d3))
* eslint-plugin-smarthr で compilerOptions.paths が必須になったため暫定処置 ([#3550](https://github.com/kufu/smarthr-ui/issues/3550)) ([7026a9d](https://github.com/kufu/smarthr-ui/commit/7026a9d1e310d835dd32ec8aaa8f6ad44897798a))
* FormDialogのHeadingが自動計算されるようにマークアップを変更する ([#3523](https://github.com/kufu/smarthr-ui/issues/3523)) ([d0507d3](https://github.com/kufu/smarthr-ui/commit/d0507d379ae3f7d764c18117ca71924fb0206c07))
* InformationPanelのHeadingが自動計算されるようにマークアップを変更する ([#3525](https://github.com/kufu/smarthr-ui/issues/3525)) ([13baaaa](https://github.com/kufu/smarthr-ui/commit/13baaaa7f2f7635e13f5300e43b23b46cf095b8d))
* RightFixedNoteのHeadingが自動計算されるようにマークアップを変更する ([#3524](https://github.com/kufu/smarthr-ui/issues/3524)) ([e1dd140](https://github.com/kufu/smarthr-ui/commit/e1dd1408e54751922ef719abdda3de8122a7a5f2))

## [34.0.0](https://github.com/kufu/smarthr-ui/compare/v33.0.2...v34.0.0) (2023-07-04)


### ⚠ BREAKING CHANGES

* ActionDialogWithTriggerとRemoteTriggerActionDialogのonPressEscapeの引数にclose()が渡っていないのを修正 (#3517)

### Features

* 自動的にHeadingのレベルを計算するArticle, Aside, Nav, Sectionコンポーネントを追加 ([#3489](https://github.com/kufu/smarthr-ui/issues/3489)) ([0d5de00](https://github.com/kufu/smarthr-ui/commit/0d5de008f3c90c55e0d2ca62d8c85dc3cbfd7e3a)), closes [#1475](https://github.com/kufu/smarthr-ui/issues/1475) [#1517](https://github.com/kufu/smarthr-ui/issues/1517) [#1519](https://github.com/kufu/smarthr-ui/issues/1519) [#1584](https://github.com/kufu/smarthr-ui/issues/1584)


### Bug Fixes

* ActionDialogWithTriggerとRemoteTriggerActionDialogのonPressEscapeの引数にclose()が渡っていないのを修正 ([#3517](https://github.com/kufu/smarthr-ui/issues/3517)) ([1dd8a69](https://github.com/kufu/smarthr-ui/commit/1dd8a69e16b4f1a39678e462c65c9428bb25480b))
* FormControlのhtmlForとlabelIdが使えなくなっていたのを修正 ([#3504](https://github.com/kufu/smarthr-ui/issues/3504)) ([9a2bdb6](https://github.com/kufu/smarthr-ui/commit/9a2bdb65ac3ce781215e9d67b4a377c45e17e101))
* TabItemに設定されたidがItemButtonに設定されるように修正 ([#3515](https://github.com/kufu/smarthr-ui/issues/3515)) ([60a2dda](https://github.com/kufu/smarthr-ui/commit/60a2ddad192d45d69e087a03688233d668dd05a7))

### [33.0.2](https://github.com/kufu/smarthr-ui/compare/v33.0.1...v33.0.2) (2023-06-27)

### [33.0.1](https://github.com/kufu/smarthr-ui/compare/v33.0.0...v33.0.1) (2023-06-22)


### Bug Fixes

* alias をやめる ([#3485](https://github.com/kufu/smarthr-ui/issues/3485)) ([5d87554](https://github.com/kufu/smarthr-ui/commit/5d87554fbbb45ee701962adc6f8908ae86fbde91))

## [33.0.0](https://github.com/kufu/smarthr-ui/compare/v32.0.1...v33.0.0) (2023-06-21)


### ⚠ BREAKING CHANGES

* Icon の size をデザイントークンで指定するように変更 (#3431)
* FloatArea の errorText / errorIcon を廃止し、responseMessage を追加 (#3452)

### Features

* "SparklesIcon"の追加 ([#3447](https://github.com/kufu/smarthr-ui/issues/3447)) ([b2c9784](https://github.com/kufu/smarthr-ui/commit/b2c97847566fdc5dbca1cb96b1f323d380c17e9a))
* FloatArea の errorText / errorIcon を廃止し、responseMessage を追加 ([#3452](https://github.com/kufu/smarthr-ui/issues/3452)) ([5ec1e2b](https://github.com/kufu/smarthr-ui/commit/5ec1e2b000b7226e7357f39d2f13ffcb40714063))
* Icon の size をデザイントークンで指定するように変更 ([#3431](https://github.com/kufu/smarthr-ui/issues/3431)) ([2c5305e](https://github.com/kufu/smarthr-ui/commit/2c5305e6469e866217d1af391b83bb8625e26942))
* ResponseMessage を追加 ([#3449](https://github.com/kufu/smarthr-ui/issues/3449)) ([197ea72](https://github.com/kufu/smarthr-ui/commit/197ea72e856236133330012bdc2a1e027b046d42))


### Bug Fixes

* BulkActionRow や EmptyTableBody の colspan を算出するように変更 ([#3469](https://github.com/kufu/smarthr-ui/issues/3469)) ([35c082f](https://github.com/kufu/smarthr-ui/commit/35c082f82b42396a32f5c8946099f9b76f29991d))
* Button[loading] の invalid な HTML を修正 ([#3463](https://github.com/kufu/smarthr-ui/issues/3463)) ([cae7b35](https://github.com/kufu/smarthr-ui/commit/cae7b35ff56307ac2d3276c6dfc4f91cf04a0c41))
* Checkbox の indeterminate に aria-checked を使わないように修正 ([#3474](https://github.com/kufu/smarthr-ui/issues/3474)) ([3a6a011](https://github.com/kufu/smarthr-ui/commit/3a6a0119df3fdd6473aef32ba4ff7d1ef994ee5e))
* CheckBox の wrapper を span に変える ([#3468](https://github.com/kufu/smarthr-ui/issues/3468)) ([d135df2](https://github.com/kufu/smarthr-ui/commit/d135df22102e630b58c02e0ec6a4aa6d9dcef7a0))
* Dialog に width が指定されていない場合の max-width を vieport からの計算に変更 ([#3455](https://github.com/kufu/smarthr-ui/issues/3455)) ([730db72](https://github.com/kufu/smarthr-ui/commit/730db72564ddd16de1e9b701a64de574245c5cd7))
* Dialog の max-width が固定値になっている欠陥を修正 ([#3453](https://github.com/kufu/smarthr-ui/issues/3453)) ([8f9b337](https://github.com/kufu/smarthr-ui/commit/8f9b3375fd865c0c9810f7d808fcf6061af7bf1f))
* FormControl や Fieldset に不要な属性や値があたらないように修正 ([#3462](https://github.com/kufu/smarthr-ui/issues/3462)) ([34e4723](https://github.com/kufu/smarthr-ui/commit/34e4723d856e72d050c0b040f12024f9937a3d92))
* MultiComboBox の width / disabled が DOM に渡らないように修正 ([#3464](https://github.com/kufu/smarthr-ui/issues/3464)) ([40da11b](https://github.com/kufu/smarthr-ui/commit/40da11b51c6ebcf9cd99e18e494f3a965c3a2252))
* RadioButtonPanel の Story で HTML が valid になるよう修正 ([#3465](https://github.com/kufu/smarthr-ui/issues/3465)) ([584dd45](https://github.com/kufu/smarthr-ui/commit/584dd4530504b488df43b5e13307f02563336aa6))
* Select は label 内に含まれる可能性があるため span として提供 ([#3466](https://github.com/kufu/smarthr-ui/issues/3466)) ([6b3631f](https://github.com/kufu/smarthr-ui/commit/6b3631fb071a115044f456aacce08403d4972492))
* Storybook関連ファイルでも @/ エイリアスを利用可能にする ([#3473](https://github.com/kufu/smarthr-ui/issues/3473)) ([d1a38f9](https://github.com/kufu/smarthr-ui/commit/d1a38f9c8c2dabca5ceadd623448bed4bc28cc8e))
* styled-components v6 で削除予定の withComponent を使わないようにする ([#3446](https://github.com/kufu/smarthr-ui/issues/3446)) ([2439ec7](https://github.com/kufu/smarthr-ui/commit/2439ec74a6ee8bc97a46758947ebdba04364a3f3))
* Textarea は label 内に含まれる可能性があるため span として提供 ([#3467](https://github.com/kufu/smarthr-ui/issues/3467)) ([5f9ace8](https://github.com/kufu/smarthr-ui/commit/5f9ace8044c97a9e7410cf2c29c2b2f5b75827a0))
* 各 Dialog の id を portal の親要素に設定されるように修正 ([#3461](https://github.com/kufu/smarthr-ui/issues/3461)) ([fb72915](https://github.com/kufu/smarthr-ui/commit/fb72915e3badb70ddb0b4c4808c3e8772102e86e))

### [32.0.1](https://github.com/kufu/smarthr-ui/compare/v32.0.0...v32.0.1) (2023-06-12)


### Bug Fixes

* Td の position: relative 指定を削除 ([#3428](https://github.com/kufu/smarthr-ui/issues/3428)) ([ffced50](https://github.com/kufu/smarthr-ui/commit/ffced50f8aab24f0bcfa4250fb0581e6faeb53ef))

## [32.0.0](https://github.com/kufu/smarthr-ui/compare/v31.1.0...v32.0.0) (2023-06-07)


### ⚠ BREAKING CHANGES

* DefinitionList を画面サイズに応じて列数を変化させる (#3418)

### Features

* DefinitionList を画面サイズに応じて列数を変化させる ([#3418](https://github.com/kufu/smarthr-ui/issues/3418)) ([a65eae8](https://github.com/kufu/smarthr-ui/commit/a65eae8e4670e14f725f3cf5291658892c2d22c0))
* SpreadsheetTable を追加 ([#3402](https://github.com/kufu/smarthr-ui/issues/3402)) ([9ae76ad](https://github.com/kufu/smarthr-ui/commit/9ae76adef6dabc6f0f7ba8ccaf8e79b252bc55b7))


### Bug Fixes

* DropdownMenuButton のフォーカスリングが見切れていたので修正 ([#3396](https://github.com/kufu/smarthr-ui/issues/3396)) ([bcaa4be](https://github.com/kufu/smarthr-ui/commit/bcaa4be271b849a5fb749fb129b29da9358138ef))
* TableReelにclassNameを設定, Td,Thに不要な文字列が入っていたので修正 ([#3403](https://github.com/kufu/smarthr-ui/issues/3403)) ([142c4c8](https://github.com/kufu/smarthr-ui/commit/142c4c8805e0247e52940a760ead883c57581f38))
* types 配下の整理と barrel import 対応 ([#3410](https://github.com/kufu/smarthr-ui/issues/3410)) ([1e660f5](https://github.com/kufu/smarthr-ui/commit/1e660f5c9739fba569df4fcc61a490089de0de76))

## [31.1.0](https://github.com/kufu/smarthr-ui/compare/v31.0.0...v31.1.0) (2023-05-29)


### Features

* FormGroup とフォームコントロールが内部的に id で紐づくように修正 ([#3357](https://github.com/kufu/smarthr-ui/issues/3357)) ([af50425](https://github.com/kufu/smarthr-ui/commit/af50425ce89c9eb96a0868bfafccff7caf277889))
* FormGroup に入力例と補足文を追加 ([#3358](https://github.com/kufu/smarthr-ui/issues/3358)) ([e9070f4](https://github.com/kufu/smarthr-ui/commit/e9070f47686f33ab3dc428cbe2656c1033052835))


### Bug Fixes

* Dialog に width を指定した場合に max-width が効かなくなる欠陥を修正 ([#3391](https://github.com/kufu/smarthr-ui/issues/3391)) ([cf484bd](https://github.com/kufu/smarthr-ui/commit/cf484bd6a90782cdf5c2d3733e469154b3133f66))
* FormControl の子要素に幅が指定できない欠陥を修正 ([#3390](https://github.com/kufu/smarthr-ui/issues/3390)) ([cec9ec8](https://github.com/kufu/smarthr-ui/commit/cec9ec83a84683b46d8115fc51c1f4e64c6a7550))

## [31.0.0](https://github.com/kufu/smarthr-ui/compare/v30.10.0...v31.0.0) (2023-05-23)


### ⚠ BREAKING CHANGES

* FormGroup をセマンティックに扱えるよう修正 (#3356)

### Features

* FormGroup をセマンティックに扱えるよう修正 ([#3356](https://github.com/kufu/smarthr-ui/issues/3356)) ([797e851](https://github.com/kufu/smarthr-ui/commit/797e8518ba0fed36f77a579cb797a9e686e6faa7))

## [30.10.0](https://github.com/kufu/smarthr-ui/compare/v30.9.0...v30.10.0) (2023-05-16)


### Features

* FilterDropdown に responseMessage を渡せるようにする ([#3348](https://github.com/kufu/smarthr-ui/issues/3348)) ([34cac73](https://github.com/kufu/smarthr-ui/commit/34cac7370c8d506d3cac2b65ceffbfe3e786f6b1))

## [30.9.0](https://github.com/kufu/smarthr-ui/compare/v30.8.0...v30.9.0) (2023-05-15)


### Features

* FormDialog & RemoteTriggerFormDialog を実装 ([#3332](https://github.com/kufu/smarthr-ui/issues/3332)) ([f92d857](https://github.com/kufu/smarthr-ui/commit/f92d857fc02da7fb039a4300f5818893b0096ed5))


### Bug Fixes

* Button 単体で disabledDetail が使えるように修正 ([#3346](https://github.com/kufu/smarthr-ui/issues/3346)) ([682adca](https://github.com/kufu/smarthr-ui/commit/682adca39c687595bead2c78dfadd2f2ae78158e))
* onAdd の型を React.ReactNode から string に変更 ([#3329](https://github.com/kufu/smarthr-ui/issues/3329)) ([d03b866](https://github.com/kufu/smarthr-ui/commit/d03b866bb5cea6073d119865903f00e8ab1b8b45))
* SideMenuItem の focus を focus-visible に変更 ([#3333](https://github.com/kufu/smarthr-ui/issues/3333)) ([224029f](https://github.com/kufu/smarthr-ui/commit/224029fc98db78cf48250fb1ec613629c9e706e8))

## [30.8.0](https://github.com/kufu/smarthr-ui/compare/v30.7.0...v30.8.0) (2023-05-10)


### Features

* DropdownMenuButton の childrenに型的に渡される可能性のあるfalsyな値を許容する ([#3291](https://github.com/kufu/smarthr-ui/issues/3291)) ([0d8298c](https://github.com/kufu/smarthr-ui/commit/0d8298cc51f36c4a6b1b1820657b86f7eb9d2049))
* RadioButtonPanel を追加 ([#3317](https://github.com/kufu/smarthr-ui/issues/3317)) ([ae95db5](https://github.com/kufu/smarthr-ui/commit/ae95db5d399855d6a71c5fcd8f47b30f0c570df8))
* TableReelを追加 ([#3249](https://github.com/kufu/smarthr-ui/issues/3249)) ([1485496](https://github.com/kufu/smarthr-ui/commit/1485496ae7261a7f5400adf564bfaf40da1f0c14))
* ハイコントラストモードに対応 ([#3236](https://github.com/kufu/smarthr-ui/issues/3236)) ([3032a63](https://github.com/kufu/smarthr-ui/commit/3032a637a0efbf75ce15bbe2a297e3cc1ddb0cf3))


### Bug Fixes

* Th のソートアイコンがフォントサイズに依って重なってしまうバグを修正 ([#3290](https://github.com/kufu/smarthr-ui/issues/3290)) ([157b0c2](https://github.com/kufu/smarthr-ui/commit/157b0c2495ad8276385076fc44bb105a17a17598))

## [30.7.0](https://github.com/kufu/smarthr-ui/compare/v30.6.0...v30.7.0) (2023-04-25)


### Features

* ComboBoxのinput要素にrequired属性と、それ以外の属性を設定できるinputAttributesを追加する ([#3284](https://github.com/kufu/smarthr-ui/issues/3284)) ([1828338](https://github.com/kufu/smarthr-ui/commit/18283383d19bb0eb9056cb06923374a3a6287822))
* Enable ComboBox item.label to accept ReactNode ([#3270](https://github.com/kufu/smarthr-ui/issues/3270)) ([b1e3a42](https://github.com/kufu/smarthr-ui/commit/b1e3a4215f4dc7a8c201b895171d3119e1113bfc))

## [30.6.0](https://github.com/kufu/smarthr-ui/compare/v30.5.0...v30.6.0) (2023-04-18)


### Features

* RemoteTriggerMessageDialog を追加する ([#3260](https://github.com/kufu/smarthr-ui/issues/3260)) ([565d03c](https://github.com/kufu/smarthr-ui/commit/565d03c82a2049837d9a1e633a99f593a2c6f5df))


### Bug Fixes

* ドロップダウンメニューの項目が長いときに項目がベースを突き抜けてしまうのを修正した ([#3252](https://github.com/kufu/smarthr-ui/issues/3252)) ([68b6341](https://github.com/kufu/smarthr-ui/commit/68b63417f0d0c3ad7a045df1db6a62aebbb40864))

## [30.5.0](https://github.com/kufu/smarthr-ui/compare/v30.4.0...v30.5.0) (2023-04-13)


### Features

* AppLauncher の多言語化対応 ([#3264](https://github.com/kufu/smarthr-ui/issues/3264)) ([96c345f](https://github.com/kufu/smarthr-ui/commit/96c345f9e36c05aedce4e515c489f6ba2f2d6bee))

## [30.4.0](https://github.com/kufu/smarthr-ui/compare/v30.3.0...v30.4.0) (2023-04-12)


### Features

* FilterDropdown の trigger に任意の button props を渡せるようにする ([#3261](https://github.com/kufu/smarthr-ui/issues/3261)) ([54a75d3](https://github.com/kufu/smarthr-ui/commit/54a75d33eefecf58d0907655d674966872909993))

## [30.3.0](https://github.com/kufu/smarthr-ui/compare/v30.2.0...v30.3.0) (2023-04-04)


### Features

* Input に read-only な視覚的表現を追加 ([#3224](https://github.com/kufu/smarthr-ui/issues/3224)) ([510e44f](https://github.com/kufu/smarthr-ui/commit/510e44fcd187adfd669f5626e40bc1d1c522a341))
* MouseEventを扱えるようにする ([dccd952](https://github.com/kufu/smarthr-ui/commit/dccd95230d58337147845fb3826760f521b1c42d))
* MouseEventを扱えるようにする ([#3237](https://github.com/kufu/smarthr-ui/issues/3237)) ([6078dc9](https://github.com/kufu/smarthr-ui/commit/6078dc94ae89a10f0cd268caad61a308bf731b9c))
* RemoteTriggerActionDialogを実装 ([#3227](https://github.com/kufu/smarthr-ui/issues/3227)) ([409a38d](https://github.com/kufu/smarthr-ui/commit/409a38d6673e8836fd985f506fd5918bc4762623))


### Bug Fixes

* decorators内の個別のdecoratorの指定を任意にする ([#3235](https://github.com/kufu/smarthr-ui/issues/3235)) ([50b2ec8](https://github.com/kufu/smarthr-ui/commit/50b2ec83801fe1e3cd7ba1c548fdb009c44fcdb0))
* ModelessDialog 内のスクロールが伝搬しないように制御 ([#3238](https://github.com/kufu/smarthr-ui/issues/3238)) ([4383789](https://github.com/kufu/smarthr-ui/commit/4383789bb52b8b183469d94dedbbf61740064256))

## [30.2.0](https://github.com/kufu/smarthr-ui/compare/v30.1.1...v30.2.0) (2023-03-22)


### Features

* MessageScreen のロゴを差し替えられるように修正 ([#3204](https://github.com/kufu/smarthr-ui/issues/3204)) ([a83bce3](https://github.com/kufu/smarthr-ui/commit/a83bce399a71ca1279a6e7687e88d5f146a8fe1e))
* 翻訳用コンポーネントなどを差し込み可能にするため string型 を ReactNode に変更する ([#3203](https://github.com/kufu/smarthr-ui/issues/3203)) ([4cc6091](https://github.com/kufu/smarthr-ui/commit/4cc609141b85c8f09a0778bc44459a16001d81e0))


### Bug Fixes

* Calendar の初期表示を修正 ([#3211](https://github.com/kufu/smarthr-ui/issues/3211)) ([37d668f](https://github.com/kufu/smarthr-ui/commit/37d668f3205586c141aed6d62877cdfffefb91d5))

### [30.1.1](https://github.com/kufu/smarthr-ui/compare/v30.1.0...v30.1.1) (2023-03-14)


### Bug Fixes

* FilterDropdown の効いていないスタイリングを修正 ([#3185](https://github.com/kufu/smarthr-ui/issues/3185)) ([de4f67e](https://github.com/kufu/smarthr-ui/commit/de4f67e1630a107a183bbfe2bab6995f8f8b8b2e))
* SSRでの使用を考慮し、不必要なuseLayoutEffectの使用をなくす ([#3186](https://github.com/kufu/smarthr-ui/issues/3186)) ([a8b57b1](https://github.com/kufu/smarthr-ui/commit/a8b57b186b057ec8964730d60b05289ceba571f7))

## [30.1.0](https://github.com/kufu/smarthr-ui/compare/v30.0.1...v30.1.0) (2023-03-07)


### Features

* ActionDialogWithTrigger を実装 ([#3172](https://github.com/kufu/smarthr-ui/issues/3172)) ([72bfd6c](https://github.com/kufu/smarthr-ui/commit/72bfd6c23a8ecb39b53fb6469a61259823904894))


### Bug Fixes

* FilterDropdownのResetButtonLayoutにthemeを渡すようにする ([#3181](https://github.com/kufu/smarthr-ui/issues/3181)) ([ced8de8](https://github.com/kufu/smarthr-ui/commit/ced8de8d4978344b0c96da352b023c9db0df7eb4))

### [30.0.1](https://github.com/kufu/smarthr-ui/compare/v30.0.0...v30.0.1) (2023-03-01)


### Bug Fixes

* alias import を相対パスに置き換え ([#3173](https://github.com/kufu/smarthr-ui/issues/3173)) ([22260f2](https://github.com/kufu/smarthr-ui/commit/22260f22fc6c0191bf648aaf3b1b1d07760ad622))

## [30.0.0](https://github.com/kufu/smarthr-ui/compare/v29.0.2...v30.0.0) (2023-03-01)


### ⚠ BREAKING CHANGES

* ActionDialog の processing を Button の loading で置き換え (#3159)
* FloatArea の top / bottom をデザイントークンで指定するように修正 (#3153)

### Features

* ActionDialog の processing を Button の loading で置き換え ([#3159](https://github.com/kufu/smarthr-ui/issues/3159)) ([ffc6d9a](https://github.com/kufu/smarthr-ui/commit/ffc6d9ab6351dc1f6a377e0f7fe40fa1799e1c43))
* generateIcon を追加 ([#3161](https://github.com/kufu/smarthr-ui/issues/3161)) ([296b316](https://github.com/kufu/smarthr-ui/commit/296b316bb6e452f48c34e9c0ae038ee6c209fab8))


### Bug Fixes

* DropdownMenuButton に渡した props を引き金となるボタンに渡すよう修正 ([#3152](https://github.com/kufu/smarthr-ui/issues/3152)) ([72c669a](https://github.com/kufu/smarthr-ui/commit/72c669ae2e81f4c75d0bd90025bad0d58c4d93fc))
* FloatArea の top / bottom をデザイントークンで指定するように修正 ([#3153](https://github.com/kufu/smarthr-ui/issues/3153)) ([8028e2e](https://github.com/kufu/smarthr-ui/commit/8028e2e91f776b9de04c4ea21512241f05216a72))
* Pagination の aria-label の内容が aria-current とダブっているため調整する ([#3147](https://github.com/kufu/smarthr-ui/issues/3147)) ([92ed7d6](https://github.com/kufu/smarthr-ui/commit/92ed7d6b9051b7d1834b0566109e395956fcdc13))

### [29.0.2](https://github.com/kufu/smarthr-ui/compare/v29.0.1...v29.0.2) (2023-02-24)


### Bug Fixes

* DatePicker の和暦入力後に Enter で変換されないバグを修正 ([#3150](https://github.com/kufu/smarthr-ui/issues/3150)) ([48b1292](https://github.com/kufu/smarthr-ui/commit/48b129265cdc9ff21ae35e1b37815edb4fd54949))
* 存在しない onSort を使っていたため修正 ([#3156](https://github.com/kufu/smarthr-ui/issues/3156)) ([96ee00d](https://github.com/kufu/smarthr-ui/commit/96ee00daf0d8c78784d5ae23d7d5fde168718a05))

### [29.0.1](https://github.com/kufu/smarthr-ui/compare/v29.0.0...v29.0.1) (2023-02-24)


### Bug Fixes

* FilterDropdown が狭い画面幅でも使えるように修正 ([#3130](https://github.com/kufu/smarthr-ui/issues/3130)) ([beb0776](https://github.com/kufu/smarthr-ui/commit/beb0776a1f63aded4068392708c797f5a087b9b2))
* Th/TdCheckbox の export 漏れを修正 ([#3151](https://github.com/kufu/smarthr-ui/issues/3151)) ([e41208f](https://github.com/kufu/smarthr-ui/commit/e41208fbcd04eff6428053c746c584212b6b5d27))

## [29.0.0](https://github.com/kufu/smarthr-ui/compare/v28.0.0...v29.0.0) (2023-02-21)


### ⚠ BREAKING CHANGES

* Th に並び替え機能を追加 (#3128)
* VisuallyHiddenTextコンポーネントを追加する (#3126)

### Features

* Base に overflow を追加 ([#3129](https://github.com/kufu/smarthr-ui/issues/3129)) ([07e214b](https://github.com/kufu/smarthr-ui/commit/07e214b82a27fc638c28e231bdf4a90598afcc92))
* Th に並び替え機能を追加 ([#3128](https://github.com/kufu/smarthr-ui/issues/3128)) ([20cb8d0](https://github.com/kufu/smarthr-ui/commit/20cb8d0de1c73c2d357088b0eb68e4abc7bb23a6))
* ThCheckbox と TdCheckbox を追加 ([#3136](https://github.com/kufu/smarthr-ui/issues/3136)) ([a9b9fd0](https://github.com/kufu/smarthr-ui/commit/a9b9fd0d05ad17b961b7bcbc56378640a8f62bba))
* VisuallyHiddenTextコンポーネントを追加する ([#3126](https://github.com/kufu/smarthr-ui/issues/3126)) ([20a2ed4](https://github.com/kufu/smarthr-ui/commit/20a2ed4cd85d873707739a33b290a4d6b85695c9))


### Bug Fixes

* DatePicker の width を指定できるように修正 ([#3133](https://github.com/kufu/smarthr-ui/issues/3133)) ([4761a93](https://github.com/kufu/smarthr-ui/commit/4761a932c910b8c3ecd852e4856e246db54e5e7a))
* HeadlineArea を deprecated にする ([#3132](https://github.com/kufu/smarthr-ui/issues/3132)) ([1ddcdcc](https://github.com/kufu/smarthr-ui/commit/1ddcdcc2900d21953ec3c5d327ced15a5076f77d))
* InputFileの背景色指定漏れに対応する ([#3135](https://github.com/kufu/smarthr-ui/issues/3135)) ([5a082e5](https://github.com/kufu/smarthr-ui/commit/5a082e5a5538f2bfe6df2dd608029595c808d44e))
* SingleComboBox 内の typo を修正 ([#3134](https://github.com/kufu/smarthr-ui/issues/3134)) ([98ecead](https://github.com/kufu/smarthr-ui/commit/98eceada17dabde20b666d7d5235e88b33706f41))

## [28.0.0](https://github.com/kufu/smarthr-ui/compare/v27.1.0...v28.0.0) (2023-02-14)


### ⚠ BREAKING CHANGES

* コンポーネント内の文言を変更する方法をdecoratorsに統一する ([#3039](https://github.com/kufu/smarthr-ui/issues/3039)) ([5cc10ca](https://github.com/kufu/smarthr-ui/commit/5cc10ca7f119f83d335c642495b0475264fe203d))

## [27.1.0](https://github.com/kufu/smarthr-ui/compare/v27.0.0...v27.1.0) (2023-02-08)


### Features

* ActionDialog に decorators オプションを追加する ([#3095](https://github.com/kufu/smarthr-ui/issues/3095)) ([4c05b57](https://github.com/kufu/smarthr-ui/commit/4c05b575052cec8b787073338e039a815c64a5c2))
* circleciにchromaticを追加 ([#3067](https://github.com/kufu/smarthr-ui/issues/3067)) ([a86dc8d](https://github.com/kufu/smarthr-ui/commit/a86dc8d6998c9f27e8992dff8494fa931b9dc0f2))
* MessageDialog に decorators オプションを追加する ([#3094](https://github.com/kufu/smarthr-ui/issues/3094)) ([0935372](https://github.com/kufu/smarthr-ui/commit/093537204fe077b735573e3121a2ba84a13b41ea))
* ModelessDialog に decorators属性を追加する ([#3087](https://github.com/kufu/smarthr-ui/issues/3087)) ([75e27e2](https://github.com/kufu/smarthr-ui/commit/75e27e2f90b8c155bf029fbb0c2798c59414809c))
* storysourceを追加 ([#3090](https://github.com/kufu/smarthr-ui/issues/3090)) ([2a8acf9](https://github.com/kufu/smarthr-ui/commit/2a8acf91edefcd45d8607a24cbe84c56fd678d2d))


### Bug Fixes

* Button の無効理由が見きれないように Tooltip の位置を自動に変更 ([#3092](https://github.com/kufu/smarthr-ui/issues/3092)) ([5d2df56](https://github.com/kufu/smarthr-ui/commit/5d2df5660797328b6e7d2be4f2a28c1edacfd972))
* SideMenu の現在地色が背景色の上に載ると見えなかったので調整 ([#3091](https://github.com/kufu/smarthr-ui/issues/3091)) ([60d669d](https://github.com/kufu/smarthr-ui/commit/60d669d1dfb4b9db13ad766dc1dd26d7316002e4))

## [27.0.0](https://github.com/kufu/smarthr-ui/compare/v26.1.0...v27.0.0) (2023-02-01)


### ⚠ BREAKING CHANGES

* Center の天地中央揃えを verticalCentering に変更 (#3079)
* DropdownMenuButton の labelのデフォルト値を削除 (#3078)

### Features

* Base に背景色を指定するための color を追加 ([#3081](https://github.com/kufu/smarthr-ui/issues/3081)) ([99d11e2](https://github.com/kufu/smarthr-ui/commit/99d11e2e8ac1e8e10d30161e0c28718ca9aec2ed))
* BaseColumn を追加 ([#3085](https://github.com/kufu/smarthr-ui/issues/3085)) ([8dd0ae1](https://github.com/kufu/smarthr-ui/commit/8dd0ae11a23cba8af67602313bfa4f8abd0de807)), closes [#3081](https://github.com/kufu/smarthr-ui/issues/3081)
* DropZone に decorators 属性を追加 ([#3084](https://github.com/kufu/smarthr-ui/issues/3084)) ([6cc5240](https://github.com/kufu/smarthr-ui/commit/6cc524098688282d03db7cfbc0c204b19eb0577a))
* filter-dropdown に decorators 属性を追加 ([#3064](https://github.com/kufu/smarthr-ui/issues/3064)) ([c5116e8](https://github.com/kufu/smarthr-ui/commit/c5116e889bd09193741be9cab12ebac5c4e143ae))
* header コンポーネントのtenants[number].name を string から ReactNode に変更 ([#3063](https://github.com/kufu/smarthr-ui/issues/3063)) ([9e827fe](https://github.com/kufu/smarthr-ui/commit/9e827fe3fbbda1bcfee7a172700f1b7216e3366e))
* icon の alt属性を ReactNode に変更する ([#3060](https://github.com/kufu/smarthr-ui/issues/3060)) ([49ecb5b](https://github.com/kufu/smarthr-ui/commit/49ecb5b6e2f691fbd8cbef9a09089408c1f724c0))
* message-screen の links[number]label を string から ReactNode に変更 ([#3055](https://github.com/kufu/smarthr-ui/issues/3055)) ([5d59b81](https://github.com/kufu/smarthr-ui/commit/5d59b81b171914707f1987d21e9101c41774ff8c))
* search-input に decorators 属性を追加 ([#3068](https://github.com/kufu/smarthr-ui/issues/3068)) ([a5434d5](https://github.com/kufu/smarthr-ui/commit/a5434d5bfbb5adb4d32f1ff5061edc61b9ffe6e7))
* SideMenu を実験的に追加 ([#3070](https://github.com/kufu/smarthr-ui/issues/3070)) ([847cecf](https://github.com/kufu/smarthr-ui/commit/847cecf55b793698afcd4500e9f05a0acb548349))


### Bug Fixes

* Center の天地中央揃えを verticalCentering に変更 ([#3079](https://github.com/kufu/smarthr-ui/issues/3079)) ([6a277d3](https://github.com/kufu/smarthr-ui/commit/6a277d3dc4862cc85518d3868e8b430618697f3e))
* SideMenu の current が iOS の VoiceOver で効いていなかったので修正 ([#3086](https://github.com/kufu/smarthr-ui/issues/3086)) ([897c0db](https://github.com/kufu/smarthr-ui/commit/897c0dbd5a6bcb8a30721505e4bf551bc22acefb))


* DropdownMenuButton の labelのデフォルト値を削除 ([#3078](https://github.com/kufu/smarthr-ui/issues/3078)) ([e5cc491](https://github.com/kufu/smarthr-ui/commit/e5cc4916c545068e52c5c25996bae5b66826b920))

## [26.1.0](https://github.com/kufu/smarthr-ui/compare/v26.0.0...v26.1.0) (2023-01-26)


### Features

* information-panel に decoratorsオプションを追加 ([#3052](https://github.com/kufu/smarthr-ui/issues/3052)) ([e68a584](https://github.com/kufu/smarthr-ui/commit/e68a5840493d7e7b93a0873c98c7c7eb27c6e088))
* input-file に decoratorsオプションを追加 ([#3056](https://github.com/kufu/smarthr-ui/issues/3056)) ([e2aa566](https://github.com/kufu/smarthr-ui/commit/e2aa566160bf4760e4d2aee6186ac5f1235df99a))
* loader の alt, text オプションを ReactNode に変更 ([#3057](https://github.com/kufu/smarthr-ui/issues/3057)) ([fa63a4e](https://github.com/kufu/smarthr-ui/commit/fa63a4e18f0b348cda5d8472a821623bccc899f1))
* right-fixed-note に decoratorsオプションを追加 ([#3054](https://github.com/kufu/smarthr-ui/issues/3054)) ([42eadda](https://github.com/kufu/smarthr-ui/commit/42eadda559a962ac777f2cfade5fc09c0a5cc5ad))
* select に decoratorsオプションを追加 ([#3053](https://github.com/kufu/smarthr-ui/issues/3053)) ([a8147fd](https://github.com/kufu/smarthr-ui/commit/a8147fd838632ce7ba640804d56b1e3d6295c50e))
* textarea に decorators props を追加 ([#3048](https://github.com/kufu/smarthr-ui/issues/3048)) ([7eb8cde](https://github.com/kufu/smarthr-ui/commit/7eb8cdeddf8500f01170ae598df6d0666095e86b))
* ドラッグハンドルの色を常時表示・ホバーカラーを設定する ([#3051](https://github.com/kufu/smarthr-ui/issues/3051)) ([bc24a40](https://github.com/kufu/smarthr-ui/commit/bc24a404ab28dd267dd3b0d82e6e2c892a93c256))


### Bug Fixes

* add overflow: hidden; to Loader ([#3058](https://github.com/kufu/smarthr-ui/issues/3058)) ([af691af](https://github.com/kufu/smarthr-ui/commit/af691af6a78e29a0f6e3974c05a89a25a3e4feff))
* classNameを追加 ([#3059](https://github.com/kufu/smarthr-ui/issues/3059)) ([83dab22](https://github.com/kufu/smarthr-ui/commit/83dab224ae11bab48a4b8e8b786e080cb398fbe0))
* EmptyTableBody に要素 props を追加 ([89a016c](https://github.com/kufu/smarthr-ui/commit/89a016c5e649c262e4a52d4a138b645cdeac4399))
* ダイアログが `portalParent` 指定時に動かなくなっていた問題の修正 ([#3061](https://github.com/kufu/smarthr-ui/issues/3061)) ([5fdba7e](https://github.com/kufu/smarthr-ui/commit/5fdba7eaed233c9e7a91767192ec2950e0cb7318))
* チャート色を30色に拡張 ([#3062](https://github.com/kufu/smarthr-ui/issues/3062)) ([6317954](https://github.com/kufu/smarthr-ui/commit/6317954fa1c91033a6556e9be04f4eefe5e10baf))

## [26.0.0](https://github.com/kufu/smarthr-ui/compare/v25.1.1...v26.0.0) (2023-01-23)


### ⚠ BREAKING CHANGES

* dropdown-button を dropdown-menu-button にrename (#3038)

* dropdown-button を dropdown-menu-button にrename ([#3038](https://github.com/kufu/smarthr-ui/issues/3038)) ([cadb652](https://github.com/kufu/smarthr-ui/commit/cadb65229692719c28cbcb2dbd4176770ab8d89a))

### [25.1.1](https://github.com/kufu/smarthr-ui/compare/v25.1.0...v25.1.1) (2023-01-20)

## [25.1.0](https://github.com/kufu/smarthr-ui/compare/v25.0.2...v25.1.0) (2023-01-19)


### Features

* グラフ色を追加 ([#3023](https://github.com/kufu/smarthr-ui/issues/3023)) ([dff34e8](https://github.com/kufu/smarthr-ui/commit/dff34e866c9d0ad076c2a7f6d8ca5609a3e7128a))


### Bug Fixes

* MultiComboBox と FilterDropdown を組み合わせて使うと特定の状況で意図せずドロップダウンが閉じるのを修正した ([#3035](https://github.com/kufu/smarthr-ui/issues/3035)) ([8afd405](https://github.com/kufu/smarthr-ui/commit/8afd405d4621effdf6d09de654c6aeba16834946))

### [25.0.2](https://github.com/kufu/smarthr-ui/compare/v25.0.1...v25.0.2) (2022-12-27)


### Bug Fixes

* add line-height to AppLauncher ([#3005](https://github.com/kufu/smarthr-ui/issues/3005)) ([c04f16f](https://github.com/kufu/smarthr-ui/commit/c04f16f1c5bc961bc86edde36abc48737d0ce441))

### [25.0.1](https://github.com/kufu/smarthr-ui/compare/v25.0.0...v25.0.1) (2022-12-22)


### Bug Fixes

* Header, AppLauncher の props で入れられる値を広げる ([#2995](https://github.com/kufu/smarthr-ui/issues/2995)) ([4337492](https://github.com/kufu/smarthr-ui/commit/4337492677e79205c93e9d009d6f4550e24d6910))

## [25.0.0](https://github.com/kufu/smarthr-ui/compare/v24.3.0...v25.0.0) (2022-12-20)


### ⚠ BREAKING CHANGES

* ヘッダーの tenants props 型を変更 (#2983)

### Features

* CheckBoxにエラーのステータスを追加する ([#2985](https://github.com/kufu/smarthr-ui/issues/2985)) ([f9d6d44](https://github.com/kufu/smarthr-ui/commit/f9d6d447cc7c5cbd3449b2b4e67c0ff4585e3cbe))


### Bug Fixes

* tertiaryLinkのtextにReactNodeを渡せるよう修正 ([#2984](https://github.com/kufu/smarthr-ui/issues/2984)) ([4da379f](https://github.com/kufu/smarthr-ui/commit/4da379fe29918b13135db73e0a3e220509e735ac))
* valueからvariantに変更 ([#2986](https://github.com/kufu/smarthr-ui/issues/2986)) ([2ab98df](https://github.com/kufu/smarthr-ui/commit/2ab98df883d0ca3da8650579d9a041d774a25629))
* インポートしやすいよう、トップレベルで EmptyTableBody を export ([#2988](https://github.com/kufu/smarthr-ui/issues/2988)) ([f15942f](https://github.com/kufu/smarthr-ui/commit/f15942f9de637787f9ed140374a6bc683dd4307c))
* ヘッダーの tenants props 型を変更 ([#2983](https://github.com/kufu/smarthr-ui/issues/2983)) ([73ae3a7](https://github.com/kufu/smarthr-ui/commit/73ae3a76040afd6204f24965c9eb38da02ee199c))

## [24.3.0](https://github.com/kufu/smarthr-ui/compare/v24.2.0...v24.3.0) (2022-12-12)


### Features

* `EmptyTableBody` の追加 ([#2948](https://github.com/kufu/smarthr-ui/issues/2948)) ([9f8ab6e](https://github.com/kufu/smarthr-ui/commit/9f8ab6ed69561e877a930f01ee91c80c241a1a90))
* SingleComboBox の onClear の引数に event を渡せるようにした ([#2950](https://github.com/kufu/smarthr-ui/issues/2950)) ([2636ee5](https://github.com/kufu/smarthr-ui/commit/2636ee5256d9a219c15167f4fe6b1f2e9d12f17c))
* アプリランチャーの urlToShowAll props を optional にする ([#2969](https://github.com/kufu/smarthr-ui/issues/2969)) ([d0124d0](https://github.com/kufu/smarthr-ui/commit/d0124d0ac863684b6ea16b174ad88b026f1979a7))


### Bug Fixes

* ComboBoxのstyle調整 & inputにfocusしたままdropdownが閉じた状態でcaret downをクリックしてもdropdownが開かない問題を修正 ([#2964](https://github.com/kufu/smarthr-ui/issues/2964)) ([50cea8d](https://github.com/kufu/smarthr-ui/commit/50cea8dbff5759b903a681fc21baa81eec5572cd))
* inputWithTooltip で width に比率を渡しても適用されるようにする ([#2970](https://github.com/kufu/smarthr-ui/issues/2970)) ([9552c0b](https://github.com/kufu/smarthr-ui/commit/9552c0bd85a68b09a36dd108ae78f37ec4bfc6cd))
* ルートからのインポートをやめる ([#2980](https://github.com/kufu/smarthr-ui/issues/2980)) ([03f5b87](https://github.com/kufu/smarthr-ui/commit/03f5b87320c9413208cb9fba0c91c483bcbf7fd3))

## [24.2.0](https://github.com/kufu/smarthr-ui/compare/v24.1.0...v24.2.0) (2022-12-07)


### Features

* アプリランチャーを追加 ([#2916](https://github.com/kufu/smarthr-ui/issues/2916)) ([ed84167](https://github.com/kufu/smarthr-ui/commit/ed8416763383134500105bc5eb7fac0f3f6fd0c3))


### Bug Fixes

* Dropdown系コンポーネント内で SingleComboBoxの選択肢をclickすると Dropdownが閉じてしまうバグを修正する ([#2949](https://github.com/kufu/smarthr-ui/issues/2949)) ([41c3728](https://github.com/kufu/smarthr-ui/commit/41c3728f171a1c0baf559fa1c51b323001c39c90))
* typeof の比較を修正 ([#2963](https://github.com/kufu/smarthr-ui/issues/2963)) ([af36505](https://github.com/kufu/smarthr-ui/commit/af36505e70fafcc45c9a479ab22067434ca42044))

## [24.1.0](https://github.com/kufu/smarthr-ui/compare/v24.0.0...v24.1.0) (2022-11-30)


### Features

* `Center` の追加 ([#2928](https://github.com/kufu/smarthr-ui/issues/2928)) ([4c97960](https://github.com/kufu/smarthr-ui/commit/4c9796005cd15dda687dc7f87eb28688f365b3a1))
* combo box に decorator option を追加する ([#2932](https://github.com/kufu/smarthr-ui/issues/2932)) ([cfa30bb](https://github.com/kufu/smarthr-ui/commit/cfa30bb91ad9863ce13edd605504da96420b0c84))
* dropdown width option の初期値をautoにする ([#2938](https://github.com/kufu/smarthr-ui/issues/2938)) ([883573e](https://github.com/kufu/smarthr-ui/commit/883573ec8eeec70273f8c096f7714455a2cbf573))
* MultiComboBoxのドロップダウンリストの幅を指定可能にする ([#2935](https://github.com/kufu/smarthr-ui/issues/2935)) ([404a57e](https://github.com/kufu/smarthr-ui/commit/404a57ed097163d75cb903df8d44e9769a3603f1))
* PageCounter を追加 ([#2921](https://github.com/kufu/smarthr-ui/issues/2921)) ([07f4c10](https://github.com/kufu/smarthr-ui/commit/07f4c10e59a169db3e5790fe1c92fe447911b61e))
* SingleComboBoxのドロップダウンリストの幅を指定可能にする ([#2920](https://github.com/kufu/smarthr-ui/issues/2920)) ([b00160d](https://github.com/kufu/smarthr-ui/commit/b00160d0cab4e812c3c41f876a2e6f63319a1e8f))
* 入力系コンポーネントに ref を渡せるよう修正 ([#2933](https://github.com/kufu/smarthr-ui/issues/2933)) ([37af5e5](https://github.com/kufu/smarthr-ui/commit/37af5e598ae5221eda1aada2ce91ddc4bafaf441))


### Bug Fixes

* portal root 要素の管理方法を state から ref に変更 ([#2936](https://github.com/kufu/smarthr-ui/issues/2936)) ([7de4fd3](https://github.com/kufu/smarthr-ui/commit/7de4fd3db3a65f536e0f8b91488a9366e5cdc4e5))
* カスタムボタン判定を最初に行うように変更 ([#2937](https://github.com/kufu/smarthr-ui/issues/2937)) ([fa1cf47](https://github.com/kufu/smarthr-ui/commit/fa1cf4792c766bfdffe783ad0e37a687f133c020))

## [24.0.0](https://github.com/kufu/smarthr-ui/compare/v23.6.0...v24.0.0) (2022-11-21)


### ⚠ BREAKING CHANGES

* drop IndexNav component (#2917)

### Features

* InputFileの文言を変更可能にする ([#2919](https://github.com/kufu/smarthr-ui/issues/2919)) ([214036d](https://github.com/kufu/smarthr-ui/commit/214036d436c78420669576ba6ba47a72e481fe9c))
* 一部の入力系コンポーネントに ref を渡せるよう修正 ([#2929](https://github.com/kufu/smarthr-ui/issues/2929)) ([1af55af](https://github.com/kufu/smarthr-ui/commit/1af55afab4a1745d75b66413848c91b353961f47))


### Bug Fixes

* combobox default-item optionのバグを修正する ([#2914](https://github.com/kufu/smarthr-ui/issues/2914)) ([9ed78ad](https://github.com/kufu/smarthr-ui/commit/9ed78ada4e7cbd44d083166d8be973a1add69866))
* Tooltip を div から span に変更 ([#2918](https://github.com/kufu/smarthr-ui/issues/2918)) ([6afa0b4](https://github.com/kufu/smarthr-ui/commit/6afa0b4ff4acb84a5ce47a0958f715707b44b4fe))


* drop IndexNav component ([#2917](https://github.com/kufu/smarthr-ui/issues/2917)) ([d2a78d5](https://github.com/kufu/smarthr-ui/commit/d2a78d5a7918ed2f780cd44276c7a23f3571e106))

## [23.6.0](https://github.com/kufu/smarthr-ui/compare/v23.5.0...v23.6.0) (2022-11-15)


### Features

* comboboxのドロップダウンメニューリスト内にヒントを設置できるオプションを追加 ([#2896](https://github.com/kufu/smarthr-ui/issues/2896)) ([7c5babf](https://github.com/kufu/smarthr-ui/commit/7c5babf4ac3a4f587374f9ffb83cf5d979b3f5d4))
* DropdownButton に disabled な理由を渡せるようにする ([#2910](https://github.com/kufu/smarthr-ui/issues/2910)) ([917227e](https://github.com/kufu/smarthr-ui/commit/917227eade7faa45a9b776e828ec79a0d219f708))
* faRegClockアイコンを追加 ([#2911](https://github.com/kufu/smarthr-ui/issues/2911)) ([d390e2f](https://github.com/kufu/smarthr-ui/commit/d390e2f7132277441394cffc5bf6092a28221b84))
* single combo box に prefix optionを追加する ([#2899](https://github.com/kufu/smarthr-ui/issues/2899)) ([7dd1169](https://github.com/kufu/smarthr-ui/commit/7dd1169385f9527f262b249cd5e6c2ac4bf92e79))


### Bug Fixes

* DatePicker に invalidな日付文字列が渡された場合の動作を修正する ([#2876](https://github.com/kufu/smarthr-ui/issues/2876)) ([1741524](https://github.com/kufu/smarthr-ui/commit/1741524d0deeb1a697c7667e5a202e28e16b5c7f))
* hooksの設定漏れを修正する ([#2897](https://github.com/kufu/smarthr-ui/issues/2897)) ([5df553e](https://github.com/kufu/smarthr-ui/commit/5df553e34f2656b58dfbe1d042ca9a075673d1ee))
* Tooltip のフォーカスリングを SmartHR UI 化 ([#2900](https://github.com/kufu/smarthr-ui/issues/2900)) ([74d44d6](https://github.com/kufu/smarthr-ui/commit/74d44d674548993015153f66c2c67317d8495cd8))

## [23.5.0](https://github.com/kufu/smarthr-ui/compare/v23.4.1...v23.5.0) (2022-11-08)


### Features

* add defaultItem option for single-combo-box ([#2858](https://github.com/kufu/smarthr-ui/issues/2858)) ([bb1ce1c](https://github.com/kufu/smarthr-ui/commit/bb1ce1cdb70775eab27dca23c081590d6391831c))


### Bug Fixes

* ButtonWrapper に渡していた loading を Transient Props に変更 ([#2883](https://github.com/kufu/smarthr-ui/issues/2883)) ([c19d180](https://github.com/kufu/smarthr-ui/commit/c19d180b62b4061dff13f4a5a8f4e6589a1d3b73))
* フォーカススタイルにユーザー指定の OUTLINE を反映 ([#2875](https://github.com/kufu/smarthr-ui/issues/2875)) ([39b749a](https://github.com/kufu/smarthr-ui/commit/39b749a15055af139d767f06bf546c680eff6fa3))

### [23.4.1](https://github.com/kufu/smarthr-ui/compare/v23.4.0...v23.4.1) (2022-11-04)


### Bug Fixes

* Button with Loader が ThemeProvider 前提になっていたので修正 ([#2879](https://github.com/kufu/smarthr-ui/issues/2879)) ([6eadea4](https://github.com/kufu/smarthr-ui/commit/6eadea404f77d2d0dc553587d51c51ba88ef856f))

## [23.4.0](https://github.com/kufu/smarthr-ui/compare/v23.3.0...v23.4.0) (2022-11-01)


### Features

* Button に処理中の状態を追加 ([#2774](https://github.com/kufu/smarthr-ui/issues/2774)) ([53532bc](https://github.com/kufu/smarthr-ui/commit/53532bccf956c16dae5c98d669821fa9cca65927))


### Bug Fixes

* Icon with Text の複数行表示を修正 ([#2859](https://github.com/kufu/smarthr-ui/issues/2859)) ([9118737](https://github.com/kufu/smarthr-ui/commit/91187378e37c93570cef8e33a3291c05edb7e1c6))
* InformationPanel のスタイリングを微調整 ([#2819](https://github.com/kufu/smarthr-ui/issues/2819)) ([7f5d0a0](https://github.com/kufu/smarthr-ui/commit/7f5d0a025980553746a6a892de19a5df4abcbacb))
* InputFile のフォーカススタイルをクラス名で行わないように修正 ([#2862](https://github.com/kufu/smarthr-ui/issues/2862)) ([7f2da44](https://github.com/kufu/smarthr-ui/commit/7f2da44794814d6cc795f75399b7aaed563af15d))
* Text の color が DOM に反映されないように修正 ([#2863](https://github.com/kufu/smarthr-ui/issues/2863)) ([90fd351](https://github.com/kufu/smarthr-ui/commit/90fd3510821db6fc39482ec9a60e5cb8909263af))

## [23.3.0](https://github.com/kufu/smarthr-ui/compare/v23.2.0...v23.3.0) (2022-10-25)


### Features

* Base に余白のデザイントークンを渡せるようにする ([#2839](https://github.com/kufu/smarthr-ui/issues/2839)) ([a5b5440](https://github.com/kufu/smarthr-ui/commit/a5b5440c0ae77aa4c193786facd0d01036167db7))
* NotificationBar にスライドインアニメーションを追加 ([#2842](https://github.com/kufu/smarthr-ui/issues/2842)) ([985d521](https://github.com/kufu/smarthr-ui/commit/985d521fcc63b1acaa9f52cc267ffda437cf2508))


### Bug Fixes

* `ModelessDialog` を画面上部の境界外にドラッグ&ドロップできないようにする ([#2843](https://github.com/kufu/smarthr-ui/issues/2843)) ([48d98b7](https://github.com/kufu/smarthr-ui/commit/48d98b7846a6fa43ffbcca3aec1bd41535f2635f))
* disabled な DropdownButton で onClick が発火してしまう問題を修正 ([#2840](https://github.com/kufu/smarthr-ui/issues/2840)) ([e005994](https://github.com/kufu/smarthr-ui/commit/e005994aa7ac9ba2d74b53af0d21dfd15524440f))
* SmartHR Logo を最新化 ([#2838](https://github.com/kufu/smarthr-ui/issues/2838)) ([162475b](https://github.com/kufu/smarthr-ui/commit/162475b51a8721a0b64ef39b5c1fe0ca873f9a35))
* ヘルプセンターのURLを置き換え ([#2844](https://github.com/kufu/smarthr-ui/issues/2844)) ([174808a](https://github.com/kufu/smarthr-ui/commit/174808a36f9e2fe1c0d9b8f15fefeeb2f7c4302d))

## [23.2.0](https://github.com/kufu/smarthr-ui/compare/v23.1.0...v23.2.0) (2022-10-18)


### Features

* Loader に alt を追加 ([#2824](https://github.com/kufu/smarthr-ui/issues/2824)) ([65d8561](https://github.com/kufu/smarthr-ui/commit/65d856160942bcfb97b22675d983ce6e09d59422))
* SearchInput を追加｜SHRUI-608 ([#2807](https://github.com/kufu/smarthr-ui/issues/2807)) ([ef0d3f3](https://github.com/kufu/smarthr-ui/commit/ef0d3f375b506cbef4ce61e38b011ac97c9c6ad0))


### Bug Fixes

* DropDownButtonのlabelにReactNodeを渡せるよう修正 ([#2816](https://github.com/kufu/smarthr-ui/issues/2816)) ([5678318](https://github.com/kufu/smarthr-ui/commit/5678318d7f8236b19860aa5bd865d9709afa0301))

## [23.1.0](https://github.com/kufu/smarthr-ui/compare/v23.0.2...v23.1.0) (2022-10-11)


### Features

* add compressalt icon and expandalt icon ([#2773](https://github.com/kufu/smarthr-ui/issues/2773)) ([b43c4b3](https://github.com/kufu/smarthr-ui/commit/b43c4b3656a36a34edb726516fee62c26c547df0))
* datepicker calendar range ([#2754](https://github.com/kufu/smarthr-ui/issues/2754)) ([e87f1ef](https://github.com/kufu/smarthr-ui/commit/e87f1efb19ca1138e4237a53f0ea7583281dda37))
* Dialog タイトルのデフォルトを h2 に統一｜SHRUI-572 ([#2805](https://github.com/kufu/smarthr-ui/issues/2805)) ([175dea9](https://github.com/kufu/smarthr-ui/commit/175dea98b1a1a37c5ee09bca8e23f9a76204e543))


### Bug Fixes

* FilterDropDownのボタンにReactNodeを渡せるように修正 ([#2755](https://github.com/kufu/smarthr-ui/issues/2755)) ([14b65f5](https://github.com/kufu/smarthr-ui/commit/14b65f501a394f37774af79f8dbd9df919d7e0dd))
* Select の width を初期値 auto に変更 ([#2806](https://github.com/kufu/smarthr-ui/issues/2806)) ([f402cc1](https://github.com/kufu/smarthr-ui/commit/f402cc11354497b5c9cd1d36d12e7d8d20f7a432))

### [23.0.2](https://github.com/kufu/smarthr-ui/compare/v23.0.1...v23.0.2) (2022-09-14)


### Bug Fixes

* DefinitionListItem の破線を折返しがあっても下端で揃える ([#2758](https://github.com/kufu/smarthr-ui/issues/2758)) ([6ebb0bb](https://github.com/kufu/smarthr-ui/commit/6ebb0bbeabafc8d6d4aff6e88eae8927176f00f6))

### [23.0.1](https://github.com/kufu/smarthr-ui/compare/v23.0.0...v23.0.1) (2022-09-07)


### Bug Fixes

* eslintのruleを適用する ([#2743](https://github.com/kufu/smarthr-ui/issues/2743)) ([9a905c3](https://github.com/kufu/smarthr-ui/commit/9a905c35b60ff89b669d591999d15dc33a8ad799))

## [23.0.0](https://github.com/kufu/smarthr-ui/compare/v22.4.1...v23.0.0) (2022-08-29)


### ⚠ BREAKING CHANGES

* BlankImage を削除 (#2729)
* DefinitionList の description に空文字を許容させる｜SHRUI-601 (#2727)
* FloatAreaにfixed propsを追加 | SHRUI-574 (#2728)
* 画像系コンポーネントの title,  visuallyHiddenText など、 代替テキストが期待される属性を altに変更する (#2723)

### Features

* DefinitionList の description に空文字を許容させる｜SHRUI-601 ([#2727](https://github.com/kufu/smarthr-ui/issues/2727)) ([a1eefe3](https://github.com/kufu/smarthr-ui/commit/a1eefe3e8ec333a765d6b113291b7514b400da40))
* 画像系コンポーネントの title,  visuallyHiddenText など、 代替テキストが期待される属性を altに変更する ([#2723](https://github.com/kufu/smarthr-ui/issues/2723)) ([181b40d](https://github.com/kufu/smarthr-ui/commit/181b40df75c72d758afda0c8771b145166818243))


### Bug Fixes

* BlankImage を削除 ([#2729](https://github.com/kufu/smarthr-ui/issues/2729)) ([382b5a2](https://github.com/kufu/smarthr-ui/commit/382b5a294320a5b169fae061ff54da854bd2a71d))
* FloatAreaにfixed propsを追加 | SHRUI-574 ([#2728](https://github.com/kufu/smarthr-ui/issues/2728)) ([5604b53](https://github.com/kufu/smarthr-ui/commit/5604b5319e10cbb2c36b3026d258a9eb6a1f9df4))

### [22.4.1](https://github.com/kufu/smarthr-ui/compare/v22.4.0...v22.4.1) (2022-08-23)


### Bug Fixes

* ロゴのアイソレーション実装が過剰だったので消す ([#2712](https://github.com/kufu/smarthr-ui/issues/2712)) ([820e3ee](https://github.com/kufu/smarthr-ui/commit/820e3ee61d40d21dc5847ec8065c71e2c8fbeb14))

## [22.4.0](https://github.com/kufu/smarthr-ui/compare/v22.3.0...v22.4.0) (2022-08-17)


### Features

* Icon に可視テキストを渡せるようにする ([#2685](https://github.com/kufu/smarthr-ui/issues/2685)) ([30157ef](https://github.com/kufu/smarthr-ui/commit/30157ef582262c7be53d95664f5672f4a05db742))


### Bug Fixes

* Button と AnchorButton から不要な ref の詰め替えを消す ([#2706](https://github.com/kufu/smarthr-ui/issues/2706)) ([f1c4524](https://github.com/kufu/smarthr-ui/commit/f1c45245c596abc9608046d00162c8fe2ac609c4))
* FloatArea の top と bottom に string を渡せるようする ([#2696](https://github.com/kufu/smarthr-ui/issues/2696)) ([5aae8df](https://github.com/kufu/smarthr-ui/commit/5aae8dfbf4f57fae61fae0dd0dba02f0c3462d67))

## [22.3.0](https://github.com/kufu/smarthr-ui/compare/v22.2.1...v22.3.0) (2022-08-08)


### Features

* DropDownButtonのchildrenの型に `null | boolean` を追加する   SHRUI-586 ([#2679](https://github.com/kufu/smarthr-ui/issues/2679)) ([7b0200f](https://github.com/kufu/smarthr-ui/commit/7b0200f2ed936463b4194244339f5000af3c60e1))
* DropZone を単一ファイル選択でも使えるようにする ([#2686](https://github.com/kufu/smarthr-ui/issues/2686)) ([fb2fa68](https://github.com/kufu/smarthr-ui/commit/fb2fa689ef9ef9118b36f438e462c669f33f34a2))


### Bug Fixes

* 入力要素の disabled 装飾を Button に合わせる ([#2670](https://github.com/kufu/smarthr-ui/issues/2670)) ([dad3802](https://github.com/kufu/smarthr-ui/commit/dad38022d5673b5dbf9cbd0c03d760e221733f93))

### [22.2.1](https://github.com/kufu/smarthr-ui/compare/v22.2.0...v22.2.1) (2022-07-19)


### Bug Fixes

* Button[variant=secondary] の disabled に背景色を追加 ([#2656](https://github.com/kufu/smarthr-ui/issues/2656)) ([b362245](https://github.com/kufu/smarthr-ui/commit/b362245d61598f7c5190f9a7f832a7840c7dbc5f))
* WarningIcon が ThemeProvider 前提になっているのを修正 ([#2658](https://github.com/kufu/smarthr-ui/issues/2658)) ([5362561](https://github.com/kufu/smarthr-ui/commit/536256167a26439ead1034e9ee47999a6b7606ee))

## [22.2.0](https://github.com/kufu/smarthr-ui/compare/v22.1.0...v22.2.0) (2022-07-11)


### Features

* createRadiusに'L'と'FULL'を追加する ([#2642](https://github.com/kufu/smarthr-ui/issues/2642)) ([ae66fea](https://github.com/kufu/smarthr-ui/commit/ae66feaf50792e976de7b73ae7cfb4b39978af55))


### Bug Fixes

* Base の radius をデザイントークンに対応付け ([#2643](https://github.com/kufu/smarthr-ui/issues/2643)) ([b334e80](https://github.com/kufu/smarthr-ui/commit/b334e8008220b22c996161341ffe7ccb082e69a5))
* TextLink コンポーネントに ref を渡せるようにする ([#2646](https://github.com/kufu/smarthr-ui/issues/2646)) ([0edab22](https://github.com/kufu/smarthr-ui/commit/0edab2225b1b24eff938153ab3bba420f4a87746)), closes [#2633](https://github.com/kufu/smarthr-ui/issues/2633)

## [22.1.0](https://github.com/kufu/smarthr-ui/compare/v22.0.0...v22.1.0) (2022-07-05)


### Features

* Select にサイズ小を追加 ([#2600](https://github.com/kufu/smarthr-ui/issues/2600)) ([0fd4b28](https://github.com/kufu/smarthr-ui/commit/0fd4b280b5f70ddf16439cedb876a823cac8ab47))
* StatusLabel に type=green を追加 ([#2627](https://github.com/kufu/smarthr-ui/issues/2627)) ([de94ce7](https://github.com/kufu/smarthr-ui/commit/de94ce729ff315bdf5a8bbd63d87e075c52a729a))
* Textarea が入力に依って自動で広がるよう機能追加 ([#2598](https://github.com/kufu/smarthr-ui/issues/2598)) ([d518192](https://github.com/kufu/smarthr-ui/commit/d51819268d0d2fa936f3c67f8a5f97256db53e14))

## [22.0.0](https://github.com/kufu/smarthr-ui/compare/v21.4.1...v22.0.0) (2022-06-24)


### ⚠ BREAKING CHANGES

* 黄色の使い方と注意アイコンの使い方を見直す (#2578)

### Features

* 黄色の使い方と注意アイコンの使い方を見直す ([#2578](https://github.com/kufu/smarthr-ui/issues/2578)) ([f98dfaf](https://github.com/kufu/smarthr-ui/commit/f98dfaf2145473c5daabdffb5f3bb039b6deb180))


### Bug Fixes

* `Header` 関連コンポーネントの theme 参照の修正 ([#2604](https://github.com/kufu/smarthr-ui/issues/2604)) ([a2f7e32](https://github.com/kufu/smarthr-ui/commit/a2f7e32df5a2001155b6c601c78566ed3f4fa33d))
* change not to use DOMRect outside useEffect or handle ([#2596](https://github.com/kufu/smarthr-ui/issues/2596)) ([1ca6a10](https://github.com/kufu/smarthr-ui/commit/1ca6a102e5fc7d02b59d9aec3e0c572273b719da))
* fix combobox listbox partial rendering ([#2588](https://github.com/kufu/smarthr-ui/issues/2588)) ([dccc06d](https://github.com/kufu/smarthr-ui/commit/dccc06d872482fe7159aa5fa8f18086eccf0caee))
* fix reference of theme ([#2586](https://github.com/kufu/smarthr-ui/issues/2586)) ([139ab4e](https://github.com/kufu/smarthr-ui/commit/139ab4e8ebf7a7900814f195d73da9598c7b9b5b))
* SmartHRLogo が ThemeProvider 前提で書かれていたので修正 ([#2593](https://github.com/kufu/smarthr-ui/issues/2593)) ([df1e3c3](https://github.com/kufu/smarthr-ui/commit/df1e3c32d79e71b176b1e6e286fef28b12c924bf))
* ヘッダーが ThemeProvider 前提で書かれている箇所を useTheme を使うように修正 ([#2601](https://github.com/kufu/smarthr-ui/issues/2601)) ([62c26cb](https://github.com/kufu/smarthr-ui/commit/62c26cbfdc39375544e1d986fcf38db34be4a0f8))
* ボタンの displayName を明示的に設定 ([#2585](https://github.com/kufu/smarthr-ui/issues/2585)) ([87b09b0](https://github.com/kufu/smarthr-ui/commit/87b09b0309274d33a5965b246d3aad8ec68cd9a1))

### [21.4.5](https://github.com/kufu/smarthr-ui/compare/v21.4.4...v21.4.5) (2022-06-24)


### Bug Fixes

* `Header` の theme 参照修正のバックポート対応 ([#2605](https://github.com/kufu/smarthr-ui/issues/2605)) ([0a79803](https://github.com/kufu/smarthr-ui/commit/0a79803cc5ba27ab44a9230aa9db9c0e71768965))

### [21.4.4](https://github.com/kufu/smarthr-ui/compare/v21.4.3...v21.4.4) (2022-06-23)


### Bug Fixes

* ヘッダーが ThemeProvider 前提で書かれている箇所を useTheme を使うように修正 ([#2602](https://github.com/kufu/smarthr-ui/issues/2602)) ([7d0f105](https://github.com/kufu/smarthr-ui/commit/7d0f1051fa2d69a0b9942080a94edc9eceff8b87))

### [21.4.3](https://github.com/kufu/smarthr-ui/compare/v21.4.2...v21.4.3) (2022-06-20)


### Bug Fixes

* SmartHRLogo の Wrapper が ThemeProvider 前提で書かれていたので修正 ([#2594](https://github.com/kufu/smarthr-ui/issues/2594)) ([a9ce9cb](https://github.com/kufu/smarthr-ui/commit/a9ce9cbd85135d3f7aed38294c78f77f53d99608))

### [21.4.2](https://github.com/kufu/smarthr-ui/compare/v21.4.1...v21.4.2) (2022-06-17)


### Bug Fixes

* fix combobox listbox partial rendering ([#2589](https://github.com/kufu/smarthr-ui/issues/2589)) ([5e73d80](https://github.com/kufu/smarthr-ui/commit/5e73d806683af5161de5c8e25923647357984901))
* fix reference of theme ([#2586](https://github.com/kufu/smarthr-ui/issues/2586)) ([139ab4e](https://github.com/kufu/smarthr-ui/commit/139ab4e8ebf7a7900814f195d73da9598c7b9b5b))
* ボタンの displayName を明示的に設定 ([#2585](https://github.com/kufu/smarthr-ui/issues/2585)) ([87b09b0](https://github.com/kufu/smarthr-ui/commit/87b09b0309274d33a5965b246d3aad8ec68cd9a1))

### [21.4.1](https://github.com/kufu/smarthr-ui/compare/v21.4.0...v21.4.1) (2022-06-15)


### Bug Fixes

* `pxToRem` を置き換え ([#2551](https://github.com/kufu/smarthr-ui/issues/2551)) ([6fc6ed9](https://github.com/kufu/smarthr-ui/commit/6fc6ed9768212e992659dbb455762bfae1039071))
* change not to import from top index ([#2581](https://github.com/kufu/smarthr-ui/issues/2581)) ([33ed5c7](https://github.com/kufu/smarthr-ui/commit/33ed5c74168623c2077e9599820ebc367563ae3f))

## [21.4.0](https://github.com/kufu/smarthr-ui/compare/v21.3.0...v21.4.0) (2022-06-14)


### Features

* spacingByChar の alias として space を追加｜SHRUI-568 ([#2553](https://github.com/kufu/smarthr-ui/issues/2553)) ([949978f](https://github.com/kufu/smarthr-ui/commit/949978f3eaac2b832a817fa735c7a404230d4bcb))


### Bug Fixes

* `Select` 内部のテキスト上端が見きれないように修正 (SHRUI-569) ([#2548](https://github.com/kufu/smarthr-ui/issues/2548)) ([c7fdc6a](https://github.com/kufu/smarthr-ui/commit/c7fdc6a3dccaca0e70cf32b8932a3d734b970bfd))
* fix InformationPanel props not to duplicate element props ([#2550](https://github.com/kufu/smarthr-ui/issues/2550)) ([ebf370e](https://github.com/kufu/smarthr-ui/commit/ebf370eb76ad559abf045a5facf1a3f9c4babaf9))
* Header に className を渡す ([#2552](https://github.com/kufu/smarthr-ui/issues/2552)) ([83e4a57](https://github.com/kufu/smarthr-ui/commit/83e4a57f87c7133c1cc447b075ec309b09863bbb))
* React 18 以降であれば ID 生成に `React.useId` を使うように変更 ([#2545](https://github.com/kufu/smarthr-ui/issues/2545)) ([29b4295](https://github.com/kufu/smarthr-ui/commit/29b42950d362a4bf83738a529d43d45904c9410a))
* useEffect 外で document を参照しないようにする ([#2539](https://github.com/kufu/smarthr-ui/issues/2539)) ([bfd6e19](https://github.com/kufu/smarthr-ui/commit/bfd6e19184d19a4398b83f51bb4409eaff33d4b2))

## [21.3.0](https://github.com/kufu/smarthr-ui/compare/v21.2.0...v21.3.0) (2022-06-07)


### Features

* Header を追加｜SHRUI-346 ([#2536](https://github.com/kufu/smarthr-ui/issues/2536)) ([3266007](https://github.com/kufu/smarthr-ui/commit/326600773b2c793388827ed862fcec9e209865b2))


### Bug Fixes

* `NotificationBar` の右寄せ部分にエスケープハッチを追加 (SHRUI-555) ([#2469](https://github.com/kufu/smarthr-ui/issues/2469)) ([239c6e4](https://github.com/kufu/smarthr-ui/commit/239c6e494ba52cbc7b53c28fbc470339b8502729))
* apply forwardRef to Button and AnchorButton ([#2540](https://github.com/kufu/smarthr-ui/issues/2540)) ([4378f51](https://github.com/kufu/smarthr-ui/commit/4378f51342fba32a35ca09ac513cd9417a165402))
* set Button default type to 'button' ([#2542](https://github.com/kufu/smarthr-ui/issues/2542)) ([fa94faf](https://github.com/kufu/smarthr-ui/commit/fa94faf7686200bb22638a7ba24d7b5e67744962))
* ドロップダウンのフォーカス制御の修正 ([#2535](https://github.com/kufu/smarthr-ui/issues/2535)) ([fe45084](https://github.com/kufu/smarthr-ui/commit/fe45084e71e1537eb4ae5da3dcab6c0c1e6acad6))
* フォーカスリングが見きれないように修正 (SHRUI-565) ([#2537](https://github.com/kufu/smarthr-ui/issues/2537)) ([9fb9dfd](https://github.com/kufu/smarthr-ui/commit/9fb9dfd42932f64f939383eab666ced5e3e1af66))

## [21.2.0](https://github.com/kufu/smarthr-ui/compare/v21.1.0...v21.2.0) (2022-05-30)


### Features

* DropdownButton を追加 ([#2516](https://github.com/kufu/smarthr-ui/issues/2516)) ([360a4d4](https://github.com/kufu/smarthr-ui/commit/360a4d41633d30d37c9d35153fddd9bb38d978da))
* Storybookにcontrols addonを追加 ([#2488](https://github.com/kufu/smarthr-ui/issues/2488)) ([334e612](https://github.com/kufu/smarthr-ui/commit/334e612139901ef2abc17b97ca9b17e803fe00fb))


### Bug Fixes

* CheckBox と RadioButton で static className があたってしまうのを修正 ([#2515](https://github.com/kufu/smarthr-ui/issues/2515)) ([505eedb](https://github.com/kufu/smarthr-ui/commit/505eedbe7afe57edbbcd1cfb9398e59261283e5e))
* ライブラリの動作に必要ない jest-environment-jsdom を devDependencies に移動 ([#2514](https://github.com/kufu/smarthr-ui/issues/2514)) ([2a30e97](https://github.com/kufu/smarthr-ui/commit/2a30e975c69b0965784b651b77eac404c97ff6d1))

## [21.1.0](https://github.com/kufu/smarthr-ui/compare/v21.0.0...v21.1.0) (2022-05-23)


### Features

* `Icon` の size を string で指定できるように変更 (SHRUI-559) ([#2481](https://github.com/kufu/smarthr-ui/issues/2481)) ([3cd7ef5](https://github.com/kufu/smarthr-ui/commit/3cd7ef52234a3d07c5dd22c40ae5482428c946b8))
* `Th`, `Td` コンポーネントを追加 (SHRUI-557) ([#2471](https://github.com/kufu/smarthr-ui/issues/2471)) ([4bd8270](https://github.com/kufu/smarthr-ui/commit/4bd8270af711025ffefaa5928247753bb0679b18))
* ActionDialog と MessageDialog の良いデフォルトを実装 ([#2489](https://github.com/kufu/smarthr-ui/issues/2489)) ([e15d78d](https://github.com/kufu/smarthr-ui/commit/e15d78d6d2fa968985711eead91444931563ac25))
* add new icon, fa-reg-light-bulb ([#2486](https://github.com/kufu/smarthr-ui/issues/2486)) ([23bea0c](https://github.com/kufu/smarthr-ui/commit/23bea0c5e3fd04649f6df789e1e9cde111e9a3b3))
* ダイアログにおいて最初にフォーカスする要素を指定できるようにする (SHRUI-562) ([#2485](https://github.com/kufu/smarthr-ui/issues/2485)) ([c14ec72](https://github.com/kufu/smarthr-ui/commit/c14ec72e0023158ccb948f4c8be603431194269a))
* 色のデザイントークンを整理｜SHRUI-560 ([#2447](https://github.com/kufu/smarthr-ui/issues/2447)) ([8c9bb71](https://github.com/kufu/smarthr-ui/commit/8c9bb71adf7c478348a862b5ed138e25d4af01e9))

## [21.0.0](https://github.com/kufu/smarthr-ui/compare/v20.4.0...v21.0.0) (2022-05-09)


### ⚠ BREAKING CHANGES

* `InputFile` のファイル選択の制御方法を変更 (#2440)
* `SmartHRLogo` の I/F 変更 (SHRUI-551) (#2446)
* props の typo を修正 (#2448)

### Features

* `Button`, `AnchorButton` コンポーネントを追加 (SHRUI-545) ([#2443](https://github.com/kufu/smarthr-ui/issues/2443)) ([98bedf6](https://github.com/kufu/smarthr-ui/commit/98bedf663a9b537d05c1d133d89f78dfd7bc9693))
* `InputFile` のファイル選択の制御方法を変更 ([#2440](https://github.com/kufu/smarthr-ui/issues/2440)) ([dc62eb6](https://github.com/kufu/smarthr-ui/commit/dc62eb60420a5479a10ac19fd18ed0c53e09b517))
* DatePickerで別フォーマット日付の併記をサポートしたい ([#2242](https://github.com/kufu/smarthr-ui/issues/2242)) ([3fcf128](https://github.com/kufu/smarthr-ui/commit/3fcf12893df7d625586d9a3ffc60a32b43088b82)), closes [/github.com/kufu/smarthr-ui/pull/2242#discussion_r800413336](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/2242/issues/discussion_r800413336) [/github.com/kufu/smarthr-ui/pull/2242#discussion_r857246590](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/2242/issues/discussion_r857246590) [/github.com/kufu/smarthr-ui/pull/2242#discussion_r857246886](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/2242/issues/discussion_r857246886) [/github.com/kufu/smarthr-ui/pull/2242#discussion_r857250131](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/2242/issues/discussion_r857250131)


### Bug Fixes

* `SmartHRLogo` の I/F 変更 (SHRUI-551) ([#2446](https://github.com/kufu/smarthr-ui/issues/2446)) ([0a4487f](https://github.com/kufu/smarthr-ui/commit/0a4487ffdfac45ec0eafa665b6115e71682fd915))
* `Tooltip` のメッセージがスクリーンリーダーで読めるように修正 (SHRUI-556) ([#2468](https://github.com/kufu/smarthr-ui/issues/2468)) ([3e6b7bc](https://github.com/kufu/smarthr-ui/commit/3e6b7bc094ebf5957470bfffc1df04a7d8a9f166))
* props の typo を修正 ([#2448](https://github.com/kufu/smarthr-ui/issues/2448)) ([45cfd69](https://github.com/kufu/smarthr-ui/commit/45cfd6971fd90694945fc93f909d1a8f91048ba2))

## [20.4.0](https://github.com/kufu/smarthr-ui/compare/v20.3.0...v20.4.0) (2022-04-25)


### Features

* :focus を :focus-visible に置き換える ([#2442](https://github.com/kufu/smarthr-ui/issues/2442)) ([34d27de](https://github.com/kufu/smarthr-ui/commit/34d27def8fb02c54627379ad8b4d673d6aaa784b))


### Bug Fixes

* NotificationBar の閉じるボタンが縮まないように修正 ([#2441](https://github.com/kufu/smarthr-ui/issues/2441)) ([2ff5ffc](https://github.com/kufu/smarthr-ui/commit/2ff5ffc1e8678020b3f60e54e2c02de25db654f2))

## [20.3.0](https://github.com/kufu/smarthr-ui/compare/v20.2.1...v20.3.0) (2022-04-18)


### Features

* use ReactNode for i18n ([#2428](https://github.com/kufu/smarthr-ui/issues/2428)) ([a50cb2f](https://github.com/kufu/smarthr-ui/commit/a50cb2f48f2897bfa5516e96c49f8d1a7e0e16c2))

### [20.2.1](https://github.com/kufu/smarthr-ui/compare/v20.2.0...v20.2.1) (2022-04-14)


### Bug Fixes

* fix timing of appending portal ([#2424](https://github.com/kufu/smarthr-ui/issues/2424)) ([29cd62a](https://github.com/kufu/smarthr-ui/commit/29cd62afd113c840b81abeef3326e583c774ba61))
* ダイアログのフォーカストラップを抜けてしまう問題を修正 ([#2404](https://github.com/kufu/smarthr-ui/issues/2404)) ([91c3b90](https://github.com/kufu/smarthr-ui/commit/91c3b90721c33bbcb9d1a8d0d50561873cf4c356))

## [20.2.0](https://github.com/kufu/smarthr-ui/compare/v20.1.2...v20.2.0) (2022-04-12)


### Features

* string to ReactNode ([#2400](https://github.com/kufu/smarthr-ui/issues/2400)) ([200947d](https://github.com/kufu/smarthr-ui/commit/200947dd4483e6171c61c35c1753763d3828a12f))


### Bug Fixes

* ダイアログのポータルが DOM に追加される前に子のライフサイクルが開始されないように修正 ([#2403](https://github.com/kufu/smarthr-ui/issues/2403)) ([062a564](https://github.com/kufu/smarthr-ui/commit/062a5645cbebccf25f0de7ef4e1113e764379066))

### [20.1.2](https://github.com/kufu/smarthr-ui/compare/v20.1.1...v20.1.2) (2022-04-06)


### Bug Fixes

* ballonのtriangleがretinaディスプレイなどで条件が揃うと表示崩れするバグを修正 ([#2399](https://github.com/kufu/smarthr-ui/issues/2399)) ([2d41e03](https://github.com/kufu/smarthr-ui/commit/2d41e0357f9ac2ca413d7733cf22ae95cabe75b0))

### [20.1.1](https://github.com/kufu/smarthr-ui/compare/v20.1.0...v20.1.1) (2022-03-30)


### Bug Fixes

* `TabBar` のモバイル表示調整 (SHRUI-539) ([#2358](https://github.com/kufu/smarthr-ui/issues/2358)) ([f3f658b](https://github.com/kufu/smarthr-ui/commit/f3f658baf14fbe5ad51384fcc57fde405a00796e))

## [20.1.0](https://github.com/kufu/smarthr-ui/compare/v20.0.0...v20.1.0) (2022-03-17)


### Features

* add Reel component ([#2345](https://github.com/kufu/smarthr-ui/issues/2345)) ([2b14f5b](https://github.com/kufu/smarthr-ui/commit/2b14f5b64dec8d313af1691ccc5483ebe30795d7))


### Bug Fixes

* `Dropdown` のモバイル表示調整 (SHRUI-536) ([#2325](https://github.com/kufu/smarthr-ui/issues/2325)) ([4f95c3f](https://github.com/kufu/smarthr-ui/commit/4f95c3feb9d19402dfa92826181a71b3982c400d))
* add Reel wrapper to Pagination ([#2350](https://github.com/kufu/smarthr-ui/issues/2350)) ([c28baaa](https://github.com/kufu/smarthr-ui/commit/c28baaa88b584a5ad388044b7691e57928e7ad45))
* Balloon の三角形関連のスタイルを改善 ([#2348](https://github.com/kufu/smarthr-ui/issues/2348)) ([ab1a65c](https://github.com/kufu/smarthr-ui/commit/ab1a65c0624775fab3e07883228aea45d92a800b))

## [20.0.0](https://github.com/kufu/smarthr-ui/compare/v19.1.0...v20.0.0) (2022-03-08)


### ⚠ BREAKING CHANGES

* `Footer` コンポーネントを削除 (SHRUI-525) (#2320)
* ダイアログのデフォルト幅を変更 (SHRUI-535) (#2300)

### Features

* ダイアログのデフォルト幅を変更 (SHRUI-535) ([#2300](https://github.com/kufu/smarthr-ui/issues/2300)) ([3dfa93d](https://github.com/kufu/smarthr-ui/commit/3dfa93d4abdb253e937b9939ee3b62e4d5ba50c2))


### Bug Fixes

* `Footer` コンポーネントを削除 (SHRUI-525) ([#2320](https://github.com/kufu/smarthr-ui/issues/2320)) ([0faca49](https://github.com/kufu/smarthr-ui/commit/0faca497050004a8f722377107f560da4a472e38))
* change type of text props to ReactNode ([#2327](https://github.com/kufu/smarthr-ui/issues/2327)) ([0f6b58a](https://github.com/kufu/smarthr-ui/commit/0f6b58a6cf0ad5d6a220ee3ea9b75ad3f776fe3d))
* ダイアログのフェードアニメーション中にDOMが更新されてちらつくのを防ぎたい ([#2319](https://github.com/kufu/smarthr-ui/issues/2319)) ([42945d0](https://github.com/kufu/smarthr-ui/commit/42945d0f1b446aba4d1023bfeafda5d4e7a22e70))

## [19.1.0](https://github.com/kufu/smarthr-ui/compare/v19.0.2...v19.1.0) (2022-03-03)


### Features

* change to ReactNode for i18n ([#2321](https://github.com/kufu/smarthr-ui/issues/2321)) ([773e522](https://github.com/kufu/smarthr-ui/commit/773e5228c9c5d25ca80f66ea4eb1002b59cd7f24))


### Bug Fixes

* InformationPanel の内部処理を memo 化 ([#2315](https://github.com/kufu/smarthr-ui/issues/2315)) ([3255546](https://github.com/kufu/smarthr-ui/commit/3255546c2971cf6030728d9fe287d561f7e18c29))

### [19.0.2](https://github.com/kufu/smarthr-ui/compare/v19.0.1...v19.0.2) (2022-02-28)


### Bug Fixes

* `BottomFixedArea` のモバイル表示調整 ([#2285](https://github.com/kufu/smarthr-ui/issues/2285)) ([ff5989c](https://github.com/kufu/smarthr-ui/commit/ff5989c4e59a638f23d952622a6a59559d5d6ac5))
* ComboBoxItem を Storybook や SmartHR Design System での Props 表示のために、よりわかりやすい名前に変える ([#2299](https://github.com/kufu/smarthr-ui/issues/2299)) ([b715b60](https://github.com/kufu/smarthr-ui/commit/b715b600e939539ac76202adf401252b24379694))
* workaround empty flex gap bug ([#2298](https://github.com/kufu/smarthr-ui/issues/2298)) ([0bb4ff5](https://github.com/kufu/smarthr-ui/commit/0bb4ff562859bb9776870a8f31e32999fd97a45c))

### [19.0.1](https://github.com/kufu/smarthr-ui/compare/v19.0.0...v19.0.1) (2022-02-22)


### Bug Fixes

* `AppNavi` のアイテムのテキストが折り返されないように修正 ([#2283](https://github.com/kufu/smarthr-ui/issues/2283)) ([a58b2ac](https://github.com/kufu/smarthr-ui/commit/a58b2ac0c66d778cb631f6c4cdc79aa643218e03))
* disabled なボタンに表示するツールチップが正常に動作するように修正 (SHRUI-529) ([#2280](https://github.com/kufu/smarthr-ui/issues/2280)) ([7bdbfb2](https://github.com/kufu/smarthr-ui/commit/7bdbfb2f58f6d47e03717ed9c5549ab42109a891))
* fix ModelessDialog to be able to close on mobile ([#2279](https://github.com/kufu/smarthr-ui/issues/2279)) ([0f89dba](https://github.com/kufu/smarthr-ui/commit/0f89dba82328db0ff2bcc50d2f84e3a525163fa4))
* コンボボックスのドロップダウンに表示するオプション数を段階的に増やすように変更 (SHRUI-540) ([#2263](https://github.com/kufu/smarthr-ui/issues/2263)) ([33251bf](https://github.com/kufu/smarthr-ui/commit/33251bf20bda02981a5fa1f56fc95e65594f4d09))

## [19.0.0](https://github.com/kufu/smarthr-ui/compare/v18.0.0...v19.0.0) (2022-02-17)


### ⚠ BREAKING CHANGES

* smarthr-uiにおけるエラーアイコンを `FaExclamationCircleIcon` に統一する (#2240)

### Features

* smarthr-uiにおけるエラーアイコンを `FaExclamationCircleIcon` に統一する ([#2240](https://github.com/kufu/smarthr-ui/issues/2240)) ([8e3da84](https://github.com/kufu/smarthr-ui/commit/8e3da8465424e3bf296f1dbccce280e70a7970fd))


### Bug Fixes

* change not to use lookbehind regular expression ([#2264](https://github.com/kufu/smarthr-ui/issues/2264)) ([5c6918c](https://github.com/kufu/smarthr-ui/commit/5c6918ce8cffc4606b1df5c101b7f51f1ebedbce))
* make `<Text>` as props like a styled-components ([#2261](https://github.com/kufu/smarthr-ui/issues/2261)) ([9105024](https://github.com/kufu/smarthr-ui/commit/91050248bc9e2b5e28cf7724b28a7e6cb9fa53f0))
* NotificationBar の useMemo dependency 漏れを追記 ([#2239](https://github.com/kufu/smarthr-ui/issues/2239)) ([fb0c56f](https://github.com/kufu/smarthr-ui/commit/fb0c56f7238e94a0d86a3644dcc7118bf4528270))
* style of `defaultChecked` ([#2259](https://github.com/kufu/smarthr-ui/issues/2259)) ([dd6486b](https://github.com/kufu/smarthr-ui/commit/dd6486bb7b5b2dadd4a185609c02a6f357e0d3b9))

## [18.0.0](https://github.com/kufu/smarthr-ui/compare/v17.3.0...v18.0.0) (2022-02-08)


### ⚠ BREAKING CHANGES

* remove gap fallback from `<Cluster>` (#2218)

### Features

* add `yarn build-stylesheet` command ([#2128](https://github.com/kufu/smarthr-ui/issues/2128)) ([5cae94b](https://github.com/kufu/smarthr-ui/commit/5cae94bec37115ec712082d38ee0dac098d3a382))
* remove gap fallback from `<Cluster>` ([#2218](https://github.com/kufu/smarthr-ui/issues/2218)) ([fd5b680](https://github.com/kufu/smarthr-ui/commit/fd5b68083281cd7a8bb65072caa17ac878d1f448))


### Bug Fixes

* Input の useMemo 記述漏れ依存配列を追記 ([#2236](https://github.com/kufu/smarthr-ui/issues/2236)) ([d8efab5](https://github.com/kufu/smarthr-ui/commit/d8efab58b9f3f19eac861b00e8c2f5bd8235fdb4))
* マイナス値でも先頭の0が除去されるようにしたい ([#2241](https://github.com/kufu/smarthr-ui/issues/2241)) ([2a0e205](https://github.com/kufu/smarthr-ui/commit/2a0e20528de0f62511045b6b292c99b0eaa847d3))

## [17.3.0](https://github.com/kufu/smarthr-ui/compare/v17.2.0...v17.3.0) (2022-02-01)


### Features

* `Select` に `onChangeValue` を追加 (SHRUI-528) ([#2220](https://github.com/kufu/smarthr-ui/issues/2220)) ([471bbf8](https://github.com/kufu/smarthr-ui/commit/471bbf8e6f57557200a9f32d683455cf6569411e))
* InputFile にエラーオプションを追加 (SHRUI-486) ([#2197](https://github.com/kufu/smarthr-ui/issues/2197)) ([6189d37](https://github.com/kufu/smarthr-ui/commit/6189d3784ebd58f0cfe339c12dd7a3cc30822ba6))


### Bug Fixes

* BottomFixedArea のシャドウを調整する ([#2223](https://github.com/kufu/smarthr-ui/issues/2223)) ([a100e68](https://github.com/kufu/smarthr-ui/commit/a100e688dcae42eaaf26bbdeabc9646968c84e9c))
* Input[type=number] のスクロールで数値が変更されるのを防ぐ ([#2233](https://github.com/kufu/smarthr-ui/issues/2233)) ([a5c84a1](https://github.com/kufu/smarthr-ui/commit/a5c84a18a86e104021a0833e63f970996a16f697))
* NotificationBar の className に undefined が混じるバグを修正 ([#2222](https://github.com/kufu/smarthr-ui/issues/2222)) ([264cb73](https://github.com/kufu/smarthr-ui/commit/264cb7351b2e217efd7667a0cca908d4728b68f0))

## [17.2.0](https://github.com/kufu/smarthr-ui/compare/v17.1.0...v17.2.0) (2022-01-24)


### Features

* Change <ActionDialog>'s string props to ReactNode ([#2117](https://github.com/kufu/smarthr-ui/issues/2117)) ([bc325f1](https://github.com/kufu/smarthr-ui/commit/bc325f1c72cbce49968c5ad2ff61b7cae7455d1d))
* NotificationBar を作成｜SHRUI-508 ([#2193](https://github.com/kufu/smarthr-ui/issues/2193)) ([28ed290](https://github.com/kufu/smarthr-ui/commit/28ed290a77282748eaaedd4f7bd70640e046f805))

## [17.1.0](https://github.com/kufu/smarthr-ui/compare/v17.0.1...v17.1.0) (2022-01-17)


### Features

* add autoClose prop into FlashMessage ([#2168](https://github.com/kufu/smarthr-ui/issues/2168)) ([a0dd906](https://github.com/kufu/smarthr-ui/commit/a0dd90696d65a967c035651a486b50a2f1727655))


### Bug Fixes

* `InputFile` の DOM 構造を変更 (SHRUI-453) ([#2059](https://github.com/kufu/smarthr-ui/issues/2059)) ([f6def9f](https://github.com/kufu/smarthr-ui/commit/f6def9fc52c395722d88f09c414b42b62485194d))
* actionDialogのLoaderの表示崩れを修正 ([#2145](https://github.com/kufu/smarthr-ui/issues/2145)) ([a1ace9f](https://github.com/kufu/smarthr-ui/commit/a1ace9f66fb5605a2e323d4784a6a602bf2a6dc7))
* change layout of Footer to flex box ([#2181](https://github.com/kufu/smarthr-ui/issues/2181)) ([82b5c6a](https://github.com/kufu/smarthr-ui/commit/82b5c6abe630e63962bc2c89ba3950115f547df2))

### [17.0.1](https://github.com/kufu/smarthr-ui/compare/v17.0.0...v17.0.1) (2022-01-06)


### Bug Fixes

* change to prevent to fire onAdd when assigning to input.files ([#2165](https://github.com/kufu/smarthr-ui/issues/2165)) ([3c5e8f2](https://github.com/kufu/smarthr-ui/commit/3c5e8f24cf0fb977865fecf136d37789de34934e))
* fix broken layout of FlaotArea on mobile device ([#2164](https://github.com/kufu/smarthr-ui/issues/2164)) ([b72c43e](https://github.com/kufu/smarthr-ui/commit/b72c43edc1e28d8c5b2771e7e60c8deffd8eb757))

## [17.0.0](https://github.com/kufu/smarthr-ui/compare/v16.0.2...v17.0.0) (2021-12-21)


### ⚠ BREAKING CHANGES

* Light/Dark Balloon, Light/Dark Tooltip の削除 (SHRUI-464) (#2121)
* IE のサポートを終了する (SHRUI-505) (#2116)

### Features

* Change `<StatusLabel>`, `<AppNavi>`'s string props to ReactNode ([#2115](https://github.com/kufu/smarthr-ui/issues/2115)) ([a7d6bdc](https://github.com/kufu/smarthr-ui/commit/a7d6bdc4a664a140df078aaa2fa8af590ca5d186))
* コンボボックスが全半角大小文字を区別せずマッチするように変更 ([#2105](https://github.com/kufu/smarthr-ui/issues/2105)) ([5fb565e](https://github.com/kufu/smarthr-ui/commit/5fb565eab6c306d0933419702e321c9a4ba27110))


* IE のサポートを終了する (SHRUI-505) ([#2116](https://github.com/kufu/smarthr-ui/issues/2116)) ([d31ac97](https://github.com/kufu/smarthr-ui/commit/d31ac976789b915d8281491d5f92f89d036203f9))
* Light/Dark Balloon, Light/Dark Tooltip の削除 (SHRUI-464) ([#2121](https://github.com/kufu/smarthr-ui/issues/2121)) ([4ef5eed](https://github.com/kufu/smarthr-ui/commit/4ef5eed59692afb52b532be878a2ca4c3e830587))

### [16.0.2](https://github.com/kufu/smarthr-ui/compare/v16.0.1...v16.0.2) (2021-12-13)


### Bug Fixes

* `Input`のwidthをデフォルト値より小さく設定すると表示が崩れる不具合の修正 ([#2102](https://github.com/kufu/smarthr-ui/issues/2102)) ([d57c02b](https://github.com/kufu/smarthr-ui/commit/d57c02bd83a9f9997ad0a02fe62c170ef3921376))
* change not to show external link icon when suffix is null ([#2098](https://github.com/kufu/smarthr-ui/issues/2098)) ([36f4ce9](https://github.com/kufu/smarthr-ui/commit/36f4ce99bb0f3646d847436fc02585e05aef8379))
* LineClamp と Tooltip の baseline ズレを修正 ([#2101](https://github.com/kufu/smarthr-ui/issues/2101)) ([27ab76f](https://github.com/kufu/smarthr-ui/commit/27ab76fcf1179ebb9148019132d48b7341e169f8))
* SideNav のフォーカスインジケーターを新しい装飾に置き換える ([#2104](https://github.com/kufu/smarthr-ui/issues/2104)) ([b9f85ee](https://github.com/kufu/smarthr-ui/commit/b9f85ee76319410215abcdef3eb11a4a33881a22))
* TextLink のアイコン縦位置を正す ([#2100](https://github.com/kufu/smarthr-ui/issues/2100)) ([f8791b2](https://github.com/kufu/smarthr-ui/commit/f8791b26868b6c97437c4b8ae645d82340b88412))

### [16.0.1](https://github.com/kufu/smarthr-ui/compare/v16.0.0...v16.0.1) (2021-12-06)


### Bug Fixes

* change not to focus trigger when `ModelessDialog` is closed ([#2083](https://github.com/kufu/smarthr-ui/issues/2083)) ([2838bda](https://github.com/kufu/smarthr-ui/commit/2838bda1be7d3d8dfefdec6317b77f6653f87c30))
* change to pass ElementProps to Wrapper of `FlashMessage` ([#2095](https://github.com/kufu/smarthr-ui/issues/2095)) ([7711350](https://github.com/kufu/smarthr-ui/commit/77113506d1224ea3e07793a313d821e573e42a71))
* fontSize.S の影響で Button[size=s] の縦揃えに影響していたので修正 ([#2058](https://github.com/kufu/smarthr-ui/issues/2058)) ([33912ee](https://github.com/kufu/smarthr-ui/commit/33912eefcb32cbe7b36f58003367c0c0aecd5965))

## [16.0.0](https://github.com/kufu/smarthr-ui/compare/v15.3.0...v16.0.0) (2021-11-29)


### ⚠ BREAKING CHANGES

* サポートする node バージョンを更新 (#2022)

### Bug Fixes

* adjust LineClamp height in safari ([#2074](https://github.com/kufu/smarthr-ui/issues/2074)) ([515b691](https://github.com/kufu/smarthr-ui/commit/515b691452c6ccc11b7242fd6d0b54b81d01455a))
* fix to re-calcurate position of listbox on `MultiComboBox` ([#2075](https://github.com/kufu/smarthr-ui/issues/2075)) ([5aec65c](https://github.com/kufu/smarthr-ui/commit/5aec65c3be8fc2daba3916e246863c829cc23456))


* サポートする node バージョンを更新 ([#2022](https://github.com/kufu/smarthr-ui/issues/2022)) ([0d052f6](https://github.com/kufu/smarthr-ui/commit/0d052f65b14a5693e07de82d1dab61eb55c3cfe8))

## [15.3.0](https://github.com/kufu/smarthr-ui/compare/v15.2.2...v15.3.0) (2021-11-22)


### Features

* `Tooltip` に自動位置決め機能を追加し、`LineClamp` のツールチップが見切れないようにする (SHRUI-483) ([#2035](https://github.com/kufu/smarthr-ui/issues/2035)) ([8652e9c](https://github.com/kufu/smarthr-ui/commit/8652e9cc6e91cee3118336272e226f9e71094dfb))


### Bug Fixes

* `Calendar` がブラウザのフォントサイズによってスタイル崩れを起こさないように修正 (SHRUI-466) ([#2040](https://github.com/kufu/smarthr-ui/issues/2040)) ([ba5fcf1](https://github.com/kufu/smarthr-ui/commit/ba5fcf12d3d12aabcbb438708de4e56b10b4193b))
* `InputFile` が IE でクラッシュしないように修正 ([#2056](https://github.com/kufu/smarthr-ui/issues/2056)) ([6314229](https://github.com/kufu/smarthr-ui/commit/6314229de3541d32a30d03bb2aab6ec0e7e2372c))
* fix typos ([#2043](https://github.com/kufu/smarthr-ui/issues/2043)) ([49788ca](https://github.com/kufu/smarthr-ui/commit/49788caa4e29582ca47e1bdb035a22685a698db8))
* inputFileコンポーネントでコンポーネント内部のinput要素のvalueが変化しないのを修正します ([#2025](https://github.com/kufu/smarthr-ui/issues/2025)) ([0ac322d](https://github.com/kufu/smarthr-ui/commit/0ac322d812610a6471c268589a41f74954daddd4))
* reset margin of button on SegmentedControl ([#2060](https://github.com/kufu/smarthr-ui/issues/2060)) ([9054c71](https://github.com/kufu/smarthr-ui/commit/9054c710970d3fe632b94f220711e43bc5b0bb5a))
* Sidebar を export ([#2038](https://github.com/kufu/smarthr-ui/issues/2038)) ([30405cb](https://github.com/kufu/smarthr-ui/commit/30405cb3e9d96c8432089c4fd6e1463ff34e7141))

### [15.2.2](https://github.com/kufu/smarthr-ui/compare/v15.2.1...v15.2.2) (2021-11-08)


### Bug Fixes

* InputFileでキーボード操作でファイル選択ダイアログを表示できないのを修正します SHRUI-484 ([#2024](https://github.com/kufu/smarthr-ui/issues/2024)) ([d0b2e08](https://github.com/kufu/smarthr-ui/commit/d0b2e083a4ea93d4f403d850b0540d16c443560e))
* MessageScreen のリンクに下線を引く｜SHRUI-368 ([#2026](https://github.com/kufu/smarthr-ui/issues/2026)) ([bd1bdf8](https://github.com/kufu/smarthr-ui/commit/bd1bdf89d603491da4744152e2cc998e4f2f40b5))

### [15.2.1](https://github.com/kufu/smarthr-ui/compare/v15.2.0...v15.2.1) (2021-11-01)


### Bug Fixes

* can not select search item ([#2008](https://github.com/kufu/smarthr-ui/issues/2008)) ([d820cc9](https://github.com/kufu/smarthr-ui/commit/d820cc9192e85fd6a2cf2aa3360eeeacb722fdf4))
* fix to activate selected item on SingleComboBox ([#2018](https://github.com/kufu/smarthr-ui/issues/2018)) ([3e82a21](https://github.com/kufu/smarthr-ui/commit/3e82a212b5e9e5012f6858d4db13ef8741fd27d6))

## [15.2.0](https://github.com/kufu/smarthr-ui/compare/v15.1.0...v15.2.0) (2021-10-26)


### Features

* AppNavi にドロップダウン示唆プロパティを追加 ([#1969](https://github.com/kufu/smarthr-ui/issues/1969)) ([eaaf5f7](https://github.com/kufu/smarthr-ui/commit/eaaf5f73d020e642cb8ff38dce68fb67c80d6265))
* ComboBox・DatePicker・Selectのキャレットの色を変更・統一 ([#1975](https://github.com/kufu/smarthr-ui/issues/1975)) ([fbfe05c](https://github.com/kufu/smarthr-ui/commit/fbfe05c1824ed529145c19f515cfbae51599d51f))
* comboboxのautoComplete属性をoffに変更 ([#1974](https://github.com/kufu/smarthr-ui/issues/1974)) ([c8e3228](https://github.com/kufu/smarthr-ui/commit/c8e3228b9ea8988e10006b0c38f4a328e32d36c2))
* comboboxのautoComplete属性をoffに変更 ([#1974](https://github.com/kufu/smarthr-ui/issues/1974)) ([1d5efdd](https://github.com/kufu/smarthr-ui/commit/1d5efdded8a188761585b1d13a92ba0816828984))


### Bug Fixes

* `CheckBox` 内のアイコンサイズがブラウザのフォントサイズ設定に追従するように変更 ([#1965](https://github.com/kufu/smarthr-ui/issues/1965)) ([2a9b09b](https://github.com/kufu/smarthr-ui/commit/2a9b09b288274ac822c80f9efcdd73a11775fd2b))
* add value, role, name to `<ModelessDialog>` handle ([#1967](https://github.com/kufu/smarthr-ui/issues/1967)) ([342aef9](https://github.com/kufu/smarthr-ui/commit/342aef9eab52f1ad792d8fd95305738492069464))
* change `FormGroup` to be able to indicate that is a group ([#1968](https://github.com/kufu/smarthr-ui/issues/1968)) ([7f1ec03](https://github.com/kufu/smarthr-ui/commit/7f1ec03689a51f63ecba6052907dc62a779ea2e3))
* change header height of `ModelessDialog` not to expand by padding ([#1963](https://github.com/kufu/smarthr-ui/issues/1963)) ([748b31f](https://github.com/kufu/smarthr-ui/commit/748b31f7c767aafa1a8e8114d04090a89012246d))
* change not to set icon size in `AppNavi` ([#1964](https://github.com/kufu/smarthr-ui/issues/1964)) ([4242aee](https://github.com/kufu/smarthr-ui/commit/4242aeed53d77091deae250f0e07a13d1d46d27e))
* FlashMessage のアイコン縦位置のズレを直しました ([#1966](https://github.com/kufu/smarthr-ui/issues/1966)) ([ca14c52](https://github.com/kufu/smarthr-ui/commit/ca14c5274299a96ebd399cd41c893562106b5e06))

## [15.1.0](https://github.com/kufu/smarthr-ui/compare/v15.0.1...v15.1.0) (2021-10-11)


### Features

* `MultiComboBox` のテキストボックスを制御できるようにするオプションを追加 (SHRUI-458) ([#1929](https://github.com/kufu/smarthr-ui/issues/1929)) ([12e2af3](https://github.com/kufu/smarthr-ui/commit/12e2af3137586d3423312ed23b1c9af31829a15f))
* TextLink の折返しに対応し、Affix にも下線を引く｜SHRUI-481 ([#1943](https://github.com/kufu/smarthr-ui/issues/1943)) ([63e216b](https://github.com/kufu/smarthr-ui/commit/63e216b26661ca8f4887d4c948abab4065d08666))


### Bug Fixes

* change position of radio button with multi line label to top ([#1945](https://github.com/kufu/smarthr-ui/issues/1945)) ([4bbe3c3](https://github.com/kufu/smarthr-ui/commit/4bbe3c3edbd0bb2973b9301c300e3310770b1b22))
* コンボボックスのドロップダウンが画面からはみ出さないようにする (SHRUI-478) ([#1930](https://github.com/kufu/smarthr-ui/issues/1930)) ([229ae02](https://github.com/kufu/smarthr-ui/commit/229ae020d8f359bf8fd4aaf6213ba7274cf43a57))
* 不要なアイコンサイズを削除 ([#1941](https://github.com/kufu/smarthr-ui/issues/1941)) ([12e06d5](https://github.com/kufu/smarthr-ui/commit/12e06d5816fc5132e54fc588169d87c33e4a375f))

### [15.0.1](https://github.com/kufu/smarthr-ui/compare/v15.0.0...v15.0.1) (2021-10-04)


### Bug Fixes

* fix flex shorthand for IE ([#1932](https://github.com/kufu/smarthr-ui/issues/1932)) ([4e14559](https://github.com/kufu/smarthr-ui/commit/4e1455942dd01dec91e7a975f07af918a552232e))
* SegmentedControl の border が消えているので修正 ([#1920](https://github.com/kufu/smarthr-ui/issues/1920)) ([8d63135](https://github.com/kufu/smarthr-ui/commit/8d63135b35e38a54536be8a59029abc796c30efa))

## [15.0.0](https://github.com/kufu/smarthr-ui/compare/v14.4.0...v15.0.0) (2021-09-28)


### ⚠ BREAKING CHANGES

* Button / Input / Selectの高さの計算を変更しました。Buttonの高さが固定でなくなり、フォントサイズやフレックスコンテナーの `align` の値など外部に依存します。

### Features

* Button の width / height の固定値をやめる｜SHRUI-427  ([#1908](https://github.com/kufu/smarthr-ui/issues/1908)) ([d4784da](https://github.com/kufu/smarthr-ui/commit/d4784da4ad7e744178a8f0da08d69f0e4e4c9abb))
* export useTheme hook ([#1893](https://github.com/kufu/smarthr-ui/issues/1893)) ([dac62fd](https://github.com/kufu/smarthr-ui/commit/dac62fde2a10a51f44037bd2a2956350a2bb00e4))
* Input のスタイリングを見直す｜SHRUI-460 ([#1909](https://github.com/kufu/smarthr-ui/issues/1909)) ([6351125](https://github.com/kufu/smarthr-ui/commit/635112525495d32f4aa2366168bbd261f4d8d444))
* Select のスタイリングを見直す ([#1919](https://github.com/kufu/smarthr-ui/issues/1919)) ([49b32d4](https://github.com/kufu/smarthr-ui/commit/49b32d44814783fc3fc0bb6670e8ea2ee1d1328c))
* 各種 Dialog を body 直下以外からも生成できるようにする｜SHRUI-474 ([#1891](https://github.com/kufu/smarthr-ui/issues/1891)) ([fa8eab8](https://github.com/kufu/smarthr-ui/commit/fa8eab8ab71e353cfc893d1e6c3322399854ae46))
* `<Sidebar>` Component を追加  ([#1888](https://github.com/kufu/smarthr-ui/issues/1888))

### Bug Fixes

* Dialogのsubtitle未指定の場合のaria-labelを調整する ([#1921](https://github.com/kufu/smarthr-ui/issues/1921)) ([d8e96ef](https://github.com/kufu/smarthr-ui/commit/d8e96ef221c5741d038ec990c212cb36d4b5fb75))
* display all items when refocus SingleCombobox ([#1922](https://github.com/kufu/smarthr-ui/issues/1922)) ([ad93e3e](https://github.com/kufu/smarthr-ui/commit/ad93e3e382bc78ae5ae84a5dbfb100462d910ceb))
* SingleCombobox の削除ボタンが Input の suffix を使っていたため、縦位置がずれていたので修正 ([#1923](https://github.com/kufu/smarthr-ui/issues/1923)) ([03026f6](https://github.com/kufu/smarthr-ui/commit/03026f617e58af126f04f9233aad8a9f8ac1612c))
* TextColors に TEXT_WHITE を追加し忘れていた ([#1886](https://github.com/kufu/smarthr-ui/issues/1886)) ([09d437d](https://github.com/kufu/smarthr-ui/commit/09d437db45bccd376806c4667432d3565667c3fb))
* ダイアログがアニメーション中に低いスタッキングコンテキストにならないように修正 ([#1887](https://github.com/kufu/smarthr-ui/issues/1887)) ([0e53afe](https://github.com/kufu/smarthr-ui/commit/0e53afea2934fcd2c0aa82a6435ca4a11cddc0e6))

## [14.4.0](https://github.com/kufu/smarthr-ui/compare/v14.3.0...v14.4.0) (2021-09-14)


### Features

* `MultiComboBox` に選択済みアイテムを省略表示できるオプションを追加 (SHRUI-450) ([#1860](https://github.com/kufu/smarthr-ui/issues/1860)) ([8178a53](https://github.com/kufu/smarthr-ui/commit/8178a53184f3d6f56c1096b5c6dd586caedcecda))
* add row column gap Cluster ([#1836](https://github.com/kufu/smarthr-ui/issues/1836)) ([c59b6ec](https://github.com/kufu/smarthr-ui/commit/c59b6ec4cb5f9c7e6d85e4066e33409c8b234fe0))
* color に WHITE を追加 ([#1864](https://github.com/kufu/smarthr-ui/issues/1864)) ([694ee8d](https://github.com/kufu/smarthr-ui/commit/694ee8d594c624224f5756dd0a08007abbc09629))

## [14.3.0](https://github.com/kufu/smarthr-ui/compare/v14.2.0...v14.3.0) (2021-09-06)


### Features

* `Icon` の color に抽象トークンを渡せるようにする (SHRUI-446) ([#1855](https://github.com/kufu/smarthr-ui/issues/1855)) ([df38807](https://github.com/kufu/smarthr-ui/commit/df38807203628256911deef5e4a0df195c38ceb9))
* `ModelessDialog` を追加 (SHRUI-454) ([#1786](https://github.com/kufu/smarthr-ui/issues/1786)) ([173e380](https://github.com/kufu/smarthr-ui/commit/173e380a42d7bffcc59550379605331a881bb102))
* コンボボックスに `onChangeSelected` を追加 (SHRUI-436) ([#1777](https://github.com/kufu/smarthr-ui/issues/1777)) ([54198fe](https://github.com/kufu/smarthr-ui/commit/54198fe2d885c5e3dc1a10aa3677835eca1c55c8))
* 余白トークンに 0 を追加 ([#1841](https://github.com/kufu/smarthr-ui/issues/1841)) ([5976a82](https://github.com/kufu/smarthr-ui/commit/5976a82da65f6cc10a715b7e6126c2af8acc016d))


### Bug Fixes

* change labeling structure and add htmlFor props ([#1778](https://github.com/kufu/smarthr-ui/issues/1778)) ([6511898](https://github.com/kufu/smarthr-ui/commit/6511898c7ed3167697faf5ae07c427a4d29c05c1))
* defaultLeading がエクスポートされていなかった ([#1842](https://github.com/kufu/smarthr-ui/issues/1842)) ([158e5b0](https://github.com/kufu/smarthr-ui/commit/158e5b06eff7e51cfb3f720e15f4e3d4024a8d8c))
* OVERLAP の重なり順序の改善 (SHRUI-445) ([#1837](https://github.com/kufu/smarthr-ui/issues/1837)) ([7970eb0](https://github.com/kufu/smarthr-ui/commit/7970eb02a41570de5b1fb91f8371e57fe58e14f6))

## [14.2.0](https://github.com/kufu/smarthr-ui/compare/v14.1.0...v14.2.0) (2021-09-01)


### Features

* FloatArea に HTML 属性と className を足す ([#1827](https://github.com/kufu/smarthr-ui/issues/1827)) ([b762212](https://github.com/kufu/smarthr-ui/commit/b7622121b8aaf875af9e4286ff307e2498f5d07b))


### Bug Fixes

* change selected item of listbox of `SingleComboBox` not to cut off ([#1826](https://github.com/kufu/smarthr-ui/issues/1826)) ([483b153](https://github.com/kufu/smarthr-ui/commit/483b153544d79c0e7efde81184973146c00e2bba))
* FloatArea エラーメッセージの余分な余白を取り除く ([#1820](https://github.com/kufu/smarthr-ui/issues/1820)) ([4ea4356](https://github.com/kufu/smarthr-ui/commit/4ea435644cc6bd0329147279d898624c410beceb))
* ツールチップ、バルーンのダークモードを非推奨にする (SHRUI-444) ([#1825](https://github.com/kufu/smarthr-ui/issues/1825)) ([cbabedd](https://github.com/kufu/smarthr-ui/commit/cbabedd39547dede86334fd6e47903904be10bf7))

## [14.1.0](https://github.com/kufu/smarthr-ui/compare/v14.0.1...v14.1.0) (2021-08-23)


### Features

* ActionDialog と MessageDialog に副題を追加 ([#1812](https://github.com/kufu/smarthr-ui/issues/1812)) ([e2a6344](https://github.com/kufu/smarthr-ui/commit/e2a6344e9af1733064d0cfbf122a2f4dd776af34))


### Bug Fixes

* Calendar の年選択ボタンのイベント伝播を阻止する ([#1803](https://github.com/kufu/smarthr-ui/issues/1803)) ([bcf378d](https://github.com/kufu/smarthr-ui/commit/bcf378d8064e7b64731ad13e03080df81c541570))

## [14.0.1](https://github.com/kufu/smarthr-ui/compare/v14.0.0...v14.0.1) (2021-08-16)


### Bug Fixes

- TextLink に prefix/suffix を含まない場合はレイアウトコンポーネントを使わない (#1766) (4e05ff4e9251db9cee287b2955032c1b1aaa280e)
- FloatArea で p > div になっていたので修正 (#1788) (992f9cab2440bf397490b4ba87d74d571a37a0ae)

## [14.0.0](https://github.com/kufu/smarthr-ui/compare/v13.3.0...v14.0.0) (2021-08-02)


### ⚠ BREAKING CHANGES

* 利用されていなかった `Header` コンポーネントを削除しました。
* `RightFixedNote` において `title`
が必須プロパティになります。
* 旧 `CheckBox` および `CheckBoxLabel`
を削除しました。新しい `CheckBox` を使用してください。
* 旧 `RadioButton` および `RadioButtonLabel`
を削除しました。新しい `RadioButton` を使用してください。
* `SingleComboBox` の `onSelect`
が選択クリア時に発火しなくなります。選択クリアのハンドリングは `onClear`
で行ってください。

### Features

* add onClear handler ([#1747](https://github.com/kufu/smarthr-ui/issues/1747)) ([cc0fd58](https://github.com/kufu/smarthr-ui/commit/cc0fd580569a24067ef99e04c32bd3211ffb319e))
* make title required, and display textarea label ([#1744](https://github.com/kufu/smarthr-ui/issues/1744)) ([e14c01d](https://github.com/kufu/smarthr-ui/commit/e14c01dab4305a814fb8e472893e16d0bf76e8bc))
* remove unused <Header> ([#1761](https://github.com/kufu/smarthr-ui/issues/1761)) ([5a67dc5](https://github.com/kufu/smarthr-ui/commit/5a67dc5f6834911cf7a9968ecb3dfc77df4de9f4))


### Bug Fixes

* CheckBox コンポーネントのリネームと整理 (SHRUI-419) ([#1748](https://github.com/kufu/smarthr-ui/issues/1748)) ([4ed6875](https://github.com/kufu/smarthr-ui/commit/4ed68752b13eafbf156472f9f022bb99a81044c9))
* RadioButton コンポーネントのリネームと整理 (SHRUI-419) ([#1754](https://github.com/kufu/smarthr-ui/issues/1754)) ([d6c0fa5](https://github.com/kufu/smarthr-ui/commit/d6c0fa587e0ec9dd5dab0256e9f4be1be134730d))

## [13.3.0](https://github.com/kufu/smarthr-ui/compare/v13.2.0...v13.3.0) (2021-07-20)


### Features

* add option for fixedhead ([#1672](https://github.com/kufu/smarthr-ui/issues/1672)) ([21f5c86](https://github.com/kufu/smarthr-ui/commit/21f5c864ff9cd837a32a85e880df2b19d88862db))
* DropDown コンポーネントの属性の改善 SHRUI-262 ([#1670](https://github.com/kufu/smarthr-ui/issues/1670)) ([e7813d7](https://github.com/kufu/smarthr-ui/commit/e7813d75ff9e978595724e0fcc1c7aad51f0615b))
* Stack に align を追加 ([#1753](https://github.com/kufu/smarthr-ui/issues/1753)) ([5d00d6b](https://github.com/kufu/smarthr-ui/commit/5d00d6b4f7349154aaeeee93b10f16a84076935b))

## [13.2.0](https://github.com/kufu/smarthr-ui/compare/v13.1.0...v13.2.0) (2021-07-13)


### Features

* Stack をインライン要素のように振る舞えるように inline を追加 ([#1729](https://github.com/kufu/smarthr-ui/issues/1729)) ([95413d4](https://github.com/kufu/smarthr-ui/commit/95413d4a026b548c30276028870690746912d365))
* 影のテーマの追加と置き換え (SHRUI-417) ([#1699](https://github.com/kufu/smarthr-ui/issues/1699)) ([8737ad1](https://github.com/kufu/smarthr-ui/commit/8737ad15702b7586f6513955b42f03b0abf2e303))


### Bug Fixes

* `AccordionPanel` のフォーカスインジケータが隠れないように修正 (SHRUI-412) ([#1698](https://github.com/kufu/smarthr-ui/issues/1698)) ([f82fe2c](https://github.com/kufu/smarthr-ui/commit/f82fe2cb8a0c2362f79af8b9f12fd16c281ebadd))
* `ActionDialog` の warning 解消 ([#1713](https://github.com/kufu/smarthr-ui/issues/1713)) ([c077991](https://github.com/kufu/smarthr-ui/commit/c077991335b900627913bcbe062d7389d16b661c))
* Baloon に span を渡せるように修正 ([#1723](https://github.com/kufu/smarthr-ui/issues/1723)) ([54f1240](https://github.com/kufu/smarthr-ui/commit/54f124019be960e636dc4c3c2dd4f7d4240ea59c))
* change default color of affix of `Input` ([#1726](https://github.com/kufu/smarthr-ui/issues/1726)) ([2099eaa](https://github.com/kufu/smarthr-ui/commit/2099eaac870db0dcf63dabcf24b112bf889dde29))
* fix focus indicator not to be hidden by sibling elements ([#1725](https://github.com/kufu/smarthr-ui/issues/1725)) ([dfc08de](https://github.com/kufu/smarthr-ui/commit/dfc08de31843f97bffe008ac00b25c97f7a2bf53))
* rename onChange to onChangeInput ([#1727](https://github.com/kufu/smarthr-ui/issues/1727)) ([0ebcc40](https://github.com/kufu/smarthr-ui/commit/0ebcc403eeee793dfa343f5cbd9587aa8059b865))
* Tooltip の tabIndex を利用側で上書きできないので修正 ([#1709](https://github.com/kufu/smarthr-ui/issues/1709)) ([6cf8f01](https://github.com/kufu/smarthr-ui/commit/6cf8f017b2d3d8e8ba31eef4b21c54026e8fb9dc))
* コンボボックスのフォーカス挙動を変更 (SHRUI-423) ([#1724](https://github.com/kufu/smarthr-ui/issues/1724)) ([b682a36](https://github.com/kufu/smarthr-ui/commit/b682a364b03c870c9dab1845e46887816fba32b0))

## [13.1.0](https://github.com/kufu/smarthr-ui/compare/v13.0.0...v13.1.0) (2021-06-29)


### Features

* `CompactInformationPanel` の属性の改善 (SHRUI-435) ([#1676](https://github.com/kufu/smarthr-ui/issues/1676)) ([b501e4f](https://github.com/kufu/smarthr-ui/commit/b501e4f43b4f0343badd8a593cb7daec2d599124))
* `Input` の属性の改善 (SHRUI-273) ([#1658](https://github.com/kufu/smarthr-ui/issues/1658)) ([9672209](https://github.com/kufu/smarthr-ui/commit/9672209c3a5c800dc23c03c3c9a9d1bb4b366d6b))
* `Pagination` の属性の改善 (SHRUI-278) ([#1673](https://github.com/kufu/smarthr-ui/issues/1673)) ([94f09a7](https://github.com/kufu/smarthr-ui/commit/94f09a7a13be6e90931fbbb882a8593d8529f577))
* `RightFixedNote` の属性の改善 (SHRUI-282) ([#1677](https://github.com/kufu/smarthr-ui/issues/1677)) ([b09193f](https://github.com/kufu/smarthr-ui/commit/b09193f5860d75f130d29e84631ecf95c44c01c4))
* `SegmentedControl` の属性の改善 (SHRUI-283) ([#1678](https://github.com/kufu/smarthr-ui/issues/1678)) ([6371479](https://github.com/kufu/smarthr-ui/commit/6371479fb85ffc57068916f18a1e37cfec2b2144))
* `SmartHRLogo` の属性の改善 (SHRUI-285) ([#1680](https://github.com/kufu/smarthr-ui/issues/1680)) ([8efa186](https://github.com/kufu/smarthr-ui/commit/8efa18614b40736fd687d42af10ae9edd101681a))
* `StatusLabel` の属性の改善 (SHRUI-286) ([#1682](https://github.com/kufu/smarthr-ui/issues/1682)) ([81238f2](https://github.com/kufu/smarthr-ui/commit/81238f2b69e03684603d5f580bbba9d47f385d4d))
* `TabBar` の属性の改善 (SHRUI-287) ([#1683](https://github.com/kufu/smarthr-ui/issues/1683)) ([e273575](https://github.com/kufu/smarthr-ui/commit/e2735755d556b9fdedad44e68b10d2c0dfec9e0f))
* `Textarea` の属性の改善 ([#1686](https://github.com/kufu/smarthr-ui/issues/1686)) ([426b9e9](https://github.com/kufu/smarthr-ui/commit/426b9e9fab1e7164af2d9b086463e42f88ab3b27))
* `Tooltip` の属性の改善 (SHRUI-290) ([#1687](https://github.com/kufu/smarthr-ui/issues/1687)) ([65ba763](https://github.com/kufu/smarthr-ui/commit/65ba76397b29b4889ac00fb5f319e445a400dbdf))
* add default class name ([#1679](https://github.com/kufu/smarthr-ui/issues/1679)) ([394a077](https://github.com/kufu/smarthr-ui/commit/394a0775363820bd71ef0a2d2288281be1e34eb0))
* ComboBox の属性の改善 (SHRUI-277) ([#1662](https://github.com/kufu/smarthr-ui/issues/1662)) ([c93aa18](https://github.com/kufu/smarthr-ui/commit/c93aa18649473ecc8a701242018cfcf4f522ce88))
* Table の属性の改善 (SHRUI-288) ([#1684](https://github.com/kufu/smarthr-ui/issues/1684)) ([ef4995f](https://github.com/kufu/smarthr-ui/commit/ef4995f3c4b0aa93663fcb78d0ed0022ee69903b))
* Text コンポーネントに whiteSpace を追加 ([#1704](https://github.com/kufu/smarthr-ui/issues/1704)) ([9b95ae7](https://github.com/kufu/smarthr-ui/commit/9b95ae73a396d7981d8a6399754d64b3a494371a))


### Bug Fixes

* Cluster のインポートを追加 ([#1685](https://github.com/kufu/smarthr-ui/issues/1685)) ([379ea1c](https://github.com/kufu/smarthr-ui/commit/379ea1ca9fedeaeb6ea96628aac2f98efa6d6d9e))
* DialogContentInner の className が Wrraper にあたっていたのを Inner に戻す ([#1695](https://github.com/kufu/smarthr-ui/issues/1695)) ([9fd9791](https://github.com/kufu/smarthr-ui/commit/9fd97910bfb85aac6885663eb28b82c9a21928f9))
* MultiComboBox の削除アイコンの visuallyHiddenText をアイテムごとに分ける ([#1694](https://github.com/kufu/smarthr-ui/issues/1694)) ([c0acf2a](https://github.com/kufu/smarthr-ui/commit/c0acf2a0ec77adb3ed76b717c5454fb4899d46ce))
* Text を styled-component で wrap できなかったので修正｜ SHRUI-439 ([#1696](https://github.com/kufu/smarthr-ui/issues/1696)) ([c0e79f5](https://github.com/kufu/smarthr-ui/commit/c0e79f5d3e4064c4970840f9f3363ad4fe8594aa))

## [13.0.0](https://github.com/kufu/smarthr-ui/compare/v12.4.0...v13.0.0) (2021-06-15)


### ⚠ BREAKING CHANGES

* remove Icon component that uses name prop
* modify not to use old Icon component
* replace title tag from span to h3 in InformationPanel
* drop node v10 support

### Features

* `BlankImage` の属性の改善 (SHRUI-270) ([#1653](https://github.com/kufu/smarthr-ui/issues/1653)) ([d42ee33](https://github.com/kufu/smarthr-ui/commit/d42ee33543a1ebea9d42c7538bfc27213c6ce8d4))
* `Header` のclass名及び属性の改善 (SHRUI-266) ([#1639](https://github.com/kufu/smarthr-ui/issues/1639)) ([0d97bf2](https://github.com/kufu/smarthr-ui/commit/0d97bf25de74f88289703fb67f9692e5b2bd33c9))
* `Heading` の class 名と属性の改善 (SHRUI-267) ([#1640](https://github.com/kufu/smarthr-ui/issues/1640)) ([703e93a](https://github.com/kufu/smarthr-ui/commit/703e93abc2049f928ac932520fb8e821c86d59c1))
* `HeadlineArea` の class 名と属性の改善 (SHRUI-268) ([#1641](https://github.com/kufu/smarthr-ui/issues/1641)) ([b7ddfa9](https://github.com/kufu/smarthr-ui/commit/b7ddfa959f712d891777953a41abead0eaf74df5))
* `Icon` にデフォルトクラスを追加 (SHRUI-269) ([#1651](https://github.com/kufu/smarthr-ui/issues/1651)) ([925790a](https://github.com/kufu/smarthr-ui/commit/925790a11ac7b1b5095971de7d800e3daea12e03))
* `IndexNav` の属性の改善 (SHRUI-271) ([#1654](https://github.com/kufu/smarthr-ui/issues/1654)) ([8114893](https://github.com/kufu/smarthr-ui/commit/8114893cdd926ccce8c9f1533cd61b8d321ab674))
* `InformationPanel` の属性の改善 (SHRUI-272) ([#1655](https://github.com/kufu/smarthr-ui/issues/1655)) ([6dfb7fc](https://github.com/kufu/smarthr-ui/commit/6dfb7fc60b99415a0b81faa4ad4ad4d12feeb95f))
* `MessageScreen` の属性の改善 (SHRUI-276) ([#1660](https://github.com/kufu/smarthr-ui/issues/1660)) ([d484ade](https://github.com/kufu/smarthr-ui/commit/d484ade3d11d7b38d4bc82a8570cfe05023d4c6e))
* add CheckBoxNew component ([#1604](https://github.com/kufu/smarthr-ui/issues/1604)) ([691cb2f](https://github.com/kufu/smarthr-ui/commit/691cb2fc99ec3247fa69b197d2d01a55989a2d98))
* add data props to be able to register data about each item in ComboBox (SHRUI-415) ([#1586](https://github.com/kufu/smarthr-ui/issues/1586)) ([2feec6e](https://github.com/kufu/smarthr-ui/commit/2feec6e0754c4001b4f165313ac2487327c246c5))
* add default class ([#1659](https://github.com/kufu/smarthr-ui/issues/1659)) ([0809cbb](https://github.com/kufu/smarthr-ui/commit/0809cbb4e14ea196ad7736b5511ba46915f78e9c))
* add default class name of parts ([#1632](https://github.com/kufu/smarthr-ui/issues/1632)) ([4fc5c26](https://github.com/kufu/smarthr-ui/commit/4fc5c26490065b73d2774ad301019d366d706699))
* add FlashMessageList ([#1583](https://github.com/kufu/smarthr-ui/issues/1583)) ([a26adfc](https://github.com/kufu/smarthr-ui/commit/a26adfced5bd9a3dde64ccb3b2fe90b1720d89b5))
* add loading state into ComboBox (SHRUI-375) ([#1551](https://github.com/kufu/smarthr-ui/issues/1551)) ([4f5e0b4](https://github.com/kufu/smarthr-ui/commit/4f5e0b4fd91a8cc54547de188d0b23e294e37b00))
* add RadioButtonNew component ([#1592](https://github.com/kufu/smarthr-ui/issues/1592)) ([3174af2](https://github.com/kufu/smarthr-ui/commit/3174af217ae083bfac3a2597e2a90b8b3bbb371a))
* deprecate CheckBox and CheckBoxLabel ([#1605](https://github.com/kufu/smarthr-ui/issues/1605)) ([7ca470b](https://github.com/kufu/smarthr-ui/commit/7ca470b4463556c8d7f88d52fa56eb4879c59717))
* deprecate FieldSet component ([#1631](https://github.com/kufu/smarthr-ui/issues/1631)) ([ee77143](https://github.com/kufu/smarthr-ui/commit/ee77143a3057d1c98bdfeff77075c4f958d76698))
* deprecate RadioButton and RadioButtonLabel ([#1606](https://github.com/kufu/smarthr-ui/issues/1606)) ([aa01e28](https://github.com/kufu/smarthr-ui/commit/aa01e282ed0044ce744e023eb281a4b29beb5900))
* enable to be able to make anchor button disabled (SHRUI-363) ([#1522](https://github.com/kufu/smarthr-ui/issues/1522)) ([fa91170](https://github.com/kufu/smarthr-ui/commit/fa911701eb5267f1f48bd0e4ea26ad2a50b78791))
* fix border color to SegmentedControl ([#1617](https://github.com/kufu/smarthr-ui/issues/1617)) ([499b800](https://github.com/kufu/smarthr-ui/commit/499b8008f01fe4abd852cf73654a9f3ee80ef1a5))
* fix input prefix/suffix icons color in storybook ([#1635](https://github.com/kufu/smarthr-ui/issues/1635)) ([acedb47](https://github.com/kufu/smarthr-ui/commit/acedb476b9090b50914e1f018c6bc755a945af10))
* implement FormGroup component ([#1297](https://github.com/kufu/smarthr-ui/issues/1297)) ([2e44c34](https://github.com/kufu/smarthr-ui/commit/2e44c34497e94cfab2cba5cb4bd8e725da805b48))
* improve attributes for Calendar ([#1474](https://github.com/kufu/smarthr-ui/issues/1474)) ([08e4efa](https://github.com/kufu/smarthr-ui/commit/08e4efa2373e8425c2b9ea4c99f4ab6a9d21ac64))
* improve attributes for Dialog ([#1514](https://github.com/kufu/smarthr-ui/issues/1514)) ([93a345d](https://github.com/kufu/smarthr-ui/commit/93a345d5dcb2a00e0b65cd5281cfff47147031f2))
* improve attributes for FieldSet ([#1543](https://github.com/kufu/smarthr-ui/issues/1543)) ([1ca0162](https://github.com/kufu/smarthr-ui/commit/1ca0162bab51edf6c11ac2dac503db527f0db325))
* improve attributes for Footer ([#1633](https://github.com/kufu/smarthr-ui/issues/1633)) ([4d0e17d](https://github.com/kufu/smarthr-ui/commit/4d0e17d63accbb4d0b39a49a830ae7dbe2af5021))
* improve heading padding in InformationPanel ([#1561](https://github.com/kufu/smarthr-ui/issues/1561)) ([569d99a](https://github.com/kufu/smarthr-ui/commit/569d99adb91016203681ec70c18c3f47a71be22d))
* new focus appearance ([#1512](https://github.com/kufu/smarthr-ui/issues/1512)) ([8ad60f8](https://github.com/kufu/smarthr-ui/commit/8ad60f8517fe9b06c17473f0496c4511ea2bef43))


### Bug Fixes

* `<MultiCombobox>` focus indicator ([#1527](https://github.com/kufu/smarthr-ui/issues/1527)) ([520c8b6](https://github.com/kufu/smarthr-ui/commit/520c8b67a345177175cac9b9225abbeb4bab361b))
* ActionDialog のレスポンスメッセージがない時に余計な余白が出ている ([#1550](https://github.com/kufu/smarthr-ui/issues/1550)) ([e22258d](https://github.com/kufu/smarthr-ui/commit/e22258d07e47a890aea0bb43556630b0a83f2325))
* add aria-invalid to components with error state ([#1531](https://github.com/kufu/smarthr-ui/issues/1531)) ([b55b030](https://github.com/kufu/smarthr-ui/commit/b55b030550f6640781ae2a96640eeb6dd3ac8b84))
* added some attributes of accessibility for DatePicker component ([#1629](https://github.com/kufu/smarthr-ui/issues/1629)) ([aa7695f](https://github.com/kufu/smarthr-ui/commit/aa7695fb86dbd5bd57282f75c7f9c3cd9529afcf))
* change icon storybook from div to dl ([#1575](https://github.com/kufu/smarthr-ui/issues/1575)) ([5ef0212](https://github.com/kufu/smarthr-ui/commit/5ef021287cd49ad8b466436aedcefa1ea22c99f9))
* change the HTML tag of IndexNav ([#1634](https://github.com/kufu/smarthr-ui/issues/1634)) ([ab7704a](https://github.com/kufu/smarthr-ui/commit/ab7704adccb7ecbe916e681f5da0962d830b6a95))
* CompactInformationPanel に className を渡せるようにする ([#1669](https://github.com/kufu/smarthr-ui/issues/1669)) ([0994108](https://github.com/kufu/smarthr-ui/commit/0994108ea672b7c352a1b29a9e9a4005049063bd))
* Disable selected items when MultiComboBox is disabled ([#1544](https://github.com/kufu/smarthr-ui/issues/1544)) ([8edb9e0](https://github.com/kufu/smarthr-ui/commit/8edb9e0cd4dd305e84d812f79941ac7a294fbc80))
* Fix mobile Safari not showing all options for Select component  (SHRUI-392) ([#1517](https://github.com/kufu/smarthr-ui/issues/1517)) ([cdb85ce](https://github.com/kufu/smarthr-ui/commit/cdb85ce517ad154261418e6db42fad93fd8a2af2))
* FormGroup label to inline-block ([#1515](https://github.com/kufu/smarthr-ui/issues/1515)) ([d38aa0e](https://github.com/kufu/smarthr-ui/commit/d38aa0e18771163b3fd0a3cec9998695ce0bf73a))
* improve scroll suppression in Dialog (SHRUI-380) ([#1532](https://github.com/kufu/smarthr-ui/issues/1532)) ([9bf7bce](https://github.com/kufu/smarthr-ui/commit/9bf7bcef3c88ad88ac64db98126696ea47297b8a))
* modify not to new DOMRect for IE11 ([#1530](https://github.com/kufu/smarthr-ui/issues/1530)) ([2274ce6](https://github.com/kufu/smarthr-ui/commit/2274ce68b8c3fb1462c33f9ade94bbd8f5011d45))
* modify to be expected width when set percentage width ([#1585](https://github.com/kufu/smarthr-ui/issues/1585)) ([94a9eff](https://github.com/kufu/smarthr-ui/commit/94a9effa05a4ee9687cb49587581ca4724768882))
* set DIALOG shadow to CompactInformationPanel (SHRUI-400) ([#1549](https://github.com/kufu/smarthr-ui/issues/1549)) ([54823d8](https://github.com/kufu/smarthr-ui/commit/54823d89d1215c95a93891f4b8701b52b1942568))
* table all story accessible ([#1574](https://github.com/kufu/smarthr-ui/issues/1574)) ([1a8e53f](https://github.com/kufu/smarthr-ui/commit/1a8e53fa82938e8aecf5867e0c6c0d4c2e827ba4))


* fix!(BREAKING CHANGE): remove Icon that uses name prop (SHRUI-349) (#1494) ([b2952fa](https://github.com/kufu/smarthr-ui/commit/b2952fa64f2807b25925932f1f49d5153ae2b32d)), closes [#1494](https://github.com/kufu/smarthr-ui/issues/1494)
* fix!(BREAKING CHANGE): change default title tag in InformationPanel (SHRUI-170) (#1493) ([ed36ec3](https://github.com/kufu/smarthr-ui/commit/ed36ec395cd4f4c0bcf1fa4eec375673f9d32f8c)), closes [#1493](https://github.com/kufu/smarthr-ui/issues/1493)
* fix!(BREAKING CHANGE): drop node v10 support (SHRUI-384) (#1492) ([6dfc53e](https://github.com/kufu/smarthr-ui/commit/6dfc53ef549ef6711ba6863bf090fce021a56dc1)), closes [#1492](https://github.com/kufu/smarthr-ui/issues/1492)

## [12.4.0](https://github.com/kufu/smarthr-ui/compare/v12.4.0-1...v12.4.0) (2021-05-27)


### Bug Fixes

* modify to be expected width when set percentage width ([#1584](https://github.com/kufu/smarthr-ui/issues/1584)) ([cc7ec72](https://github.com/kufu/smarthr-ui/commit/cc7ec72493097b2f93d4c0e075a4244796b296fa))

## [12.4.0-1](https://github.com/kufu/smarthr-ui/compare/v12.4.0-0...v12.4.0-1) (2021-04-16)


### Bug Fixes

* Fix mobile Safari not showing all options for Select component  (SHRUI-392) ([#1517](https://github.com/kufu/smarthr-ui/issues/1517)) ([7b564b2](https://github.com/kufu/smarthr-ui/commit/7b564b2206c0734eaaa4d7fd9b2769cd74c9fe17))

## [12.4.0-0](https://github.com/kufu/smarthr-ui/compare/v12.3.1...v12.4.0-0) (2021-04-12)


### Features

* add default class names to button components ([#1472](https://github.com/kufu/smarthr-ui/issues/1472)) ([cd49408](https://github.com/kufu/smarthr-ui/commit/cd494088e8f208cc6c653bf7736197e5cca5a03f))
* add SingleComboBox (SHRUI-66) ([#1426](https://github.com/kufu/smarthr-ui/issues/1426)) ([3412352](https://github.com/kufu/smarthr-ui/commit/341235264700d750eb12574eb37aa6a8e65f9f5c))
* add sync icon to InformationPanel ([#1476](https://github.com/kufu/smarthr-ui/issues/1476)) ([166e9ee](https://github.com/kufu/smarthr-ui/commit/166e9eef1d63ab4c0c1a9194d5097d2fbf1fc99b))
* apply classNames to FlashMessage ([#1473](https://github.com/kufu/smarthr-ui/issues/1473)) ([9104d81](https://github.com/kufu/smarthr-ui/commit/9104d817f784f418977fb5597525019d5e634702))
* improve attributes for DefinitionList ([#1441](https://github.com/kufu/smarthr-ui/issues/1441)) ([27c4fc0](https://github.com/kufu/smarthr-ui/commit/27c4fc06abe17e83b664c36e219804395624e0dd))


### Bug Fixes

* enable to set attributes of dropzone and add smarthr-ui dropzone class name ([#1445](https://github.com/kufu/smarthr-ui/issues/1445)) ([2c73296](https://github.com/kufu/smarthr-ui/commit/2c73296d46c6bbfefc2bb28854b91489948707e6))
* exclude disabled element ([#1410](https://github.com/kufu/smarthr-ui/issues/1410)) ([fd9c0f3](https://github.com/kufu/smarthr-ui/commit/fd9c0f30cd1e94aa57b9b11552e1078c693380a4))
* Merge hotfix v12.3.0 to master ([#1477](https://github.com/kufu/smarthr-ui/issues/1477)) ([e5d8e8d](https://github.com/kufu/smarthr-ui/commit/e5d8e8d9de1e5375b3ecdb04616842f61494a488)), closes [#1475](https://github.com/kufu/smarthr-ui/issues/1475)
* modify height of MultiComboBox (SHRUI-364) ([#1471](https://github.com/kufu/smarthr-ui/issues/1471)) ([d28daf1](https://github.com/kufu/smarthr-ui/commit/d28daf1bd9e16e3e8eaa23da19de6e0767b11579))

### [12.3.2](https://github.com/kufu/smarthr-ui/compare/v12.3.1...v12.3.2) (2021-04-16)


### Bug Fixes

* Fix mobile Safari not showing all options for Select component  (SHRUI-392) ([#1517](https://github.com/kufu/smarthr-ui/issues/1517)) ([e235d82](https://github.com/kufu/smarthr-ui/commit/e235d827ce313a9668ea92581a0719ad1cbe98a4))

### [12.3.1](https://github.com/kufu/smarthr-ui/compare/v12.3.0...v12.3.1) (2021-04-01)


### Bug Fixes

* fix problem with createTheme ([#1475](https://github.com/kufu/smarthr-ui/issues/1475)) ([d980d4d](https://github.com/kufu/smarthr-ui/commit/d980d4dff014c459469ae73cb1c21f55f4a43253))

## [12.3.0](https://github.com/kufu/smarthr-ui/compare/v12.2.1...v12.3.0) (2021-03-23)


### Features

* ActionDialog にレスポンスメッセージエリアを追加 ([#1424](https://github.com/kufu/smarthr-ui/issues/1424)) ([fa37d0e](https://github.com/kufu/smarthr-ui/commit/fa37d0e1091329363be9f739a262ab036d65726f))
* add floatArea component ([#1270](https://github.com/kufu/smarthr-ui/issues/1270)) ([370ce97](https://github.com/kufu/smarthr-ui/commit/370ce9754bb26297eae079125939e01475174783))
* add new icon, fa-user-clock ([#1392](https://github.com/kufu/smarthr-ui/issues/1392)) ([78fc529](https://github.com/kufu/smarthr-ui/commit/78fc529d0a545b223a2081a600370117ade7e6f9))
* change colors (SHRUI-356, SHRUI-357, SHRUI-358) ([#1407](https://github.com/kufu/smarthr-ui/issues/1407)) ([777dbbc](https://github.com/kufu/smarthr-ui/commit/777dbbc16f27867409ef94c1c454d5ee09b89bd9))
* improve attributes for BackgroundJobsList and BackgroundJobsPanel (SHRUI-249) ([#1404](https://github.com/kufu/smarthr-ui/issues/1404)) ([de9ece9](https://github.com/kufu/smarthr-ui/commit/de9ece95ec3dd3d880946f40de38ff64bcafaec6))
* improve attributes for Base and DialogBase ([#1402](https://github.com/kufu/smarthr-ui/issues/1402)) ([a91f008](https://github.com/kufu/smarthr-ui/commit/a91f008e952cbffe409528fe42dfe88dedf71149))
* support multiline text of CheckboxLabel ([#1403](https://github.com/kufu/smarthr-ui/issues/1403)) ([3441590](https://github.com/kufu/smarthr-ui/commit/3441590512686bad55e1d473bbc0cea275b77907))


### Bug Fixes

* add disabled to the current button of pagenation ([#1429](https://github.com/kufu/smarthr-ui/issues/1429)) ([c40a824](https://github.com/kufu/smarthr-ui/commit/c40a824f92c620c0c54c5b43f43ec271f8048a63))
* add preset className to checkbox (SHRUI-255) ([#1391](https://github.com/kufu/smarthr-ui/issues/1391)) ([e455537](https://github.com/kufu/smarthr-ui/commit/e45553704d03d9f25ff2acc3591873f100e8bae2))
* change style to show focus indicator ([#1421](https://github.com/kufu/smarthr-ui/issues/1421)) ([200fe2c](https://github.com/kufu/smarthr-ui/commit/200fe2c8f62eb7ce2102fd3bda1c9ea5da5d713a))
* enable to set attributes of input element ([#1363](https://github.com/kufu/smarthr-ui/issues/1363)) ([9300a68](https://github.com/kufu/smarthr-ui/commit/9300a6848126c3a73e97b2fd7af29ccc85d769a8))
* flatten theme tree (SHRUI-204) ([#1256](https://github.com/kufu/smarthr-ui/issues/1256)) ([1b13571](https://github.com/kufu/smarthr-ui/commit/1b1357190f5d685f1ad9e0b389186d097aaf0cb9))
* improve ARIA ([#1409](https://github.com/kufu/smarthr-ui/issues/1409)) ([e2de01a](https://github.com/kufu/smarthr-ui/commit/e2de01a650c8a6c15a6d7f1a4a1e11d187204f49))
* improve attributes of AppNavi (SHRUI-248) ([#1378](https://github.com/kufu/smarthr-ui/issues/1378)) ([2e7e020](https://github.com/kufu/smarthr-ui/commit/2e7e020552e4f229a1f7fbeeedbbee22c0f08950))
* improve attributes of BottomFixedArea ([#1364](https://github.com/kufu/smarthr-ui/issues/1364)) ([1d0bf46](https://github.com/kufu/smarthr-ui/commit/1d0bf46a1dd4cc37c30d9cde1fa17537325143d2))
* improve attributes of CheckBoxLabel (SHRUI-256) ([#1427](https://github.com/kufu/smarthr-ui/issues/1427)) ([7c082e4](https://github.com/kufu/smarthr-ui/commit/7c082e4ea43301765faa551a367a17be64a5aa03))
* remove position: fixed for Footer in MessageScreen ([#1365](https://github.com/kufu/smarthr-ui/issues/1365)) ([c9505de](https://github.com/kufu/smarthr-ui/commit/c9505de9d38d365a545c7ac3c3ed3e4ae099debb))
* suppress to fire handler during animation for closing in Dialog (SHRUI-343) ([#1406](https://github.com/kufu/smarthr-ui/issues/1406)) ([a28ad0b](https://github.com/kufu/smarthr-ui/commit/a28ad0b1be3f0da0c1a05e74a69aacfcf2d39b84))
* tab-bar outline style ([#1439](https://github.com/kufu/smarthr-ui/issues/1439)) ([dbbca09](https://github.com/kufu/smarthr-ui/commit/dbbca0912dae5f7634a8441eb75a7850c413a784))
* textarea outline style ([#1440](https://github.com/kufu/smarthr-ui/issues/1440)) ([1539e0e](https://github.com/kufu/smarthr-ui/commit/1539e0e104af545ac6849fee016f8d2c8c55e78e))

### [12.2.1](https://github.com/kufu/smarthr-ui/compare/v12.2.0...v12.2.1) (2021-02-16)


### Bug Fixes

* enable to set disabled to close button ([#1326](https://github.com/kufu/smarthr-ui/issues/1326)) ([1f6fd86](https://github.com/kufu/smarthr-ui/commit/1f6fd8674f55fd8786db258b5535aba16fa69a0e))
* modify not to call other hooks in useMemo ([#1368](https://github.com/kufu/smarthr-ui/issues/1368)) ([c0070bc](https://github.com/kufu/smarthr-ui/commit/c0070bcefce89dc68250bbb7c194d05c764cd101))

## [12.2.0](https://github.com/kufu/smarthr-ui/compare/v12.1.1...v12.2.0) (2021-02-15)


### Features

* add handling when Window object is not supported ([#1312](https://github.com/kufu/smarthr-ui/issues/1312)) ([9391da3](https://github.com/kufu/smarthr-ui/commit/9391da31bae15a58fe3b9f8cd6d04c5ca7f550e0))


### Bug Fixes

* add light focus trap in Dialog (SHRUI-348) ([#1351](https://github.com/kufu/smarthr-ui/issues/1351)) ([b625739](https://github.com/kufu/smarthr-ui/commit/b62573939eff33bd60ba979f1791fd931b0cd8fd))
* improve attributes Base ([#1337](https://github.com/kufu/smarthr-ui/issues/1337)) ([801d02a](https://github.com/kufu/smarthr-ui/commit/801d02a508f6916ac855d0c570baaba8793a7909))
* improve attributes of Balloon (SHRUI-250) ([#1339](https://github.com/kufu/smarthr-ui/issues/1339)) ([8ca9dae](https://github.com/kufu/smarthr-ui/commit/8ca9dae06a1bfbd4410971c2d11ee3a754813e9f))

### [12.1.1](https://github.com/kufu/smarthr-ui/compare/v12.1.0...v12.1.1) (2021-02-08)


### Bug Fixes

* rename story file to include .stories ([#1340](https://github.com/kufu/smarthr-ui/issues/1340)) ([269aea3](https://github.com/kufu/smarthr-ui/commit/269aea369af0c9018c2f233ef8c959d42fd5413c))

## [12.1.0](https://github.com/kufu/smarthr-ui/compare/v12.0.0...v12.1.0) (2021-02-08)


### Features

* add new icons; fa-medkit and fa-tachometer-alt ([#1299](https://github.com/kufu/smarthr-ui/issues/1299)) ([e9557d6](https://github.com/kufu/smarthr-ui/commit/e9557d6ba1539dd24841664f5c2b95f8b49d4cbb))
* support <Fa***Icon /> components in addition to <Icon name="fa-***" /> ([#1304](https://github.com/kufu/smarthr-ui/issues/1304)) ([cf5fbe1](https://github.com/kufu/smarthr-ui/commit/cf5fbe1ef36f393ac6a1314fa46c212c944be239))


### Bug Fixes

* add "!important" to font-size of InputFile ([#1313](https://github.com/kufu/smarthr-ui/issues/1313)) ([757ebc6](https://github.com/kufu/smarthr-ui/commit/757ebc64b07ecc00818f26d8df4c82362b302fb5))
* add Segmented control ARIA (SHRUI-242) ([#1223](https://github.com/kufu/smarthr-ui/issues/1223)) ([f3c62cd](https://github.com/kufu/smarthr-ui/commit/f3c62cde713e08d9501cfc19f3cab82f0e2679ac))
* change input error style (SHRUI-327) ([#1298](https://github.com/kufu/smarthr-ui/issues/1298)) ([8db8c06](https://github.com/kufu/smarthr-ui/commit/8db8c069557f01fc0debc205df0d05380976fcf7))
* enable to set attributes of input element ([#1321](https://github.com/kufu/smarthr-ui/issues/1321)) ([b67b899](https://github.com/kufu/smarthr-ui/commit/b67b899f2e53ea6a81c8008ad2b774531be78213))
* enable to set disabled in Option of Select (SHRUI-303) ([#1318](https://github.com/kufu/smarthr-ui/issues/1318)) ([9388106](https://github.com/kufu/smarthr-ui/commit/9388106f098eed9c073bb72c42c79f6041d247d2))
* fix position of visually hidden text ([#1317](https://github.com/kufu/smarthr-ui/issues/1317)) ([3b02210](https://github.com/kufu/smarthr-ui/commit/3b0221066b4091c1c4e775d98212064e13c0bdc3))
* fix the condition of displaying message of duplicating in MultiComboBox (SHRUI-302) ([#1237](https://github.com/kufu/smarthr-ui/issues/1237)) ([e35848f](https://github.com/kufu/smarthr-ui/commit/e35848f024ce9fceb0b2f83f82e7124a702089b8))
* improve attributes of AccordionPanel (SHRUI-246) ([#1290](https://github.com/kufu/smarthr-ui/issues/1290)) ([2a58b0a](https://github.com/kufu/smarthr-ui/commit/2a58b0a6730a8b8e6321bfb84cb3aab5e747b6a0))
* input[file] の不要なfocusを削除する ([#1314](https://github.com/kufu/smarthr-ui/issues/1314)) ([209b8fb](https://github.com/kufu/smarthr-ui/commit/209b8fb54aa9c818843ecb5ec7a25190f63c4c3d))
* modify Dialog to be able to set aria-controls (SHRUI-220) ([#1231](https://github.com/kufu/smarthr-ui/issues/1231)) ([ae1cc05](https://github.com/kufu/smarthr-ui/commit/ae1cc05a8534d75feac98082feeeaa6072cfa36c))
* modify not to apply hover or focus style from other css to Button ([#1242](https://github.com/kufu/smarthr-ui/issues/1242)) ([8315e21](https://github.com/kufu/smarthr-ui/commit/8315e21c7d7818037c888f40ec8c94da4d5bace5))
* modify not to fire escape key handler when dialog is not open ([#1235](https://github.com/kufu/smarthr-ui/issues/1235)) ([b868654](https://github.com/kufu/smarthr-ui/commit/b868654a4d71d369e7480ff46d88091aa7863283))
* modify to be able to scroll dropdown in IE ([#1206](https://github.com/kufu/smarthr-ui/issues/1206)) ([12a24f7](https://github.com/kufu/smarthr-ui/commit/12a24f704d29a734aca45a142485f1e7c54f500a))
* replace old color code of storybook to theme in DefinitionList ([#1249](https://github.com/kufu/smarthr-ui/issues/1249)) ([d81dc3e](https://github.com/kufu/smarthr-ui/commit/d81dc3ef56cc686d49a53617957f866bc49d661c))

## [12.0.0](https://github.com/kufu/smarthr-ui/compare/v11.1.0...v12.0.0) (2021-01-12)


### ⚠ BREAKING CHANGES

* change loader animation (#1173)
* remove shinColorPalette
* add type props to button (#1086)

### Features

* add "from" and "to" props to DatePicker component ([#1123](https://github.com/kufu/smarthr-ui/issues/1123)) ([7f841e0](https://github.com/kufu/smarthr-ui/commit/7f841e08964fc1c912d2e3d042015f04e254deb6))
* add blukActionArea in Head of Table (SHRUI-8) ([#937](https://github.com/kufu/smarthr-ui/issues/937)) ([bf0158a](https://github.com/kufu/smarthr-ui/commit/bf0158acb176fc42be5e9365b996b1998db12f70))
* add border style to MessageDialog ([#1059](https://github.com/kufu/smarthr-ui/issues/1059)) ([add5da7](https://github.com/kufu/smarthr-ui/commit/add5da754c47190bacf6d69c9ae6b88dd34ec0cf))
* add darkenAmount argument to hoverColor method ([#950](https://github.com/kufu/smarthr-ui/issues/950)) ([7d78586](https://github.com/kufu/smarthr-ui/commit/7d78586cc9073c3ac4fd998169e285f3ac72f6e4))
* add hasBlank and blankLabel props to Select ([#1061](https://github.com/kufu/smarthr-ui/issues/1061)) ([165e104](https://github.com/kufu/smarthr-ui/commit/165e1049083ae19dab9d2ee5030375130aa3700b))
* add Shin color (SHRUI-227) ([#1141](https://github.com/kufu/smarthr-ui/issues/1141)) ([1c8063a](https://github.com/kufu/smarthr-ui/commit/1c8063ac92543f54b4046efc7d9f12a177cb891b))
* add SideNav component ([#1142](https://github.com/kufu/smarthr-ui/issues/1142)) ([6bae12c](https://github.com/kufu/smarthr-ui/commit/6bae12c4e24360e839f55a1f9f2789de75681d47)), closes [/github.com/kufu/smarthr-ui/pull/1142#discussion_r533174306](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/1142/issues/discussion_r533174306)
* change the attribute of radius ([#1080](https://github.com/kufu/smarthr-ui/issues/1080)) ([0e5bb8f](https://github.com/kufu/smarthr-ui/commit/0e5bb8fc47268ac96f86a5d7d876f9fee9e34786))
* expose Icon components individually ([#1127](https://github.com/kufu/smarthr-ui/issues/1127)) ([f7e716b](https://github.com/kufu/smarthr-ui/commit/f7e716b019488f267caae733dbfc80f9d14a9cab))
* fix style of disabling selectbox ([#1184](https://github.com/kufu/smarthr-ui/issues/1184)) ([04f0240](https://github.com/kufu/smarthr-ui/commit/04f0240946bac8764d397d215f79fd7156e8febb))
* support React v17 ([#1151](https://github.com/kufu/smarthr-ui/issues/1151)) ([dc23011](https://github.com/kufu/smarthr-ui/commit/dc23011ad7db3eca02c1c5ea6e0dbe0af4da8367))


### Bug Fixes

*  invalid html width attribute ([#1105](https://github.com/kufu/smarthr-ui/issues/1105)) ([1061356](https://github.com/kufu/smarthr-ui/commit/1061356fdd9b4849740f0b7515cb34193d13676a))
* add aria and role attributes to dialog ([#1033](https://github.com/kufu/smarthr-ui/issues/1033)) ([92561f3](https://github.com/kufu/smarthr-ui/commit/92561f388350f5398afd7efea317527134a3e983)), closes [/github.com/kufu/smarthr-ui/pull/1033#discussion_r529388476](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/1033/issues/discussion_r529388476)
* add aria and role attributes to Pagenation ([#1124](https://github.com/kufu/smarthr-ui/issues/1124)) ([8a5ac30](https://github.com/kufu/smarthr-ui/commit/8a5ac30ade05b68e08ad414573bab0aaffdc184c))
* add aria-checked to checkbox ([#1029](https://github.com/kufu/smarthr-ui/issues/1029)) ([69dfed1](https://github.com/kufu/smarthr-ui/commit/69dfed1262dc1197984caf202b48b9a013b30f23))
* add aria-controls to accordion button triggers for Change default Expanded ([#1140](https://github.com/kufu/smarthr-ui/issues/1140)) ([8d366c2](https://github.com/kufu/smarthr-ui/commit/8d366c258d09ef4476e17f5c34c832497cf97978))
* add aria-describedby ([#1137](https://github.com/kufu/smarthr-ui/issues/1137)) ([d98f729](https://github.com/kufu/smarthr-ui/commit/d98f7293b535b215237365fb87ce67004348175f))
* add background-color white ([#1260](https://github.com/kufu/smarthr-ui/issues/1260)) ([3caa554](https://github.com/kufu/smarthr-ui/commit/3caa554106fb76cd39f9ac412624334df68c27b0))
* add box-sizing: border-box to textarea ([#1060](https://github.com/kufu/smarthr-ui/issues/1060)) ([14e8f06](https://github.com/kufu/smarthr-ui/commit/14e8f06d2fc796b268fdac2fdc79681b797b067d))
* add optional chaining to _isChildPortal ([#1236](https://github.com/kufu/smarthr-ui/issues/1236)) ([6258036](https://github.com/kufu/smarthr-ui/commit/6258036bda429340b23abbbd0e67aa59e3560cc9))
* add type props to button ([#1086](https://github.com/kufu/smarthr-ui/issues/1086)) ([f603a16](https://github.com/kufu/smarthr-ui/commit/f603a16e680e6e025ddf2c95095eb2799dd82ed6))
* change disabled props to transient props ([#1092](https://github.com/kufu/smarthr-ui/issues/1092)) ([1af1390](https://github.com/kufu/smarthr-ui/commit/1af13904e73a827f74065975b2c803ed7278a638))
* change full-width space to half-width ([#1201](https://github.com/kufu/smarthr-ui/issues/1201)) ([889aa2b](https://github.com/kufu/smarthr-ui/commit/889aa2beac63b458504ff4c9613d203f4f1f3a7e))
* change loader animation ([#1173](https://github.com/kufu/smarthr-ui/issues/1173)) ([abddc8f](https://github.com/kufu/smarthr-ui/commit/abddc8f99190e585647a330f5d9ae877ac4ad8ae)), closes [/github.com/kufu/smarthr-ui/pull/1173#discussion_r532369303](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/1173/issues/discussion_r532369303)
* change the minimum value of from props in the calendar component ([#1122](https://github.com/kufu/smarthr-ui/issues/1122)) ([5718806](https://github.com/kufu/smarthr-ui/commit/57188066ad7edda3632bd4591d94e7e6c6a0c362))
* change theme props to transient props ([#1081](https://github.com/kufu/smarthr-ui/issues/1081)) ([960bc98](https://github.com/kufu/smarthr-ui/commit/960bc980ac7d89ad7e3c953cb8ab90b109d88636))
* change to add aria-label to icon ([#1110](https://github.com/kufu/smarthr-ui/issues/1110)) ([3254aef](https://github.com/kufu/smarthr-ui/commit/3254aef5bd62aa88b7fd687798807f040ecd6dbc))
* change width props to temporary props ([#1089](https://github.com/kufu/smarthr-ui/issues/1089)) ([44bbe36](https://github.com/kufu/smarthr-ui/commit/44bbe364c8d7b5634dec738a2627b24d78caac5d))
* checkboxLabel where the label contains a "div" and "p" ([#1083](https://github.com/kufu/smarthr-ui/issues/1083)) ([96e6b69](https://github.com/kufu/smarthr-ui/commit/96e6b69e7d71d96f7d223f6dbe03569f10f45c0f))
* DatePicker bugs ([#1091](https://github.com/kufu/smarthr-ui/issues/1091)) ([11edaab](https://github.com/kufu/smarthr-ui/commit/11edaabc7b99e1b7e97eb0b636e1786e3a31ef12))
* dialog focus management ([#889](https://github.com/kufu/smarthr-ui/issues/889)) ([b9fde13](https://github.com/kufu/smarthr-ui/commit/b9fde131af353180fe7742fb34d9a65648bd8b22))
* fallback parentElement of svg element for IE ([#1241](https://github.com/kufu/smarthr-ui/issues/1241)) ([d4ae54e](https://github.com/kufu/smarthr-ui/commit/d4ae54e448fd1baa985b8c3f11556dfa468007ef))
* fix input width for firefox ([#1253](https://github.com/kufu/smarthr-ui/issues/1253)) ([d9fc669](https://github.com/kufu/smarthr-ui/commit/d9fc6695384c4263a6d00fc598f736054cc7eb3b))
* improve accessibility of MultiComboBox (SHRUI-207) ([#1187](https://github.com/kufu/smarthr-ui/issues/1187)) ([db30633](https://github.com/kufu/smarthr-ui/commit/db30633601ba48d69c8ad26bd87a914c7f6c4172))
* improve role of infomationpanel ([#1205](https://github.com/kufu/smarthr-ui/issues/1205)) ([116a3c4](https://github.com/kufu/smarthr-ui/commit/116a3c4b5e05bfae21ac992d049ff0235ec843e5))
* invalid html attribute ([#1095](https://github.com/kufu/smarthr-ui/issues/1095)) ([bb85bac](https://github.com/kufu/smarthr-ui/commit/bb85bac2df1a26e717010385a2a7e096ac3d444e))
* invalid html attribute ([#1106](https://github.com/kufu/smarthr-ui/issues/1106)) ([8732440](https://github.com/kufu/smarthr-ui/commit/87324403a7501c86e84386db60e7cf983a441532))
* make StatusLabel vertical center alignment  ([#879](https://github.com/kufu/smarthr-ui/issues/879)) ([34cc429](https://github.com/kufu/smarthr-ui/commit/34cc429d255a95c67ee7cc53875a25c1ef5899f5))
* modify auto format of CurrencyInput (SHRUI-145) ([#1143](https://github.com/kufu/smarthr-ui/issues/1143)) ([266a0bc](https://github.com/kufu/smarthr-ui/commit/266a0bc2cc11922addafffeec560bf234603236f))
* modify not to apply hover-style to Checkbox when hover over a disabled CheckboxLabel ([#1136](https://github.com/kufu/smarthr-ui/issues/1136)) ([0c662a3](https://github.com/kufu/smarthr-ui/commit/0c662a3f803513941df4e375dc4700888a38b520))
* pass undefined to accept instead of blank string ([#1121](https://github.com/kufu/smarthr-ui/issues/1121)) ([514d569](https://github.com/kufu/smarthr-ui/commit/514d569b38d27eaf8bdc590f7e961f6c52ace6ca))
* refactor Dropdown (SHRUI-221) ([#1126](https://github.com/kufu/smarthr-ui/issues/1126)) ([0b77df6](https://github.com/kufu/smarthr-ui/commit/0b77df6909d4f6dcb624463c9343c746a5587883))
* reflect feedback of SideNav (SHRUI-320) ([#1251](https://github.com/kufu/smarthr-ui/issues/1251)) ([b66441c](https://github.com/kufu/smarthr-ui/commit/b66441c486c8f2c8baffcc78c477655ac70956da))
* remove that blank optgroup is displayed for IE ([#1186](https://github.com/kufu/smarthr-ui/issues/1186)) ([06dc2db](https://github.com/kufu/smarthr-ui/commit/06dc2db71ef578e32ac783fb062dfc62baf02c2a))
* replace defaultPalette (SHRUI-233) ([#1153](https://github.com/kufu/smarthr-ui/issues/1153)) ([b323bd5](https://github.com/kufu/smarthr-ui/commit/b323bd584ea5c679e0e3d21cccc48072aa402cfc))
* replace div in button with span ([#1084](https://github.com/kufu/smarthr-ui/issues/1084)) ([8f1ed53](https://github.com/kufu/smarthr-ui/commit/8f1ed5304528bd1161d5429188bb903df096cddb))
* replace figurein button with span ([#1082](https://github.com/kufu/smarthr-ui/issues/1082)) ([4c0188f](https://github.com/kufu/smarthr-ui/commit/4c0188f32396f19cccbba9a20d5e9dbeda84f802))
* shifting of index when IndexNav's ListItem is inserted into a new line ([#1138](https://github.com/kufu/smarthr-ui/issues/1138)) ([6222f57](https://github.com/kufu/smarthr-ui/commit/6222f576824f5c108699b9a7613fd1f27f46d469))
* update package.json ([#1224](https://github.com/kufu/smarthr-ui/issues/1224)) ([976fb89](https://github.com/kufu/smarthr-ui/commit/976fb89f506bf83da309fcf606fe2fb08d321438))
* アコーディオンパネルの展開時に overflow を既定値に戻す ([#1125](https://github.com/kufu/smarthr-ui/issues/1125)) ([8d8069b](https://github.com/kufu/smarthr-ui/commit/8d8069b05672165943ef17080c17696108a17872))

## [12.0.0-0](https://github.com/kufu/smarthr-ui/compare/v11.1.0...v12.0.0-0) (2020-12-17)


### ⚠ BREAKING CHANGES

* change loader animation (#1173)
* remove shinColorPalette
* add type props to button (#1086)

### Features

* add "from" and "to" props to DatePicker component ([#1123](https://github.com/kufu/smarthr-ui/issues/1123)) ([7f841e0](https://github.com/kufu/smarthr-ui/commit/7f841e08964fc1c912d2e3d042015f04e254deb6))
* add blukActionArea in Head of Table (SHRUI-8) ([#937](https://github.com/kufu/smarthr-ui/issues/937)) ([bf0158a](https://github.com/kufu/smarthr-ui/commit/bf0158acb176fc42be5e9365b996b1998db12f70))
* add border style to MessageDialog ([#1059](https://github.com/kufu/smarthr-ui/issues/1059)) ([add5da7](https://github.com/kufu/smarthr-ui/commit/add5da754c47190bacf6d69c9ae6b88dd34ec0cf))
* add darkenAmount argument to hoverColor method ([#950](https://github.com/kufu/smarthr-ui/issues/950)) ([7d78586](https://github.com/kufu/smarthr-ui/commit/7d78586cc9073c3ac4fd998169e285f3ac72f6e4))
* add hasBlank and blankLabel props to Select ([#1061](https://github.com/kufu/smarthr-ui/issues/1061)) ([165e104](https://github.com/kufu/smarthr-ui/commit/165e1049083ae19dab9d2ee5030375130aa3700b))
* add Shin color (SHRUI-227) ([#1141](https://github.com/kufu/smarthr-ui/issues/1141)) ([1c8063a](https://github.com/kufu/smarthr-ui/commit/1c8063ac92543f54b4046efc7d9f12a177cb891b))
* add SideNav component ([#1142](https://github.com/kufu/smarthr-ui/issues/1142)) ([6bae12c](https://github.com/kufu/smarthr-ui/commit/6bae12c4e24360e839f55a1f9f2789de75681d47)), closes [/github.com/kufu/smarthr-ui/pull/1142#discussion_r533174306](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/1142/issues/discussion_r533174306)
* change the attribute of radius ([#1080](https://github.com/kufu/smarthr-ui/issues/1080)) ([0e5bb8f](https://github.com/kufu/smarthr-ui/commit/0e5bb8fc47268ac96f86a5d7d876f9fee9e34786))
* expose Icon components individually ([#1127](https://github.com/kufu/smarthr-ui/issues/1127)) ([f7e716b](https://github.com/kufu/smarthr-ui/commit/f7e716b019488f267caae733dbfc80f9d14a9cab))
* fix style of disabling selectbox ([#1184](https://github.com/kufu/smarthr-ui/issues/1184)) ([04f0240](https://github.com/kufu/smarthr-ui/commit/04f0240946bac8764d397d215f79fd7156e8febb))
* support React v17 ([#1151](https://github.com/kufu/smarthr-ui/issues/1151)) ([dc23011](https://github.com/kufu/smarthr-ui/commit/dc23011ad7db3eca02c1c5ea6e0dbe0af4da8367))


### Bug Fixes

*  invalid html width attribute ([#1105](https://github.com/kufu/smarthr-ui/issues/1105)) ([1061356](https://github.com/kufu/smarthr-ui/commit/1061356fdd9b4849740f0b7515cb34193d13676a))
* add aria and role attributes to dialog ([#1033](https://github.com/kufu/smarthr-ui/issues/1033)) ([92561f3](https://github.com/kufu/smarthr-ui/commit/92561f388350f5398afd7efea317527134a3e983)), closes [/github.com/kufu/smarthr-ui/pull/1033#discussion_r529388476](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/1033/issues/discussion_r529388476)
* add aria and role attributes to Pagenation ([#1124](https://github.com/kufu/smarthr-ui/issues/1124)) ([8a5ac30](https://github.com/kufu/smarthr-ui/commit/8a5ac30ade05b68e08ad414573bab0aaffdc184c))
* add aria-checked to checkbox ([#1029](https://github.com/kufu/smarthr-ui/issues/1029)) ([69dfed1](https://github.com/kufu/smarthr-ui/commit/69dfed1262dc1197984caf202b48b9a013b30f23))
* add aria-controls to accordion button triggers for Change default Expanded ([#1140](https://github.com/kufu/smarthr-ui/issues/1140)) ([8d366c2](https://github.com/kufu/smarthr-ui/commit/8d366c258d09ef4476e17f5c34c832497cf97978))
* add aria-describedby ([#1137](https://github.com/kufu/smarthr-ui/issues/1137)) ([d98f729](https://github.com/kufu/smarthr-ui/commit/d98f7293b535b215237365fb87ce67004348175f))
* add box-sizing: border-box to textarea ([#1060](https://github.com/kufu/smarthr-ui/issues/1060)) ([14e8f06](https://github.com/kufu/smarthr-ui/commit/14e8f06d2fc796b268fdac2fdc79681b797b067d))
* add optional chaining to _isChildPortal ([#1236](https://github.com/kufu/smarthr-ui/issues/1236)) ([6258036](https://github.com/kufu/smarthr-ui/commit/6258036bda429340b23abbbd0e67aa59e3560cc9))
* add type props to button ([#1086](https://github.com/kufu/smarthr-ui/issues/1086)) ([f603a16](https://github.com/kufu/smarthr-ui/commit/f603a16e680e6e025ddf2c95095eb2799dd82ed6))
* change disabled props to transient props ([#1092](https://github.com/kufu/smarthr-ui/issues/1092)) ([1af1390](https://github.com/kufu/smarthr-ui/commit/1af13904e73a827f74065975b2c803ed7278a638))
* change full-width space to half-width ([#1201](https://github.com/kufu/smarthr-ui/issues/1201)) ([889aa2b](https://github.com/kufu/smarthr-ui/commit/889aa2beac63b458504ff4c9613d203f4f1f3a7e))
* change loader animation ([#1173](https://github.com/kufu/smarthr-ui/issues/1173)) ([abddc8f](https://github.com/kufu/smarthr-ui/commit/abddc8f99190e585647a330f5d9ae877ac4ad8ae)), closes [/github.com/kufu/smarthr-ui/pull/1173#discussion_r532369303](https://github.com/kufu//github.com/kufu/smarthr-ui/pull/1173/issues/discussion_r532369303)
* change the minimum value of from props in the calendar component ([#1122](https://github.com/kufu/smarthr-ui/issues/1122)) ([5718806](https://github.com/kufu/smarthr-ui/commit/57188066ad7edda3632bd4591d94e7e6c6a0c362))
* change theme props to transient props ([#1081](https://github.com/kufu/smarthr-ui/issues/1081)) ([960bc98](https://github.com/kufu/smarthr-ui/commit/960bc980ac7d89ad7e3c953cb8ab90b109d88636))
* change to add aria-label to icon ([#1110](https://github.com/kufu/smarthr-ui/issues/1110)) ([3254aef](https://github.com/kufu/smarthr-ui/commit/3254aef5bd62aa88b7fd687798807f040ecd6dbc))
* change width props to temporary props ([#1089](https://github.com/kufu/smarthr-ui/issues/1089)) ([44bbe36](https://github.com/kufu/smarthr-ui/commit/44bbe364c8d7b5634dec738a2627b24d78caac5d))
* checkboxLabel where the label contains a "div" and "p" ([#1083](https://github.com/kufu/smarthr-ui/issues/1083)) ([96e6b69](https://github.com/kufu/smarthr-ui/commit/96e6b69e7d71d96f7d223f6dbe03569f10f45c0f))
* DatePicker bugs ([#1091](https://github.com/kufu/smarthr-ui/issues/1091)) ([11edaab](https://github.com/kufu/smarthr-ui/commit/11edaabc7b99e1b7e97eb0b636e1786e3a31ef12))
* dialog focus management ([#889](https://github.com/kufu/smarthr-ui/issues/889)) ([b9fde13](https://github.com/kufu/smarthr-ui/commit/b9fde131af353180fe7742fb34d9a65648bd8b22))
* improve accessibility of MultiComboBox (SHRUI-207) ([#1187](https://github.com/kufu/smarthr-ui/issues/1187)) ([db30633](https://github.com/kufu/smarthr-ui/commit/db30633601ba48d69c8ad26bd87a914c7f6c4172))
* improve role of infomationpanel ([#1205](https://github.com/kufu/smarthr-ui/issues/1205)) ([116a3c4](https://github.com/kufu/smarthr-ui/commit/116a3c4b5e05bfae21ac992d049ff0235ec843e5))
* invalid html attribute ([#1095](https://github.com/kufu/smarthr-ui/issues/1095)) ([bb85bac](https://github.com/kufu/smarthr-ui/commit/bb85bac2df1a26e717010385a2a7e096ac3d444e))
* invalid html attribute ([#1106](https://github.com/kufu/smarthr-ui/issues/1106)) ([8732440](https://github.com/kufu/smarthr-ui/commit/87324403a7501c86e84386db60e7cf983a441532))
* make StatusLabel vertical center alignment  ([#879](https://github.com/kufu/smarthr-ui/issues/879)) ([34cc429](https://github.com/kufu/smarthr-ui/commit/34cc429d255a95c67ee7cc53875a25c1ef5899f5))
* modify auto format of CurrencyInput (SHRUI-145) ([#1143](https://github.com/kufu/smarthr-ui/issues/1143)) ([266a0bc](https://github.com/kufu/smarthr-ui/commit/266a0bc2cc11922addafffeec560bf234603236f))
* modify not to apply hover-style to Checkbox when hover over a disabled CheckboxLabel ([#1136](https://github.com/kufu/smarthr-ui/issues/1136)) ([0c662a3](https://github.com/kufu/smarthr-ui/commit/0c662a3f803513941df4e375dc4700888a38b520))
* pass undefined to accept instead of blank string ([#1121](https://github.com/kufu/smarthr-ui/issues/1121)) ([514d569](https://github.com/kufu/smarthr-ui/commit/514d569b38d27eaf8bdc590f7e961f6c52ace6ca))
* refactor Dropdown (SHRUI-221) ([#1126](https://github.com/kufu/smarthr-ui/issues/1126)) ([0b77df6](https://github.com/kufu/smarthr-ui/commit/0b77df6909d4f6dcb624463c9343c746a5587883))
* remove that blank optgroup is displayed for IE ([#1186](https://github.com/kufu/smarthr-ui/issues/1186)) ([06dc2db](https://github.com/kufu/smarthr-ui/commit/06dc2db71ef578e32ac783fb062dfc62baf02c2a))
* replace defaultPalette (SHRUI-233) ([#1153](https://github.com/kufu/smarthr-ui/issues/1153)) ([b323bd5](https://github.com/kufu/smarthr-ui/commit/b323bd584ea5c679e0e3d21cccc48072aa402cfc))
* replace div in button with span ([#1084](https://github.com/kufu/smarthr-ui/issues/1084)) ([8f1ed53](https://github.com/kufu/smarthr-ui/commit/8f1ed5304528bd1161d5429188bb903df096cddb))
* replace figurein button with span ([#1082](https://github.com/kufu/smarthr-ui/issues/1082)) ([4c0188f](https://github.com/kufu/smarthr-ui/commit/4c0188f32396f19cccbba9a20d5e9dbeda84f802))
* shifting of index when IndexNav's ListItem is inserted into a new line ([#1138](https://github.com/kufu/smarthr-ui/issues/1138)) ([6222f57](https://github.com/kufu/smarthr-ui/commit/6222f576824f5c108699b9a7613fd1f27f46d469))
* update package.json ([#1224](https://github.com/kufu/smarthr-ui/issues/1224)) ([976fb89](https://github.com/kufu/smarthr-ui/commit/976fb89f506bf83da309fcf606fe2fb08d321438))
* アコーディオンパネルの展開時に overflow を既定値に戻す ([#1125](https://github.com/kufu/smarthr-ui/issues/1125)) ([8d8069b](https://github.com/kufu/smarthr-ui/commit/8d8069b05672165943ef17080c17696108a17872))

## [11.2.0](https://github.com/kufu/smarthr-ui/compare/v11.1.0...v11.2.0) (2020-11-26)


### Features

* add Shin color (SHRUI-227) ([#1141](https://github.com/kufu/smarthr-ui/issues/1141)) ([#1154](https://github.com/kufu/smarthr-ui/issues/1154)) ([db08ce4](https://github.com/kufu/smarthr-ui/commit/db08ce47b2fb2eb8985b295e9470974842ee948a))

## [11.1.0](https://github.com/kufu/smarthr-ui/compare/v11.0.0-0...v11.1.0) (2020-10-28)


### Features

* add InputFIle (SHRUI-156) ([#1066](https://github.com/kufu/smarthr-ui/issues/1066)) ([0c92755](https://github.com/kufu/smarthr-ui/commit/0c92755393dade4810b6f8e73061e88f8bffdafb))


### Bug Fixes

* a11y of Dropdown (SHRUI-180) ([#1050](https://github.com/kufu/smarthr-ui/issues/1050)) ([a413acf](https://github.com/kufu/smarthr-ui/commit/a413acf50fb8ae3abea69bcd775ea60c396ecc0b))
* apply changes of release v11.0.0 ([#1090](https://github.com/kufu/smarthr-ui/issues/1090)) ([9cf6ded](https://github.com/kufu/smarthr-ui/commit/9cf6ded78a5cb2437eccb354122f3ca7b4d4a584)), closes [#1085](https://github.com/kufu/smarthr-ui/issues/1085) [#1087](https://github.com/kufu/smarthr-ui/issues/1087)
* change Cell height ([#976](https://github.com/kufu/smarthr-ui/issues/976)) ([0ad828c](https://github.com/kufu/smarthr-ui/commit/0ad828c725ce91d9d42939c6a608ac236c85c630))
* change SmartHR Logo props to temporary props ([#1094](https://github.com/kufu/smarthr-ui/issues/1094)) ([91b509a](https://github.com/kufu/smarthr-ui/commit/91b509a1e2a1b13ea53afbabc84f480d116fb4c9))
* change tag of calendar component ([#1088](https://github.com/kufu/smarthr-ui/issues/1088)) ([ba87935](https://github.com/kufu/smarthr-ui/commit/ba87935cf3ffad2f987a4e62df9fe60b70761561))
* change tertiary link in Bottom Fixed Area to correct HTML ([#1065](https://github.com/kufu/smarthr-ui/issues/1065)) ([b023dfd](https://github.com/kufu/smarthr-ui/commit/b023dfd860fa258854f416279514e82d1cb3f6fc))
* change theme props to transient props ([#1069](https://github.com/kufu/smarthr-ui/issues/1069)) ([beaff5c](https://github.com/kufu/smarthr-ui/commit/beaff5cad6ca3a908dbdbd6cb4c8af31799b8d1a))
* change to see the content overflowing in the vertical direction of MessageScreen ([#1058](https://github.com/kufu/smarthr-ui/issues/1058)) ([773fd15](https://github.com/kufu/smarthr-ui/commit/773fd15631be8a9f279a98742c492b0bfc052614))
* change to unify the notation in the README ([#1068](https://github.com/kufu/smarthr-ui/issues/1068)) ([c8e515c](https://github.com/kufu/smarthr-ui/commit/c8e515c9a17f551f42b30499924acad8a986aec0))
* enable to use MultiComboBox on Dropdown ([#1067](https://github.com/kufu/smarthr-ui/issues/1067)) ([0d9fe7f](https://github.com/kufu/smarthr-ui/commit/0d9fe7fb2c63fd5dcdf947f2f43b46f856254537))
* support webpack v5 ([#1057](https://github.com/kufu/smarthr-ui/issues/1057)) ([3d8d14e](https://github.com/kufu/smarthr-ui/commit/3d8d14ee9d1ae19f051cad95a57156370a5168c1))

## [11.0.0](https://github.com/kufu/smarthr-ui/compare/v11.0.0-1...v11.0.0) (2020-10-22)

## [11.0.0-1](https://github.com/kufu/smarthr-ui/compare/v11.0.0-0...v11.0.0-1) (2020-10-21)


### Bug Fixes

* calculate Calendar position in DatePicker (SHRUI-212) ([#1085](https://github.com/kufu/smarthr-ui/issues/1085)) ([eeb9bda](https://github.com/kufu/smarthr-ui/commit/eeb9bda4b144705d6681658f1b1a7e5c46ea4fdf))
* consider reset css in BackgroundJobsPanel (SHRUI-213) ([#1087](https://github.com/kufu/smarthr-ui/issues/1087)) ([9bbc279](https://github.com/kufu/smarthr-ui/commit/9bbc27998d9bec16a4fc0acaaa6cd639a595e8c3))

## [11.0.0-0](https://github.com/kufu/smarthr-ui/compare/v10.0.0...v11.0.0-0) (2020-10-12)


### ⚠ BREAKING CHANGES

* change props of DatePicker drastically, and remove
parsing error.

* fix: typo

* fix: ref in custom hook

* docs: update README
* Remove id property from Tooltip component

* fix: change prefix to sequence number

### Features

* add BackgroundJobsPanel (SHRUI-116) ([#975](https://github.com/kufu/smarthr-ui/issues/975)) ([9a1ae65](https://github.com/kufu/smarthr-ui/commit/9a1ae659086ed31abbb9387178031a9cd39dd7f9))
* add SegmentedControl (SHRUI-115) ([#949](https://github.com/kufu/smarthr-ui/issues/949)) ([36ea094](https://github.com/kufu/smarthr-ui/commit/36ea094cf1f2dd5b426d53153b04c9bcbc3af9d5))
* add style for visually hidden ([#963](https://github.com/kufu/smarthr-ui/issues/963)) ([fda4ccf](https://github.com/kufu/smarthr-ui/commit/fda4ccf5e72957c8070f1009aefb4bb14f140515))
* add useId hook and remove id property from Tooltip ([#974](https://github.com/kufu/smarthr-ui/issues/974)) ([f638d6b](https://github.com/kufu/smarthr-ui/commit/f638d6b4bb14450640f90b580218793e27843df7))
* add visually hidden text for some components ([#1016](https://github.com/kufu/smarthr-ui/issues/1016)) ([39c85c7](https://github.com/kufu/smarthr-ui/commit/39c85c7e83bb3af461c082ac4245b1299aa955ce))
* change addon order ([#1041](https://github.com/kufu/smarthr-ui/issues/1041)) ([29bde4c](https://github.com/kufu/smarthr-ui/commit/29bde4c33390ecb520c912ec4643dd801213403a))
* create shadow theme ([#1004](https://github.com/kufu/smarthr-ui/issues/1004)) ([e194e01](https://github.com/kufu/smarthr-ui/commit/e194e017626337638a9af7645f7034f47193e737))
* create zIndex theme ([#1026](https://github.com/kufu/smarthr-ui/issues/1026)) ([0f190ab](https://github.com/kufu/smarthr-ui/commit/0f190ab99476b3620298436b6a3571bed988144a))


### Bug Fixes

* a11y of Calendar ([#1035](https://github.com/kufu/smarthr-ui/issues/1035)) ([45ed373](https://github.com/kufu/smarthr-ui/commit/45ed37332868a8f5df68449a96c8e8de68d42c10))
* add ARIA attributes into Pagination ([#1032](https://github.com/kufu/smarthr-ui/issues/1032)) ([32f1e3f](https://github.com/kufu/smarthr-ui/commit/32f1e3f25fca91ffd0525e4e80dffa6e223dc974))
* add aria-label to MessageScreen ([#1018](https://github.com/kufu/smarthr-ui/issues/1018)) ([ef56e37](https://github.com/kufu/smarthr-ui/commit/ef56e377984e8c199ca7eaa5156f1b4f5df26406))
* add aria-label to SmartHR Logo ([#1019](https://github.com/kufu/smarthr-ui/issues/1019)) ([5507618](https://github.com/kufu/smarthr-ui/commit/55076180a67f542b05e48ad13db73badd95dda56))
* add blank optgroup for not omitting labels for Mobile Safari ([#979](https://github.com/kufu/smarthr-ui/issues/979)) ([87eaa1b](https://github.com/kufu/smarthr-ui/commit/87eaa1b59ceddefccab713da68c931e683962d11))
* add css to show disabled input value ([#1028](https://github.com/kufu/smarthr-ui/issues/1028)) ([1547580](https://github.com/kufu/smarthr-ui/commit/154758027b2bf29d9524ef7f00f1d6adadaa850c))
* add role attribute and visually hidden text ([#1015](https://github.com/kufu/smarthr-ui/issues/1015)) ([536e304](https://github.com/kufu/smarthr-ui/commit/536e30470e5b413ca14bedc4cf644ad9a7c6112f))
* add role attribute to tooltip ([#1045](https://github.com/kufu/smarthr-ui/issues/1045)) ([d67fb3d](https://github.com/kufu/smarthr-ui/commit/d67fb3d1523e1e8a42ba42428591cb7d20e3a4ab))
* change not to add aria-expanded when InformationPanel has no toggle button ([#1046](https://github.com/kufu/smarthr-ui/issues/1046)) ([ffe8652](https://github.com/kufu/smarthr-ui/commit/ffe8652782bd36015787f8e8700a8a5f3353ac04))
* DatePicker (SHRUI-178) ([#1027](https://github.com/kufu/smarthr-ui/issues/1027)) ([3c94f19](https://github.com/kufu/smarthr-ui/commit/3c94f19211b4db465267411e1f6ff2a3d10125e8))
* enable to ignore Icon what has no labels (SHRUI-148) ([#1031](https://github.com/kufu/smarthr-ui/issues/1031)) ([bf12672](https://github.com/kufu/smarthr-ui/commit/bf126727d59754be102932a1b4ac0f2d78cd2358))
* fix styles of Calendar when using reset style ([#973](https://github.com/kufu/smarthr-ui/issues/973)) ([3e790b2](https://github.com/kufu/smarthr-ui/commit/3e790b255b38414e3681ed6c4d84253f8b33a9e7))
* move frame styles to Wrapper ([#985](https://github.com/kufu/smarthr-ui/issues/985)) ([b9de4e4](https://github.com/kufu/smarthr-ui/commit/b9de4e4f607e4a352e43ce17512be9c48d35afe2))
* nested Dropdown ([#1003](https://github.com/kufu/smarthr-ui/issues/1003)) ([6f648df](https://github.com/kufu/smarthr-ui/commit/6f648df61d3e2140a156f0692f866d9be3901fb9))
* stylelint ([#1034](https://github.com/kufu/smarthr-ui/issues/1034)) ([a6a23e4](https://github.com/kufu/smarthr-ui/commit/a6a23e46161023d59d7841bbbc76df480f4cd61f))
* update font-family ([#930](https://github.com/kufu/smarthr-ui/issues/930)) ([ff7c7f3](https://github.com/kufu/smarthr-ui/commit/ff7c7f3a64f170ea76fdc94ab57dea4dc4c90ad8))

## [10.1.0](https://github.com/kufu/smarthr-ui/compare/v10.0.0...v10.1.0) (2020-11-24)


### Features

* backport Shin Color to v10 (SHRUI-232) ([#1155](https://github.com/kufu/smarthr-ui/issues/1155)) ([1b551e1](https://github.com/kufu/smarthr-ui/commit/1b551e107674209966083cbacf89ccc6a11b4a3b)), closes [#1141](https://github.com/kufu/smarthr-ui/issues/1141)

## [10.0.0](https://github.com/kufu/smarthr-ui/compare/v9.3.0...v10.0.0) (2020-08-31)


### ⚠ BREAKING CHANGES

* reconsider border radius of theme (#849)
* Tooltip become portal, and become to require id property

### Features

* add DatePicker ([#910](https://github.com/kufu/smarthr-ui/issues/910)) ([8e400fc](https://github.com/kufu/smarthr-ui/commit/8e400fca421517b139ba12f8fb21e98f56f688a9))
* added SVGAttributes and role attributes to props ([#909](https://github.com/kufu/smarthr-ui/issues/909)) ([d975191](https://github.com/kufu/smarthr-ui/commit/d975191b9432663828ec8216932f00a5f253fe43))


### Bug Fixes

* add role in FlashMessage ([#940](https://github.com/kufu/smarthr-ui/issues/940)) ([56e1e2e](https://github.com/kufu/smarthr-ui/commit/56e1e2e8e22a6b01689f6c8d819f301bf09a25cf))
* reconsider border radius of theme ([#849](https://github.com/kufu/smarthr-ui/issues/849)) ([02e21ca](https://github.com/kufu/smarthr-ui/commit/02e21caae2a77adc61b17200c895a48c4a73c7af))


* BREAKING CHANGE: change Tooltip to portal (#900) ([b4a3a9d](https://github.com/kufu/smarthr-ui/commit/b4a3a9d20a71793b479b6f988ac4833871753660)), closes [#900](https://github.com/kufu/smarthr-ui/issues/900)

## [9.4.0](https://github.com/kufu/smarthr-ui/compare/v9.3.0...v9.4.0) (2020-11-26)


### Features

* backport Shin Color to v9 (SHRUI-232) ([#1156](https://github.com/kufu/smarthr-ui/issues/1156)) ([88ff431](https://github.com/kufu/smarthr-ui/commit/88ff431c056aec6f6a8fd0872226d3b55c77b1e5)), closes [#1141](https://github.com/kufu/smarthr-ui/issues/1141)

## [9.3.0](https://github.com/kufu/smarthr-ui/compare/v9.2.0...v9.3.0) (2020-08-11)


### Features

* add maxlength attribute and text counter to textarea ([#877](https://github.com/kufu/smarthr-ui/issues/877)) ([9ae5142](https://github.com/kufu/smarthr-ui/commit/9ae5142bb4f766a6f0a2c1e0488f710e10fd0366))


### Bug Fixes

* add necessary dependencies of hooks ([#906](https://github.com/kufu/smarthr-ui/issues/906)) ([a14e2c0](https://github.com/kufu/smarthr-ui/commit/a14e2c0adae7853d1ba153ef9215519e67eecd8f))
* fix applying className ([#890](https://github.com/kufu/smarthr-ui/issues/890)) ([a950f0c](https://github.com/kufu/smarthr-ui/commit/a950f0c2e9cd1b3a9cd82cf7dc0c71ce97d5afec))
* TabBar for IE support ([#854](https://github.com/kufu/smarthr-ui/issues/854)) ([adb0fc3](https://github.com/kufu/smarthr-ui/commit/adb0fc3cf0715e36b19e0ce05f5824d1b556281e))
* typographical error ([#920](https://github.com/kufu/smarthr-ui/issues/920)) ([0e30876](https://github.com/kufu/smarthr-ui/commit/0e30876b50f5c34a67e661b0b35d85013394c9f6))
* width for input element in Input ([#905](https://github.com/kufu/smarthr-ui/issues/905)) ([b77046f](https://github.com/kufu/smarthr-ui/commit/b77046fdc221ba07c814714104735e2f4ae996a1))

## [9.2.0](https://github.com/kufu/smarthr-ui/compare/v9.1.0...v9.2.0) (2020-07-15)


### Features

* add affixes into Input ([#851](https://github.com/kufu/smarthr-ui/issues/851)) ([f95c8ec](https://github.com/kufu/smarthr-ui/commit/f95c8ecbad568fe4739b4a3dd927722109375be8))
* add Calendar component ([#832](https://github.com/kufu/smarthr-ui/issues/832)) ([0990e38](https://github.com/kufu/smarthr-ui/commit/0990e38d8f8716795e0c82599245625412574c61))
* add IndexNav component ([#838](https://github.com/kufu/smarthr-ui/issues/838)) ([6ce3c6a](https://github.com/kufu/smarthr-ui/commit/6ce3c6a43ecc1a5a429566402e8d60aaba19f9fd))


### Bug Fixes

* add className props to RightFixedNote and RightFixedNoteItem ([#865](https://github.com/kufu/smarthr-ui/issues/865)) ([a861eed](https://github.com/kufu/smarthr-ui/commit/a861eed4f20205a882d7cd7580fd2099d33d91da))
* change flex to long-hand in FlashMessage ([#852](https://github.com/kufu/smarthr-ui/issues/852)) ([e2817e1](https://github.com/kufu/smarthr-ui/commit/e2817e16b0a10da954b3cce614fc77fb0579eeb8))
* change not to pass unnecessary props to Background ([#862](https://github.com/kufu/smarthr-ui/issues/862)) ([9dd9c2f](https://github.com/kufu/smarthr-ui/commit/9dd9c2f905a5738dfeef987f9044db2b0052a8af))
* change not to use rowSpan=0 ([#861](https://github.com/kufu/smarthr-ui/issues/861)) ([6f829c0](https://github.com/kufu/smarthr-ui/commit/6f829c02fccaf06f6acd92953a84654320be863c))
* correct ms-expand of Select ([#853](https://github.com/kufu/smarthr-ui/issues/853)) ([9b2811b](https://github.com/kufu/smarthr-ui/commit/9b2811bf72d123a052310e83b8eb4a0e89b7b94c))
* fix calendar date in storybook ([#863](https://github.com/kufu/smarthr-ui/issues/863)) ([f4bac46](https://github.com/kufu/smarthr-ui/commit/f4bac461689f135d6a50c5a183171e924f1c4a08))
* position shift of scrollable DropdownContent ([#841](https://github.com/kufu/smarthr-ui/issues/841)) ([07786eb](https://github.com/kufu/smarthr-ui/commit/07786eb8a2ca7da579d001def098f47bec8b1bab))
* validate tags in RadioButton/RadioButtonLabel ([#837](https://github.com/kufu/smarthr-ui/issues/837)) ([21c10d8](https://github.com/kufu/smarthr-ui/commit/21c10d8eef56f95a283ce2ab6854d0198868501b))

## [9.1.0](https://github.com/kufu/smarthr-ui/compare/v9.0.2...v9.1.0) (2020-06-17)


### Features

* add currency mode into Input ([#822](https://github.com/kufu/smarthr-ui/issues/822)) ([0cd3c32](https://github.com/kufu/smarthr-ui/commit/0cd3c323884a706891b0ec4f7e0ab35c1f2c7840))
* add FilterDropdown ([#825](https://github.com/kufu/smarthr-ui/issues/825)) ([b2e94fc](https://github.com/kufu/smarthr-ui/commit/b2e94fc01579b41d5c6b13280023b97783935d15))


### Bug Fixes

* change cache key ([#831](https://github.com/kufu/smarthr-ui/issues/831)) ([abec6b7](https://github.com/kufu/smarthr-ui/commit/abec6b7e4d242dad552e5d37815478a31883cbf9))

### [9.0.2](https://github.com/kufu/smarthr-ui/compare/v9.0.1...v9.0.2) (2020-06-10)


### Bug Fixes

* pass other props to AppNaviCustomTag ([#829](https://github.com/kufu/smarthr-ui/issues/829)) ([77b260b](https://github.com/kufu/smarthr-ui/commit/77b260b8653e7321fdfad56e800002185bf8cc26))

### [9.0.1](https://github.com/kufu/smarthr-ui/compare/v9.0.0...v9.0.1) (2020-06-10)


### Bug Fixes

* fix props type for AppNavi ([#828](https://github.com/kufu/smarthr-ui/issues/828)) ([57ff40b](https://github.com/kufu/smarthr-ui/commit/57ff40b1404187c8ff91fb100b05f6a4777e419c))
* use stylelint-config-smarthr for stylelint ([#806](https://github.com/kufu/smarthr-ui/issues/806)) ([b25debd](https://github.com/kufu/smarthr-ui/commit/b25debd5a1d677953258f21e1e10a574f099c3f3))

## [9.0.0](https://github.com/kufu/smarthr-ui/compare/v8.4.0...v9.0.0) (2020-06-09)


### ⚠ BREAKING CHANGES

* it is no longer disabled by default when passing true for current props
* feat: add buttons props types for AppNavi component
* fix: add AppNavi test
* fix: add README of AppNavi
* feat: add disabled props for AppNavi items
* remove background color from TabBar

* fix: remove background color

* test: update snapshot

### Features

* add buttons props types for AppNavi component ([#826](https://github.com/kufu/smarthr-ui/issues/826)) ([ed3a138](https://github.com/kufu/smarthr-ui/commit/ed3a1388fd20cd528301bc1857d0d58fd1b7f3e9))
* add togglable option in InformationPanel ([#817](https://github.com/kufu/smarthr-ui/issues/817)) ([5df6953](https://github.com/kufu/smarthr-ui/commit/5df695383e927f96b7750f4ca5ad0c9df277c039))


### Bug Fixes

* fix typo Heading default type ([#815](https://github.com/kufu/smarthr-ui/issues/815)) ([2b54b88](https://github.com/kufu/smarthr-ui/commit/2b54b88774aa54708b47746ee780eee3b8131af2))
* improve TextButton broder-color to transparent ([#813](https://github.com/kufu/smarthr-ui/issues/813)) ([299de50](https://github.com/kufu/smarthr-ui/commit/299de504d56b8da68819b1c71fcd102580b16880))
* lower 'th' details in 'Table' ([#816](https://github.com/kufu/smarthr-ui/issues/816)) ([0dcf86a](https://github.com/kufu/smarthr-ui/commit/0dcf86ae4ab351441247a5ca8ef08096982848c0))
* remove background color from TabBar ([#820](https://github.com/kufu/smarthr-ui/issues/820)) ([4ea3e8f](https://github.com/kufu/smarthr-ui/commit/4ea3e8fea6ff1c05ce538ab2f9d2a10697dde8e2))

## [8.4.0](https://github.com/kufu/smarthr-ui/compare/v8.3.0...v8.4.0) (2020-06-03)


### Features

* Add BottomFixedArea component ([#777](https://github.com/kufu/smarthr-ui/issues/777)) ([486bb57](https://github.com/kufu/smarthr-ui/commit/486bb5768f07739b518a928021c0d81671f3772f))


### Bug Fixes

* scrollbar visibility in dropdown ([#805](https://github.com/kufu/smarthr-ui/issues/805)) ([a173cbf](https://github.com/kufu/smarthr-ui/commit/a173cbfd44b2ceb1c318a491564202addafce094))

## [8.3.0](https://github.com/kufu/smarthr-ui/compare/v8.2.0...v8.3.0) (2020-05-28)


### Features

* add aria attribute ([#788](https://github.com/kufu/smarthr-ui/issues/788)) ([c936320](https://github.com/kufu/smarthr-ui/commit/c936320a1a775cecb2b858a3a758393c134804f1))
* add labelSuffix props to FieldSet component ([#769](https://github.com/kufu/smarthr-ui/issues/769)) ([01eea8b](https://github.com/kufu/smarthr-ui/commit/01eea8be4770edb3f1d4c3e07df0a5631b4307cb))
* add MessageScreen Component ([#768](https://github.com/kufu/smarthr-ui/issues/768)) ([fb9a27e](https://github.com/kufu/smarthr-ui/commit/fb9a27ebffbab7abd2a23c125d3dd963a50e5771))
* add width and height props to SmartHRLogo ([#767](https://github.com/kufu/smarthr-ui/issues/767)) ([3c93eb2](https://github.com/kufu/smarthr-ui/commit/3c93eb23bec6191af18e8c9f89a98c6edd37728b))
* fade out Dialog component ([#776](https://github.com/kufu/smarthr-ui/issues/776)) ([9adc249](https://github.com/kufu/smarthr-ui/commit/9adc249297b31b8c2e282be5108f19fbe2f1eeea))
* nullable cell option ([#754](https://github.com/kufu/smarthr-ui/issues/754)) ([b16624d](https://github.com/kufu/smarthr-ui/commit/b16624da16ad74708c88374aa0ed52bf9b291b21))


### Bug Fixes

* button style ([#790](https://github.com/kufu/smarthr-ui/issues/790)) ([6ab20b7](https://github.com/kufu/smarthr-ui/commit/6ab20b71696ca7a89d8a0f4b716ad07a1529f285))
* enable multiple error messages for FieldSet ([#782](https://github.com/kufu/smarthr-ui/issues/782)) ([6a37c72](https://github.com/kufu/smarthr-ui/commit/6a37c72e5d16b9abb9c72997c09df0b3a624ac35))
* round the corners of table on base ([#766](https://github.com/kufu/smarthr-ui/issues/766)) ([affc1f9](https://github.com/kufu/smarthr-ui/commit/affc1f93b7a5ff4fe7f2590c8ce931fef17b66ad))
* set appear animation for Dialog ([#792](https://github.com/kufu/smarthr-ui/issues/792)) ([e6c992b](https://github.com/kufu/smarthr-ui/commit/e6c992ba6a8a274be4700b0de3ee28fcec642917))

## [8.2.0](https://github.com/kufu/smarthr-ui/compare/v8.1.0...v8.2.0) (2020-05-07)


### Features

* add tooltip component ([#738](https://github.com/kufu/smarthr-ui/issues/738)) ([dc1e2ee](https://github.com/kufu/smarthr-ui/commit/dc1e2eec09ae5d6801ed65f5df862d463a0af0f7))


### Bug Fixes

* Fix the polished version ([#765](https://github.com/kufu/smarthr-ui/issues/765)) ([bddfaab](https://github.com/kufu/smarthr-ui/commit/bddfaab037fac19bfed915356ab01a97c4005b93))
* change SecondaryButton disabled style ([#757](https://github.com/kufu/smarthr-ui/issues/757)) ([d3c2ba1](https://github.com/kufu/smarthr-ui/commit/d3c2ba1540ed4a67922a695d25f552027257c263))
* change storybook dropdown style ([#740](https://github.com/kufu/smarthr-ui/issues/740)) ([20ee9e8](https://github.com/kufu/smarthr-ui/commit/20ee9e83f17baafcf78eb04e6bf4b79f2dc284a3))

## [8.1.0](https://github.com/kufu/smarthr-ui/compare/v8.0.0...v8.1.0) (2020-04-30)


### Features

* add DropZone component ([#719](https://github.com/kufu/smarthr-ui/issues/719)) ([67942a0](https://github.com/kufu/smarthr-ui/commit/67942a08c697c604e4e3e411a1d0e9008cf12c33))


### Bug Fixes

* change Footer base color ([#748](https://github.com/kufu/smarthr-ui/issues/748)) ([ab6ecf6](https://github.com/kufu/smarthr-ui/commit/ab6ecf69ac3f27a61c3d9b15a86a7b2fb6dbfcb7))
* Change header color ([#753](https://github.com/kufu/smarthr-ui/issues/753)) ([43e4e8a](https://github.com/kufu/smarthr-ui/commit/43e4e8a97af7f75206d2a2effbe89168d92a94bf))
* change storybook loader color ([#730](https://github.com/kufu/smarthr-ui/issues/730)) ([f2aed10](https://github.com/kufu/smarthr-ui/commit/f2aed10614e393fa22d9fd4ea76016696c839a4a))
* dropdown scroll area height for ie ([#756](https://github.com/kufu/smarthr-ui/issues/756)) ([4d52204](https://github.com/kufu/smarthr-ui/commit/4d52204af0c1c5893e944ded9966587cc57b71a7))
* fix styles for FlashMessage component ([#726](https://github.com/kufu/smarthr-ui/issues/726)) ([d6b8eae](https://github.com/kufu/smarthr-ui/commit/d6b8eaef9ec2322a266da1593629b329e19a00fb))

## [8.0.0](https://github.com/kufu/smarthr-ui/compare/v7.1.0...v8.0.0) (2020-04-09)


### ⚠ BREAKING CHANGES

* dark property for CheckBox and CheckBoxLable will no longer work
* dark property for RadioButton will no longer work
* The scroll area is no longer automatically allocated.

### Features

* add scroller component for Dropdown ([#720](https://github.com/kufu/smarthr-ui/issues/720)) ([3c9d5b5](https://github.com/kufu/smarthr-ui/commit/3c9d5b5a6409999fec0c6bf966566981bf570dd1))
* update .node-version ([#728](https://github.com/kufu/smarthr-ui/issues/728)) ([e9102d5](https://github.com/kufu/smarthr-ui/commit/e9102d564f11b25f4c64015f1936553932b3fe00))


### Bug Fixes

* fix checkbox style ([#724](https://github.com/kufu/smarthr-ui/issues/724)) ([478d488](https://github.com/kufu/smarthr-ui/commit/478d488cceab265055e591659733474e619130c4))
* radio button style ([#722](https://github.com/kufu/smarthr-ui/issues/722)) ([4a81272](https://github.com/kufu/smarthr-ui/commit/4a812723f095fc0e59abb756c7f42f3708684f5b))
* remove dark property from RadioButton component ([#725](https://github.com/kufu/smarthr-ui/issues/725)) ([f3f70ee](https://github.com/kufu/smarthr-ui/commit/f3f70ee466a504727b5f851a3ed09f156f1208ad))
* tweak arrow size for Ballloon component([#723](https://github.com/kufu/smarthr-ui/issues/723)) ([ae5287f](https://github.com/kufu/smarthr-ui/commit/ae5287f93214908530465dce4c10134e36e9e058))

## [7.1.0](https://github.com/kufu/smarthr-ui/compare/v7.0.0...v7.1.0) (2020-04-03)


### Features

* add scrollable props for DropdownContent ([#710](https://github.com/kufu/smarthr-ui/issues/710)) ([9559404](https://github.com/kufu/smarthr-ui/commit/9559404c6a6308bee9982d077a93b6d236250a95))
* add textarea component ([#683](https://github.com/kufu/smarthr-ui/issues/683)) ([2852d43](https://github.com/kufu/smarthr-ui/commit/2852d43cfe398565919d86c36c46c3328b50329c))


### Bug Fixes

* change AppNaviButton style ([#697](https://github.com/kufu/smarthr-ui/issues/697)) ([25a9729](https://github.com/kufu/smarthr-ui/commit/25a97290a90bec2a191620d42acb80f2e9cd7067))
* change label text color in RadioButtonLabel and CheckBoxLabel ([#698](https://github.com/kufu/smarthr-ui/issues/698)) ([969861f](https://github.com/kufu/smarthr-ui/commit/969861f4ebb9a0c99ce4c6bcbaa6a6f9ad67db2d))
* fix that some styles doesn’t work ([#705](https://github.com/kufu/smarthr-ui/issues/705)) ([f6f75a6](https://github.com/kufu/smarthr-ui/commit/f6f75a6eb78ceee5d9c00ac82264073655ea7ac6))

## [7.0.0](https://github.com/kufu/smarthr-ui/compare/v6.2.0...v7.0.0) (2020-03-18)


### ⚠ BREAKING CHANGES

* change several icon names

### Features

* introduce Footer component ([#686](https://github.com/kufu/smarthr-ui/issues/686)) ([09da7a4](https://github.com/kufu/smarthr-ui/commit/09da7a4b52bf13efcf773b8d0c9457a54188d2cd))


### Bug Fixes

* add align-items property to InformationPanel ([#672](https://github.com/kufu/smarthr-ui/issues/672)) ([1de95b7](https://github.com/kufu/smarthr-ui/commit/1de95b7a28329c70b7de95081858d5ebcb9ea224))
* add optgroup option for select ([#671](https://github.com/kufu/smarthr-ui/issues/671)) ([ebbff1d](https://github.com/kufu/smarthr-ui/commit/ebbff1d1afdb0e985a09a15823ac6a80f7baa5fd))
* avoid creating styled-components' instance dynamically ([#685](https://github.com/kufu/smarthr-ui/issues/685)) ([4adfa2a](https://github.com/kufu/smarthr-ui/commit/4adfa2a55f57a7aed6fb534aef204f0e189efd5f))
* dropdown content position ([#664](https://github.com/kufu/smarthr-ui/issues/664)) ([6bcf49b](https://github.com/kufu/smarthr-ui/commit/6bcf49b971fd11f41987ac208aae6a2372fc8faf))
* fix padding-right in Input ([#665](https://github.com/kufu/smarthr-ui/issues/665)) ([df24caf](https://github.com/kufu/smarthr-ui/commit/df24caf43c39cca3b7d791769b0617d68f7e5d96))
* fix padding-right in Input ([#665](https://github.com/kufu/smarthr-ui/issues/665)) ([c16d5ec](https://github.com/kufu/smarthr-ui/commit/c16d5ec728806c28805908acdb7ea7306d3b4d4c))
* fix typos ([#684](https://github.com/kufu/smarthr-ui/issues/684)) ([1bcd45b](https://github.com/kufu/smarthr-ui/commit/1bcd45ba7212823c20be42d750f726ea93555b9b))

## [6.3.0](https://github.com/kufu/smarthr-ui/compare/v6.2.0...v6.3.0) (2020-11-24)


### Features

* backport Shin Color to v6 (SHRUI-232) ([#1157](https://github.com/kufu/smarthr-ui/issues/1157)) ([f462116](https://github.com/kufu/smarthr-ui/commit/f462116007b047a7ce6c96679cbc8410a55523ea)), closes [#1141](https://github.com/kufu/smarthr-ui/issues/1141)

## [6.2.0](https://github.com/kufu/smarthr-ui/compare/v6.1.1...v6.2.0) (2020-02-13)


### Features

* add icon ([090d48c](https://github.com/kufu/smarthr-ui/commit/090d48ced891c50938a1f727fde682f472efae3c))
* add TBD stories ([#598](https://github.com/kufu/smarthr-ui/issues/598)) ([4c16fdc](https://github.com/kufu/smarthr-ui/commit/4c16fdc97e35c63c83220427c27cd968f965a01c))
* add TEXT_LINK to palette ([#597](https://github.com/kufu/smarthr-ui/issues/597)) ([abb8029](https://github.com/kufu/smarthr-ui/commit/abb8029d6fb21ee4bfa35ab27cfc3345aa77268b))


### Bug Fixes

* dropdown flickers ([#650](https://github.com/kufu/smarthr-ui/issues/650)) ([32ccc98](https://github.com/kufu/smarthr-ui/commit/32ccc985b45876a94a9f1a9e38e97b047175d89b))
* lint for InformationPanel ([f85e8af](https://github.com/kufu/smarthr-ui/commit/f85e8af5870087dc52c5116ff1303b9edf9c53cb))
* long title InformationPanel ([b9d47b5](https://github.com/kufu/smarthr-ui/commit/b9d47b5ee37438f546cd8665464fc6ff8f050e8e))

### [6.1.1](https://github.com/kufu/smarthr-ui/compare/v6.1.0...v6.1.1) (2020-01-21)


### Bug Fixes

* fix description of husky ([b7e8c7c](https://github.com/kufu/smarthr-ui/commit/b7e8c7cebb8749a203593582573b65de7efb18a9))

## [6.1.0](https://github.com/kufu/smarthr-ui/compare/v6.0.0...v6.1.0) (2020-01-20)


### Features

* change children prop type of Heading ([d27424f](https://github.com/kufu/smarthr-ui/commit/d27424f78cb66fa2e4de6566b8fcbf8022a1900f))
* change term prop type of DefinitionListItem ([b654ca0](https://github.com/kufu/smarthr-ui/commit/b654ca007a997d721e649a8f4c12bd798eb5e595))

## [6.0.0](https://github.com/kufu/smarthr-ui/compare/v5.0.0...v6.0.0) (2020-01-17)

### ⚠ BREAKING CHANGES

- change component name of Field to FieldSet([1dd912c](https://github.com/kufu/smarthr-ui/pull/579/commits/1dd912c6f352cbd3949e222c8c88e26d3e8bcd20))
- remove AppBar component([fe07d35](https://github.com/kufu/smarthr-ui/pull/574/commits/fe07d35979d08327d940626c04681a00006bfbaa))
- remove rowspan and colspan props from Cell([282c804](https://github.com/kufu/smarthr-ui/pull/575/commits/282c804eaa17ff405e3a4b8871b2ea93a7bf265a))
- end of support for Node v8([8942a77](https://github.com/kufu/smarthr-ui/pull/573/commits/8942a77bdedc801d492de063eeacd6385ff49cb0))

### Features

- add aria attributes ([d5b6cfd](https://github.com/kufu/smarthr-ui/commit/d5b6cfd6d8dd50143e95013e74f5973fab0020cc))
- add className props ([e8aacf4](https://github.com/kufu/smarthr-ui/commit/e8aacf471c7e42fbe993d4f9a925a15d209fd3ab))
- add defaultExpanded props ([b53f599](https://github.com/kufu/smarthr-ui/commit/b53f59999d9f06a99ca7276e5c8b30b703cd4726))
- add DescriptionList ([88bab82](https://github.com/kufu/smarthr-ui/commit/88bab825970839d3eed46e814c61d4f5fedd641f))
- Add DialogBase component ([#576](https://github.com/kufu/smarthr-ui/issues/576)) ([6f63757](https://github.com/kufu/smarthr-ui/commit/6f6375758fb33d233d3a396100407bfef545da2a))
- add font themes ([56a3fc6](https://github.com/kufu/smarthr-ui/commit/56a3fc6932760ad04acc93d9eb9c38407e44eb92))
- add HeadingTypes type into Heading ([cfd6d3a](https://github.com/kufu/smarthr-ui/commit/cfd6d3a7de37f81f3e06324a2f38c8cd62b7f28a))
- Add onClickOverlay props to to ActionDialog and MessageDialog ([c002fd1](https://github.com/kufu/smarthr-ui/commit/c002fd1049f76106dc137ee08fdc137f6a29c20b))
- add position provider component ([78e8253](https://github.com/kufu/smarthr-ui/commit/78e8253367ea8068045be64acc59ba3e6f3f30af))
- add some examples ([b152b6f](https://github.com/kufu/smarthr-ui/commit/b152b6f277a1e2bbce96596992928cc0b67b7701))
- **icon:** Add a FaClock icon ([73e8156](https://github.com/kufu/smarthr-ui/commit/73e8156a596eb7d028f907d95a79976b0e0b8e17))
- add style ([2c99af2](https://github.com/kufu/smarthr-ui/commit/2c99af245185a46df54f7e3c2db2ff4ef40b0141))
- add style ([7540a13](https://github.com/kufu/smarthr-ui/commit/7540a131aa41b9fa6d14b3cf644c1c3e21e8a713))
- add TextButton component ([9001063](https://github.com/kufu/smarthr-ui/commit/900106352cc494a053832fb433e263f9ec5f8e48))
- add useOffsetHeight hook ([0753bf1](https://github.com/kufu/smarthr-ui/commit/0753bf1783b48b2fea94f1cba04acf70605e7b22))
- Added Header component ([236f58f](https://github.com/kufu/smarthr-ui/commit/236f58fb1e5b64ada6d3ad12210a581ab4b76453))
- change props ([8e51061](https://github.com/kufu/smarthr-ui/commit/8e51061967f63cf5ea66140be825d9f5504af087))
- Create InformationPanel component ([1b08bf7](https://github.com/kufu/smarthr-ui/commit/1b08bf7419426a81c1a97ba559cb3c76c9dc82af))
- divide icon props to iconPosition and DisplayIcon ([1f37eff](https://github.com/kufu/smarthr-ui/commit/1f37effff7df1bb5e15ed94d57c019945450e25e))
- export undo icon ([797adaa](https://github.com/kufu/smarthr-ui/commit/797adaa22754a29fd3de97a4838aaa06da6fd3b2))
- export undo icon ([2cbd5c5](https://github.com/kufu/smarthr-ui/commit/2cbd5c5fd49840d395ff5efd2eeaff7133cd9f79))
- give position provider ([73360ca](https://github.com/kufu/smarthr-ui/commit/73360cafa547daf4cbcdb9968eba6eb2644a7631))
- manage state useing Map object ([e512a42](https://github.com/kufu/smarthr-ui/commit/e512a4213042241381707d2f380716d8d85639e0))
- remove AppBar component ([#574](https://github.com/kufu/smarthr-ui/issues/574)) ([2099a11](https://github.com/kufu/smarthr-ui/commit/2099a11312e388c08ae5fed63217a52e04cc5637))
- set max-height in child components ([086f0f2](https://github.com/kufu/smarthr-ui/commit/086f0f29a4ef4e4954abc94a3e638d28cb42dd1f))
- Update behavior of defaultExpanded ([8190c7c](https://github.com/kufu/smarthr-ui/commit/8190c7ccef1366959c331e93f9805e548fb95a70))
- **Dialog:** close a dialog when Escape key is pressed ([7e86234](https://github.com/kufu/smarthr-ui/commit/7e862345a9977be44f9d67d5dd6e44bd8b43ab1b))
- **icon:** Add arrow right icon ([0d76099](https://github.com/kufu/smarthr-ui/commit/0d76099ea02ef176c60c12885e2b42354ce76171))
- **icon:** Add fa-chevron-_, fa-copy, and fa-trash-_ ([dcfac49](https://github.com/kufu/smarthr-ui/commit/dcfac49c867b92ac53021c0d6db11db51c425713))
- **icon:** Add fa-times-circle ([961a5c9](https://github.com/kufu/smarthr-ui/commit/961a5c99e4e183c2b9ca8a761fccdc4e111e4daa))

### Bug Fixes

- AccordionPanel -> AccordionPanelItem ([c221c65](https://github.com/kufu/smarthr-ui/commit/c221c65faf09a9e026710a64fbfa1eba81e319da))
- add className props ([75d3f20](https://github.com/kufu/smarthr-ui/commit/75d3f20e7772a194545d12b88da39ff3b95e6488))
- add className props for Dropdown component ([#522](https://github.com/kufu/smarthr-ui/issues/522)) ([88c7066](https://github.com/kufu/smarthr-ui/commit/88c70667b4339466b95e28a4ee6b661759e1e3db))
- Add colSpan, rowSpan props to Cell ([9f95526](https://github.com/kufu/smarthr-ui/commit/9f9552622b8f79251b8ddc71f12945a50ec9c72c))
- Add isCrew as props ([8c21b76](https://github.com/kufu/smarthr-ui/commit/8c21b76d65c2cc93d8d9282bc426176ec96687e1))
- Add line-height to DefinitionListItem ([e328728](https://github.com/kufu/smarthr-ui/commit/e3287281754de860ae31aeb51827c1e5f043604c))
- Add ref props ([47fe111](https://github.com/kufu/smarthr-ui/commit/47fe111f0253845c9c2bc404eddaf45d11dde22d))
- add resolutions field ([6e0dc4b](https://github.com/kufu/smarthr-ui/commit/6e0dc4b7f47d3b907b17a63e1f153d7d74f0501d))
- add setTimeout to delay scheduling ([c64ca0b](https://github.com/kufu/smarthr-ui/commit/c64ca0be30d6ceb7e076d9f87b69edbf2d3949ae))
- Adjust style ([88b9767](https://github.com/kufu/smarthr-ui/commit/88b9767786e1905156dfe7c0584a8d52b89dd98b))
- callback onClick ([c792871](https://github.com/kufu/smarthr-ui/commit/c7928713bffffde4247dbddbcd8a656d6299c104))
- change area-expanded value ([02a0ae8](https://github.com/kufu/smarthr-ui/commit/02a0ae818321ce7b3fbd46daf82b16e57f529335))
- change context types ([74edb9a](https://github.com/kufu/smarthr-ui/commit/74edb9a02493b61ca6e709007a550faaedb25c85))
- change fa-reg-plus-square icon to fa-plus-square icon ([d87a545](https://github.com/kufu/smarthr-ui/commit/d87a545785d75149a1f0f9a6d6294f0798f95186))
- Change Field props ([6ebf620](https://github.com/kufu/smarthr-ui/commit/6ebf6209be8a86057c548e5397e95121ee73d5b0))
- change icon ([f704049](https://github.com/kufu/smarthr-ui/commit/f704049d98509574091524c0d98c721092ac6364))
- change name of Field component ([#579](https://github.com/kufu/smarthr-ui/issues/579)) ([f2655c8](https://github.com/kufu/smarthr-ui/commit/f2655c818551895eda5543fab26d822af451535b))
- change padding ([bcda0c6](https://github.com/kufu/smarthr-ui/commit/bcda0c64ec517ad9f7aa1d12ff09d46447de5b34))
- Change RadioButton props ([fe8f014](https://github.com/kufu/smarthr-ui/commit/fe8f014b76334fb5efbf4699cc9358c8e47833c6))
- change rotate direction ([84963e5](https://github.com/kufu/smarthr-ui/commit/84963e58a984f73812652a5f31e8e988fb241b2f))
- Change Select props ([1c667ea](https://github.com/kufu/smarthr-ui/commit/1c667ead5da49dcdbc5cf2bcc26cee75a518f13a))
- Change the animation ([2fbaf84](https://github.com/kufu/smarthr-ui/commit/2fbaf84f3e69d427977ddcb5bfa564f247abcecb))
- change to correct name ([1d0dd75](https://github.com/kufu/smarthr-ui/commit/1d0dd7516b2c234721876c0173e900dfb084b1d5))
- children format ([a44720b](https://github.com/kufu/smarthr-ui/commit/a44720bdc0d752dc45949d1f6f345a70de592db5))
- context initial data ([2a6e39b](https://github.com/kufu/smarthr-ui/commit/2a6e39bc9a333ce0f60b0d0ebe65a5deffae516f))
- Except autoFocus from input ([b3b7065](https://github.com/kufu/smarthr-ui/commit/b3b7065b0f25674b4476475eee9212659a9e3572))
- export components ([d9609db](https://github.com/kufu/smarthr-ui/commit/d9609db46970a16cd8696e577e7e4df428ab3508))
- export import ([369b780](https://github.com/kufu/smarthr-ui/commit/369b780cee10365593114788272dbc2d75e9c8a1))
- export text button ([55b2922](https://github.com/kufu/smarthr-ui/commit/55b292208209668c5c3b5dae1ac7b23ac8010c35))
- fix box-shadow value in Base ([7e7a34e](https://github.com/kufu/smarthr-ui/commit/7e7a34e9e652e09a248f2b58767786a7ae0408b7))
- Fix build error ([1679909](https://github.com/kufu/smarthr-ui/commit/1679909d61121dc200a857d9f9587a141d3aa434))
- Fix dropdown trigger bug ([34aee6b](https://github.com/kufu/smarthr-ui/commit/34aee6b00d458f72040c5a7b15c09d466898dbba))
- fix for reviews ([20fdf3f](https://github.com/kufu/smarthr-ui/commit/20fdf3ff11b761f8a4def324beaeba650b7ae728))
- Fix Header and HeaderButton construction ([364756a](https://github.com/kufu/smarthr-ui/commit/364756aac00ea229ebbaa9a95d860a5b26ef03e3))
- Fix HeaderUserNotification construction ([554b3dd](https://github.com/kufu/smarthr-ui/commit/554b3dd5769dd7bd8ed05ea52b55f6806dbc3f26))
- Fix HeaderUsreDropdown ([2f59124](https://github.com/kufu/smarthr-ui/commit/2f591243ec9e63f9a69f71cd8a674e92eea85046))
- fix line-height for StatusLabel ([58fa24e](https://github.com/kufu/smarthr-ui/commit/58fa24ebc85b9294583745e96704e522413fb00f)), closes [#551](https://github.com/kufu/smarthr-ui/issues/551)
- Fix style ([b2bc511](https://github.com/kufu/smarthr-ui/commit/b2bc5118474df4b4d40b6baed6174a1c9b81c490))
- Fixed a bug that did not animate when using firefox ([c65fa1f](https://github.com/kufu/smarthr-ui/commit/c65fa1f9ac79d12f6249724add9b9a0ecd612e90))
- HeaderCrewDropDown -> HeaderCrewDropdown ([59f2ac5](https://github.com/kufu/smarthr-ui/commit/59f2ac54a9ef1c4a15ce6d93ce064d09c79d2d9d))
- Increase type of Input type props, fix [#483](https://github.com/kufu/smarthr-ui/issues/483) ([e2db0fe](https://github.com/kufu/smarthr-ui/commit/e2db0fe475f81c8e16cfd748b4af79b8803343c9))
- manage state inside component ([855c1ed](https://github.com/kufu/smarthr-ui/commit/855c1ed89843e470c53332295cbf6280d8815a85))
- move helper file to inside libs ([36e30c6](https://github.com/kufu/smarthr-ui/commit/36e30c633856a5acc20e31cd06c0223fce47fd27))
- move icon props to Accordion component ([e6717aa](https://github.com/kufu/smarthr-ui/commit/e6717aa05b11cfa9664cfc862fe0543be67c7219))
- move onClick to trigger component ([8dae970](https://github.com/kufu/smarthr-ui/commit/8dae97011be4cfbca8c12e837ddef1222653c19a))
- not to animate at first rendering ([530542b](https://github.com/kufu/smarthr-ui/commit/530542bd23f3ed46087f6b8888b68e1ffae33d03))
- pass icon props from AccordionPanel ([392668a](https://github.com/kufu/smarthr-ui/commit/392668ad3a75b717b55be39e13d85eb635dbec4f))
- Pass input default props to checkbox ([e576001](https://github.com/kufu/smarthr-ui/commit/e5760012f59fab85e16b572336b41ce1a5d49421))
- Remove console.log ([098a44d](https://github.com/kufu/smarthr-ui/commit/098a44d7c28a5e8ff91a08ca06b293fdd8c66f89))
- Remove unnecessary file ([8e17b82](https://github.com/kufu/smarthr-ui/commit/8e17b8215ebbdc5634d6a1258830fd0f07d1424e))
- remove unnecessary onClick ([ebff6fb](https://github.com/kufu/smarthr-ui/commit/ebff6fba6e56f0b267d84338412cf2631e1f0036))
- rename Accordion to AccordionPanel ([e3925fd](https://github.com/kufu/smarthr-ui/commit/e3925fd8b50f56a7c4c1ddbf296b86854702c396))
- rename function ([f75505e](https://github.com/kufu/smarthr-ui/commit/f75505e7e2c57f1b21169e3ebabc0411a3f69658))
- set disabled style to Input ([bdf16f0](https://github.com/kufu/smarthr-ui/commit/bdf16f0c487e19591f1473c633760ec1d666484f))
- set vertical-align to error message ([701950e](https://github.com/kufu/smarthr-ui/commit/701950e3ddf2f3769a4a22e19101dbad002fbd03))
- state management ([932eb5c](https://github.com/kufu/smarthr-ui/commit/932eb5cb99caa60675f6ba42c1bb7890587678b3))
- style ([5358cf9](https://github.com/kufu/smarthr-ui/commit/5358cf9c93eae60c33314e6d43a19410eac7981b))
- style ([3f9bb39](https://github.com/kufu/smarthr-ui/commit/3f9bb39d08ebcef47f22e151def5ff99a852c685))
- Update avatar style ([93c651e](https://github.com/kufu/smarthr-ui/commit/93c651e147454241222080719465bee44fba6859))
- use forwardRef ([f2ab9a9](https://github.com/kufu/smarthr-ui/commit/f2ab9a9008d8fff07df8df1bb3000ea44f8e7a95))
- **dropdown:** change initial position for dropdown component ([6d73c0a](https://github.com/kufu/smarthr-ui/commit/6d73c0ad882aff6aef5fa6db3c85d152a41d58c8))
- use typescript generics ([1de2b8e](https://github.com/kufu/smarthr-ui/commit/1de2b8e401bc0669b88280b162d7a75665dd3eee))
- **select:** fix selectbox css ([#503](https://github.com/kufu/smarthr-ui/issues/503)) ([934687b](https://github.com/kufu/smarthr-ui/commit/934687b2414ddbbf219e1eb77823d22f6f6f362c))

* Remove deprecated props for Table component (#575) ([74a0220](https://github.com/kufu/smarthr-ui/commit/74a022089e9efe8187bd5023496a9013d003359c)), closes [#575](https://github.com/kufu/smarthr-ui/issues/575)

## [5.10.0](https://github.com/kufu/smarthr-ui/compare/v5.9.0...v5.10.0) (2019-12-20)

### Features

- Create InformationPanel component ([1b08bf7](https://github.com/kufu/smarthr-ui/commit/1b08bf7419426a81c1a97ba559cb3c76c9dc82af))

## [5.9.0](https://github.com/kufu/smarthr-ui/compare/v5.8.0...v5.9.0) (2019-12-12)

### Features

- **Dialog:** close a dialog when Escape key is pressed ([7e86234](https://github.com/kufu/smarthr-ui/commit/7e862345a9977be44f9d67d5dd6e44bd8b43ab1b))

### Bug Fixes

- Fix dropdown trigger bug ([34aee6b](https://github.com/kufu/smarthr-ui/commit/34aee6b00d458f72040c5a7b15c09d466898dbba))
- **dropdown:** change initial position for dropdown component ([6d73c0a](https://github.com/kufu/smarthr-ui/commit/6d73c0ad882aff6aef5fa6db3c85d152a41d58c8))
- add className props for Dropdown component ([#522](https://github.com/kufu/smarthr-ui/issues/522)) ([88c7066](https://github.com/kufu/smarthr-ui/commit/88c70667b4339466b95e28a4ee6b661759e1e3db))
- Add isCrew as props ([8c21b76](https://github.com/kufu/smarthr-ui/commit/8c21b76d65c2cc93d8d9282bc426176ec96687e1))
- change fa-reg-plus-square icon to fa-plus-square icon ([d87a545](https://github.com/kufu/smarthr-ui/commit/d87a545785d75149a1f0f9a6d6294f0798f95186))
- Fix Header and HeaderButton construction ([364756a](https://github.com/kufu/smarthr-ui/commit/364756aac00ea229ebbaa9a95d860a5b26ef03e3))
- Fix HeaderUserNotification construction ([554b3dd](https://github.com/kufu/smarthr-ui/commit/554b3dd5769dd7bd8ed05ea52b55f6806dbc3f26))
- Fix HeaderUsreDropdown ([2f59124](https://github.com/kufu/smarthr-ui/commit/2f591243ec9e63f9a69f71cd8a674e92eea85046))
- Fix style ([b2bc511](https://github.com/kufu/smarthr-ui/commit/b2bc5118474df4b4d40b6baed6174a1c9b81c490))
- HeaderCrewDropDown -> HeaderCrewDropdown ([59f2ac5](https://github.com/kufu/smarthr-ui/commit/59f2ac54a9ef1c4a15ce6d93ce064d09c79d2d9d))
- Remove unnecessary file ([8e17b82](https://github.com/kufu/smarthr-ui/commit/8e17b8215ebbdc5634d6a1258830fd0f07d1424e))
- Update avatar style ([93c651e](https://github.com/kufu/smarthr-ui/commit/93c651e147454241222080719465bee44fba6859))

### [5.8.1](https://github.com/kufu/smarthr-ui/compare/v5.8.0...v5.8.1) (2019-12-10)

### Bug Fixes

- **dropdown:** change initial position for dropdown component ([6d73c0a](https://github.com/kufu/smarthr-ui/commit/6d73c0ad882aff6aef5fa6db3c85d152a41d58c8))
- add className props for Dropdown component ([#522](https://github.com/kufu/smarthr-ui/issues/522)) ([88c7066](https://github.com/kufu/smarthr-ui/commit/88c70667b4339466b95e28a4ee6b661759e1e3db))

## [5.8.0](https://github.com/kufu/smarthr-ui/compare/v5.7.1...v5.8.0) (2019-12-06)

### Features

- **icon:** Add fa-chevron-_, fa-copy, and fa-trash-_ ([dcfac49](https://github.com/kufu/smarthr-ui/commit/dcfac49c867b92ac53021c0d6db11db51c425713))
- Added Header component ([236f58f](https://github.com/kufu/smarthr-ui/commit/236f58fb1e5b64ada6d3ad12210a581ab4b76453))
- Update behavior of defaultExpanded ([8190c7c](https://github.com/kufu/smarthr-ui/commit/8190c7ccef1366959c331e93f9805e548fb95a70))

### Bug Fixes

- Remove console.log ([098a44d](https://github.com/kufu/smarthr-ui/commit/098a44d7c28a5e8ff91a08ca06b293fdd8c66f89))
- **select:** fix selectbox css ([#503](https://github.com/kufu/smarthr-ui/issues/503)) ([934687b](https://github.com/kufu/smarthr-ui/commit/934687b2414ddbbf219e1eb77823d22f6f6f362c))

### [5.7.1](https://github.com/kufu/smarthr-ui/compare/v5.7.0...v5.7.1) (2019-12-04)

### Bug Fixes

- Add colSpan, rowSpan props to Cell ([9f95526](https://github.com/kufu/smarthr-ui/commit/9f9552622b8f79251b8ddc71f12945a50ec9c72c))
- Change the animation ([2fbaf84](https://github.com/kufu/smarthr-ui/commit/2fbaf84f3e69d427977ddcb5bfa564f247abcecb))
- Increase type of Input type props, fix [#483](https://github.com/kufu/smarthr-ui/issues/483) ([e2db0fe](https://github.com/kufu/smarthr-ui/commit/e2db0fe475f81c8e16cfd748b4af79b8803343c9))

## [5.7.0](https://github.com/kufu/smarthr-ui/compare/v5.6.0...v5.7.0) (2019-11-26)

### Features

- **icon:** Add fa-times-circle ([961a5c9](https://github.com/kufu/smarthr-ui/commit/961a5c99e4e183c2b9ca8a761fccdc4e111e4daa))
- Add onClickOverlay props to to ActionDialog and MessageDialog ([c002fd1](https://github.com/kufu/smarthr-ui/commit/c002fd1049f76106dc137ee08fdc137f6a29c20b))

### Bug Fixes

- Add line-height to DefinitionListItem ([e328728](https://github.com/kufu/smarthr-ui/commit/e3287281754de860ae31aeb51827c1e5f043604c))
- Adjust style ([88b9767](https://github.com/kufu/smarthr-ui/commit/88b9767786e1905156dfe7c0584a8d52b89dd98b))
- Fix build error ([1679909](https://github.com/kufu/smarthr-ui/commit/1679909d61121dc200a857d9f9587a141d3aa434))

## [5.6.0](https://github.com/kufu/smarthr-ui/compare/v5.5.0...v5.6.0) (2019-11-20)

### Features

- **icon:** Add arrow right icon ([0d76099](https://github.com/kufu/smarthr-ui/commit/0d76099))

## [5.5.0](https://github.com/kufu/smarthr-ui/compare/v5.2.1...v5.5.0) (2019-11-15)

### Bug Fixes

- AccordionPanel -> AccordionPanelItem ([c221c65](https://github.com/kufu/smarthr-ui/commit/c221c65))
- add className props ([75d3f20](https://github.com/kufu/smarthr-ui/commit/75d3f20))
- callback onClick ([c792871](https://github.com/kufu/smarthr-ui/commit/c792871))
- change area-expanded value ([02a0ae8](https://github.com/kufu/smarthr-ui/commit/02a0ae8))
- change context types ([74edb9a](https://github.com/kufu/smarthr-ui/commit/74edb9a))
- change icon ([f704049](https://github.com/kufu/smarthr-ui/commit/f704049))
- change padding ([bcda0c6](https://github.com/kufu/smarthr-ui/commit/bcda0c6))
- change rotate direction ([84963e5](https://github.com/kufu/smarthr-ui/commit/84963e5))
- change to correct name ([1d0dd75](https://github.com/kufu/smarthr-ui/commit/1d0dd75))
- children format ([a44720b](https://github.com/kufu/smarthr-ui/commit/a44720b))
- context initial data ([2a6e39b](https://github.com/kufu/smarthr-ui/commit/2a6e39b))
- export components ([d9609db](https://github.com/kufu/smarthr-ui/commit/d9609db))
- export import ([369b780](https://github.com/kufu/smarthr-ui/commit/369b780))
- fix for reviews ([20fdf3f](https://github.com/kufu/smarthr-ui/commit/20fdf3f))
- Fixed a bug that did not animate when using firefox ([c65fa1f](https://github.com/kufu/smarthr-ui/commit/c65fa1f))
- manage state inside component ([855c1ed](https://github.com/kufu/smarthr-ui/commit/855c1ed))
- move helper file to inside libs ([36e30c6](https://github.com/kufu/smarthr-ui/commit/36e30c6))
- move icon props to Accordion component ([e6717aa](https://github.com/kufu/smarthr-ui/commit/e6717aa))
- move onClick to trigger component ([8dae970](https://github.com/kufu/smarthr-ui/commit/8dae970))
- not to animate at first rendering ([530542b](https://github.com/kufu/smarthr-ui/commit/530542b))
- pass icon props from AccordionPanel ([392668a](https://github.com/kufu/smarthr-ui/commit/392668a))
- remove unnecessary onClick ([ebff6fb](https://github.com/kufu/smarthr-ui/commit/ebff6fb))
- rename Accordion to AccordionPanel ([e3925fd](https://github.com/kufu/smarthr-ui/commit/e3925fd))
- rename function ([f75505e](https://github.com/kufu/smarthr-ui/commit/f75505e))
- state management ([932eb5c](https://github.com/kufu/smarthr-ui/commit/932eb5c))
- style ([3f9bb39](https://github.com/kufu/smarthr-ui/commit/3f9bb39))
- style ([5358cf9](https://github.com/kufu/smarthr-ui/commit/5358cf9))
- use typescript generics ([1de2b8e](https://github.com/kufu/smarthr-ui/commit/1de2b8e))

### Features

- add aria attributes ([d5b6cfd](https://github.com/kufu/smarthr-ui/commit/d5b6cfd))
- add className props ([e8aacf4](https://github.com/kufu/smarthr-ui/commit/e8aacf4))
- add defaultExpanded props ([b53f599](https://github.com/kufu/smarthr-ui/commit/b53f599))
- add DescriptionList ([88bab82](https://github.com/kufu/smarthr-ui/commit/88bab82))
- add font themes ([56a3fc6](https://github.com/kufu/smarthr-ui/commit/56a3fc6))
- add some examples ([b152b6f](https://github.com/kufu/smarthr-ui/commit/b152b6f))
- add style ([7540a13](https://github.com/kufu/smarthr-ui/commit/7540a13))
- add style ([2c99af2](https://github.com/kufu/smarthr-ui/commit/2c99af2))
- **icon:** Add a FaClock icon ([73e8156](https://github.com/kufu/smarthr-ui/commit/73e8156))
- change props ([8e51061](https://github.com/kufu/smarthr-ui/commit/8e51061))
- divide icon props to iconPosition and DisplayIcon ([1f37eff](https://github.com/kufu/smarthr-ui/commit/1f37eff))
- manage state useing Map object ([e512a42](https://github.com/kufu/smarthr-ui/commit/e512a42))

## [5.4.0](https://github.com/kufu/smarthr-ui/compare/v5.3.0...v5.4.0) (2019-11-13)

### Features

- **icon:** Add a FaClock icon ([73e8156](https://github.com/kufu/smarthr-ui/commit/73e8156))

## [5.3.0](https://github.com/kufu/smarthr-ui/compare/v5.2.1...v5.3.0) (2019-11-12)

### Bug Fixes

- AccordionPanel -> AccordionPanelItem ([c221c65](https://github.com/kufu/smarthr-ui/commit/c221c65))
- add className props ([75d3f20](https://github.com/kufu/smarthr-ui/commit/75d3f20))
- callback onClick ([c792871](https://github.com/kufu/smarthr-ui/commit/c792871))
- change area-expanded value ([02a0ae8](https://github.com/kufu/smarthr-ui/commit/02a0ae8))
- change context types ([74edb9a](https://github.com/kufu/smarthr-ui/commit/74edb9a))
- change icon ([f704049](https://github.com/kufu/smarthr-ui/commit/f704049))
- change padding ([bcda0c6](https://github.com/kufu/smarthr-ui/commit/bcda0c6))
- change rotate direction ([84963e5](https://github.com/kufu/smarthr-ui/commit/84963e5))
- change to correct name ([1d0dd75](https://github.com/kufu/smarthr-ui/commit/1d0dd75))
- children format ([a44720b](https://github.com/kufu/smarthr-ui/commit/a44720b))
- context initial data ([2a6e39b](https://github.com/kufu/smarthr-ui/commit/2a6e39b))
- export components ([d9609db](https://github.com/kufu/smarthr-ui/commit/d9609db))
- export import ([369b780](https://github.com/kufu/smarthr-ui/commit/369b780))
- Fixed a bug that did not animate when using firefox ([c65fa1f](https://github.com/kufu/smarthr-ui/commit/c65fa1f))
- manage state inside component ([855c1ed](https://github.com/kufu/smarthr-ui/commit/855c1ed))
- move helper file to inside libs ([36e30c6](https://github.com/kufu/smarthr-ui/commit/36e30c6))
- move icon props to Accordion component ([e6717aa](https://github.com/kufu/smarthr-ui/commit/e6717aa))
- move onClick to trigger component ([8dae970](https://github.com/kufu/smarthr-ui/commit/8dae970))
- not to animate at first rendering ([530542b](https://github.com/kufu/smarthr-ui/commit/530542b))
- pass icon props from AccordionPanel ([392668a](https://github.com/kufu/smarthr-ui/commit/392668a))
- remove unnecessary onClick ([ebff6fb](https://github.com/kufu/smarthr-ui/commit/ebff6fb))
- rename Accordion to AccordionPanel ([e3925fd](https://github.com/kufu/smarthr-ui/commit/e3925fd))
- rename function ([f75505e](https://github.com/kufu/smarthr-ui/commit/f75505e))
- state management ([932eb5c](https://github.com/kufu/smarthr-ui/commit/932eb5c))
- style ([3f9bb39](https://github.com/kufu/smarthr-ui/commit/3f9bb39))
- style ([5358cf9](https://github.com/kufu/smarthr-ui/commit/5358cf9))
- use typescript generics ([1de2b8e](https://github.com/kufu/smarthr-ui/commit/1de2b8e))

### Features

- add aria attributes ([d5b6cfd](https://github.com/kufu/smarthr-ui/commit/d5b6cfd))
- add className props ([e8aacf4](https://github.com/kufu/smarthr-ui/commit/e8aacf4))
- add defaultExpanded props ([b53f599](https://github.com/kufu/smarthr-ui/commit/b53f599))
- add some examples ([b152b6f](https://github.com/kufu/smarthr-ui/commit/b152b6f))
- add style ([2c99af2](https://github.com/kufu/smarthr-ui/commit/2c99af2))
- add style ([7540a13](https://github.com/kufu/smarthr-ui/commit/7540a13))
- change props ([8e51061](https://github.com/kufu/smarthr-ui/commit/8e51061))
- divide icon props to iconPosition and DisplayIcon ([1f37eff](https://github.com/kufu/smarthr-ui/commit/1f37eff))
- manage state useing Map object ([e512a42](https://github.com/kufu/smarthr-ui/commit/e512a42))

### [5.2.1](https://github.com/kufu/smarthr-ui/compare/v5.2.0...v5.2.1) (2019-11-07)

### Bug Fixes

- Add ref props ([47fe111](https://github.com/kufu/smarthr-ui/commit/47fe111))
- use forwardRef ([f2ab9a9](https://github.com/kufu/smarthr-ui/commit/f2ab9a9))

## [5.2.0](https://github.com/kufu/smarthr-ui/compare/v5.0.0...v5.2.0) (2019-11-06)

### Bug Fixes

- add resolutions field ([6e0dc4b](https://github.com/kufu/smarthr-ui/commit/6e0dc4b))
- Change Field props ([6ebf620](https://github.com/kufu/smarthr-ui/commit/6ebf620))
- Change RadioButton props ([fe8f014](https://github.com/kufu/smarthr-ui/commit/fe8f014))
- Change Select props ([1c667ea](https://github.com/kufu/smarthr-ui/commit/1c667ea))
- Except autoFocus from input ([b3b7065](https://github.com/kufu/smarthr-ui/commit/b3b7065))
- export text button ([55b2922](https://github.com/kufu/smarthr-ui/commit/55b2922))
- Pass input default props to checkbox ([e576001](https://github.com/kufu/smarthr-ui/commit/e576001))

### Features

- add TextButton component ([9001063](https://github.com/kufu/smarthr-ui/commit/9001063))
- export undo icon ([797adaa](https://github.com/kufu/smarthr-ui/commit/797adaa))
- export undo icon ([2cbd5c5](https://github.com/kufu/smarthr-ui/commit/2cbd5c5))

## [5.1.0](https://github.com/kufu/smarthr-ui/compare/v5.0.0...v5.1.0) (2019-11-05)

### Features

- add TextButton component ([9001063](https://github.com/kufu/smarthr-ui/commit/9001063))
- export undo icon ([797adaa](https://github.com/kufu/smarthr-ui/commit/797adaa))
- export undo icon ([2cbd5c5](https://github.com/kufu/smarthr-ui/commit/2cbd5c5))

## [5.0.0](https://github.com/kufu/smarthr-ui/compare/v4.0.1...v5.0.0) (2019-11-01)

### ⚠ BREAKING CHANGES

- Update components
- Fix typo in icon name
- pascal case doesn't support.

- chore: update snapshots
- original icon gets the same props as react-icons

- chore: update snapshot

- chore: export Icon component

- fix: remove 'Base', 'Icon' from IGNORE_DIRS
- remove size of tasting and trenta

### Bug Fixes

- add background-color to Flash component ([56b8079](https://github.com/kufu/smarthr-ui/commit/56b8079))
- Add ThemeProvider to DropdownContent ([8a2a8a2](https://github.com/kufu/smarthr-ui/commit/8a2a8a2))
- **selectbox:** Add aria-label ([8a7a0ab](https://github.com/kufu/smarthr-ui/commit/8a7a0ab))
- apply in DropDown storybook ([8b0b84d](https://github.com/kufu/smarthr-ui/commit/8b0b84d))
- Apply Input in Field Component ([7916091](https://github.com/kufu/smarthr-ui/commit/7916091))
- Change Button interface to conform to the DOM interface ([82003a2](https://github.com/kufu/smarthr-ui/commit/82003a2))
- Change Button interface to conform to the DOM interface ([f6b0a9e](https://github.com/kufu/smarthr-ui/commit/f6b0a9e))
- Change Checkbox interface to conform to the DOM interface ([aa38817](https://github.com/kufu/smarthr-ui/commit/aa38817))
- change for reviews ([e8bf397](https://github.com/kufu/smarthr-ui/commit/e8bf397))
- Change Input interface to conform to the DOM interface ([f01952f](https://github.com/kufu/smarthr-ui/commit/f01952f))
- Change label props to children ([e29f663](https://github.com/kufu/smarthr-ui/commit/e29f663))
- Change prop type for TabItem ([629e552](https://github.com/kufu/smarthr-ui/commit/629e552))
- **selectbox:** Change to use fa-sort ([ca95f47](https://github.com/kufu/smarthr-ui/commit/ca95f47))
- Change Select interface to conform to the DOM interface ([0ff3f35](https://github.com/kufu/smarthr-ui/commit/0ff3f35))
- Change Select interface to conform to the DOM interface ([6567c2d](https://github.com/kufu/smarthr-ui/commit/6567c2d))
- Change Select interface to conform to the DOM interface ([7d05e95](https://github.com/kufu/smarthr-ui/commit/7d05e95))
- Change tag to which className is applied ([4b4f0fd](https://github.com/kufu/smarthr-ui/commit/4b4f0fd))
- Checkbox test ([03adb5d](https://github.com/kufu/smarthr-ui/commit/03adb5d))
- Fix dropdown content position ([e7465c3](https://github.com/kufu/smarthr-ui/commit/e7465c3))
- Fix dropdown content size bug ([5d96292](https://github.com/kufu/smarthr-ui/commit/5d96292))
- Fix font-size ([cd3ed2e](https://github.com/kufu/smarthr-ui/commit/cd3ed2e))
- fix for jslint ([095f709](https://github.com/kufu/smarthr-ui/commit/095f709))
- Fix rendering bug ([0ec70e2](https://github.com/kufu/smarthr-ui/commit/0ec70e2))
- Fix typo ([ff4295c](https://github.com/kufu/smarthr-ui/commit/ff4295c))
- Fix yarn.lock ([ccd75a0](https://github.com/kufu/smarthr-ui/commit/ccd75a0))
- Fix yarn.lock ([936f25b](https://github.com/kufu/smarthr-ui/commit/936f25b))
- Make storybook compatible with React hooks ([1b96936](https://github.com/kufu/smarthr-ui/commit/1b96936))
- memoize DropdownContentRoot ([f470ea9](https://github.com/kufu/smarthr-ui/commit/f470ea9))
- Modify left position logic ([b3af02d](https://github.com/kufu/smarthr-ui/commit/b3af02d))
- Recover lost files ([e6d9c60](https://github.com/kufu/smarthr-ui/commit/e6d9c60))
- Remove export ([03f632f](https://github.com/kufu/smarthr-ui/commit/03f632f))
- Remove the part that was described in double ([66ef42a](https://github.com/kufu/smarthr-ui/commit/66ef42a))
- Remove unnecessary files ([0f70685](https://github.com/kufu/smarthr-ui/commit/0f70685))
- show checkbox focus indicator ([b9f0e85](https://github.com/kufu/smarthr-ui/commit/b9f0e85))
- show Radio focus indicator ([09657a0](https://github.com/kufu/smarthr-ui/commit/09657a0))
- style ([71e37d2](https://github.com/kufu/smarthr-ui/commit/71e37d2))
- support uncontrollable Dropdown ([f55c9bb](https://github.com/kufu/smarthr-ui/commit/f55c9bb))
- Update all storybook's packages ([a0e2eea](https://github.com/kufu/smarthr-ui/commit/a0e2eea))
- Update dropdown position logic ([df50ca9](https://github.com/kufu/smarthr-ui/commit/df50ca9))
- Update ts setting ([843bec0](https://github.com/kufu/smarthr-ui/commit/843bec0))
- Use fa-check instead of check ([bc5ee1c](https://github.com/kufu/smarthr-ui/commit/bc5ee1c))
- Use fa-check-circle instead of check-circle ([d5e560e](https://github.com/kufu/smarthr-ui/commit/d5e560e))
- **select:** Change from text to default ([ae5cae6](https://github.com/kufu/smarthr-ui/commit/ae5cae6))
- **selectbox:** Adjustment when disabled or hover and fix css ([83738ae](https://github.com/kufu/smarthr-ui/commit/83738ae))
- **selectbox:** Remove blackOption and placeholder ([6d7bc5d](https://github.com/kufu/smarthr-ui/commit/6d7bc5d))
- **selectbox:** Remove unnecessary Vendor Prefix ([f26c0ed](https://github.com/kufu/smarthr-ui/commit/f26c0ed))
- Use fa-exclamation-triangle instead of exclamation-triangle ([dd9be98](https://github.com/kufu/smarthr-ui/commit/dd9be98))
- Use fa-times instead of cross ([fafb006](https://github.com/kufu/smarthr-ui/commit/fafb006))
- Use ReactDOM.createElement instead of ReactDOM.render ([957a0b6](https://github.com/kufu/smarthr-ui/commit/957a0b6))

### Features

- add an entry point for ES Modules ([5e9349a](https://github.com/kufu/smarthr-ui/commit/5e9349a))
- Add angle icon ([ea992e4](https://github.com/kufu/smarthr-ui/commit/ea992e4))
- add AppNavi component ([8b4a053](https://github.com/kufu/smarthr-ui/commit/8b4a053))
- add BaseButton component ([7dce43f](https://github.com/kufu/smarthr-ui/commit/7dce43f))
- add BlankImage component ([6f19e51](https://github.com/kufu/smarthr-ui/commit/6f19e51))
- Add className props to CheckboxLabel ([2c7cc94](https://github.com/kufu/smarthr-ui/commit/2c7cc94))
- Add className props to components ([37da6b4](https://github.com/kufu/smarthr-ui/commit/37da6b4))
- add clone icon ([4850691](https://github.com/kufu/smarthr-ui/commit/4850691))
- Add controllable ActionDialog component ([d9a6ddc](https://github.com/kufu/smarthr-ui/commit/d9a6ddc))
- Add controllable Dialog component ([674cfd7](https://github.com/kufu/smarthr-ui/commit/674cfd7))
- Add DangerButton component ([1ced44f](https://github.com/kufu/smarthr-ui/commit/1ced44f))
- Add Dialog basic component ([66ed088](https://github.com/kufu/smarthr-ui/commit/66ed088))
- Add FaCaretUp icon ([e7748e3](https://github.com/kufu/smarthr-ui/commit/e7748e3))
- Add FaExclamationCircle icon ([4720536](https://github.com/kufu/smarthr-ui/commit/4720536))
- Add minus icon ([8dba673](https://github.com/kufu/smarthr-ui/commit/8dba673))
- Add mixed props to Checkbox ([08741a1](https://github.com/kufu/smarthr-ui/commit/08741a1))
- Add NewDropdown component temporary ([c59239e](https://github.com/kufu/smarthr-ui/commit/c59239e))
- Add onClickBackground props to Modal ([e539afe](https://github.com/kufu/smarthr-ui/commit/e539afe))
- add Outline color to PletteProperty ([730e4be](https://github.com/kufu/smarthr-ui/commit/730e4be))
- Add PrimaryButton component ([#297](https://github.com/kufu/smarthr-ui/issues/297)) ([6cd2390](https://github.com/kufu/smarthr-ui/commit/6cd2390))
- add reply icon and paper-plain icon ([a62b623](https://github.com/kufu/smarthr-ui/commit/a62b623))
- add SecondaryButton component ([6909756](https://github.com/kufu/smarthr-ui/commit/6909756))
- add SkeletonButton component ([50500c8](https://github.com/kufu/smarthr-ui/commit/50500c8))
- Add TabBar ([#301](https://github.com/kufu/smarthr-ui/issues/301)) ([4afe1ff](https://github.com/kufu/smarthr-ui/commit/4afe1ff))
- Added Table component ([#269](https://github.com/kufu/smarthr-ui/issues/269)) ([1ec3115](https://github.com/kufu/smarthr-ui/commit/1ec3115))
- Adjust the display position of content ([1183721](https://github.com/kufu/smarthr-ui/commit/1183721))
- **icon:** Add external link icon ([28f240e](https://github.com/kufu/smarthr-ui/commit/28f240e))
- Change Field component props ([49ef9d7](https://github.com/kufu/smarthr-ui/commit/49ef9d7))
- **icon:** Add a FaCloudDownloadAlt icon ([5c4e8bd](https://github.com/kufu/smarthr-ui/commit/5c4e8bd))
- update UI for Pagination component and add `withoutNumbers props` ([93c067d](https://github.com/kufu/smarthr-ui/commit/93c067d))
- **icon:** Add a FaEye icon ([13eb8bf](https://github.com/kufu/smarthr-ui/commit/13eb8bf))
- **select:** Create select component ([f91e471](https://github.com/kufu/smarthr-ui/commit/f91e471))
- Create ActionDialogContent ([c7b6f05](https://github.com/kufu/smarthr-ui/commit/c7b6f05))
- Create controllable MessageDialog component ([ee63d93](https://github.com/kufu/smarthr-ui/commit/ee63d93))
- Create MessageDialog ([82b6e20](https://github.com/kufu/smarthr-ui/commit/82b6e20))
- export default frame ([4e1340d](https://github.com/kufu/smarthr-ui/commit/4e1340d))
- export default hover interaction ([c95707a](https://github.com/kufu/smarthr-ui/commit/c95707a))
- export default size ([1556da1](https://github.com/kufu/smarthr-ui/commit/1556da1))
- export defaultPalette ([34c2f72](https://github.com/kufu/smarthr-ui/commit/34c2f72))
- Update ActionDialogContent props ([cbb77c6](https://github.com/kufu/smarthr-ui/commit/cbb77c6))
- update AppNavi component so it can take a child component ([eabe203](https://github.com/kufu/smarthr-ui/commit/eabe203))

* change some font size ([5596d9f](https://github.com/kufu/smarthr-ui/commit/5596d9f))
* Merge pull request #319 from kufu/features/ttmz ([e5ce046](https://github.com/kufu/smarthr-ui/commit/e5ce046)), closes [#319](https://github.com/kufu/smarthr-ui/issues/319)
* Merge pull request #421 from kufu/fix-typo ([67c0923](https://github.com/kufu/smarthr-ui/commit/67c0923)), closes [#421](https://github.com/kufu/smarthr-ui/issues/421)
* BREAKING CHANGE: Changed color name of theme (#245) ([19a532d](https://github.com/kufu/smarthr-ui/commit/19a532d)), closes [#245](https://github.com/kufu/smarthr-ui/issues/245)
* BREAKING CHANGE: Enabled to use react-icons ([a60ab19](https://github.com/kufu/smarthr-ui/commit/a60ab19))

### [4.0.1](https://github.com/kufu/smarthr-ui/compare/v4.0.0...v4.0.1) (2019-08-06)

### Bug Fixes

- Fix export test ([5e67069](https://github.com/kufu/smarthr-ui/commit/5e67069))

## [4.0.0](https://github.com/kufu/smarthr-ui/compare/v3.9.2...v4.0.0) (2019-08-05)

### Tests

- add a test for missing exports in src/index.ts ([55618db](https://github.com/kufu/smarthr-ui/commit/55618db))

* BREAKING CHANGE: Update palette of theme (#220) ([de50fd8](https://github.com/kufu/smarthr-ui/commit/de50fd8)), closes [#220](https://github.com/kufu/smarthr-ui/issues/220)

### BREAKING CHANGES

- new theme does not support outdated variables

- chore: replace \${palette.White} to #fff

- chore: replace Mono_P10 to Border

- chore: replace Mono_P20 to Border

- chore: replace SmarthrGreen to Main

- chore: theme.palette.White to #fff

- chore: replace Mono_P40 to TextGrey

- chore: replace palette.Red to palette.Danger

- chore: replace Mono_P60 to TextGrey

- chore: replace Orange_M30 to Warning

- chore: replace Yellow to Warning

- chore: replace Red to Danger

- chore: replace Blue to Main

- chore: replace White to #fff

- chore: replace Black to TextBlack

- chore: replace Mono_P30 to TextGrey

- chore: change color

- chore: yarn add polished

- feat: add hoverColor method

- chore: modify hover color for PagenationItem

- chore: modify hover color for Button

- chore: modify focus color for Input

- style: change color code to lower case

- style: update snapshots

### [3.9.2](https://github.com/kufu/smarthr-ui/compare/v3.9.1...v3.9.2) (2019-07-31)

### Bug Fixes

- Skip res-suit when aws credential is not exist ([fc4282d](https://github.com/kufu/smarthr-ui/commit/fc4282d))

### [3.9.1](https://github.com/kufu/smarthr-ui/compare/v3.9.0...v3.9.1) (2019-07-22)

### [3.8.6](https://github.com/kufu/smarthr-ui/compare/v3.8.5...v3.8.6) (2019-07-03)
