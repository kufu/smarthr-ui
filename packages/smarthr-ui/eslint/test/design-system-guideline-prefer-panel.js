const rule = require('../rules/design-system-guideline-prefer-panel')
const RuleTester = require('eslint').RuleTester

const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
})

const SECTIONING_CONTENT_REGEX = /^(article|aside|nav|section)$/
const errorMessage = ({ tag = 'div', bg = 'shr-bg-white', rounded = 'shr-rounded-m', shadow, padding = [], panel }) =>
  `${tag}要素にPanelと同等のスタイル(${bg}, ${rounded})が指定されています。smarthr-ui/Panelコンポーネントを利用してください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/design-system-guideline-prefer-panel
 - Panelは強制カラーモード・ハイコントラスト設定の場合に枠線を表示するなど、classの指定だけでは不足しやすい対応を含んでいます
 - 現在の記述の場合、${panel} に置き換えたうえで、${[bg, rounded, shadow, ...padding].filter(Boolean).join('・')}をclassNameから削除してください
   - 枠線を常に表示している場合、枠線のclassはPanelのclassNameにそのまま指定してください${
    SECTIONING_CONTENT_REGEX.test(tag)
      ? `
   - Panelのas属性に${tag}を指定すると、内部のHeadingの見出しレベルが1段階深くなります。意図した見出しレベルになっているか確認してください`
      : ''
  }`

ruleTester.run('design-system-guideline-prefer-panel', rule, {
  valid: [
    // Panelを利用している
    { code: `<Panel>hoge</Panel>` },
    { code: `<Panel radius="s" layer={0} className="shr-border-shorthand">hoge</Panel>` },
    // 背景色・角丸のどちらかのみ
    { code: `<div className="shr-bg-white shr-p-1">hoge</div>` },
    { code: `<div className="shr-rounded-m shr-p-1">hoge</div>` },
    { code: `<div className="shr-bg-white shr-shadow-layer-1">hoge</div>` },
    { code: `<div>hoge</div>` },
    { code: `<div className>hoge</div>` },
    // 白以外の背景色・透過
    { code: `<div className="shr-bg-white-darken shr-rounded-m">hoge</div>` },
    { code: `<div className="shr-bg-white/80 shr-rounded-m">hoge</div>` },
    { code: `<div className="shr-bg-column shr-rounded-m">hoge</div>` },
    // Panelと異なる角丸
    { code: `<div className="shr-bg-white shr-rounded-s">hoge</div>` },
    { code: `<div className="shr-bg-white shr-rounded-full">hoge</div>` },
    { code: `<div className="shr-bg-white shr-rounded-t-m">hoge</div>` },
    { code: `<div className="shr-bg-white shr-rounded-b-l">hoge</div>` },
    { code: `<div className="shr-bg-white shr-rounded-[0.75rem]">hoge</div>` },
    { code: `<div className="shr-bg-white shr-rounded">hoge</div>` },
    // 修飾子付きのclassは常に適用されるスタイルではない
    { code: `<div className="hover:shr-bg-white shr-rounded-m">hoge</div>` },
    { code: `<div className="shr-bg-white sp:shr-rounded-m">hoge</div>` },
    // コンポーネントは対象外
    { code: `<Center className="shr-bg-white shr-rounded-m">hoge</Center>` },
    { code: `<Stack className="shr-bg-white shr-rounded-l shr-shadow-layer-1">hoge</Stack>` },
    // 領域を表すHTMLの要素以外は対象外
    // 子要素を持てない要素
    { code: `<img className="shr-bg-white shr-rounded-m" />` },
    { code: `<hr className="shr-bg-white shr-rounded-m" />` },
    // インタラクティブな要素
    { code: `<a href="/" className="shr-bg-white shr-rounded-m">hoge</a>` },
    { code: `<label className="shr-bg-white shr-rounded-m">hoge</label>` },
    { code: `<summary className="shr-bg-white shr-rounded-m">hoge</summary>` },
    { code: `<details className="shr-bg-white shr-rounded-m">hoge</details>` },
    { code: `<dialog className="shr-bg-white shr-rounded-m">hoge</dialog>` },
    { code: `<fieldset className="shr-bg-white shr-rounded-m">hoge</fieldset>` },
    // SVGの要素
    { code: `<svg><rect className="shr-bg-white shr-rounded-m" /></svg>` },
    { code: `<svg className="shr-bg-white shr-rounded-m"><path d="M0 0" /></svg>` },
    // テーブルの要素・インラインの要素
    { code: `<td className="shr-bg-white shr-rounded-m">hoge</td>` },
    { code: `<th className="shr-bg-white shr-rounded-m">hoge</th>` },
    { code: `<table className="shr-bg-white shr-rounded-m" />` },
    { code: `<span className="shr-bg-white shr-rounded-m">hoge</span>` },
    // カスタム要素など
    { code: `<my-element className="shr-bg-white shr-rounded-m">hoge</my-element>` },
    { code: `<motion.div className="shr-bg-white shr-rounded-m">hoge</motion.div>` },
    // tailwindcss v4形式のprefix: 修飾子付きのclassは対象外
    { code: `<div className="shr:hover:bg-white shr:rounded-m">hoge</div>` },
    { code: `<div className="shr:bg-white shr:sp:rounded-m">hoge</div>` },
    // すべてのclassが同じ "xxx:" から始まっていない場合、"xxx:" は修飾子として扱う
    { code: `<div className="hover:bg-white hover:rounded-m shr-p-1">hoge</div>` },
    { code: `<div className="shr:bg-white tw:rounded-m">hoge</div>` },
    // すべてのclassが同じ "xxx:" から始まっていても、tailwindcssの修飾子の場合はprefixとして扱わない
    { code: `<div className="hover:shr-bg-white hover:shr-rounded-m">hoge</div>` },
    { code: `<div className="hover:bg-white hover:rounded-m">hoge</div>` },
    { code: `<div className="md:shr-bg-white md:shr-rounded-l md:shr-p-1">hoge</div>` },
    { code: `<li className="first:shr-bg-white first:shr-rounded-l">hoge</li>` },
    // フォーム部品・ボタンは対象外
    { code: `<button className="shr-bg-white shr-rounded-m">hoge</button>` },
    { code: `<input className="shr-bg-white shr-rounded-m" />` },
    { code: `<select className="shr-bg-white shr-rounded-m" />` },
    { code: `<textarea className="shr-bg-white shr-rounded-m" />` },
    // 変数・関数の結果は追跡しない
    { code: `<div className={className}>hoge</div>` },
    { code: `<div className={classNames.wrapper()}>hoge</div>` },
    { code: `<div className={\`shr-bg-white \${rounded}\`}>hoge</div>` },
    { code: `<div className={\`shr-bg-white shr-rounded-\${size}\`}>hoge</div>` },
    // 条件によって適用されない場合があるclassは対象外
    { code: `<div className={cond ? 'shr-bg-white' : 'shr-rounded-m'}>hoge</div>` },
    { code: `<div className={\`shr-bg-white \${large ? 'shr-rounded-l' : 'shr-rounded-s'}\`}>hoge</div>` },
    { code: `<div className={\`shr-rounded-m \${active ? 'shr-bg-white' : 'shr-bg-column'}\`}>hoge</div>` },
    { code: `<div className={active ? 'shr-bg-white shr-rounded-m' : 'shr-bg-column'}>hoge</div>` },
    { code: `<div className={className || 'shr-bg-white shr-rounded-m'}>hoge</div>` },
    { code: `<div className={active && 'shr-bg-white shr-rounded-m'}>hoge</div>` },
    // 式に隣接する文字列は、式の値と連結されて別のclassになる場合があるため対象外
    { code: `<div className={\`shr-bg-white shr-rounded-m\${suffix}\`}>hoge</div>` },
    { code: `<div className={\`\${prefix}bg-white shr-rounded-m\`}>hoge</div>` },
    { code: `<div className={\`shr-bg-white shr-rounded-m\${selected ? '-selected' : ''}\`}>hoge</div>` },
    { code: `<div className={\`shr-bg-white shr-rounded-m\${selected && ' shr-outline'}\`}>hoge</div>` },
    { code: `<div className={\`shr-bg-white \${a}\${b}rounded-m\`}>hoge</div>` },
    { code: `<div className={\`shr-bg-white shr-rounded-m\${selected ? ' shr-outline' : ''}shr-foo\`}>hoge</div>` },
    // className以外の属性
    { code: `<div data-class="shr-bg-white shr-rounded-m">hoge</div>` },
  ],
  invalid: [
    {
      code: `<div className="shr-rounded-m shr-bg-white shr-shadow-layer-1">hoge</div>`,
      errors: [{ message: errorMessage({ shadow: 'shr-shadow-layer-1', panel: '<Panel radius="s">' }) }],
    },
    {
      code: `<div className="shr-bg-white shr-rounded-l shr-shadow-layer-1">hoge</div>`,
      errors: [{ message: errorMessage({ rounded: 'shr-rounded-l', shadow: 'shr-shadow-layer-1', panel: '<Panel>' }) }],
    },
    // 影の指定がない場合はlayer={0}
    {
      code: `<div className="shr-p-1 shr-bg-white shr-rounded-m shr-min-w-[20rem] shr-box-border">hoge</div>`,
      errors: [{ message: errorMessage({ padding: ['shr-p-1'], panel: '<Panel radius="s" layer={0} padding={1}>' }) }],
    },
    {
      code: `<div className="shr-bg-white shr-rounded-l">hoge</div>`,
      errors: [{ message: errorMessage({ rounded: 'shr-rounded-l', panel: '<Panel layer={0}>' }) }],
    },
    // layer 1以外の影
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-shadow-layer-4">hoge</div>`,
      errors: [{ message: errorMessage({ shadow: 'shr-shadow-layer-4', panel: '<Panel radius="s" layer={4}>' }) }],
    },
    // 枠線を指定していても対象
    {
      code: `<div className="shr-border-shorthand shr-rounded-m shr-bg-white">hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // div以外の要素はasで指定する
    {
      code: `<dl className="shr-m-0 shr-rounded-m shr-border-shorthand shr-bg-white">hoge</dl>`,
      errors: [{ message: errorMessage({ tag: 'dl', panel: '<Panel as="dl" radius="s" layer={0}>' }) }],
    },
    {
      code: `<section className="shr-bg-white shr-rounded-l shr-shadow-layer-1" />`,
      errors: [{ message: errorMessage({ tag: 'section', rounded: 'shr-rounded-l', shadow: 'shr-shadow-layer-1', panel: '<Panel as="section">' }) }],
    },
    // prefixが異なる・存在しない場合
    {
      code: `<div className="bg-white rounded-m shadow-layer-2">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'bg-white', rounded: 'rounded-m', shadow: 'shadow-layer-2', panel: '<Panel radius="s" layer={2}>' }) }],
    },
    {
      code: `<div className="ui-bg-white ui-rounded-l ui-shadow-layer-1">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'ui-bg-white', rounded: 'ui-rounded-l', shadow: 'ui-shadow-layer-1', panel: '<Panel>' }) }],
    },
    {
      code: `<div className="!shr-bg-white !rounded-m">hoge</div>`,
      errors: [{ message: errorMessage({ bg: '!shr-bg-white', rounded: '!rounded-m', panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // 式で指定されている場合
    {
      code: `<div className={'shr-bg-white shr-rounded-m'}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    {
      code: `<div className={\`shr-p-1 shr-bg-white shr-rounded-m shr-shadow-layer-1\${selected ? ' shr-outline' : ''}\`}>hoge</div>`,
      errors: [{ message: errorMessage({ shadow: 'shr-shadow-layer-1', padding: ['shr-p-1'], panel: '<Panel radius="s" padding={1}>' }) }],
    },
    // 影のみ条件によって変わる場合、常に適用されるclassから置き換え先を案内する
    {
      code: `<div className={\`shr-bg-white shr-rounded-m \${selected ? 'shr-shadow-layer-2' : ''}\`}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // 複数語のprefix
    {
      code: `<div className="shr-rte-rounded-m shr-rte-bg-white shr-rte-shadow-layer-3 shr-rte-px-1">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'shr-rte-bg-white', rounded: 'shr-rte-rounded-m', shadow: 'shr-rte-shadow-layer-3', padding: ['shr-rte-px-1'], panel: '<Panel radius="s" layer={3} padding={{ inline: 1 }}>' }) }],
    },
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-rte-scroll-p-1">hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // tailwindcss v4形式のprefix
    {
      code: `<div className="shr:bg-white shr:rounded-m shr:shadow-layer-2 shr:p-1">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'shr:bg-white', rounded: 'shr:rounded-m', shadow: 'shr:shadow-layer-2', padding: ['shr:p-1'], panel: '<Panel radius="s" layer={2} padding={1}>' }) }],
    },
    {
      code: `<div className="shr:bg-white shr:rounded-l shr:hover:shadow-layer-2 shr:sp:p-1">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'shr:bg-white', rounded: 'shr:rounded-l', panel: '<Panel layer={0}>' }) }],
    },
    {
      code: `<div className={\`tw:bg-white tw:rounded-m \${selected ? 'tw:outline' : ''}\`}>hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'tw:bg-white', rounded: 'tw:rounded-m', panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // importantの指定(tailwindcss v4は末尾)
    {
      code: `<div className="shr:bg-white! shr:rounded-m! shr:p-2!">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'shr:bg-white!', rounded: 'shr:rounded-m!', panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // importantが指定された余白がある場合、余白は置き換えない(px-N・py-Nがp-Nより優先されるとは限らないため)
    ...['!shr-p-1 shr-px-2', 'shr-p-1 !shr-px-2', '!shr-p-1', 'shr-px-2 shr-py-1 !shr-py-2'].map((className) => ({
      code: `<div className="shr-bg-white shr-rounded-m ${className}">hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    })),
    {
      code: `<div className="shr:bg-white shr:rounded-m shr:p-1! shr:px-2">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'shr:bg-white', rounded: 'shr:rounded-m', panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // importantが指定されていても、padding属性に置き換えない余白(pt-Nなど)は影響しない
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-p-1 !shr-pt-2">hoge</div>`,
      errors: [{ message: errorMessage({ padding: ['shr-p-1'], panel: '<Panel radius="s" layer={0} padding={1}>' }) }],
    },
    // sectioning contentに置き換える場合、見出しレベルが変わることを案内する
    ...['article', 'aside', 'nav'].map((tag) => ({
      code: `<${tag} className="shr-bg-white shr-rounded-l shr-shadow-layer-1" />`,
      errors: [{ message: errorMessage({ tag, rounded: 'shr-rounded-l', shadow: 'shr-shadow-layer-1', panel: `<Panel as="${tag}">` }) }],
    })),
    // div以外の領域を表す要素はasで指定する
    ...['main', 'header', 'footer', 'ul', 'ol', 'li', 'dt', 'dd', 'p', 'figure', 'form'].map((tag) => ({
      code: `<${tag} className="shr-bg-white shr-rounded-m">hoge</${tag}>`,
      errors: [{ message: errorMessage({ tag, panel: `<Panel as="${tag}" radius="s" layer={0}>` }) }],
    })),
    // scroll-paddingは余白として扱わない
    {
      code: `<div className="scroll-p-1 bg-white rounded-m">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'bg-white', rounded: 'rounded-m', panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // 式に隣接していても、式が取り得る文字列すべてが空白で区切られている場合は対象
    {
      code: `<div className={\`shr-bg-white shr-rounded-m\${selected ? ' shr-outline' : ''}\`}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    {
      code: `<div className={\`\${selected ? 'shr-outline ' : ''}shr-bg-white shr-rounded-m\`}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    {
      code: `<div className={\`shr-bg-white shr-rounded-m\${selected ? ' shr-outline' : ''} shr-foo\`}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // 式に隣接する影・余白は置き換え先の案内に含めない
    {
      code: `<div className={\`shr-bg-white shr-rounded-m shr-shadow-layer-1\${n} shr-p-1\${m}\`}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    {
      code: `<div className={\`shr-bg-white shr-rounded-m \${a}shr-p-1\`}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // 空白で区切られている場合は、式の前後のclassも対象
    {
      code: `<div className={\`shr-bg-white \${className} shr-rounded-m \${other}\`}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // 余白はPanelのpadding属性に置き換える
    {
      code: `<div className="shr-bg-white shr-rounded-l shr-shadow-layer-1 shr-p-1.5">hoge</div>`,
      errors: [{ message: errorMessage({ rounded: 'shr-rounded-l', shadow: 'shr-shadow-layer-1', padding: ['shr-p-1.5'], panel: '<Panel padding={1.5}>' }) }],
    },
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-p-0">hoge</div>`,
      errors: [{ message: errorMessage({ padding: ['shr-p-0'], panel: '<Panel radius="s" layer={0} padding={0}>' }) }],
    },
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-px-1 shr-py-0.5">hoge</div>`,
      errors: [{ message: errorMessage({ padding: ['shr-px-1', 'shr-py-0.5'], panel: '<Panel radius="s" layer={0} padding={{ block: 0.5, inline: 1 }}>' }) }],
    },
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-px-2">hoge</div>`,
      errors: [{ message: errorMessage({ padding: ['shr-px-2'], panel: '<Panel radius="s" layer={0} padding={{ inline: 2 }}>' }) }],
    },
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-py-2">hoge</div>`,
      errors: [{ message: errorMessage({ padding: ['shr-py-2'], panel: '<Panel radius="s" layer={0} padding={{ block: 2 }}>' }) }],
    },
    // px-N・py-Nは、同じ方向のp-Nより優先する
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-p-1 shr-px-2">hoge</div>`,
      errors: [{ message: errorMessage({ padding: ['shr-p-1', 'shr-px-2'], panel: '<Panel radius="s" layer={0} padding={{ block: 1, inline: 2 }}>' }) }],
    },
    {
      code: `<div className="shr-bg-white shr-rounded-m shr-px-1 shr-py-1">hoge</div>`,
      errors: [{ message: errorMessage({ padding: ['shr-px-1', 'shr-py-1'], panel: '<Panel radius="s" layer={0} padding={1}>' }) }],
    },
    {
      code: `<div className="bg-white rounded-m p-8">hoge</div>`,
      errors: [{ message: errorMessage({ bg: 'bg-white', rounded: 'rounded-m', padding: ['p-8'], panel: '<Panel radius="s" layer={0} padding={8}>' }) }],
    },
    // Panelのpadding属性で指定できない余白は置き換えない(classNameに残す)
    ...['shr-p-5', 'shr-p-[10px]', 'shr-pt-1', 'shr-pb-2', 'shr-ps-1', 'shr-scroll-p-1', 'sp:shr-p-1', 'shr-gap-1', 'shr-top-1'].map((className) => ({
      code: `<div className="shr-bg-white shr-rounded-m ${className}">hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    })),
    // 条件によって適用されない場合がある余白は置き換えない
    {
      code: `<div className={\`shr-bg-white shr-rounded-m \${wide ? 'shr-p-2' : 'shr-p-1'}\`}>hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // 複数行
    {
      code: `<div
        className="
          shr-bg-white
          shr-rounded-m
        "
      >hoge</div>`,
      errors: [{ message: errorMessage({ panel: '<Panel radius="s" layer={0}>' }) }],
    },
    // ネストしている場合はそれぞれ検知
    {
      code: `<div className="shr-bg-white shr-rounded-l"><p className="shr-bg-white shr-rounded-m">hoge</p></div>`,
      errors: [
        { message: errorMessage({ rounded: 'shr-rounded-l', panel: '<Panel layer={0}>' }) },
        { message: errorMessage({ tag: 'p', panel: '<Panel as="p" radius="s" layer={0}>' }) },
      ],
    },
  ],
})
