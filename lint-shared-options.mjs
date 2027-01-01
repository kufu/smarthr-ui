// ESLint(eslint.config.mjs)と oxlint(oxlint.config.ts)の両方で使う、ルールのオプション
// HINT: 同じ検査にするため、長いオプションは二重に書かず、ここから両方の設定に渡す

// HINT: importの並びを、これまで使っていた import/order・sort-imports と同じ順に保つための指定
// - 文字コード順に比べる(大文字が小文字より先に来る。perfectionist の 'alphabetical'・'natural' ではこの順にならない)
// - '/' だけは、もっとも小さい文字として扱う。import/order はパスを '/' で区切った要素ごとに比べていたため、
//   そのままの文字コード順では 'react/jsx-runtime' と 'react-dom' などの順が入れ替わってしまう。
//   型のimportで './x' を '../x' より先に書いている既存の並びも、この指定で保たれる
const IMPORT_SORT_OPTIONS = {
  type: 'custom',
  alphabet: `/${Array.from({ length: 0x7f - 0x20 }, (_, i) => String.fromCharCode(i + 0x20))
    .join('')
    .replace('/', '')}`,
  order: 'asc',
  ignoreCase: false,
  specialCharacters: 'keep',
}

export const SORT_NAMED_IMPORTS_OPTIONS = IMPORT_SORT_OPTIONS

export const SORT_IMPORTS_OPTIONS = {
  ...IMPORT_SORT_OPTIONS,
  // HINT: '@/' で始まるaliasは、親階層のimportの前に、独立したグループとして置く(import/order の pathGroups と同じ)
  internalPattern: ['^@/.+'],
  newlinesBetween: 1,
  sortSideEffects: false,
  groups: [
    'value-builtin',
    'value-external',
    'value-internal',
    'value-parent',
    'value-sibling',
    'value-index',
    'type-import',
    // HINT: package.json の imports で定義した '#xxx' は、型のimportより後ろに置く(import/order での位置と同じ)
    'value-subpath',
    'unknown',
    // HINT: 副作用のためのimport(import './x.css' など)は並べ替えない(sortSideEffects: false)。
    // グループとして指定しておかないと、副作用のためのimportが続く箇所でも、パスの種類(親・同階層など)が変わるたびに空行を求められる
    { group: 'side-effect', newlinesInside: 'ignore' },
  ],
}

export const SORT_JSX_PROPS_OPTIONS = {
  type: 'unsorted',
  groups: [
    'key',
    'as',
    'namedAs',
    'ref',
    'namedRef',
    'role',
    'type',
    'id',
    'htmlFor',
    'form',
    'name',
    'required',
    'disabled',
    'readOnly',
    'value',
    'checked',
    'linkAttribute',
    'unknown',
    'tabIndex',
    'title',
    'styleType',
    'size',
    'width',
    'decoration',
    'className',
    'style',
    'ariaAttribute',
    'dataAttribute',
    'functions',
    'setCallback',
    'onCallback',
    'handleCallback',
    'prefix',
    'headerLike',
    'trigger',
    'children',
    'items',
    'button',
    'suffix',
  ],
  customGroups: [
    { groupName: 'key', elementNamePattern: '^key$' },
    { groupName: 'as', elementNamePattern: '^as$' },
    { groupName: 'namedAs', elementNamePattern: '^.+As$' },
    { groupName: 'ref', elementNamePattern: '^ref$' },
    { groupName: 'namedRef', elementNamePattern: '^.+Ref$' },
    { groupName: 'role', elementNamePattern: '^role$' },
    { groupName: 'type', elementNamePattern: '^type$' },
    { groupName: 'id', elementNamePattern: '(^id|Id)$' },
    { groupName: 'htmlFor', elementNamePattern: '^htmlFor$' },
    { groupName: 'form', elementNamePattern: '^form$' },
    { groupName: 'name', elementNamePattern: '^name$' },
    { groupName: 'required', elementNamePattern: '^required$' },
    { groupName: 'disabled', elementNamePattern: '^disabled(Reason)?$' },
    { groupName: 'readOnly', elementNamePattern: '^readOnly$' },
    { groupName: 'value', elementNamePattern: '^(value|defaultValue)$' },
    { groupName: 'checked', elementNamePattern: '^(checked|selected(.+)?)$' },
    { groupName: 'linkAttribute', elementNamePattern: '^(href|target|rel)$' },
    { groupName: 'tabIndex', elementNamePattern: '^tabIndex$' },
    { groupName: 'title', elementNamePattern: '^title$' },
    { groupName: 'styleType', elementNamePattern: '^(styleType|variant)$' },
    { groupName: 'size', elementNamePattern: '^size$' },
    { groupName: 'setCallback', elementNamePattern: '^set[A-Z]' },
    { groupName: 'width', elementNamePattern: '((^w|W)idth|(^h|H)eight)$' },
    {
      groupName: 'decoration',
      elementNamePattern: '^(color|wide|weight|leading|triggerType|innerMargin|padding)$',
    },
    { groupName: 'className', elementNamePattern: '(^c|C)lassName(s)?$' },
    { groupName: 'style', elementNamePattern: '^style$' },
    { groupName: 'ariaAttribute', elementNamePattern: '^aria' },
    { groupName: 'dataAttribute', elementNamePattern: '^data-' },
    { groupName: 'functions', elementNamePattern: '^functions$' },
    { groupName: 'onCallback', elementNamePattern: '^on[A-Z]' },
    { groupName: 'handleCallback', elementNamePattern: '^handle[A-Z]' },
    { groupName: 'prefix', elementNamePattern: '^(prefix|icon)$' },
    { groupName: 'headerLike', elementNamePattern: '^(header|heading|label|legend)$' },
    { groupName: 'trigger', elementNamePattern: '^trigger$' },
    { groupName: 'children', elementNamePattern: '^(children|message)$' },
    { groupName: 'items', elementNamePattern: '((^i|I)tems|(^o|O)ptions)$' },
    { groupName: 'button', elementNamePattern: 'Button$' },
    {
      groupName: 'suffix',
      elementNamePattern: '(^suffix|^footer|^subActionArea|Message)$',
    },
  ],
}
