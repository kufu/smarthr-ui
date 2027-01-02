'use client'

import {
  type ChangeEvent,
  type FC,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  memo,
  useEffect,
  useMemo,
  useRef,
} from 'react'
import { Button, FaXmarkIcon } from 'smarthr-ui'

import { useLatest } from '../../../../hooks/useLatest'
import { type typedJa, useIntl } from '../../../../intl'
import { normalizeHex } from '../../../../libs/normalizeHex'
import { tv } from '../../../../libs/tv'

import { ColorSwatch } from './ColorSwatch'
import { SWATCHES_PER_ROW, findSwatchFocusTarget, isPlainArrowKey } from './swatchFocusTarget'

const PALETTE_BUTTON_BASE_CLASSES = [
  'shr-rte-border-shorthand shr-rte-cursor-pointer shr-rte-rounded-m shr-rte-bg-transparent shr-rte-px-0.5 shr-rte-py-0.25 shr-rte-text-sm shr-rte-font-bold shr-rte-text-black',
  'hover:shr-rte-bg-white-darken',
]

const classNameGenerator = tv({
  slots: {
    palette: 'shr-rte-flex shr-rte-flex-col shr-rte-gap-1 shr-rte-p-0.75',
    section: 'shr-rte-flex shr-rte-flex-col shr-rte-gap-0.5',
    sectionTitle: 'shr-rte-text-xs shr-rte-font-bold shr-rte-text-grey',
    swatchRow: 'shr-rte-flex shr-rte-gap-0.5',
    customRow: 'shr-rte-flex shr-rte-items-center shr-rte-gap-0.5',
    // input を重ねる基準にするため relative にする。フォーカスリングは中の input に当たるので
    // focus-visible ではなく has-[:focus-visible] で外側に出す
    editButton: [
      ...PALETTE_BUTTON_BASE_CLASSES,
      'shr-rte-relative shr-rte-inline-flex shr-rte-items-center',
      'has-[:focus-visible]:shr-rte-focus-indicator',
    ],
    // 「その他の色」の見た目に重ねる、透明な実寸の色入力。
    // sr-only で隠して button から click() を中継する形は採れない。WebKit はネイティブの
    // カラーピッカーを input の矩形にアンカーするため、clip された 1x1px の input では
    // macOS Safari で無関係な位置に表示され、iOS Safari では何も起きない
    // preflight を切っているため、m-0 を明示しないと input 既定のマージンぶん位置がずれる
    colorInput:
      'shr-rte-absolute shr-rte-left-0 shr-rte-top-0 shr-rte-m-0 shr-rte-h-full shr-rte-w-full shr-rte-cursor-pointer shr-rte-opacity-0',
  },
})

const CLASS_NAMES = (() => {
  const { colorInput, customRow, editButton, palette, section, sectionTitle, swatchRow } =
    classNameGenerator()

  return {
    colorInput: colorInput(),
    customRow: customRow(),
    editButton: editButton(),
    palette: palette(),
    section: section(),
    sectionTitle: sectionTitle(),
    swatchRow: swatchRow(),
  }
})()

type LocaleKey = keyof typeof typedJa
type LocaleDefaultText<K extends LocaleKey> = (typeof typedJa)[K]

export type ColorPaletteEntry = {
  value: string
  labelId: LocaleKey
  defaultText: LocaleDefaultText<LocaleKey>
}

type Props = {
  paletteRef: RefObject<HTMLDivElement | null>
  /** スウォッチの見せ方。文字色なら白地に色付きの A で表す */
  appearance: 'color' | 'backgroundColor'
  triggerRef: RefObject<HTMLButtonElement | null>
  setIsOpen: (open: boolean) => void
  colors: readonly ColorPaletteEntry[]
  defaultColor: string
  currentColor: string | null
  recentColors: string[]
  pushRecent: (hex: string) => void
  customColor: string
  setCustomColor: (hex: string) => void
  handleApplyColor: (hex: string) => void
  handleUnsetColor: () => void
  dialogLabel: string
  standardSectionLabel: string
  customSectionLabel: string
  recentSectionLabel: string
  editButtonLabel: string
  resetButtonLabel: string
  customSwatchLabel: (color: string) => string
  recentSwatchLabel: (color: string) => string
  header?: ReactNode
}

export const ColorPickerPalette: FC<Props> = memo(
  ({
    paletteRef,
    appearance,
    triggerRef,
    setIsOpen,
    colors,
    defaultColor,
    currentColor,
    recentColors,
    pushRecent,
    customColor,
    setCustomColor,
    handleApplyColor,
    handleUnsetColor,
    dialogLabel,
    standardSectionLabel,
    customSectionLabel,
    recentSectionLabel,
    editButtonLabel,
    resetButtonLabel,
    customSwatchLabel,
    recentSwatchLabel,
    header,
  }) => {
    const { localize } = useIntl()
    const colorInputRef = useRef<HTMLInputElement>(null)

    const latest = useLatest({
      paletteRef,
      triggerRef,
      setIsOpen,
      colors,
      defaultColor,
      pushRecent,
      setCustomColor,
      handleApplyColor,
      handleUnsetColor,
    })

    const functions = useMemo(() => {
      const closeAndFocusTrigger = () => {
        latest.setIsOpen(false)
        latest.triggerRef.current?.focus()
      }

      const applyCustomColor = (hex: string) => {
        latest.handleApplyColor(hex)
        // 標準パレットから選べる色は、標準スウォッチと同じく履歴に積まない
        const normalized = normalizeHex(hex, latest.defaultColor)
        if (!latest.colors.some((c) => normalizeHex(c.value, latest.defaultColor) === normalized)) {
          latest.pushRecent(hex)
        }
        closeAndFocusTrigger()
      }

      return {
        applyCustomColor,
        applyStandardColor: (color: string) => {
          latest.handleApplyColor(color)
          closeAndFocusTrigger()
        },
        applyRecentColor: (color: string) => {
          latest.handleApplyColor(color)
          latest.pushRecent(color)
          closeAndFocusTrigger()
        },
        removeColor: () => {
          latest.handleUnsetColor()
          closeAndFocusTrigger()
        },
        handleColorInputChange: (e: ChangeEvent<HTMLInputElement>) => {
          latest.setCustomColor(e.target.value)
        },
        handleSwatchKeyDown: (e: KeyboardEvent) => {
          if (isPlainArrowKey(e)) {
            // 端で素通りさせないのは、ドロップダウンの外枠やページがスクロールするため
            e.preventDefault()
            e.stopPropagation()
            findSwatchFocusTarget(
              Array.from(
                latest.paletteRef.current?.querySelectorAll<HTMLElement>('[data-color-swatch]') ??
                  [],
              ),
              e.currentTarget as HTMLElement,
              e.key,
            )?.focus()
          }
        },
        handleDelegateKeyDown: (e: KeyboardEvent) => {
          if (e.key === 'Escape') {
            e.preventDefault()
            e.stopPropagation()
            closeAndFocusTrigger()
          }
        },
      }
    }, [latest])

    // popup マウント時に native の change イベントを listen し、ピッカー確定時のみ適用
    // （native color input には確定とキャンセルを区別する手段がないため、
    //   同じ色のまま確定した場合はここを通らない。その場合はカスタムスウォッチから適用できる）
    useEffect(() => {
      const el = colorInputRef.current
      if (!el) return
      const handler = () => functions.applyCustomColor(el.value)
      el.addEventListener('change', handler)
      return () => el.removeEventListener('change', handler)
    }, [functions])

    const firstRow = colors.slice(0, SWATCHES_PER_ROW)
    const secondRow = colors.slice(SWATCHES_PER_ROW)

    const currentNormalized = currentColor ? normalizeHex(currentColor, defaultColor) : null
    const recentSelectedIndex = currentNormalized
      ? recentColors.findIndex((c) => normalizeHex(c, defaultColor) === currentNormalized)
      : -1
    const customNormalized = normalizeHex(customColor, defaultColor)
    const customSelected =
      recentSelectedIndex === -1 &&
      currentNormalized !== null &&
      customNormalized === currentNormalized &&
      !colors.some((c) => normalizeHex(c.value, defaultColor) === currentNormalized)
    // 標準か履歴に同じ色があるなら、そちらから適用できる。同じ操作を二重に並べない
    const showCustomSwatch =
      !colors.some((c) => normalizeHex(c.value, defaultColor) === customNormalized) &&
      !recentColors.some((c) => normalizeHex(c, defaultColor) === customNormalized)

    return (
      // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
      <div
        ref={paletteRef}
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- dialog要素は要素のAPI(show()・showModal())で開閉する前提で、開閉・配置・フォーカスの管理を独自に行うこの実装とは仕組みが異なるため
        role="dialog"
        className={CLASS_NAMES.palette}
        aria-label={dialogLabel}
        onKeyDown={functions.handleDelegateKeyDown}
      >
        {header}
        {/* 標準パレットセクション */}
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 意味上のまとまりを伝えるためのrole。置き換え先として挙がる要素(fieldset・detailsなど)は、用途や既定の見た目・挙動が異なるため */}
        <div role="group" className={CLASS_NAMES.section} aria-label={standardSectionLabel}>
          <div className={CLASS_NAMES.swatchRow}>
            {firstRow.map((color) => {
              const label = localize({ id: color.labelId, defaultText: color.defaultText })
              const isSelected =
                recentSelectedIndex === -1 &&
                !customSelected &&
                (normalizeHex(color.value, defaultColor) === currentNormalized ||
                  (currentColor === null && color.value === defaultColor))
              return (
                <ColorSwatch
                  key={color.value}
                  selected={isSelected}
                  appearance={appearance}
                  color={color.value}
                  className="focus-visible:shr-rte-focus-indicator"
                  data-color-swatch="standard"
                  handleKeyDown={functions.handleSwatchKeyDown}
                  handleClick={() => functions.applyStandardColor(color.value)}
                  label={label}
                />
              )
            })}
          </div>
          {secondRow.length > 0 && (
            <div className={CLASS_NAMES.swatchRow}>
              {secondRow.map((color) => {
                const label = localize({ id: color.labelId, defaultText: color.defaultText })
                const isSelected =
                  recentSelectedIndex === -1 &&
                  !customSelected &&
                  normalizeHex(color.value, defaultColor) === currentNormalized
                return (
                  <ColorSwatch
                    key={color.value}
                    selected={isSelected}
                    appearance={appearance}
                    color={color.value}
                    className="focus-visible:shr-rte-focus-indicator"
                    data-color-swatch="standard"
                    handleKeyDown={functions.handleSwatchKeyDown}
                    handleClick={() => functions.applyStandardColor(color.value)}
                    label={label}
                  />
                )
              })}
            </div>
          )}
        </div>

        {/* カスタムセクション */}
        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 意味上のまとまりを伝えるためのrole。置き換え先として挙がる要素(fieldset・detailsなど)は、用途や既定の見た目・挙動が異なるため */}
        <div role="group" className={CLASS_NAMES.section} aria-label={customSectionLabel}>
          <span className={CLASS_NAMES.sectionTitle}>{customSectionLabel}</span>
          <div className={CLASS_NAMES.customRow}>
            {showCustomSwatch && (
              <ColorSwatch
                selected={customSelected}
                appearance={appearance}
                color={customColor}
                className="focus-visible:shr-rte-focus-indicator"
                data-color-swatch="custom"
                handleKeyDown={functions.handleSwatchKeyDown}
                handleClick={() => functions.applyCustomColor(customColor)}
                label={customSwatchLabel(customColor)}
              />
            )}
            <span className={CLASS_NAMES.editButton}>
              {/* ラベルは input の aria-label で読み上げるため、見た目側は読み上げ対象から外す */}
              <span aria-hidden="true">{editButtonLabel}</span>
              <input
                ref={colorInputRef}
                type="color"
                name="customColor"
                value={customColor}
                className={CLASS_NAMES.colorInput}
                aria-label={editButtonLabel}
                onChange={functions.handleColorInputChange}
              />
            </span>
          </div>
        </div>

        {/* 履歴セクション（0件のとき非表示） */}
        {recentColors.length > 0 && (
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- 意味上のまとまりを伝えるためのrole。置き換え先として挙がる要素(fieldset・detailsなど)は、用途や既定の見た目・挙動が異なるため
          <div role="group" className={CLASS_NAMES.section} aria-label={recentSectionLabel}>
            <span className={CLASS_NAMES.sectionTitle}>{recentSectionLabel}</span>
            <div className={CLASS_NAMES.swatchRow}>
              {recentColors.map((color, idx) => {
                const isSelected = idx === recentSelectedIndex
                return (
                  <ColorSwatch
                    key={color}
                    selected={isSelected}
                    appearance={appearance}
                    color={color}
                    className="focus-visible:shr-rte-focus-indicator"
                    data-color-swatch="recent"
                    handleKeyDown={functions.handleSwatchKeyDown}
                    handleClick={() => functions.applyRecentColor(color)}
                    label={recentSwatchLabel(color)}
                  />
                )
              })}
            </div>
          </div>
        )}

        <Button
          variant="text"
          size="S"
          className="shr-rte-self-start"
          onClick={functions.removeColor}
          prefix={<FaXmarkIcon />}
        >
          {resetButtonLabel}
        </Button>
      </div>
    )
  },
)
