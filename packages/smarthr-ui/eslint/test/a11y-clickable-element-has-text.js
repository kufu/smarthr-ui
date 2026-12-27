const rule = require('../rules/a11y-clickable-element-has-text')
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
const defaultErrorMessage = `a, buttonなどのクリッカブルな要素内にはテキストを設定してください
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/a11y-clickable-element-has-text
 - 要素内にアイコン、画像のみを設置する場合はaltなどの代替テキスト用属性を指定してください
  - SVG component の場合、altを属性として受け取れるようにした上で '<svg role="img" aria-label={alt}>' のように指定してください
 - クリッカブルな要素内に設置しているコンポーネントがテキストを含んでいる場合、"XxxxText" のように末尾に "Text"、"Message"、"Localizer" のいずれかの名称を設定してください`

ruleTester.run('a11y-clickable-element-has-text', rule, {
  valid: [
    {
      code: `<a>ほげ</a>`,
    },
    {
      code: `<Link>ほげ</Link>`,
    },
    {
      code: `<HogeLink>ほげ</HogeLink>`,
    },
    {
      code: `<Anchor>ほげ</Anchor>`,
    },
    {
      code: `<FugaAnchor>ほげ</FugaAnchor>`,
    },
    {
      code: `<AnchorButton>ほげ</AnchorButton>`,
    },
    {
      code: `<HogaAnchorButton>ほげ</HogaAnchorButton>`,
    },
    {
      code: `<Button>ほげ</Button>`,
    },
    {
      code: `<a />`,
    },
    {
      code: `<button />`,
    },
    {
      code: `<Anchor />`,
    },
    {
      code: `<Link />`,
    },
    {
      code: `<Button />`,
    },
    {
      code: `<HogeButton />`,
    },
    {
      code: `<a><span>ほげ</span></a>`,
    },
    {
      code: `<a><AnyComponent>ほげ</AnyComponent></a>`,
    },
    {
      code: `<a><img src="hoge.jpg" alt="ほげ" /></a>`,
    },
    {
      code: `<a>{any}</a>`,
    },
    {
      code: `<a><span>{any}</span></a>`,
    },
    {
      code: `<a><SmartHRLogo /></a>`,
    },
    {
      code: `<a><PrefixSmartHRLogo /></a>`,
    },
    {
      code: `<a><>ほげ</></a>`,
    },
    {
      code: `<a><svg role="img" aria-label="hoge" /></a>`,
    },
    {
      code: `<a><Text /></a>`,
    },
    {
      code: `<a><HogeText /></a>`,
    },
    {
      code: `<a><FormattedMessage /></a>`,
    },
    {
      code: `<a><Localizer id="hoge" defaultText="ほげ" /></a>`,
    },
    {
      code: `<button onClick={save}>
  <Icon />
  <Localizer id="hoge" defaultText="ほげ" />
</button>`,
    },
    {
      code: `<a><HogeLocalizer /></a>`,
    },
    {
      code: `<button><Hoge text="any" /></button>`,
    },
    {
      code: `<a><AnyComponent /></a>`,
      options: [{
        componentsWithText: ['AnyComponent']
      }],
    },
    {
      code: `<button><Hoge text={'any'} /></button>`,
    },
    {
      code: `<a><img src="hoge.jpg" alt={'ほげ'} /></a>`,
    },
    // TemplateLiteral - 非空
    {
      code: `<button><Hoge text={\`any\`} /></button>`,
    },
    {
      code: `<a><img src="hoge.jpg" alt={\`ほげ\`} /></a>`,
    },
    {
      code: `<a><img src="hoge.jpg" alt={\`\${label}\`} /></a>`,
    },
    // aから始まるクリッカブルではない要素は対象外
    { code: `<article><Any /></article>` },
    { code: `<article className={className}><Any /></article>` },
    { code: `<aside style={style}><Any /></aside>` },
    { code: `<audio src={url}><source src={src} /></audio>` },
    { code: `<address><Any /></address>` },
    { code: `<abbr title={title}><Any /></abbr>` },
    // 改行・空白を含んでいても、テキストがあれば問題ない
    { code: `<button onClick={save}>
  保存
</button>` },
    { code: `<button>
  <Icon />
  保存
</button>` },
    { code: `<button>
  <Icon alt="保存" />
</button>` },
    { code: `<button>
  <span>
    {label}
  </span>
</button>` },
    { code: `<button>
  {/* comment */}
  {label}
</button>` },
    { code: `<a>
  <AnyComponent />
</a>`, options: [{ componentsWithText: ['AnyComponent'] }] },
    // 子要素として描画される式は、テキストがあるものとして扱う
    { code: `<button onClick={save}>{label}</button>` },
    { code: `<button onClick={save}><>{label}</></button>` },
    { code: `<button onClick={save}><span className={className}>{label}</span></button>` },
    { code: `<button onClick={save}>{isSaving ? <Loader /> : <Icon />}</button>` },
    // 代替テキスト用の属性は、値が式でもテキストがあるものとして扱う
    { code: `<button onClick={save}><Icon alt={alt} /></button>` },
    { code: `<button onClick={save} aria-label={label}><Icon /></button>` },
    { code: `<a href={url} aria-labelledby={id}><Icon /></a>` },
    // type="label" のTooltipの直接の子は、Tooltipのmessageがアクセシブルネームになるため対象外
    { code: `<Tooltip type="label" message="保存"><Button><Icon /></Button></Tooltip>` },
    { code: `<Tooltip type="label" message="保存">
  <Button>
    <Icon />
  </Button>
</Tooltip>` },
    { code: `<AnyTooltip type="label" message={message}><button><Icon /></button></AnyTooltip>` },
  ],
  invalid: [
    // Tooltipのtypeがlabelではない場合は対象
    { code: `<Tooltip message="補足"><Button><Icon /></Button></Tooltip>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<Tooltip type="description" message="補足"><Button><Icon /></Button></Tooltip>`, errors: [{ message: defaultErrorMessage }] },
    // typeが式で指定されている場合は、値を判定できないため対象
    { code: `<Tooltip type={type} message="保存"><Button><Icon /></Button></Tooltip>`, errors: [{ message: defaultErrorMessage }] },
    // Tooltipの直接の子ではない場合は対象
    { code: `<Tooltip type="label" message="保存"><span><Button><Icon /></Button></span></Tooltip>`, errors: [{ message: defaultErrorMessage }] },
    // Tooltipではないコンポーネントのtype="label"は対象
    { code: `<Any type="label"><Button><Icon /></Button></Any>`, errors: [{ message: defaultErrorMessage }] },
    // a要素は対象
    { code: `<a className={className}><Any /></a>`, errors: [{ message: defaultErrorMessage }] },
    // 改行・空白のみのテキストは、テキストがあるものとして扱わない
    { code: `<button>
  <Icon />
</button>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<button onClick={save}>
  <span>
    <Icon />
  </span>
</button>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<a href="/"> <Icon /> </a>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<Button>

</Button>`, errors: [{ message: defaultErrorMessage }] },
    // コメントのみの式は、テキストがあるものとして扱わない
    { code: `<button>{/* comment */}<Icon /></button>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<button>
  {/* comment */}
  <Icon />
</button>`, errors: [{ message: defaultErrorMessage }] },
    // 属性の式は描画されないため、テキストがあるものとして扱わない
    { code: `<button onClick={save}><svg aria-hidden="true" /></button>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<Button onClick={() => save()} disabled={isDisabled}><Icon /></Button>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<a href={url}><img src={src} /></a>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<Link href={url} className={className} style={{ color }}><Icon /></Link>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<button><Icon onClick={save} className={className} /></button>`, errors: [{ message: defaultErrorMessage }] },
    { code: `<button><Icon title={title} /></button>`, errors: [{ message: defaultErrorMessage }] },
    {
      code: `<a><img src="hoge.jpg" /></a>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<a><Any /></a>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<a><span><Any /></span></a>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<a><img src="hoge.jpg" alt="" /></a>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<button><img src="hoge.jpg" /></button>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<button><Any /></button>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<button><span><Any /></span></button>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<button><img src="hoge.jpg" alt="" /></button>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<button><SmartHRLogoSuffix /></button>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<a><TextWithHoge /></a>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<a><LocalizerWithHoge /></a>`,
      errors: [{ message: defaultErrorMessage }]
    },
    {
      code: `<a><AnyComponent /></a>`,
      options: [{
        componentsWithText: ['HogeComponent']
      }],
      errors: [{ message: defaultErrorMessage }]
    },
  ]
})
