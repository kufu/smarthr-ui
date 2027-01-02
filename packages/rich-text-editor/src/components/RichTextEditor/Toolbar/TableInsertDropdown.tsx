'use client'

import {
  type FC,
  type FormEvent,
  type KeyboardEvent,
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Button, Cluster, FaTableIcon, FormControl, Input, Stack } from 'smarthr-ui'

import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'
import { useIntl } from '../../../intl'
import { tv } from '../../../libs/tv'
import { useRichTextEditorContext } from '../context/RichTextEditorContext'
import { useToolbarDropdown } from '../hooks/useToolbarDropdown'

import { ToolbarButton } from './ToolbarButton'

import type { RovingButtonProps } from '../hooks/useRovingToolbar'

const classNameGenerator = tv({
  slots: {
    popup: 'shr-rte-min-w-[12em] shr-rte-p-1',
    field: 'shr-rte-flex shr-rte-flex-col shr-rte-gap-0.25 shr-rte-text-sm shr-rte-text-black',
    error: 'shr-rte-text-sm shr-rte-text-danger',
  },
})

const CLASS_NAMES = (() => {
  const { error, popup } = classNameGenerator()

  return {
    error: error(),
    popup: popup(),
  }
})()

// 桁を打ち間違えると数万行の transaction でタブが固まるため、上限を設ける。
// 動作は1万セルでも問題ないが、空のセルも属性を持つため 100×100 で JSON が約2MBになる。
// 列は約11列で横スクロールになるので、行より小さくして1回の挿入のデータ量を抑える
const MAX_ROWS = 100
const MAX_COLS = 20

// parseInt は '1.5' を 1 と読むため、小数が黙って切り捨てられる
const isValidSize = (value: string, max: number) => {
  const num = Number(value)
  return Number.isInteger(num) && num >= 1 && num <= max
}

const TRIGGER_ICON = <FaTableIcon />

type Props = RovingButtonProps & {
  disabled?: boolean
}

export const TableInsertDropdown: FC<Props> = memo(
  ({ tabIndex = -1, disabled, onKeyDown: onKeyDownProp, onFocus: onFocusProp, ref: refProp }) => {
    const { editor } = useRichTextEditorContext()
    const { localize } = useIntl()
    const { isOpen, setIsOpen, triggerRef, renderDropdown } = useToolbarDropdown({
      disabled,
    })
    const mergedTriggerRef = useMergeRefs(triggerRef, refProp)
    const [rows, setRows] = useState('3')
    const [cols, setCols] = useState('3')
    const [error, setError] = useState('')
    const popupRef = useRef<HTMLDivElement>(null)
    const firstInputRef = useRef<HTMLInputElement>(null)

    const errorMessage = localize(
      {
        id: 'smarthr-ui/RichTextEditor/tableInvalidSize',
        defaultText: '行数は1〜{maxRows}、列数は1〜{maxCols}の整数を入力してください。',
      },
      { maxRows: MAX_ROWS, maxCols: MAX_COLS },
    )

    const tableLabel = localize({
      id: 'smarthr-ui/RichTextEditor/tableInsert',
      defaultText: '表を挿入',
    })
    const rowsLabel = localize({
      id: 'smarthr-ui/RichTextEditor/tableRowsLabel',
      defaultText: '行数',
    })
    const colsLabel = localize({
      id: 'smarthr-ui/RichTextEditor/tableColsLabel',
      defaultText: '列数',
    })
    const insertText = localize({
      id: 'smarthr-ui/RichTextEditor/tableInsertButton',
      defaultText: '挿入',
    })

    const latest = useLatest({
      editor,
      isOpen,
      rows,
      cols,
      errorMessage,
      triggerRef,
      onKeyDown: onKeyDownProp,
      setIsOpen,
    })

    const functions = useMemo(() => {
      // 閉じる経路は外側クリックや disabled など useToolbarDropdown 側にもあり、そのすべてで
      // 消すより、開くときに消す方が漏れない
      const openPopup = () => {
        if (!latest.isOpen) {
          setError('')
          latest.setIsOpen(true)
        }
      }

      const closePopup = () => {
        latest.setIsOpen(false)
        latest.triggerRef.current?.focus()
      }

      return {
        handleSubmit: (e: FormEvent<HTMLFormElement>) => {
          e.preventDefault()
          e.stopPropagation()
          if (!isValidSize(latest.rows, MAX_ROWS) || !isValidSize(latest.cols, MAX_COLS)) {
            setError(latest.errorMessage)
            return
          }
          latest.editor
            .chain()
            .focus()
            .insertTable({
              rows: Number(latest.rows),
              cols: Number(latest.cols),
              withHeaderRow: true,
            })
            .run()
          latest.setIsOpen(false)
        },
        handleTriggerClick: () => (latest.isOpen ? latest.setIsOpen(false) : openPopup()),
        handlePopupKeyDown: (e: KeyboardEvent) => {
          if (e.key === 'Escape') {
            e.preventDefault()
            e.stopPropagation()
            closePopup()
          }
        },
        handleTriggerKeyDown: (e: KeyboardEvent) => {
          switch (e.key) {
            case 'Enter':
            case ' ':
            case 'ArrowDown':
              e.preventDefault()
              e.stopPropagation()
              openPopup()
              break
            default:
              latest.onKeyDown?.(e)
          }
        },
      }
    }, [latest])

    // ポップアップ表示時に行数Inputへフォーカス
    useEffect(() => {
      if (isOpen) {
        requestAnimationFrame(() => {
          firstInputRef.current?.focus()
          firstInputRef.current?.select()
        })
      }
    }, [isOpen])

    return (
      <>
        <ToolbarButton
          ref={mergedTriggerRef}
          disabled={disabled}
          tabIndex={tabIndex}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          onClick={functions.handleTriggerClick}
          onKeyDown={functions.handleTriggerKeyDown}
          onFocus={onFocusProp}
          icon={TRIGGER_ICON}
          label={tableLabel}
        />
        {renderDropdown(
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- dialog要素は要素のAPI(show()・showModal())で開閉する前提で、開閉・配置・フォーカスの管理を独自に行うこの実装とは仕組みが異なるため
          <div ref={popupRef} role="dialog" className={CLASS_NAMES.popup} aria-label={tableLabel}>
            <form
              noValidate
              onSubmit={functions.handleSubmit}
              onKeyDown={functions.handlePopupKeyDown}
            >
              <Stack gap={0.75}>
                <Cluster gap={0.75}>
                  <FormControl label={rowsLabel}>
                    <Input
                      ref={firstInputRef}
                      type="number"
                      name="tableRows"
                      value={rows}
                      min={1}
                      max={MAX_ROWS}
                      error={Boolean(error)}
                      width="5em"
                      onChange={(e) => {
                        setRows(e.target.value)
                        if (error) setError('')
                      }}
                    />
                  </FormControl>
                  <FormControl label={colsLabel}>
                    <Input
                      type="number"
                      name="tableCols"
                      value={cols}
                      min={1}
                      max={MAX_COLS}
                      error={Boolean(error)}
                      width="5em"
                      onChange={(e) => {
                        setCols(e.target.value)
                        if (error) setError('')
                      }}
                    />
                  </FormControl>
                </Cluster>
                {error && (
                  <span role="alert" className={CLASS_NAMES.error}>
                    {error}
                  </span>
                )}
                <Cluster justify="flex-end">
                  <Button type="submit" variant="primary" size="S">
                    {insertText}
                  </Button>
                </Cluster>
              </Stack>
            </form>
          </div>,
        )}
      </>
    )
  },
)
