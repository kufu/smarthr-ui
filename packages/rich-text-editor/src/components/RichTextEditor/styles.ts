/**
 * RichTextEditor と RichTextViewer で共通のコンテンツスタイル定義
 *
 * Tailwind JIT はソースコード上のリテラル文字列をスキャンして CSS を生成するため、
 * クラス名を動的に組み立ててはならない。両方のバリエーションを静的に保持する。
 */

/** [&_…] で書かないのは、エディタのリストの字下げ（.c .ProseMirror ul）に負けるため */
const blockBackgroundClasses = [
  '[&&_[data-block-background]]:shr-rte-px-1 [&&_[data-block-background]]:shr-rte-py-[0.5em]',
  // リストの左の余白を他の帯と同じ px-1 のままにしないのは、記号が li の箱の外に描かれ、帯の左端からはみ出すため
  '[&&_:is(ul,ol)[data-block-background]]:shr-rte-pl-[calc(theme(spacing[1])+theme(spacing[1.5]))]',
  '[&&_[data-block-background]:has(+[data-block-background])]:shr-rte-mb-0',
] as const

/** RichTextEditor 用: ProseMirror 内の要素向けスタイル */
export const editorContentClasses = [
  ...blockBackgroundClasses,
  '[&&_[data-block-background]+[data-block-background]]:shr-rte-mt-0',
  // lists
  '[&_.ProseMirror_ul]:shr-rte-my-0.5 [&_.ProseMirror_ul]:shr-rte-list-disc [&_.ProseMirror_ul]:shr-rte-pl-1.5',
  '[&_.ProseMirror_ol]:shr-rte-my-0.5 [&_.ProseMirror_ol]:shr-rte-list-decimal [&_.ProseMirror_ol]:shr-rte-pl-1.5',
  '[&_.ProseMirror_li_p]:shr-rte-my-0',
  // blockquote
  '[&_.ProseMirror_blockquote]:shr-rte-my-0.5 [&_.ProseMirror_blockquote]:shr-rte-ml-0 [&_.ProseMirror_blockquote]:shr-rte-mr-0 [&_.ProseMirror_blockquote]:shr-rte-border-0 [&_.ProseMirror_blockquote]:shr-rte-border-l-[3px] [&_.ProseMirror_blockquote]:shr-rte-border-solid [&_.ProseMirror_blockquote]:shr-rte-border-l-grey [&_.ProseMirror_blockquote]:shr-rte-pl-0.5',
  // headings (デザイントークン準拠: XXL→XL→L→M)
  '[&_.ProseMirror_h1]:shr-rte-my-0.5 [&_.ProseMirror_h1]:shr-rte-text-2xl [&_.ProseMirror_h1]:shr-rte-font-normal [&_.ProseMirror_h1]:shr-rte-leading-tight',
  '[&_.ProseMirror_h2]:shr-rte-my-0.5 [&_.ProseMirror_h2]:shr-rte-text-xl [&_.ProseMirror_h2]:shr-rte-font-normal [&_.ProseMirror_h2]:shr-rte-leading-tight',
  '[&_.ProseMirror_h3]:shr-rte-my-0.5 [&_.ProseMirror_h3]:shr-rte-text-lg [&_.ProseMirror_h3]:shr-rte-font-normal [&_.ProseMirror_h3]:shr-rte-leading-tight',
  '[&_.ProseMirror_h4]:shr-rte-my-0.5 [&_.ProseMirror_h4]:shr-rte-text-base [&_.ProseMirror_h4]:shr-rte-font-bold [&_.ProseMirror_h4]:shr-rte-leading-tight [&_.ProseMirror_h4]:shr-rte-text-black',
  // code
  '[&_.ProseMirror_:not(pre)>code]:shr-rte-rounded-m [&_.ProseMirror_:not(pre)>code]:shr-rte-bg-white-darken [&_.ProseMirror_:not(pre)>code]:shr-rte-px-0.25 [&_.ProseMirror_:not(pre)>code]:shr-rte-py-[0.125rem] [&_.ProseMirror_:not(pre)>code]:shr-rte-text-sm',
  '[&_.ProseMirror_pre]:shr-rte-my-0.5 [&_.ProseMirror_pre]:shr-rte-overflow-x-auto [&_.ProseMirror_pre]:shr-rte-rounded-m [&_.ProseMirror_pre]:shr-rte-bg-white-darken [&_.ProseMirror_pre]:shr-rte-p-0.75 [&_.ProseMirror_pre]:shr-rte-text-sm',
  // horizontal rule
  '[&_.ProseMirror_hr]:shr-rte-my-1 [&_.ProseMirror_hr]:shr-rte-border-t-shorthand',
  // link
  // 表の見出しセルは背景が濃いため、smarthr-ui の TextLink と同じく、濃いリンク色にする（コントラスト比を保つため）
  '[&_.ProseMirror_a]:shr-rte-text-link [&_.ProseMirror_a]:shr-rte-underline [&_.ProseMirror_th_a]:shr-rte-text-link-darken',
  // image
  // inline のままだと下にディセンダ分の隙間ができ、リサイズハンドル（wrapper の下端基準）が
  // 画像の下端よりずれる。RichTextViewer 側も block で揃えている
  '[&_.ProseMirror_img]:shr-rte-my-0.5 [&_.ProseMirror_img]:shr-rte-block [&_.ProseMirror_img]:shr-rte-max-w-full',
  '[&_.ProseMirror_img.ProseMirror-selectednode]:shr-rte-outline [&_.ProseMirror_img.ProseMirror-selectednode]:shr-rte-outline-2 [&_.ProseMirror_img.ProseMirror-selectednode]:shr-rte-outline-offset-2',
  // 読み込みに失敗した画像（CustomImage の onerror が data-image-error を付ける）。
  // 幅・高さが未指定だと箱が潰れてクリックできなくなるため、最小サイズと枠線で場所を示す
  '[&_.ProseMirror_img[data-image-error]]:shr-rte-min-h-[3em] [&_.ProseMirror_img[data-image-error]]:shr-rte-min-w-[3em] [&_.ProseMirror_img[data-image-error]]:shr-rte-border [&_.ProseMirror_img[data-image-error]]:shr-rte-border-dashed [&_.ProseMirror_img[data-image-error]]:shr-rte-border-grey [&_.ProseMirror_img[data-image-error]]:shr-rte-bg-white-darken [&_.ProseMirror_img[data-image-error]]:shr-rte-p-0.25 [&_.ProseMirror_img[data-image-error]]:shr-rte-text-sm [&_.ProseMirror_img[data-image-error]]:shr-rte-text-grey',
  // image resize container
  '[&_.ProseMirror_[data-resize-container]]:shr-rte-w-fit [&_.ProseMirror_[data-resize-container]]:shr-rte-max-w-full [&_.ProseMirror_[data-resize-container]]:shr-rte-my-0.5',
  '[&_.ProseMirror_[data-resize-container]_img]:shr-rte-my-0',
  '[&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_img]:shr-rte-outline [&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_img]:shr-rte-outline-2 [&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_img]:shr-rte-outline-offset-2',
  // image resize handles
  '[&_.ProseMirror_[data-resize-handle]]:shr-rte-size-[10px] [&_.ProseMirror_[data-resize-handle]]:shr-rte-rounded-full [&_.ProseMirror_[data-resize-handle]]:shr-rte-bg-main [&_.ProseMirror_[data-resize-handle]]:shr-rte-border [&_.ProseMirror_[data-resize-handle]]:shr-rte-border-solid [&_.ProseMirror_[data-resize-handle]]:shr-rte-border-white [&_.ProseMirror_[data-resize-handle]]:shr-rte-shadow-layer-1 [&_.ProseMirror_[data-resize-handle]]:shr-rte-opacity-0 [&_.ProseMirror_[data-resize-handle]]:shr-rte-transition-opacity [&_.ProseMirror_[data-resize-handle]]:shr-rte-z-1 [&_.ProseMirror_[data-resize-handle]]:shr-rte-m-[-5px]',
  '[&_.ProseMirror_[data-resize-wrapper]:hover_[data-resize-handle]]:shr-rte-opacity-100',
  '[&_.ProseMirror_[data-resize-container][data-resize-state=true]_[data-resize-handle]]:shr-rte-opacity-100',
  '[&_.ProseMirror[contenteditable=false]_[data-resize-handle]]:shr-rte-hidden',
  // image upload placeholder
  // Decoration の widget は React の外で作る DOM なので Loader を使えず、同等（size="S"）の見た目を CSS で描く
  '[&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-my-0.5 [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-inline-block [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-size-2 [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-rounded-full [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-border-2 [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-border-solid [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-border-main [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-border-t-transparent [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-align-middle [&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-animate-[spin_0.8s_linear_infinite] motion-reduce:[&_.ProseMirror_.smarthr-ui-RichTextEditor-imageUploadPlaceholder]:shr-rte-animate-none',
  // youtube
  // inline のままだと下にディセンダ分の隙間ができ、選択枠線が下だけ離れる。
  // 上下の余白は外側の div が持つので、iframe には付けない。
  // 既定の border が残ると、幅いっぱいの iframe が枠から 4px はみ出す
  '[&_.ProseMirror_iframe]:shr-rte-block [&_.ProseMirror_iframe]:shr-rte-max-w-full [&_.ProseMirror_iframe]:shr-rte-rounded-m [&_.ProseMirror_iframe]:shr-rte-border-0',
  // inline-block だと動画が続いたときに横に並び、縦に積む RichTextViewer と食い違う
  '[&_.ProseMirror_div[data-youtube-video]]:shr-rte-my-0.5 [&_.ProseMirror_div[data-youtube-video]]:shr-rte-block [&_.ProseMirror_div[data-youtube-video]]:shr-rte-w-fit [&_.ProseMirror_div[data-youtube-video]]:shr-rte-max-w-full [&_.ProseMirror_div[data-youtube-video]]:shr-rte-rounded-m',
  '[&_.ProseMirror_[data-resize-container]_div[data-youtube-video]]:shr-rte-my-0',
  // 枠は flex で、子の min-width が auto のままだと幅を px で決めた動画が縮まずにはみ出す
  '[&_.ProseMirror_[data-resize-container][data-node=youtube]_[data-resize-wrapper]]:shr-rte-min-w-0',
  // iframe がクリックを奪うと再生が始まるだけで、動画を選択する手段がキー操作しか残らない
  // 子孫結合子で選択を見ると、動画を含む引用などが選ばれただけで押せるようになる
  '[&_.ProseMirror[contenteditable=true]_div[data-youtube-video]_iframe]:shr-rte-pointer-events-none',
  '[&_.ProseMirror[contenteditable=true]_div[data-youtube-video].ProseMirror-selectednode>iframe]:shr-rte-pointer-events-auto',
  '[&_.ProseMirror[contenteditable=true]_[data-resize-container].ProseMirror-selectednode>[data-resize-wrapper]>div[data-youtube-video]>iframe]:shr-rte-pointer-events-auto',
  '[&_.ProseMirror_div[data-youtube-video].ProseMirror-selectednode]:shr-rte-outline [&_.ProseMirror_div[data-youtube-video].ProseMirror-selectednode]:shr-rte-outline-2 [&_.ProseMirror_div[data-youtube-video].ProseMirror-selectednode]:shr-rte-outline-offset-2',
  '[&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_div[data-youtube-video]]:shr-rte-outline [&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_div[data-youtube-video]]:shr-rte-outline-2 [&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_div[data-youtube-video]]:shr-rte-outline-offset-2',
  // video
  '[&_.ProseMirror_div[data-video]]:shr-rte-my-0.5 [&_.ProseMirror_div[data-video]]:shr-rte-block [&_.ProseMirror_div[data-video]]:shr-rte-w-fit [&_.ProseMirror_div[data-video]]:shr-rte-max-w-full [&_.ProseMirror_div[data-video]]:shr-rte-rounded-m',
  '[&_.ProseMirror_div[data-video]_video]:shr-rte-block [&_.ProseMirror_div[data-video]_video]:shr-rte-h-auto [&_.ProseMirror_div[data-video]_video]:shr-rte-max-w-full [&_.ProseMirror_div[data-video]_video]:shr-rte-rounded-m',
  '[&_.ProseMirror[contenteditable=true]_div[data-video]_video]:shr-rte-pointer-events-none',
  '[&_.ProseMirror_[data-resize-container]_div[data-video]]:shr-rte-my-0',
  '[&_.ProseMirror_[data-resize-container][data-node=video]_[data-resize-wrapper]]:shr-rte-min-w-0',
  '[&_.ProseMirror[contenteditable=true]_div[data-video].ProseMirror-selectednode>video]:shr-rte-pointer-events-auto',
  '[&_.ProseMirror[contenteditable=true]_[data-resize-container].ProseMirror-selectednode>[data-resize-wrapper]>div[data-video]>video]:shr-rte-pointer-events-auto',
  '[&_.ProseMirror_div[data-video].ProseMirror-selectednode]:shr-rte-outline [&_.ProseMirror_div[data-video].ProseMirror-selectednode]:shr-rte-outline-2 [&_.ProseMirror_div[data-video].ProseMirror-selectednode]:shr-rte-outline-offset-2',
  '[&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_div[data-video]]:shr-rte-outline [&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_div[data-video]]:shr-rte-outline-2 [&_.ProseMirror_[data-resize-container].ProseMirror-selectednode_div[data-video]]:shr-rte-outline-offset-2',
  // table（resizable のため tableWrapper で囲まれる）
  // 列幅の変更は table-fixed でないと効かない。周りの余白は表の操作 UI の分
  // （上: 列ハンドル、左: 行ハンドル、右・下: +列/+行 バー）
  '[&_.ProseMirror_.tableWrapper]:shr-rte-outline-none [&_.ProseMirror_.tableWrapper]:shr-rte-shadow-none [&_.ProseMirror_.tableWrapper]:shr-rte-mt-2 [&_.ProseMirror_.tableWrapper]:shr-rte-mb-2 [&_.ProseMirror_.tableWrapper]:shr-rte-ml-1.5 [&_.ProseMirror_.tableWrapper]:shr-rte-w-fit [&_.ProseMirror_.tableWrapper]:shr-rte-max-w-[calc(100%-3.25rem)] [&_.ProseMirror_.tableWrapper]:shr-rte-overflow-x-auto',
  // 余白は上下それぞれ片側の操作UI（下の行追加バー・上の列ハンドル）分しか見込んでおらず、
  // 表が続くと margin の相殺で両者が同じ帯に重なる。全ての表を広げず、隣り合うときだけ広げる
  '[&_.ProseMirror_.tableWrapper+.tableWrapper]:shr-rte-mt-4',
  // 表の間にギャップカーソルが置かれると、要素が挟まって上のセレクタが外れる
  '[&_.ProseMirror_.tableWrapper+.ProseMirror-gapcursor+.tableWrapper]:shr-rte-mt-4',
  '[&_.ProseMirror_table]:shr-rte-w-auto [&_.ProseMirror_table]:shr-rte-table-fixed [&_.ProseMirror_table]:shr-rte-border-collapse [&_.ProseMirror_table]:shr-rte-overflow-hidden',
  // 左右対称にしないのは、セル操作ボタン（24px）がセルの右端をまたいで内側へ 13px 食い込み、
  // 本文がボタンの下に潜るため。Viewer 側も同値にしないと、編集時と表示時で折り返し位置がずれる
  '[&_.ProseMirror_td]:shr-rte-border-shorthand [&_.ProseMirror_td]:shr-rte-p-0.5 [&_.ProseMirror_td]:shr-rte-pr-1 [&_.ProseMirror_td]:shr-rte-align-top [&_.ProseMirror_td]:shr-rte-min-w-[6em] [&_.ProseMirror_td]:shr-rte-relative [&_.ProseMirror_td]:shr-rte-box-border',
  '[&_.ProseMirror_th]:shr-rte-border-shorthand [&_.ProseMirror_th]:shr-rte-p-0.5 [&_.ProseMirror_th]:shr-rte-pr-1 [&_.ProseMirror_th]:shr-rte-align-top [&_.ProseMirror_th]:shr-rte-min-w-[6em] [&_.ProseMirror_th]:shr-rte-bg-head [&_.ProseMirror_th]:shr-rte-text-left [&_.ProseMirror_th]:shr-rte-font-bold [&_.ProseMirror_th]:shr-rte-relative [&_.ProseMirror_th]:shr-rte-box-border',
  // selectedCell
  '[&_.ProseMirror_td.selectedCell::after]:shr-rte-content-[""] [&_.ProseMirror_td.selectedCell::after]:shr-rte-absolute [&_.ProseMirror_td.selectedCell::after]:shr-rte-inset-0 [&_.ProseMirror_td.selectedCell::after]:shr-rte-bg-main/10 [&_.ProseMirror_td.selectedCell::after]:shr-rte-pointer-events-none [&_.ProseMirror_td.selectedCell::after]:shr-rte-z-1',
  '[&_.ProseMirror_th.selectedCell::after]:shr-rte-content-[""] [&_.ProseMirror_th.selectedCell::after]:shr-rte-absolute [&_.ProseMirror_th.selectedCell::after]:shr-rte-inset-0 [&_.ProseMirror_th.selectedCell::after]:shr-rte-bg-main/10 [&_.ProseMirror_th.selectedCell::after]:shr-rte-pointer-events-none [&_.ProseMirror_th.selectedCell::after]:shr-rte-z-1',
  // column resize handle
  '[&_.ProseMirror_.column-resize-handle]:shr-rte-absolute [&_.ProseMirror_.column-resize-handle]:shr-rte-top-0 [&_.ProseMirror_.column-resize-handle]:shr-rte-right-[-2px] [&_.ProseMirror_.column-resize-handle]:shr-rte-bottom-[-2px] [&_.ProseMirror_.column-resize-handle]:shr-rte-w-[4px] [&_.ProseMirror_.column-resize-handle]:shr-rte-bg-main [&_.ProseMirror_.column-resize-handle]:shr-rte-pointer-events-none [&_.ProseMirror_.column-resize-handle]:shr-rte-z-overlap',
  // resize cursor (resize-cursor クラスは .ProseMirror 自身に付与される)
  '[&_.ProseMirror.resize-cursor]:shr-rte-cursor-col-resize',
  '[&_.ProseMirror_td_p]:shr-rte-my-0',
  '[&_.ProseMirror_th_p]:shr-rte-my-0',
  // paragraph
  // li・blockquote・セルに個別の指定をしないのは、中身が p でここに当たるため
  '[&_.ProseMirror_p]:shr-rte-my-0 [&_.ProseMirror_p]:shr-rte-leading-loose',
  // VoiceOver がブロックの境目の単語をつなげて読むため、末尾にゼロ幅スペースを足す
  // https://tiptap.dev/docs/guides/accessibility
  // 空のブロックや改行で終わるブロックは、ProseMirror が末尾に足す trailingBreak の後ろに
  // 1行増えるため除外する。
  // li・blockquote は中身の p に付くので対象にしない（付けると1行分伸びる）。
  // Tailwind はソースを文字列のまま読むため、'\\200B' と書くとバックスラッシュ2つの
  // クラスとして生成され、実行時のクラス名と一致しない。String.raw で両者を揃える。
  String.raw`[&_.ProseMirror_p:not(:has(>br.ProseMirror-trailingBreak))::after]:shr-rte-content-['\200B']`,
  String.raw`[&_.ProseMirror_h1:not(:has(>br.ProseMirror-trailingBreak))::after]:shr-rte-content-['\200B']`,
  String.raw`[&_.ProseMirror_h2:not(:has(>br.ProseMirror-trailingBreak))::after]:shr-rte-content-['\200B']`,
  String.raw`[&_.ProseMirror_h3:not(:has(>br.ProseMirror-trailingBreak))::after]:shr-rte-content-['\200B']`,
  String.raw`[&_.ProseMirror_h4:not(:has(>br.ProseMirror-trailingBreak))::after]:shr-rte-content-['\200B']`,
] as const

/** RichTextViewer 用: gap を指定しないときのブロックの縦の余白。editorContentClasses と同じ値にする */
export const staticBlockSpacingClasses = [
  // 要素ごとのセレクタにしないのは、詳細度が下の先頭・末尾の余白を消す指定を上回るため
  '[&_:where(ul,ol,blockquote,h1,h2,h3,h4,pre,img,div[data-youtube-video],div[data-video])]:shr-rte-my-0.5',
  '[&_:where(hr)]:shr-rte-my-1',
  // 隣り合う表をエディタのように広げないのは、エディタで広げる理由が操作 UI の帯を重ねないためで、表示には帯が無いため
  '[&_:where(.tableWrapper)]:shr-rte-my-2',
  '[&>:first-child]:shr-rte-mt-0 [&>:last-child]:shr-rte-mb-0',
] as const

/** RichTextViewer 用: 直下の要素向けスタイル */
export const staticContentClasses = [
  ...blockBackgroundClasses,
  // エディタと同じ [&&_…] にしないのは、gap（space-y）に勝ち、gap を指定した利用者の「直下のブロックをこの間隔で並べる」を
  // 帯の間で破るため。後ろを :where で包んでも、gap を指定しないときの :where の余白には勝つので帯はつながる
  '[&_[data-block-background]+:where([data-block-background])]:shr-rte-mt-0',
  // min-height で高さを足さないのは、1 行の高さが文字の大きさと行送りの指定で変わるため
  String.raw`[&_[data-block-background]:empty::after]:shr-rte-content-['\200B']`,
  // lists
  '[&_ul]:shr-rte-list-disc [&_ul]:shr-rte-pl-1.5',
  '[&_ol]:shr-rte-list-decimal [&_ol]:shr-rte-pl-1.5',
  '[&_li_p]:shr-rte-my-0',
  // blockquote
  '[&_blockquote]:shr-rte-ml-0 [&_blockquote]:shr-rte-mr-0 [&_blockquote]:shr-rte-border-0 [&_blockquote]:shr-rte-border-l-[3px] [&_blockquote]:shr-rte-border-solid [&_blockquote]:shr-rte-border-l-grey [&_blockquote]:shr-rte-pl-0.5',
  // headings (デザイントークン準拠: XXL→XL→L→M)
  '[&_h1]:shr-rte-text-2xl [&_h1]:shr-rte-font-normal [&_h1]:shr-rte-leading-tight',
  '[&_h2]:shr-rte-text-xl [&_h2]:shr-rte-font-normal [&_h2]:shr-rte-leading-tight',
  '[&_h3]:shr-rte-text-lg [&_h3]:shr-rte-font-normal [&_h3]:shr-rte-leading-tight',
  '[&_h4]:shr-rte-text-base [&_h4]:shr-rte-font-bold [&_h4]:shr-rte-leading-tight [&_h4]:shr-rte-text-black',
  // code
  '[&_:not(pre)>code]:shr-rte-rounded-m [&_:not(pre)>code]:shr-rte-bg-white-darken [&_:not(pre)>code]:shr-rte-px-0.25 [&_:not(pre)>code]:shr-rte-py-[0.125rem] [&_:not(pre)>code]:shr-rte-text-sm',
  // 行送りを親から受け継がないのは、本文全体の行送りがエディタ（1.5）と表示（1.75）で違うため。
  // 長い行を既定のように折り返さずにおかないのは、エディタが ProseMirror の CSS で折り返すため
  '[&_pre]:shr-rte-overflow-x-auto [&_pre]:shr-rte-rounded-m [&_pre]:shr-rte-bg-white-darken [&_pre]:shr-rte-p-0.75 [&_pre]:shr-rte-text-sm [&_pre]:shr-rte-leading-normal [&_pre]:shr-rte-whitespace-pre-wrap',
  // horizontal rule
  '[&_hr]:shr-rte-border-t-shorthand',
  // link
  // 表の見出しセルは背景が濃いため、smarthr-ui の TextLink と同じく、濃いリンク色にする（コントラスト比を保つため）
  '[&_a]:shr-rte-text-link [&_a]:shr-rte-underline [&_th_a]:shr-rte-text-link-darken',
  // image
  '[&_img]:shr-rte-block [&_img]:shr-rte-max-w-full',
  // youtube iframe
  '[&_iframe]:shr-rte-block [&_iframe]:shr-rte-max-w-full [&_iframe]:shr-rte-rounded-m',
  // video
  '[&_video]:shr-rte-block [&_video]:shr-rte-h-auto [&_video]:shr-rte-max-w-full [&_video]:shr-rte-rounded-m',
  // table (renderWrapper: true で <div class="tableWrapper"> が出力されるので、その内側に table)
  // 表自身には inline style で width が付くため、横スクロールは wrapper 側で持つ
  '[&_.tableWrapper]:shr-rte-max-w-full [&_.tableWrapper]:shr-rte-overflow-x-auto',
  '[&_table]:shr-rte-table-fixed [&_table]:shr-rte-border-collapse',
  '[&_td]:shr-rte-border-shorthand [&_td]:shr-rte-p-0.5 [&_td]:shr-rte-pr-1 [&_td]:shr-rte-align-top [&_td]:shr-rte-min-w-[6em] [&_td]:shr-rte-box-border',
  '[&_th]:shr-rte-border-shorthand [&_th]:shr-rte-p-0.5 [&_th]:shr-rte-pr-1 [&_th]:shr-rte-align-top [&_th]:shr-rte-min-w-[6em] [&_th]:shr-rte-box-border [&_th]:shr-rte-bg-head [&_th]:shr-rte-text-left [&_th]:shr-rte-font-bold',
  // 編集時の trailingBreak が保存されない空段落にも、1行分の高さを確保する。
  '[&_td_p]:shr-rte-my-0 [&_td_p]:shr-rte-min-h-[1.75em]',
  '[&_th_p]:shr-rte-my-0 [&_th_p]:shr-rte-min-h-[1.75em]',
  // paragraph
  // エディタ側と行送りを揃える
  '[&_p]:shr-rte-my-0 [&_p]:shr-rte-leading-loose',
  // VoiceOver対策: エディタ側と同じ
  String.raw`[&_p:not(:empty)::after]:shr-rte-content-['\200B']`,
  String.raw`[&_h1:not(:empty)::after]:shr-rte-content-['\200B']`,
  String.raw`[&_h2:not(:empty)::after]:shr-rte-content-['\200B']`,
  String.raw`[&_h3:not(:empty)::after]:shr-rte-content-['\200B']`,
  String.raw`[&_h4:not(:empty)::after]:shr-rte-content-['\200B']`,
  // 空のブロックは、エディタが trailingBreak で 1 行分の高さにする空行なので、同じ文字で高さを持たせる。
  // 本文の最後の空のブロックに持たせないのは、エディタが表や画像の後ろに自動で足す段落と保存データで見分けられず、
  // 空の文書もこの形になるため
  String.raw`[&>:is(p,h1,h2,h3,h4):empty:not(:last-child)::after]:shr-rte-content-['\200B']`,
  String.raw`[&_*_:is(p,h1,h2,h3,h4):empty::after]:shr-rte-content-['\200B']`,
] as const
