const rule = require('../rules/best-practice-for-text-component')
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

const ERROR_NO_ATTRS = `属性を持たないTextコンポーネントは、<span>に置き換えるか、要素を削除してテキストのみにすることを検討してください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-text-component
 - Textコンポーネントに属性がない場合、直接HTML要素を使用するか、不要な要素を削除することでシンプルになります
 - weight、size、color等の属性がある場合は、Textコンポーネントのまま利用してください`

const errorAsOnly = (tag) => `as属性のみを持つTextコンポーネントは、ネイティブHTML要素（<${tag}>）に置き換えてください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-text-component
 - Textコンポーネントにas以外の属性がない場合、直接HTML要素を使用することでシンプルになります
 - weight、size、color等の属性がある場合は、Textコンポーネントのまま利用してください`

const errorUnnecessaryClassName = (className) => `Textコンポーネントの機能を使用していないため、ネイティブHTML要素（<span>）に置き換えてください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-text-component
 - 推奨: <span${className ? ` className="${className}"` : ''}>
 - Textコンポーネントの機能（weight、size、color等）を使用しない場合は、直接HTML要素を使用することでシンプルになります`

const errorUnnecessaryAsClassName = (tag) => `Textコンポーネントの機能を使用していないため、ネイティブHTML要素に置き換えてください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-text-component
 - <${tag}>要素にclassNameを移動してください
 - Textコンポーネントの機能（weight、size、color等）を使用しない場合は、直接HTML要素を使用することでシンプルになります`

const errorConvertibleShr = (suggestion, convertible) => `classNameで指定されたshr-プレフィックスのクラスは、Textコンポーネントの属性に置き換えてください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-text-component
 - 推奨: <Text ${suggestion}>
 - 変換可能なクラス: ${convertible}
 - shr-プレフィックスのクラスをTextの属性に置き換えることで、型安全性が向上し、意図がより明確になります`

const errorConvertibleShrWithSpread = (convertible) => `classNameで指定されたshr-プレフィックスのクラスは、Textコンポーネントの属性に置き換えてください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-text-component
 - 変換可能なクラス: ${convertible}
 - spread attributes ({...props}) があるため自動修正できません。手動で修正してください
 - shr-プレフィックスのクラスをTextの属性に置き換えることで、型安全性が向上し、意図がより明確になります`

const errorConvertibleShrDuplicated = (convertible, props) => `classNameで指定されたshr-プレフィックスのクラスは、Textコンポーネントの属性に置き換えてください。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-text-component
 - 変換可能なクラス: ${convertible}
 - 同じ属性（${props}）に置き換えられるクラスが複数あるため自動修正できません。適用したいクラスだけを残して、手動で修正してください
 - shr-プレフィックスのクラスをTextの属性に置き換えることで、型安全性が向上し、意図がより明確になります`

const errorConflictingProps = (convertible) => `Textコンポーネントの属性とclassNameで矛盾する指定があります。
 - 詳細: https://github.com/kufu/smarthr-ui/tree/master/packages/smarthr-ui/eslint/rules/best-practice-for-text-component
 - 変換可能なクラス: ${convertible}
 - Textコンポーネントの属性（size、weight、color等）とclassNameのshr-プレフィックスのクラスを同時に使用すると、意図しない挙動になる可能性があります
 - どちらか一方のみを使用してください`

ruleTester.run('best-practice-for-text-component', rule, {
  valid: [
    // ネイティブHTML要素
    { code: `<p>content</p>` },
    { code: `<span>text</span>` },
    // Textのスタイリング属性がある場合は許容
    { code: `<Text emphasis>content</Text>` },
    { code: `<Text emphasis children={label} />` },
    { code: `<Text emphasis className="custom">content</Text>` },
    { code: `<Text weight="bold">content</Text>` },
    { code: `<Text size="M">text</Text>` },
    { code: `<Text color="TEXT_GREY">text</Text>` },
    // as + スタイリング属性
    { code: `<Text as="p" weight="bold">content</Text>` },
    // Textのスタイリング属性 + className（変換不可能なクラスのみ）
    { code: `<Text size="M" className="custom">text</Text>` },
    // className が変数や式の場合は静的解析できないのでスキップ
    { code: `<Text className={customClass}>text</Text>` },
    { code: `<Text className={\`custom-\${type}\`}>text</Text>` },
    // as が変数の場合
    { code: `<Text as={component}>text</Text>` },
    // spread attributes は静的解析できないのでスキップ（変換不可能なclassNameの場合）
    { code: `<Text {...props}>content</Text>` },
    { code: `<Text {...props} className="custom">content</Text>` },
    // key + Text専用属性（size等）→ valid
    { code: `<Text key="item-1" size="M">text</Text>` },
    { code: `<Text key={itemId} weight="bold">text</Text>` },
  ],
  invalid: [
    // パターン1-1: 属性なし
    { code: `<Text>content</Text>`, errors: [{ message: ERROR_NO_ATTRS }] },

    // パターン1-1b: key属性のみ（key属性は無視してspanに変換）
    { code: `<Text key="item-1">content</Text>`, output: `<span key="item-1">content</span>`, errors: [{ message: errorUnnecessaryClassName('') }] },

    // パターン1-2: as属性のみ
    { code: `<Text as="p">content</Text>`, output: `<p>content</p>`, errors: [{ message: errorAsOnly('p') }] },

    // パターン1-2b: as + key属性のみ（key属性は無視してasタグに変換）
    { code: `<Text as="p" key="item-1">content</Text>`, output: `<p key="item-1">content</p>`, errors: [{ message: errorAsOnly('p') }] },

    // パターン1-3: classNameのみ（変換不可能なクラスのみ）
    { code: `<Text className="custom">content</Text>`, output: `<span className="custom">content</span>`, errors: [{ message: errorUnnecessaryClassName('custom') }] },

    // パターン1-3b: className + key属性（key属性は保持される）
    { code: `<Text className="custom" key="item-1">content</Text>`, output: `<span className="custom" key="item-1">content</span>`, errors: [{ message: errorUnnecessaryClassName('custom') }] },

    // パターン1-4: className + as（変換不可能なクラスのみ）
    { code: `<Text as="p" className="custom">content</Text>`, output: `<p className="custom">content</p>`, errors: [{ message: errorUnnecessaryAsClassName('p') }] },

    // 自己終了タグ（閉じタグが無い場合も変換できる）
    { code: `<Text />`, errors: [{ message: ERROR_NO_ATTRS }] },
    { code: `<Text key="item-1" />`, output: `<span key="item-1" />`, errors: [{ message: errorUnnecessaryClassName('') }] },
    { code: `<Text as="p" />`, output: `<p />`, errors: [{ message: errorAsOnly('p') }] },
    { code: `<Text className="custom" />`, output: `<span className="custom" />`, errors: [{ message: errorUnnecessaryClassName('custom') }] },
    { code: `<Text as="p" className="custom" />`, output: `<p className="custom" />`, errors: [{ message: errorUnnecessaryAsClassName('p') }] },

    // パターン2-1: classNameのみ（すべて変換可能）
    { code: `<Text className="shr-text-sm">text</Text>`, output: `<Text size="S">text</Text>`, errors: [{ message: errorConvertibleShr('size="S"', 'shr-text-sm') }] },
    { code: `<Text className="shr-text-sm shr-font-bold">text</Text>`, output: `<Text size="S" weight="bold">text</Text>`, errors: [{ message: errorConvertibleShr('size="S" weight="bold"', 'shr-text-sm, shr-font-bold') }] },
    { code: `<Text className="shr-text-lg shr-font-bold shr-text-grey">text</Text>`, output: `<Text size="L" weight="bold" color="TEXT_GREY">text</Text>`, errors: [{ message: errorConvertibleShr('size="L" weight="bold" color="TEXT_GREY"', 'shr-text-lg, shr-font-bold, shr-text-grey') }] },

    // パターン2-2: className + as（すべて変換可能）
    { code: `<Text as="p" className="shr-text-sm">text</Text>`, output: `<Text as="p" size="S">text</Text>`, errors: [{ message: errorConvertibleShr('size="S"', 'shr-text-sm') }] },
    { code: `<Text as="p" className="shr-text-sm shr-font-bold">text</Text>`, output: `<Text as="p" size="S" weight="bold">text</Text>`, errors: [{ message: errorConvertibleShr('size="S" weight="bold"', 'shr-text-sm, shr-font-bold') }] },

    // パターン2-3: 一部のみ変換可能
    { code: `<Text className="shr-text-sm custom-class">text</Text>`, output: `<Text size="S" className="custom-class">text</Text>`, errors: [{ message: errorConvertibleShr('size="S" className="custom-class"', 'shr-text-sm') }] },
    { code: `<Text as="p" className="shr-text-sm custom-class">text</Text>`, output: `<Text as="p" size="S" className="custom-class">text</Text>`, errors: [{ message: errorConvertibleShr('size="S" className="custom-class"', 'shr-text-sm') }] },
    { code: `<Text className="shr-text-lg shr-font-bold custom-one custom-two">text</Text>`, output: `<Text size="L" weight="bold" className="custom-one custom-two">text</Text>`, errors: [{ message: errorConvertibleShr('size="L" weight="bold" className="custom-one custom-two"', 'shr-text-lg, shr-font-bold') }] },

    // パターン2-4: shr-プレフィックスがあるが変換不可能なクラスのみ（spanに変換）
    { code: `<Text className="shr-w-[10rem]">text</Text>`, output: `<span className="shr-w-[10rem]">text</span>`, errors: [{ message: errorUnnecessaryClassName('shr-w-[10rem]') }] },
    { code: `<Text className="shr-inline-block shr-mr-0.5">text</Text>`, output: `<span className="shr-inline-block shr-mr-0.5">text</span>`, errors: [{ message: errorUnnecessaryClassName('shr-inline-block shr-mr-0.5') }] },
    { code: `<Text as="p" className="shr-bg-background shr-block">text</Text>`, output: `<p className="shr-bg-background shr-block">text</p>`, errors: [{ message: errorUnnecessaryAsClassName('p') }] },

    // パターン3: 属性とclassNameの矛盾
    { code: `<Text size="M" className="shr-text-sm">text</Text>`, errors: [{ message: errorConflictingProps('shr-text-sm') }] },
    { code: `<Text weight="bold" className="shr-font-normal">text</Text>`, errors: [{ message: errorConflictingProps('shr-font-normal') }] },
    { code: `<Text size="L" className="shr-text-sm shr-font-bold">text</Text>`, errors: [{ message: errorConflictingProps('shr-text-sm, shr-font-bold') }] },
    { code: `<Text size="M" className="shr-text-sm custom-class">text</Text>`, errors: [{ message: errorConflictingProps('shr-text-sm') }] },

    // 追加テスト: 未知の属性が保持されることを確認
    { code: `<Text className="custom" id="foo">text</Text>`, output: `<span className="custom" id="foo">text</span>`, errors: [{ message: errorUnnecessaryClassName('custom') }] },
    { code: `<Text as="p" id="foo" className="shr-text-sm">text</Text>`, output: `<Text as="p" size="S" id="foo">text</Text>`, errors: [{ message: errorConvertibleShr('size="S"', 'shr-text-sm') }] },

    // key属性対応テスト（追加のエッジケース）
    { code: `<Text key="item-1" className="shr-text-sm">text</Text>`, output: `<Text size="S" key="item-1">text</Text>`, errors: [{ message: errorConvertibleShr('size="S"', 'shr-text-sm') }] },

    // spread attributes + 変換可能なclassName（fixなし、警告のみ）
    { code: `<Text {...props} className="shr-text-sm">text</Text>`, errors: [{ message: errorConvertibleShrWithSpread('shr-text-sm') }] },
    { code: `<Text {...props} className="shr-text-sm shr-font-bold">text</Text>`, errors: [{ message: errorConvertibleShrWithSpread('shr-text-sm, shr-font-bold') }] },
    // 同じ属性に置き換えられるクラスが複数ある場合は、属性が重複するため自動修正しない
    {
      code: `<Text className="shr-text-sm shr-text-lg">content</Text>`,
      output: null,
      errors: [{ message: errorConvertibleShrDuplicated('shr-text-sm, shr-text-lg', 'size') }],
    },
    {
      code: `<Text className="shr-text-sm shr-font-bold custom shr-text-sm shr-font-normal">content</Text>`,
      output: null,
      errors: [{ message: errorConvertibleShrDuplicated('shr-text-sm, shr-font-bold, shr-text-sm, shr-font-normal', 'size, weight') }],
    },
    // 置き換える属性が異なる場合は自動修正する（shr-text-lgはsize、shr-text-blackはcolor）
    {
      code: `<Text className="shr-text-lg shr-text-black">content</Text>`,
      output: `<Text size="L" color="TEXT_BLACK">content</Text>`,
      errors: [{ message: errorConvertibleShr('size="L" color="TEXT_BLACK"', 'shr-text-lg, shr-text-black') }],
    },
    // 残すクラスは、元の記述（引用符・文字参照）のまま出力する
    {
      code: `<Text className='shr-text-lg before:content-["x"]'>content</Text>`,
      output: `<Text size="L" className='before:content-["x"]'>content</Text>`,
      errors: [{ message: /classNameで指定されたshr-プレフィックスのクラスは/ }],
    },
    {
      code: `<Text className="shr-text-lg custom&quot;x">content</Text>`,
      output: `<Text size="L" className="custom&quot;x">content</Text>`,
      errors: [{ message: /classNameで指定されたshr-プレフィックスのクラスは/ }],
    },
    {
      code: `<Text className="shr-text-lg [&amp;>li]:shr-ml-1 [&>p]:shr-mt-1">content</Text>`,
      output: `<Text size="L" className="[&amp;>li]:shr-ml-1 [&>p]:shr-mt-1">content</Text>`,
      errors: [{ message: /classNameで指定されたshr-プレフィックスのクラスは/ }],
    },
    {
      code: `<Text className='custom shr-font-bold'>content</Text>`,
      output: `<Text weight="bold" className='custom'>content</Text>`,
      errors: [{ message: errorConvertibleShr('weight="bold" className="custom"', 'shr-font-bold') }],
    },
  ]
})
