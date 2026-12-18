import { CHART_COLORS, SINGLE_CHART_COLORS } from 'smarthr-ui'

export const getColor = (index: number) => CHART_COLORS[index % CHART_COLORS.length]

// コントラスト比が保てている色のみ（CHART_COLOR_4, 5, 6, 9, 10）
export const RADAR_CHART_COLORS = [
  CHART_COLORS[3],
  CHART_COLORS[4],
  CHART_COLORS[5],
  CHART_COLORS[8],
  CHART_COLORS[9],
]

export const getRadarColor = (index: number) =>
  RADAR_CHART_COLORS[index % RADAR_CHART_COLORS.length]

/** 濃淡の段階。SINGLE_CHART_COLORS の index に対応し、0が最も淡く5が最も濃い */
export type SingleToneLevel = 0 | 1 | 2 | 3 | 4 | 5

/**
 * 同系色の濃淡を toneFrom から toneTo の範囲に均等配分する。
 * position は第一系列を0とした系列の位置。toneFrom > toneTo なら濃い側から始まる。
 * 範囲の段数より系列が多いと色は重複するので、その場合は柄で見分ける
 */
export const createSingleToneColorGenerator =
  (dataLength: number, toneFrom: SingleToneLevel, toneTo: SingleToneLevel) =>
  (position: number) => {
    // 系列が1つだと第一系列と最終系列が同じになり式では決まらないため、濃い側を選ぶ。
    // こうすると系列数が変わっても強調する系列の色が変わらない
    if (dataLength === 1) {
      return SINGLE_CHART_COLORS[Math.max(toneFrom, toneTo)]
    }

    // 第一系列を0、最終系列を1とした進み具合
    const ratio = position / (dataLength - 1)
    // 濃淡の幅。符号が向きを表す
    const toneRange = toneTo - toneFrom
    const toneIndex = Math.round(toneFrom + toneRange * ratio)

    return SINGLE_CHART_COLORS[toneIndex]
  }
