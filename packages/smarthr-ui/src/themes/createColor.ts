import { darken, rgba, transparentize } from 'polished'

import { merge } from '../libs/merge'

const BLACK = '#030302' // hwb(56, 17, 1)
const greyScale = {
  GREY_5: '#f8f7f6', // hwb(31, 1, 97)
  GREY_6: '#f5f4f3', // hwb(31, 1, 96)
  GREY_7: '#f2f1f0', // hwb(31, 1, 95)
  GREY_9: '#edebe8', // hwb(31, 2, 92)
  GREY_20: '#d6d3d0', // hwb(33, 3, 84)
  GREY_30: '#c1bdb7', // hwb(36, 5, 76)
  GREY_65: '#706d65', // hwb(44, 10, 44)
  GREY_100: '#23221e', // hwb(52, 15, 14)
}
const transparencyScale = {
  TRANSPARENCY_15: rgba(BLACK, 0.15),
  TRANSPARENCY_30: rgba(BLACK, 0.3),
  TRANSPARENCY_50: rgba(BLACK, 0.5),
}
const primitiveTokens = {
  WHITE: '#fff',
  // HINT: greyScale は defaultColor 経由で公開されるため、公開しないグレーはこちらに定義する
  GREY_50: '#8f8b83',
  BLUE_100: '#0077c7',
  BLUE_101: '#0071c1',
  GREEN_100: '#0f7f85',
  ORANGE_100: '#f56121',
  RED_100: '#e01e5a',
  YELLOW_100: '#ffcc17',
  SMARTHR_BLUE: '#00c4cc',
  AI_GRADATION_PURPLE: '#6d00cc',
  AI_GRADATION_PINK: '#cc00c5',
}

/**
 * 役割で名付けたセマンティックトークン
 *
 * Tailwind CSS のクラスでも同じ名前を使う（`GROUP` は `bg-GROUP`）。
 * utility 名と頭が重なる `TEXT_` と `BORDER_` は省く（`TEXT_SUB` は `text-SUB`、`BORDER_MAIN` は `border-MAIN`）。
 * smarthr-ui-preset はこの定義からクラスを作るため、名前を別に書く必要はない
 *
 * hover・focus 時に元の色へ重ねる OVERLAY は、文字色によって濃さが変わり1つの色で表せないため、
 * ここではなく smarthr-ui-preset に `bg-OVERLAY` として定義している
 */
const intentTokens = {
  /** 主な操作と、選択中の表示 */
  ACCENT: primitiveTokens.BLUE_100,
  /** 成功・完了の通知 */
  POSITIVE: primitiveTokens.BLUE_100,
  /** 注意の通知。上には TEXT_MAIN を載せる */
  WARNING: primitiveTokens.YELLOW_100,
  /** エラーの通知、エラーの入力欄の枠線、破壊的な操作 */
  NEGATIVE: primitiveTokens.RED_100,
}

export const colorTokens = {
  background: {
    ...intentTokens,
    /** 画面や Dialog の土台。上に PLAIN を並べる */
    ROOT: greyScale.GREY_5,
    /** PLAIN の中にもう一度敷く土台。外側の ROOT と同化させたくないときに使う */
    ROOT2: greyScale.GREY_7,
    /** 内容を載せる面。Panel、Dialog、Input など */
    PLAIN: primitiveTokens.WHITE,
    /** 面の中のまとまり */
    GROUP: greyScale.GREY_5,
    /** GROUP では見分けがつかないまとまり、表の見出し、ROOT に直接置くまとまり */
    GROUP2: greyScale.GREY_9,
    /** 一時的に強く目立たせるまとまり。一括操作の行など */
    GROUP3: greyScale.GREY_20,
    /** ブランドを示す塗り。コントラスト比が足りないため、上に白い文字を載せない */
    BRAND: primitiveTokens.SMARTHR_BLUE,
    /** 操作できない部品の塗り */
    DISABLED: greyScale.GREY_20,
    /** モーダルの背後を覆う幕 */
    SCRIM: transparencyScale.TRANSPARENCY_50,
  },
  text: {
    /** 本文と見出し */
    TEXT_MAIN: greyScale.GREY_100,
    /** 補足。GROUP2 と GROUP3 の上では使わない */
    TEXT_SUB: greyScale.GREY_65,
    /** 操作できない部品の文字 */
    TEXT_DISABLED: greyScale.GREY_30,
    /** リンクと、文字だけのボタン。GROUP2 と GROUP3 の上では使わない */
    TEXT_ACCENT: primitiveTokens.BLUE_101,
    /** 成功のアイコン */
    TEXT_POSITIVE: primitiveTokens.BLUE_101,
    /** 注意のアイコン専用。コントラスト比が足りないため、文字には使わない */
    TEXT_WARNING: primitiveTokens.YELLOW_100,
    /** エラーのアイコン。文字に使うのは PLAIN の上だけ */
    TEXT_NEGATIVE: primitiveTokens.RED_100,
    /** ブランドを示す文字とアイコン。文字に使うのは PLAIN の上だけ */
    TEXT_BRAND: primitiveTokens.GREEN_100,
    /** ACCENT・POSITIVE・NEGATIVE の上の文字 */
    TEXT_WHITE: primitiveTokens.WHITE,
  },
  border: {
    /** 区切り線と、Panel、Button、InputFile などの枠 */
    BORDER_MAIN: greyScale.GREY_20,
    /** 薄い区切り線専用。部品の枠や、状態を示す線には使わない */
    BORDER_SUB: greyScale.GREY_9,
    /** Input、Select、Checkbox、RadioButton など、入力や選択をする部品の枠 */
    BORDER_EDITABLE: primitiveTokens.GREY_50,
    /** ブランドを示す枠線。枠線だけで状態や操作できる範囲を伝えない */
    BORDER_BRAND: primitiveTokens.SMARTHR_BLUE,
    /** 操作できない部品の枠線 */
    BORDER_DISABLED: rgba(greyScale.GREY_20, 0.5),
  },
  intent: intentTokens,
}

// HINT: colorTokens に置き換える予定の名前。同じ名前のまま残すトークンは colorTokens 側で定義している
const legacySemanticTokens = {
  TEXT_BLACK: greyScale.GREY_100,
  TEXT_GREY: greyScale.GREY_65,
  TEXT_LINK: primitiveTokens.BLUE_101,
  WHITE: primitiveTokens.WHITE,
  BACKGROUND: greyScale.GREY_5,
  COLUMN: greyScale.GREY_5,
  BASE_GREY: greyScale.GREY_6,
  OVER_BACKGROUND: greyScale.GREY_7,
  HEAD: greyScale.GREY_9,
  BORDER: greyScale.GREY_20,
  ACTION_BACKGROUND: greyScale.GREY_20,
  MAIN: primitiveTokens.BLUE_100,
  OUTLINE: primitiveTokens.BLUE_100,
  DANGER: primitiveTokens.RED_100,
  WARNING_YELLOW: primitiveTokens.YELLOW_100,
  OVERLAY: transparencyScale.TRANSPARENCY_15,
}

export const defaultColor = {
  ...legacySemanticTokens,
  ...colorTokens.background,
  ...colorTokens.text,
  ...colorTokens.border,
  ...greyScale,
  ...transparencyScale,
}

/**
 * AI意匠表現で使用するグラデーションの色定義
 * via https://kufuinc.slack.com/archives/CDG1XRPTP/p1746075116636199
 */
export const aiGradationColors = {
  start: primitiveTokens.SMARTHR_BLUE,
  mid: primitiveTokens.AI_GRADATION_PURPLE,
  end: primitiveTokens.AI_GRADATION_PINK,
} as const

type Palette = typeof defaultColor
export type ColorProperty = Partial<Palette>
export type CreatedColorTheme = Palette & {
  hoverColor: (value: string) => string
  disableColor: (value: string) => string
}

export const createColor = (userColor?: ColorProperty): CreatedColorTheme => {
  const colors = {
    ...defaultColor,
    hoverColor: (value: string): string => darken(0.05, value),
    disableColor: (value: string): string => rgba(value, 0.5),
  }

  if (!userColor) {
    return colors
  }

  return merge(
    merge(colors, userColor),
    !userColor.OUTLINE && userColor.MAIN ? { OUTLINE: transparentize(0.5, userColor.MAIN) } : null,
  )
}
